// Helvetia in Figures — Prices & wages view: the October 2026 inflation
// picture, a personal inflation calculator built on the FSO's own
// published rates, and the unemployment benchmark (SECO vs ILO, and Europe).

import { CPI, CPI_COMPONENTS, INFLATION_YOY, CALCULATOR, WAGES } from '../data/prices.js';
import { barChart, lineChart } from '../charts/bars.js';
import { fmtChf } from '../format.js';

function sourceNote(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function statTile(value, label, sub) {
  return `<div class="tile"><div class="tile-value">${value}</div><div class="tile-label">${label}</div><div class="tile-sub">${sub}</div></div>`;
}

function personalRate(importedShare) {
  const d = 100 - importedShare;
  return (d * CALCULATOR.domesticYoy + importedShare * CALCULATOR.importedYoy) / 100;
}

let wageMode = 'dist';

export function render() {
  return `
  <h1>Prices &amp; wages</h1>
  <p class="lede">Inflation reached 1.5% in October 2026, the highest since December 2023 — driven by petroleum products, 40% dearer than a year earlier. But the headline rate is an average: your own rate depends on what you buy.</p>
  <div class="tiles">
    ${statTile('101.7', 'Consumer Price Index', 'Dec 2025 = 100 · Oct 2026 · FSO')}
    ${statTile('+1.5%', 'Inflation, year on year', 'Oct 2026 · FSO · up from +1.0% in Sep')}
    ${statTile('+0.2%', 'Inflation, month on month', 'Oct 2026 · FSO')}
    ${statTile('+0.5%', 'Core inflation', 'Oct 2026 · Excl. fresh, energy, fuel · FSO')}
  </div>
  <div class="grid-2">
    <section class="card"><h2>Your personal inflation rate</h2>
      <p class="note">The FSO publishes year-on-year change for domestic products (+0.8%) and imported products (+3.7%). Your rate is the weighted average of the two.</p>
      <div class="calc-grid">
        <div class="calc">
          <div class="seg" role="group" aria-label="Household preset">
            ${CALCULATOR.presets.map((p, i) => `<button data-preset="${p.id}" class="${i === 0 ? 'active' : ''}">${p.label}</button>`).join('')}
          </div>
          <label>Monthly spending <output id="spend-out">CHF 4,200</output>
            <input id="spend" type="range" min="1000" max="12000" step="100" value="4200">
          </label>
          <label>Share spent on imported goods <output id="import-out">40%</output>
            <input id="import-share" type="range" min="0" max="60" step="1" value="40">
          </label>
          <p class="note" id="preset-note">Electronics, clothes, travel.</p>
        </div>
        <div class="calc-result">
          <div class="big" id="personal-rate">+2.0%</div>
          <div class="vs">your inflation over the last 12 months</div>
          <p class="vs">Official rate: +1.5% — your basket runs <strong id="vs-official">0.5 points higher</strong>.</p>
          <p class="vs">Extra cost vs a year ago: <strong id="annual-delta">CHF 988 / year</strong></p>
        </div>
      </div>
    </section>
    <section class="card"><h2>Verified Swiss gross wages</h2>
      <p class="note">The median gross monthly wage for a full-time job was <strong>${fmtChf(WAGES.medianMonthly)}</strong> in 2024 — up from CHF 6,788 in 2022. With consumer prices up 1.5% on the year, a wage that rose less than that bought less in October 2026 than a year earlier.</p>
      <div class="seg" role="group" aria-label="Wage view">
        <button data-wage="dist" class="active">Distribution</button>
        <button data-wage="regions">By region</button>
      </div>
      <div id="wage-chart"></div>
      <p class="note" id="wage-note"></p>
      ${sourceNote('FSO, Swiss Earnings Structure Survey 2024, first results, 25 Nov 2025')}
    </section>
  </div>
  <div class="grid-2">
    <section class="card"><h2>What got dearer — index, Oct 2026</h2>
      ${barChart(CPI_COMPONENTS.map((c) => ({ label: c.label, value: c.value, valueLabel: c.value.toFixed(1), color: c.label === 'Total index' ? '#d52b1e' : '#1c3d5a' })), { labelWidth: 170 })}
      <p class="note">Index points, December 2025 = 100. Petroleum products pulled the total up; food actually fell 0.2% on the year.</p>
      ${sourceNote('FSO, Consumer Price Index, 3 Nov 2026')}
    </section>
    <section class="card"><h2>Inflation, year on year</h2>
      ${lineChart(INFLATION_YOY.map((p) => ({ label: p.label, value: p.value, valueLabel: '+' + p.value.toFixed(1) + '%' })))}
      <p class="note">From 0.1% a year earlier to 1.5% — the largest one-month step of 2026 came in October, when the rate rose 0.5 points from September's 1.0%.</p>
      ${sourceNote('FSO, Consumer Price Index')}
    </section>
  </div>`;
}

function drawWages() {
  const el = document.getElementById('wage-chart');
  const note = document.getElementById('wage-note');
  if (!el) return;
  if (wageMode === 'dist') {
    el.innerHTML = barChart([
      { label: 'Lowest 10% below', value: WAGES.bottomDecile, valueLabel: fmtChf(WAGES.bottomDecile), color: '#1c3d5a' },
      { label: 'Median', value: WAGES.medianMonthly, valueLabel: fmtChf(WAGES.medianMonthly), color: '#d52b1e' },
      { label: 'Highest 10% above', value: WAGES.topDecile, valueLabel: fmtChf(WAGES.topDecile), color: '#1c3d5a' },
    ], { labelWidth: 170 });
    if (note) note.textContent = 'Gross monthly wage, full-time, 2024. Half of employees earn more than the median and half less; the lowest-paid tenth earn under CHF 4,635, the highest-paid tenth over CHF 12,526.';
  } else {
    el.innerHTML = barChart(WAGES.regions.map((r) => ({
      label: r.label, value: r.value, valueLabel: fmtChf(r.value), color: r.label === 'Zurich' ? '#d52b1e' : '#1c3d5a',
    })), { labelWidth: 190 });
    if (note) note.textContent = 'Median gross monthly wage by major region, 2024 — Zurich highest at CHF 7,502, Ticino lowest at CHF 5,708. A spread of CHF 1,794 a month between the highest and lowest region.';
  }
}

function updateCalc() {
  const spend = Number(document.getElementById('spend').value);
  const imp = Number(document.getElementById('import-share').value);
  const rate = personalRate(imp);
  const delta = spend * 12 * rate / 100;
  const diff = rate - CALCULATOR.officialYoy;
  document.getElementById('spend-out').textContent = 'CHF ' + spend.toLocaleString('en-US');
  document.getElementById('import-out').textContent = imp + '%';
  document.getElementById('personal-rate').textContent = '+' + rate.toFixed(1) + '%';
  const vs = document.getElementById('vs-official');
  vs.textContent = diff >= 0
    ? `${diff.toFixed(1)} points higher`
    : `${Math.abs(diff).toFixed(1)} points lower`;
  document.getElementById('annual-delta').textContent = 'CHF ' + Math.round(delta).toLocaleString('en-US') + ' / year';
}

export function wire() {
  document.querySelectorAll('[data-wage]').forEach((b) => {
    b.addEventListener('click', () => {
      wageMode = b.dataset.wage;
      document.querySelectorAll('[data-wage]').forEach((x) => x.classList.toggle('active', x === b));
      drawWages();
    });
  });
  drawWages();
  const spend = document.getElementById('spend');
  const imp = document.getElementById('import-share');
  if (!spend || !imp) return;
  spend.addEventListener('input', updateCalc);
  imp.addEventListener('input', updateCalc);
  document.querySelectorAll('[data-preset]').forEach((b) => {
    b.addEventListener('click', () => {
      const p = CALCULATOR.presets.find((x) => x.id === b.dataset.preset);
      if (!p) return;
      spend.value = p.spend;
      imp.value = p.imported;
      document.getElementById('preset-note').textContent = `${p.note}.`;
      document.querySelectorAll('[data-preset]').forEach((x) => x.classList.toggle('active', x === b));
      updateCalc();
    });
  });
  updateCalc();
}
