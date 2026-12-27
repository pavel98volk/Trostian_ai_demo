# `web/test/` — AGENTS.md

Standardized deterministic test suite for the Mount Trostian web simulator.

> **Performance approval rule:** NEVER run `--performance` / `performance/run.mjs` without an explicit OK from the user first so they can close other apps for reproducible measurements. `run.py` enforces this via `--confirm-perf`.

## Usage (`./run.py` & `./compare.py`)

Run from `web/test/` or repo root:

```bash
# Config, asset schema, and optional equilibrium validation
python3 web/test/run.py --validation
python3 web/test/run.py --validation --equilibrium

# Codebase & dist payload health report
python3 web/test/run.py --health

# Run validation + health + unit (excludes performance)
python3 web/test/run.py --all

# Test an older commit in an isolated temporary git worktree
python3 web/test/run.py --health --commit <hash>

# Compare 2 or more runs (prints only meaningful deltas & regressions)
python3 web/test/compare.py <baseline_run> <target_run> [--gpu integrated|discrete]

# Live WebGL performance benchmark (ONLY after explicit user OK!)
python3 web/test/run.py --performance --confirm-perf --modes low,mid,high --gpu integrated
python3 web/test/run.py --performance --confirm-perf --modes low,mid,high --gpu discrete --commit <hash>
python3 web/test/run.py --performance --confirm-perf --gpu both --profile both
```

## Key Flags (`run.py`)

- `--validation` — runs `validation/run.py` (`validate-configs.mjs` + `validate-extra-schemas.mjs`).
- `--equilibrium` — adds `analyze_equilibrium.py` sanity checks (implies `--validation`).
- `--health` — runs `health/run.py` (`health.json` KPIs + `files.csv` full inventory).
- `--unit` — runs `node --test` on `unit/*.test.mjs` if any exist.
- `--performance` + `--confirm-perf` — runs `performance/run.mjs` (Playwright + visible Chromium).
- `--gpu integrated|discrete|both` — selects GPU via `switcherooctl list` env vars (verified against `UNMASKED_RENDERER_WEBGL`).
- `--modes low,mid,high` — graphics quality modes (`mid` maps to runtime `'normal'`).
- `--profile desktop|mobile|both` — viewport/mobile query preset (`1280x720` vs `390x844` + `?mobile=1`).
- `--sample-seconds <N>` — seconds sampled per camera preset (default `3.0`; `--warmup-seconds` default `1.0`). Auto-sizes the profiler ring buffer via `?perf_window=N` on current commits and falls back to 1.4 s merged chunks on older commits capped at 240 frames.
- `--headless` / `--channel chrome|chromium` — browser launch options.
- `--commit <hash>` — uses `prepare_env.py` to create a detached worktree under `web/test/.worktree/` (auto-removed in `finally`), leaving your working tree untouched.
- `--build` — runs `npm run build` before suites (auto-enabled for `--performance`).

## Logs & Output Layout (Hybrid JSON + CSV)

All outputs live under gitignored `web/test/logs/<run_id>/` (`<commit_date>_<short_hash>` with `--commit`, or `<YYYY-MM-DD>_<HH-MM-SS>` without `--commit`). Only subfolders for suites that actually ran are created:

```text
web/test/logs/<run_id>/
├── summary.json                  # Run index, commit, dirty (if applicable), suite statuses & artifact paths
├── validation/
│   ├── validation.json           # Pass/fail checks, exact error pointers, equilibrium sectors (if run)
│   └── equilibrium_lifts.csv     # Per-lift utilization/queue table (ONLY when --equilibrium ran)
├── health/
│   ├── health.json               # Compact totals, section KPIs, top-5 src/assets/dist (if built)
│   └── files.csv                 # Full inventory: path,section,kb,loc
└── performance/
    ├── <gpu>.json                # GPU metadata + verified flag, config, viewports, constant shadow props, errors
    └── <gpu>.csv                 # Self-describing flat table (1 header + preset rows for low-token LLM/script analysis)
```

## Regression GUI (`tester_gui/`)

Zero-dependency local Python web app to select commit ranges, launch `run.py`, and inspect red/green pass-fail matrices and SVG line charts across `web/test/logs/`:

```bash
python3 web/test/tester_gui/server.py              # opens http://127.0.0.1:8765
python3 web/test/tester_gui/server.py --port 9000 --no-browser
```

## Where to Add Tests

- **`validation/`** — JSON schemas in `validation/schemas/` (shared runtime schemas stay in `web/schemas/`), cross-file checks in `validate-configs.mjs` / `validate-extra-schemas.mjs`, and equilibrium checks in `analyze_equilibrium.py`. `validation/run.py` prints `success` when all pass.
- **`health/`** — extend `health/run.py` (split into sibling modules under `health/` once it grows large).
- **`performance/`** — update `CAMERA_PRESETS` or `PERF_CSV_COLS` in `performance/run.mjs`.
- **`unit/`** — add meaningful `*.test.mjs` files using `node:test` + `node:assert/strict` (currently intentionally empty).
