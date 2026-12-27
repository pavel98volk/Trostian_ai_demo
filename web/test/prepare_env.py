#!/usr/bin/env python3
"""Environment preparation for web/test/ runs using isolated git worktrees."""

from __future__ import annotations

import argparse
from contextlib import contextmanager
from datetime import datetime
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
from typing import Iterator


def _git(repo_root: Path, *args: str) -> str:
    proc = subprocess.run(
        ["git", *args],
        cwd=repo_root,
        check=True,
        text=True,
        capture_output=True,
    )
    return proc.stdout.strip()


def _sha256(path: Path) -> str | None:
    if not path.is_file():
        return None
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def resolve_git_context(repo_root: Path, commit: str | None = None) -> dict[str, str | bool]:
    """Return commit metadata and log folder name (<commit_date>_<short_hash> or <date>_<time>)."""
    if commit:
        full_sha = _git(repo_root, "rev-parse", "--verify", f"{commit}^{{commit}}")
        info = _git(repo_root, "show", "-s", "--format=%h|%cd", "--date=format:%Y-%m-%d", full_sha)
        short_sha, commit_date = info.split("|", 1)
        return {
            "mode": "commit",
            "is_worktree": True,
            "commit_full": full_sha,
            "commit_short": short_sha,
            "commit_date": commit_date,
            "log_dir_name": f"{commit_date}_{short_sha}",
        }

    now_tag = datetime.now().strftime("%Y-%m-%d_%H-%M-%S")
    short_sha = _git(repo_root, "rev-parse", "--short=7", "HEAD")
    full_sha = _git(repo_root, "rev-parse", "HEAD")
    commit_date = _git(repo_root, "show", "-s", "--format=%cd", "--date=format:%Y-%m-%d", "HEAD")
    dirty = bool(_git(repo_root, "status", "--porcelain"))
    return {
        "mode": "working_tree",
        "is_worktree": False,
        "commit_full": full_sha,
        "commit_short": short_sha,
        "commit_date": commit_date,
        "dirty": dirty,
        "log_dir_name": now_tag,
    }


def _prepare_node_modules(base_web: Path, target_web: Path) -> Path | None:
    """Symlink base node_modules if lockfiles match, otherwise run npm ci. Returns symlink path if created."""
    base_nm = base_web / "node_modules"
    target_nm = target_web / "node_modules"
    if target_nm.exists() or target_nm.is_symlink():
        return None

    base_lock = _sha256(base_web / "package-lock.json")
    target_lock = _sha256(target_web / "package-lock.json")
    if base_nm.is_dir() and base_lock and base_lock == target_lock:
        target_nm.symlink_to(base_nm, target_is_directory=True)
        return target_nm

    subprocess.run(["npm", "ci"], cwd=target_web, check=True)
    return None


def _run_web_build(web_dir: Path) -> None:
    subprocess.run(["npm", "run", "build"], cwd=web_dir, check=True)


@contextmanager
def prepared_web_env(
    repo_root: Path,
    commit: str | None = None,
    need_node_modules: bool = False,
    need_build: bool = False,
    keep_worktree: bool = False,
) -> Iterator[dict]:
    """Yield a prepared web/ environment (isolated detached git worktree when `commit` is given)."""
    ctx = resolve_git_context(repo_root, commit)
    base_web = repo_root / "web"

    if not ctx["is_worktree"]:
        if need_node_modules and not (base_web / "node_modules").is_dir():
            subprocess.run(["npm", "ci"], cwd=base_web, check=True)
        if need_build:
            _run_web_build(base_web)
        yield {**ctx, "repo_dir": repo_root, "web_dir": base_web, "worktree_path": None}
        return

    wt_root = base_web / "test" / ".worktree"
    wt_root.mkdir(parents=True, exist_ok=True)
    wt_path = wt_root / f"{ctx['commit_short']}_{os.getpid()}"
    if wt_path.exists():
        subprocess.run(["git", "worktree", "remove", "--force", str(wt_path)], cwd=repo_root, check=False)
        if wt_path.exists():
            shutil.rmtree(wt_path, ignore_errors=True)

    symlink_created: Path | None = None
    try:
        subprocess.run(
            ["git", "worktree", "add", "--detach", str(wt_path), str(ctx["commit_full"])],
            cwd=repo_root,
            check=True,
        )
        target_web = wt_path / "web"
        if need_node_modules or need_build:
            symlink_created = _prepare_node_modules(base_web, target_web)
        if need_build:
            _run_web_build(target_web)
        yield {**ctx, "repo_dir": wt_path, "web_dir": target_web, "worktree_path": wt_path}
    finally:
        if not keep_worktree:
            if symlink_created and symlink_created.is_symlink():
                symlink_created.unlink()
            subprocess.run(
                ["git", "worktree", "remove", "--force", str(wt_path)],
                cwd=repo_root,
                check=False,
                capture_output=True,
            )
            if wt_path.exists():
                shutil.rmtree(wt_path, ignore_errors=True)
            if wt_root.exists() and not any(wt_root.iterdir()):
                wt_root.rmdir()


def main() -> None:
    parser = argparse.ArgumentParser(description="Inspect or prepare web/test execution environment.")
    parser.add_argument("--commit", type=str, default=None, help="Optional git commit hash/ref.")
    parser.add_argument("--repo-root", type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument("--print-json", action="store_true", help="Print resolved git/log metadata as JSON.")
    args = parser.parse_args()

    ctx = resolve_git_context(args.repo_root.resolve(), args.commit)
    if args.print_json:
        print(json.dumps(ctx, indent=2))
    else:
        print(ctx["log_dir_name"])


if __name__ == "__main__":
    main()
