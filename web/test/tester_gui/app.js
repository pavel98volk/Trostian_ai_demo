(() => {
  'use strict';

  const PALETTE = ['#4c9aff', '#2ecc71', '#f5b041', '#ff5c5c', '#c39bd3', '#48c9b0', '#eb984e', '#85c1e9'];
  const PERF_METRICS = [
    { key: 'gpuMs_med', label: 'GPU median (ms)', lowerBetter: true, unit: 'ms', digits: 2 },
    { key: 'gpuMs_p95', label: 'GPU p95 (ms)', lowerBetter: true, unit: 'ms', digits: 2 },
    { key: 'totalCpu_med', label: 'Total CPU med (ms)', lowerBetter: true, unit: 'ms', digits: 2 },
    { key: 'totalCpu_p95', label: 'Total CPU p95 (ms)', lowerBetter: true, unit: 'ms', digits: 2 },
    { key: 'renderCpu_med', label: 'Render CPU med (ms)', lowerBetter: true, unit: 'ms', digits: 2 },
    { key: 'skiers_med', label: 'Skiers CPU med (ms)', lowerBetter: true, unit: 'ms', digits: 2 },
    { key: 'lifts_med', label: 'Lifts CPU med (ms)', lowerBetter: true, unit: 'ms', digits: 2 },
    { key: 'impliedFps', label: 'Implied FPS', lowerBetter: false, unit: 'fps', digits: 1 },
    { key: 'calls', label: 'Draw calls', lowerBetter: true, unit: '', digits: 0 },
    { key: 'tris', label: 'Triangles', lowerBetter: true, unit: '', digits: 0 },
    { key: 'decid', label: 'Deciduous trees', lowerBetter: true, unit: '', digits: 0 },
  ];

  const state = {
    commits: [],
    selectedHashes: new Set(),
    runs: [],
    activeTab: 'overview',
    perfGpu: 'integrated',
    perfProfile: 'desktop',
    perfModes: new Set(['high']),
    perfPresets: new Set(['overview', 'center_slope', 'chairlift_mid', 'slope_closeup', 'map_mode']),
    perfMetric: 'gpuMs_med',
    diffBase: '',
    diffTarget: '',
    diffData: null,
    jobSince: 0,
    jobPollTimer: null,
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function sq(val) {
    if (val === true) return '<span class="sq sq-ok" title="pass">✓</span>';
    if (val === false) return '<span class="sq sq-bad" title="fail">✕</span>';
    return '<span class="sq sq-na" title="not run">—</span>';
  }

  function showTooltip(evt, html) {
    const tt = $('tooltip');
    tt.innerHTML = html;
    tt.classList.remove('hidden');
    const pad = 12;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    if (x + 280 > window.innerWidth) x = Math.max(8, evt.clientX - 290);
    if (y + 160 > window.innerHeight) y = Math.max(8, evt.clientY - 140);
    tt.style.left = `${x}px`;
    tt.style.top = `${y}px`;
  }

  function hideTooltip() {
    $('tooltip').classList.add('hidden');
  }

  function formatVal(v, digits = 2, unit = '') {
    if (v === null || v === undefined || Number.isNaN(v)) return '—';
    const num = Number(v);
    const s = digits === 0 ? Math.round(num).toLocaleString() : num.toFixed(digits);
    return unit ? `${s} ${unit}` : s;
  }

  function deltaBadge(base, curr, lowerBetter = true, threshPct = 5.0) {
    if (base === null || base === undefined || curr === null || curr === undefined || base === 0) return '';
    const pct = ((curr - base) / base) * 100;
    if (Math.abs(pct) < 0.5) return '';
    const sign = pct > 0 ? '+' : '';
    let cls = 'delta-flat';
    if (Math.abs(pct) >= threshPct) {
      const improved = lowerBetter ? pct < 0 : pct > 0;
      cls = improved ? 'delta-good' : 'delta-bad';
    }
    return `<span class="delta ${cls}">${sign}${pct.toFixed(1)}%</span>`;
  }

  async function apiGet(url) {
    const r = await fetch(url);
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || `HTTP ${r.status}`);
    return data;
  }

  async function apiPost(url, body) {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || `HTTP ${r.status}`);
    return data;
  }

  async function loadCommitsAndRuns({ keepSelection = false } = {}) {
    const data = await apiGet('/api/commits?limit=60');
    state.commits = data.commits || [];

    if (!keepSelection && state.selectedHashes.size === 0) {
      const logged = state.commits.filter((c) => c.log_dir).map((c) => c.hash);
      if (logged.length > 0) logged.forEach((h) => state.selectedHashes.add(h));
      else state.commits.slice(0, 5).forEach((c) => state.selectedHashes.add(c.hash));
    }

    populateRangeSelects();
    renderCommitList();
    await loadSelectedRuns();
  }

  function populateRangeSelects() {
    const fromEl = $('range-from');
    const toEl = $('range-to');
    const opts = state.commits.map((c) => `<option value="${esc(c.hash)}">${esc(c.hash)} (${esc(c.date)})</option>`).join('');
    fromEl.innerHTML = opts;
    toEl.innerHTML = opts;
    if (state.commits.length >= 2) {
      toEl.selectedIndex = 0;
      fromEl.selectedIndex = Math.min(9, state.commits.length - 1);
    }
  }

  function badgeHtml(label, logged, ok) {
    if (!logged) return `<span class="badge">${label}</span>`;
    return `<span class="badge ${ok === false ? 'bad' : 'ok'}">${label}</span>`;
  }

  function renderCommitList() {
    const q = $('commit-filter').value.trim().toLowerCase();
    const listEl = $('commit-list');
    const filtered = state.commits.filter(
      (c) => !q || c.hash.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q) || c.date.includes(q)
    );
    $('selected-count').textContent = `${state.selectedHashes.size} selected`;

    listEl.innerHTML = filtered
      .map((c) => {
        const sel = state.selectedHashes.has(c.hash);
        return `
          <label class="commit-item ${sel ? 'selected' : ''}" data-hash="${esc(c.hash)}">
            <input type="checkbox" ${sel ? 'checked' : ''} />
            <div style="min-width:0">
              <div class="commit-top">
                <span class="hash">${esc(c.hash)}</span>
                <span class="cdate">${esc(c.date)}</span>
                <span class="badges">
                  ${badgeHtml('V', c.logged.validation, c.ok.validation)}
                  ${badgeHtml('H', c.logged.health, c.ok.health)}
                  ${badgeHtml('Pi', c.logged.perf_integrated, c.ok.perf_integrated)}
                  ${badgeHtml('Pd', c.logged.perf_discrete, c.ok.perf_discrete)}
                </span>
              </div>
              <div class="csubj" title="${esc(c.subject)}">${esc(c.subject)}</div>
            </div>
          </label>`;
      })
      .join('');

    listEl.querySelectorAll('.commit-item input').forEach((chk) => {
      chk.addEventListener('change', async (e) => {
        const item = e.target.closest('.commit-item');
        const h = item.dataset.hash;
        if (e.target.checked) state.selectedHashes.add(h);
        else state.selectedHashes.delete(h);
        item.classList.toggle('selected', e.target.checked);
        $('selected-count').textContent = `${state.selectedHashes.size} selected`;
        await loadSelectedRuns();
      });
    });
  }

  async function loadSelectedRuns() {
    const ids = state.commits
      .filter((c) => state.selectedHashes.has(c.hash) && c.log_dir)
      .map((c) => c.log_dir);
    if (ids.length === 0) {
      state.runs = [];
      renderActiveTab();
      return;
    }
    const data = await apiGet(`/api/runs?ids=${encodeURIComponent(ids.join(','))}`);
    state.runs = data.runs || [];
    renderActiveTab();
  }

  function renderLineChart(container, { title, unit = '', digits = 2, runs, series, lowerIsBetter = true }) {
    const W = 680;
    const H = 225;
    const m = { top: 20, right: 22, bottom: 48, left: 56 };
    const pw = W - m.left - m.right;
    const ph = H - m.top - m.bottom;

    const activeSeries = series.filter((s) => s.values.some((v) => v !== null && v !== undefined && Number.isFinite(v)));
    if (activeSeries.length === 0 || runs.length === 0) {
      container.innerHTML = `<div class="card"><h3>${esc(title)}</h3><div class="muted tiny">No data in selected commits.</div></div>`;
      return;
    }

    const allVals = activeSeries.flatMap((s) => s.values.filter((v) => Number.isFinite(v)));
    let yMin = Math.min(...allVals);
    let yMax = Math.max(...allVals);
    if (yMin === yMax) {
      const pad = Math.max(1, Math.abs(yMin) * 0.15);
      yMin -= pad;
      yMax += pad;
    } else {
      const pad = (yMax - yMin) * 0.12;
      yMin = yMin >= 0 ? Math.max(0, yMin - pad) : yMin - pad;
      yMax += pad;
    }

    const xOf = (i) => (runs.length === 1 ? m.left + pw / 2 : m.left + (i / (runs.length - 1)) * pw);
    const yOf = (v) => m.top + ph - ((v - yMin) / (yMax - yMin)) * ph;

    let grid = '';
    for (let t = 0; t <= 4; t++) {
      const val = yMin + (t / 4) * (yMax - yMin);
      const y = yOf(val);
      grid += `<line x1="${m.left}" y1="${y}" x2="${W - m.right}" y2="${y}" stroke="#2a3340" stroke-dasharray="3 3" />`;
      grid += `<text x="${m.left - 8}" y="${y + 4}" text-anchor="end" fill="#8b98a5" font-size="10">${esc(formatVal(val, digits))}</text>`;
    }

    let xLabels = '';
    runs.forEach((r, i) => {
      const x = xOf(i);
      const sha = r.summary?.commit || r.id;
      xLabels += `<text x="${x}" y="${H - 22}" text-anchor="middle" fill="#8b98a5" font-size="10" font-family="ui-monospace, monospace">${esc(sha)}</text>`;
      if (runs.length <= 10) {
        xLabels += `<text x="${x}" y="${H - 9}" text-anchor="middle" fill="#68737f" font-size="9">${esc(r.summary?.commit_date || '')}</text>`;
      }
    });

    let paths = '';
    activeSeries.forEach((s, si) => {
      const color = s.color || PALETTE[si % PALETTE.length];
      let d = '';
      let started = false;
      s.values.forEach((v, i) => {
        if (!Number.isFinite(v)) {
          started = false;
          return;
        }
        d += `${started ? 'L' : 'M'}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)} `;
        started = true;
      });
      if (d) paths += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2" />`;
      s.values.forEach((v, i) => {
        if (!Number.isFinite(v)) return;
        const base = s.values.find((x) => Number.isFinite(x));
        const pct = base && base !== 0 && i > 0 ? (((v - base) / base) * 100).toFixed(1) : null;
        paths += `<circle class="pt" cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="4.2" fill="${color}" stroke="#0f1318" stroke-width="1.5"
          data-si="${si}" data-ri="${i}" data-val="${v}" data-pct="${pct ?? ''}" />`;
      });
    });

    const legend = activeSeries
      .map((s, si) => `<span class="legend-item"><span class="legend-swatch" style="background:${s.color || PALETTE[si % PALETTE.length]}"></span>${esc(s.label)}</span>`)
      .join('');

    container.innerHTML = `
      <div class="card">
        <h3>${esc(title)}${unit ? ` <span class="muted tiny">(${esc(unit)})</span>` : ''}</h3>
        <div class="chart-box">
          <svg class="chart-svg" viewBox="0 0 ${W} ${H}">${grid}${xLabels}${paths}</svg>
          <div class="chart-legend">${legend}</div>
        </div>
      </div>`;

    container.querySelectorAll('.pt').forEach((pt) => {
      pt.addEventListener('mousemove', (e) => {
        const si = Number(pt.dataset.si);
        const ri = Number(pt.dataset.ri);
        const s = activeSeries[si];
        const r = runs[ri];
        const v = Number(pt.dataset.val);
        const pct = pt.dataset.pct;
        const pctHtml = pct ? ` (${Number(pct) > 0 ? '+' : ''}${pct}% vs first)` : '';
        const metaNote = typeof s.noteFor === 'function' ? s.noteFor(r) : '';
        const noteHtml = metaNote ? `<div class="muted tiny">${esc(metaNote)}</div>` : '';
        showTooltip(
          e,
          `<div class="tt-title">${esc(r.summary?.commit || r.id)} · ${esc(s.label)}</div>
           <div class="tt-subj">${esc(r.subject || r.summary?.commit_date || '')}</div>
           <div><b>${esc(formatVal(v, digits, unit))}</b>${esc(pctHtml)}</div>${noteHtml}`
        );
      });
      pt.addEventListener('mouseleave', hideTooltip);
    });
  }

  function renderOverviewTab() {
    const pane = $('tab-overview');
    if (state.runs.length === 0) {
      pane.innerHTML = '<div class="empty">Select logged commits on the left, or run tests to generate logs.</div>';
      return;
    }

    const rows = state.runs
      .map((r) => {
        const s = r.summary?.suites || {};
        const vOk = r.validation ? Boolean(r.validation.ok) : null;
        const eqOk = r.validation?.checks?.equilibrium ? Boolean(r.validation.checks.equilibrium.ok) : null;
        const hOk = r.health ? Boolean(s.health?.ok ?? true) : null;
        const pi = r.performance?.integrated;
        const pd = r.performance?.discrete;
        const piOk = pi?.meta ? Boolean(pi.meta.ok) : null;
        const pdOk = pd?.meta ? Boolean(pd.meta.ok) : null;
        const gpuVer = pi?.meta ? Boolean(pi.meta.gpu?.verified) : pd?.meta ? Boolean(pd.meta.gpu?.verified) : null;
        const srcLoc = r.health?.totals?.src_loc;
        const distKb = r.health?.dist?.total_kb;
        const hiClose = (pi?.rows || []).find((row) => row.profile === 'desktop' && row.mode === 'high' && row.preset === 'slope_closeup');

        return `<tr>
          <td><span class="hash">${esc(r.summary?.commit || r.id)}</span></td>
          <td class="cdate">${esc(r.summary?.commit_date || '')}</td>
          <td title="${esc(r.subject)}">${esc((r.subject || '').slice(0, 48))}</td>
          <td class="center">${sq(vOk)}</td>
          <td class="center">${sq(eqOk)}</td>
          <td class="center">${sq(hOk)}</td>
          <td class="center">${sq(piOk)}</td>
          <td class="center">${sq(pdOk)}</td>
          <td class="center">${sq(gpuVer)}</td>
          <td class="num">${srcLoc != null ? Number(srcLoc).toLocaleString() : '—'}</td>
          <td class="num">${distKb != null ? `${Number(distKb).toFixed(1)}` : '—'}</td>
          <td class="num">${hiClose ? `${Number(hiClose.gpuMs_med).toFixed(2)} ms` : '—'}</td>
        </tr>`;
      })
      .join('');

    pane.innerHTML = `
      <div class="card">
        <h3>Selected Commits Matrix</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Commit</th><th>Date</th><th>Subject</th>
                <th class="center">Validation</th><th class="center">Equilibrium</th><th class="center">Health</th>
                <th class="center">Perf (iGPU)</th><th class="center">Perf (dGPU)</th><th class="center">GPU Verified</th>
                <th class="num">src LOC</th><th class="num">dist KB</th><th class="num">high/closeup GPU</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderValidationTab() {
    const pane = $('tab-validation');
    const runs = state.runs.filter((r) => r.validation);
    if (runs.length === 0) {
      pane.innerHTML = '<div class="empty">No validation logs in selected commits.</div>';
      return;
    }

    const rows = runs
      .map((r) => {
        const ch = r.validation.checks || {};
        const errs = Object.entries(ch)
          .filter(([, c]) => c && c.ok === false && Array.isArray(c.errors))
          .map(([k, c]) => `<li><b>${esc(k)}</b>: ${esc(c.errors.join(' | '))}</li>`)
          .join('');
        return `<tr>
          <td><span class="hash">${esc(r.summary?.commit || r.id)}</span></td>
          <td class="cdate">${esc(r.summary?.commit_date || '')}</td>
          <td class="center">${sq(ch.configs?.ok ?? null)}</td>
          <td class="center">${sq(ch.schemas?.ok ?? null)}</td>
          <td class="center">${sq(ch.equilibrium ? ch.equilibrium.ok : null)}</td>
          <td>${esc(ch.configs?.summary || '—')}${errs ? `<ul class="err-list">${errs}</ul>` : ''}</td>
        </tr>`;
      })
      .join('');

    pane.innerHTML = `
      <div class="card">
        <h3>Validation Checks</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Commit</th><th>Date</th><th class="center">Configs</th><th class="center">Schemas</th><th class="center">Equilibrium</th><th>Summary / Errors</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
      <div class="charts-grid">
        <div id="val-chart-sectors"></div>
        <div id="val-chart-lifts"></div>
      </div>`;

    const eqRuns = runs.filter((r) => r.validation.equilibrium?.sectors);
    if (eqRuns.length > 0) {
      renderLineChart($('val-chart-sectors'), {
        title: 'Equilibrium Sector Split',
        unit: '%',
        digits: 1,
        runs: eqRuns,
        series: [
          { label: 'Center %', values: eqRuns.map((r) => r.validation.equilibrium.sectors.center_pct) },
          { label: 'North %', values: eqRuns.map((r) => r.validation.equilibrium.sectors.north_pct) },
          { label: 'West %', values: eqRuns.map((r) => r.validation.equilibrium.sectors.west_pct) },
        ],
      });

      const liftRuns = runs.filter((r) => Array.isArray(r.validation.equilibrium_lifts) && r.validation.equilibrium_lifts.length > 0);
      if (liftRuns.length > 0) {
        const liftIds = [...new Set(liftRuns.flatMap((r) => r.validation.equilibrium_lifts.filter((l) => l.kind === 'main').map((l) => l.lift_id)))];
        renderLineChart($('val-chart-lifts'), {
          title: 'Main Lift Utilization',
          unit: '%',
          digits: 1,
          runs: liftRuns,
          series: liftIds.map((lid) => ({
            label: `L${lid}`,
            values: liftRuns.map((r) => {
              const row = (r.validation.equilibrium_lifts || []).find((l) => l.lift_id === lid);
              return row ? row.utilization_pct : null;
            }),
          })),
        });
      }
    }
  }

  function renderHealthTab() {
    const pane = $('tab-health');
    const runs = state.runs.filter((r) => r.health);
    if (runs.length === 0) {
      pane.innerHTML = '<div class="empty">No health logs in selected commits.</div>';
      return;
    }

    if (!state.diffBase || !runs.some((r) => r.id === state.diffBase)) state.diffBase = runs[0].id;
    if (!state.diffTarget || !runs.some((r) => r.id === state.diffTarget)) state.diffTarget = runs[runs.length - 1].id;

    const opts = runs.map((r) => `<option value="${esc(r.id)}">${esc(r.summary?.commit || r.id)} (${esc(r.summary?.commit_date || '')})</option>`).join('');
    pane.innerHTML = `
      <div class="charts-grid">
        <div id="health-chart-loc"></div>
        <div id="health-chart-dist"></div>
        <div id="health-chart-assets"></div>
        <div id="health-chart-files"></div>
      </div>
      <div class="card">
        <div class="panel-head" style="margin-bottom:10px">
          <h3 style="margin:0">File Inventory Diff (health/files.csv)</h3>
          <div class="ctrl-group">
            <span>Base</span><select id="diff-base">${opts}</select>
            <span>Target</span><select id="diff-target">${opts}</select>
            <button id="btn-run-diff" class="btn btn-sm">Compare</button>
          </div>
        </div>
        <div id="health-diff-body" class="table-wrap muted tiny">Select two different commits and click Compare.</div>
      </div>`;

    $('diff-base').value = state.diffBase;
    $('diff-target').value = state.diffTarget;
    $('btn-run-diff').addEventListener('click', async () => {
      state.diffBase = $('diff-base').value;
      state.diffTarget = $('diff-target').value;
      if (state.diffBase === state.diffTarget) {
        $('health-diff-body').innerHTML = '<span class="muted">Pick two different commits to diff.</span>';
        return;
      }
      const diff = await apiGet(`/api/health-diff?base=${encodeURIComponent(state.diffBase)}&target=${encodeURIComponent(state.diffTarget)}&threshold_kb=0.5`);
      const rows = [
        ...diff.changed.map((c) => `<tr><td>~ ${esc(c.path)}</td><td class="num">${c.delta_kb >= 0 ? '+' : ''}${c.delta_kb} KB</td><td class="num">${c.delta_loc != null ? `${c.delta_loc >= 0 ? '+' : ''}${c.delta_loc} LOC` : '—'}</td></tr>`),
        ...diff.added.map((a) => `<tr><td style="color:var(--ok)">+ ${esc(a.path)}</td><td class="num">${a.kb} KB</td><td class="num">${a.loc ?? '—'}</td></tr>`),
        ...diff.removed.map((r) => `<tr><td style="color:var(--bad)">- ${esc(r.path)}</td><td class="num">-${r.kb} KB</td><td class="num">${r.loc ?? '—'}</td></tr>`),
      ];
      $('health-diff-body').innerHTML = rows.length
        ? `<table><thead><tr><th>Path</th><th class="num">Δ KB</th><th class="num">Δ LOC</th></tr></thead><tbody>${rows.join('')}</tbody></table>`
        : '<span class="muted">No file changes above 0.5 KB.</span>';
    });

    renderLineChart($('health-chart-loc'), {
      title: 'src/ LOC',
      unit: 'LOC',
      digits: 0,
      runs,
      series: [{ label: 'src_loc', values: runs.map((r) => r.health.totals?.src_loc ?? null) }],
    });
    renderLineChart($('health-chart-dist'), {
      title: 'Production Bundle Size (dist/)',
      unit: 'KB',
      digits: 1,
      runs,
      series: [{ label: 'dist total_kb', values: runs.map((r) => r.health.dist?.total_kb ?? null) }],
    });
    renderLineChart($('health-chart-assets'), {
      title: 'public/assets Size',
      unit: 'KB',
      digits: 1,
      runs,
      series: [{ label: 'public/assets kb', values: runs.map((r) => r.health.sections?.['public/assets']?.kb ?? null) }],
    });
    renderLineChart($('health-chart-files'), {
      title: 'File Counts',
      unit: 'files',
      digits: 0,
      runs,
      series: [
        { label: 'src files', values: runs.map((r) => r.health.totals?.src_files ?? null) },
        { label: 'non-dist files', values: runs.map((r) => r.health.totals?.files ?? null) },
      ],
    });
  }

  function renderPerformanceTab() {
    const pane = $('tab-performance');
    const runs = state.runs.filter((r) => r.performance?.[state.perfGpu]?.rows?.length);
    const allPresets = [...new Set(runs.flatMap((r) => r.performance[state.perfGpu].rows.map((row) => row.preset)))];
    const presetsToUse = allPresets.length > 0 ? allPresets : ['overview', 'center_slope', 'chairlift_mid', 'slope_closeup', 'map_mode'];

    const metricObj = PERF_METRICS.find((m) => m.key === state.perfMetric) || PERF_METRICS[0];
    const modePills = ['low', 'mid', 'high']
      .map((m) => `<button class="pill-toggle ${state.perfModes.has(m) ? 'active' : ''}" data-mode="${m}">${m}</button>`)
      .join('');
    const presetPills = presetsToUse
      .map((p) => `<button class="pill-toggle ${state.perfPresets.has(p) ? 'active' : ''}" data-preset="${esc(p)}">${esc(p)}</button>`)
      .join('');
    const metricOpts = PERF_METRICS.map((m) => `<option value="${m.key}" ${m.key === state.perfMetric ? 'selected' : ''}>${esc(m.label)}</option>`).join('');

    pane.innerHTML = `
      <div class="controls-bar">
        <div class="ctrl-group"><span>GPU</span>
          <select id="perf-gpu-sel">
            <option value="integrated" ${state.perfGpu === 'integrated' ? 'selected' : ''}>integrated</option>
            <option value="discrete" ${state.perfGpu === 'discrete' ? 'selected' : ''}>discrete</option>
          </select>
        </div>
        <div class="ctrl-group"><span>Profile</span>
          <select id="perf-prof-sel">
            <option value="desktop" ${state.perfProfile === 'desktop' ? 'selected' : ''}>desktop</option>
            <option value="mobile" ${state.perfProfile === 'mobile' ? 'selected' : ''}>mobile</option>
          </select>
        </div>
        <div class="ctrl-group"><span>Metric</span><select id="perf-metric-sel">${metricOpts}</select></div>
        <div class="ctrl-group"><span>Modes</span>${modePills}</div>
        <div class="ctrl-group"><span>Presets</span>${presetPills}</div>
      </div>
      <div id="perf-chart"></div>
      <div id="perf-table-card" class="card"></div>`;

    $('perf-gpu-sel').addEventListener('change', (e) => { state.perfGpu = e.target.value; renderPerformanceTab(); });
    $('perf-prof-sel').addEventListener('change', (e) => { state.perfProfile = e.target.value; renderPerformanceTab(); });
    $('perf-metric-sel').addEventListener('change', (e) => { state.perfMetric = e.target.value; renderPerformanceTab(); });
    pane.querySelectorAll('[data-mode]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const m = btn.dataset.mode;
        if (state.perfModes.has(m) && state.perfModes.size > 1) state.perfModes.delete(m);
        else state.perfModes.add(m);
        renderPerformanceTab();
      })
    );
    pane.querySelectorAll('[data-preset]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (state.perfPresets.has(p) && state.perfPresets.size > 1) state.perfPresets.delete(p);
        else state.perfPresets.add(p);
        renderPerformanceTab();
      })
    );

    if (runs.length === 0) {
      $('perf-chart').innerHTML = `<div class="empty">No <b>${esc(state.perfGpu)}</b> performance logs in selected commits.</div>`;
      $('perf-table-card').classList.add('hidden');
      return;
    }

    const activeModes = ['low', 'mid', 'high'].filter((m) => state.perfModes.has(m));
    const activePresets = presetsToUse.filter((p) => state.perfPresets.has(p));
    const sampleTag = (r) => {
      const cfg = r.performance?.[state.perfGpu]?.meta?.config || {};
      if (cfg.sampleSeconds != null) {
        return cfg.avgSampledFrames ? `${cfg.sampleSeconds}s/scene (~${cfg.avgSampledFrames}f)` : `${cfg.sampleSeconds}s/scene`;
      }
      if (cfg.sampleFrames != null) return `${cfg.sampleFrames}f/scene`;
      return '';
    };
    const series = [];
    for (const mode of activeModes) {
      for (const preset of activePresets) {
        series.push({
          label: `${mode}/${preset}`,
          noteFor: sampleTag,
          values: runs.map((r) => {
            const row = r.performance[state.perfGpu].rows.find(
              (x) => x.profile === state.perfProfile && x.mode === mode && x.preset === preset
            );
            return row && row[metricObj.key] !== null && row[metricObj.key] !== undefined ? Number(row[metricObj.key]) : null;
          }),
        });
      }
    }

    renderLineChart($('perf-chart'), {
      title: `${metricObj.label} — ${state.perfGpu} (${state.perfProfile})`,
      unit: metricObj.unit,
      digits: metricObj.digits,
      runs,
      series,
      lowerIsBetter: metricObj.lowerBetter,
    });

    const headerCells = runs
      .map((r) => {
        const st = sampleTag(r);
        return `<th class="num">${esc(r.summary?.commit || r.id)}${st ? `<div class="muted tiny" style="font-weight:400">${esc(st)}</div>` : ''}</th>`;
      })
      .join('');
    const bodyRows = series
      .map((s) => {
        const firstVal = s.values.find((v) => Number.isFinite(v));
        const cells = s.values
          .map((v, i) => `<td class="num">${formatVal(v, metricObj.digits, '')}${i > 0 ? deltaBadge(firstVal, v, metricObj.lowerBetter) : ''}</td>`)
          .join('');
        return `<tr><td>${esc(s.label)}</td>${cells}</tr>`;
      })
      .join('');

    $('perf-table-card').innerHTML = `
      <h3>Regression Matrix — ${esc(metricObj.label)}</h3>
      <div class="table-wrap"><table><thead><tr><th>mode / preset</th>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>`;
  }

  function renderActiveTab() {
    if (state.activeTab === 'overview') renderOverviewTab();
    else if (state.activeTab === 'validation') renderValidationTab();
    else if (state.activeTab === 'health') renderHealthTab();
    else if (state.activeTab === 'performance') renderPerformanceTab();
  }

  async function pollJob() {
    try {
      const job = await apiGet(`/api/jobs/current?since=${state.jobSince}`);
      const pill = $('status-pill');
      pill.textContent = job.status;
      pill.className = `pill pill-${job.status}`;

      const running = job.status === 'running';
      $('btn-run').disabled = running;
      $('btn-cancel').classList.toggle('hidden', !running);

      const pct = job.total > 0 ? Math.round((job.completed / job.total) * 100) : 0;
      $('progress-bar').style.width = `${pct}%`;
      $('job-meta').textContent = job.total
        ? `${job.completed}/${job.total}${job.current_commit ? ` · running ${job.current_commit}` : ''}`
        : '';

      if (job.logs && job.logs.length > 0) {
        const logEl = $('job-log');
        logEl.textContent += (logEl.textContent ? '\n' : '') + job.logs.join('\n');
        logEl.scrollTop = logEl.scrollHeight;
        state.jobSince = job.next_since;
      }

      if (!running && state.jobPollTimer) {
        clearInterval(state.jobPollTimer);
        state.jobPollTimer = null;
        await loadCommitsAndRuns({ keepSelection: true });
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function startJob() {
    const commits = state.commits.filter((c) => state.selectedHashes.has(c.hash)).map((c) => c.hash);
    const suites = [];
    if ($('chk-val').checked) suites.push('validation');
    if ($('chk-eq').checked) suites.push('equilibrium');
    if ($('chk-health').checked) suites.push('health');
    if ($('chk-perf').checked) suites.push('performance');
    const modes = [...document.querySelectorAll('.opt-mode:checked')].map((el) => el.value);

    if (commits.length === 0 || suites.length === 0) {
      alert('Select at least one commit and one test suite.');
      return;
    }

    $('job-log').textContent = '';
    state.jobSince = 0;
    try {
      await apiPost('/api/jobs/run', {
        commits,
        suites,
        gpu: $('opt-gpu').value,
        modes: modes.length ? modes : ['low', 'mid', 'high'],
        profile: $('opt-profile').value,
        sampleSeconds: Number($('opt-sample-seconds').value) || 3,
        headless: $('opt-headless').checked,
        skipExisting: $('opt-skip-existing').checked,
      });
      await pollJob();
      if (!state.jobPollTimer) state.jobPollTimer = setInterval(pollJob, 1000);
    } catch (err) {
      alert(err.message);
    }
  }

  function wireEvents() {
    document.querySelectorAll('.tab').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.id === `tab-${state.activeTab}`));
        renderActiveTab();
      })
    );

    $('chk-perf').addEventListener('change', (e) => $('perf-options').classList.toggle('hidden', !e.target.checked));
    $('commit-filter').addEventListener('input', renderCommitList);
    $('btn-refresh').addEventListener('click', () => loadCommitsAndRuns({ keepSelection: true }));
    $('btn-run').addEventListener('click', startJob);
    $('btn-cancel').addEventListener('click', () => apiPost('/api/jobs/cancel', {}).catch((e) => alert(e.message)));

    $('btn-select-range').addEventListener('click', async () => {
      const f = $('range-from').value;
      const t = $('range-to').value;
      const i1 = state.commits.findIndex((c) => c.hash === f);
      const i2 = state.commits.findIndex((c) => c.hash === t);
      if (i1 < 0 || i2 < 0) return;
      const [lo, hi] = i1 <= i2 ? [i1, i2] : [i2, i1];
      state.selectedHashes.clear();
      for (let i = lo; i <= hi; i++) state.selectedHashes.add(state.commits[i].hash);
      renderCommitList();
      await loadSelectedRuns();
    });

    $('btn-sel-logged').addEventListener('click', async () => {
      state.selectedHashes.clear();
      state.commits.filter((c) => c.log_dir).forEach((c) => state.selectedHashes.add(c.hash));
      renderCommitList();
      await loadSelectedRuns();
    });
    $('btn-sel-5').addEventListener('click', async () => {
      state.selectedHashes.clear();
      state.commits.slice(0, 5).forEach((c) => state.selectedHashes.add(c.hash));
      renderCommitList();
      await loadSelectedRuns();
    });
    $('btn-sel-10').addEventListener('click', async () => {
      state.selectedHashes.clear();
      state.commits.slice(0, 10).forEach((c) => state.selectedHashes.add(c.hash));
      renderCommitList();
      await loadSelectedRuns();
    });
    $('btn-sel-clear').addEventListener('click', async () => {
      state.selectedHashes.clear();
      renderCommitList();
      await loadSelectedRuns();
    });
  }

  wireEvents();
  loadCommitsAndRuns().catch((err) => {
    $('tab-overview').innerHTML = `<div class="empty">Failed to load data: ${esc(err.message)}</div>`;
  });
})();
