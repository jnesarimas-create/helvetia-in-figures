// Helvetia in Figures — Economy & labour view: GDP, the two unemployment
// measures and their methods, jobs in October 2026, sectors and wages.

import { ECONOMY, JOBS_2026, UNEMPLOYMENT_MEASURES, UNEMPLOYMENT_BENCHMARK } from '../data/economy.js';
import { columnChart, donutChart, barChart } from '../charts/bars.js';
import { fmt, fmtChf } from '../format.js';

function sourceNote(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function statTile(value, label, sub) {
  return `<div class="tile"><div class="tile-value">${value}</div><div class="tile-label">${label}</div><div class="tile-sub">${sub}</div></div>`;
}

export function render() {
  return `
  <h1>Economy &amp; labour</h1>
  <p class="lede">The world's 20th-largest economy, with the highest GDP per person among large economies — built on pharmaceuticals, precision engineering and financial services.</p>
  <div class="tiles">
    ${statTile('CHF 805bn', 'GDP, nominal', '2024 · FSO · +1.5% real growth')}
    ${statTile('CHF 88,900', 'GDP per person', '2024 · FSO')}
    ${statTile('+1.5%', 'Real GDP growth', '2024 · OECD / SECO · 2026 forecast +1.7%')}
    ${statTile('3.0%', 'Registered unemployment', 'Oct 2026 · SECO · jobless +4.3% YoY')}
  </div>
  <div class="grid-2">
    <section class="card"><h2>Real GDP, billion CHF</h2>
      ${columnChart(ECONOMY.gdpSeries.map((p) => ({ year: p.year, value: p.chf, label: String(p.chf) })))}
      ${sourceNote('FSO/BFS, national accounts')}
    </section>
    <section class="card"><h2>Economy by sector, 2022</h2>
      ${donutChart(ECONOMY.sectors.map((s, i) => ({ label: s.name, value: s.share, color: ['#1c3d5a', '#d52b1e', '#266d7a'][i] })), { center: 'CHF 742bn', centerLabel: 'real GDP 2024' })}
      ${sourceNote('FSO, national accounts 2022')}
    </section>
  </div>
  <div class="grid-2">
    <section class="card"><h2>Jobs in October 2026</h2>
      <dl class="facts">
        <div><dt>Registered unemployed</dt><dd>${fmt(JOBS_2026.unemployed)} people</dd></div>
        <div><dt>Unemployment rate</dt><dd>${JOBS_2026.rate}% (seasonally adjusted ${JOBS_2026.rateAdjusted}%)</dd></div>
        <div><dt>Change on a year ago</dt><dd>+${fmt(JOBS_2026.moreThanYearAgo)} (+4.3%)</dd></div>
        <div><dt>Registered job seekers</dt><dd>${fmt(JOBS_2026.jobSeekers)} (4.9% of labour force)</dd></div>
        <div><dt>Youth, 15–24</dt><dd>${JOBS_2026.youth}%</dd></div>
        <div><dt>Age 25–49</dt><dd>${JOBS_2026.age25to49}%</dd></div>
        <div><dt>Age 50–64</dt><dd>${JOBS_2026.age50to64}%</dd></div>
        <div><dt>French-speaking Switzerland + Ticino</dt><dd>${JOBS_2026.frenchSpeaking}%</dd></div>
        <div><dt>German-speaking Switzerland</dt><dd>${JOBS_2026.germanSpeaking}%</dd></div>
        <div><dt>Highest canton: Geneva</dt><dd>${JOBS_2026.geneva}%</dd></div>
      </dl>
      ${sourceNote('SECO, labour market situation in October 2026, 5 Nov 2026')}
    </section>
    <section class="card"><h2>Two unemployment rates — read them right</h2>
      <p><strong>SECO, ${UNEMPLOYMENT_MEASURES.seco2024}% (2024 average).</strong> Counts people registered at a regional employment centre — ${fmt(UNEMPLOYMENT_MEASURES.secoPersons2024)} on average in 2024.</p>
      <p><strong>ILO, ${UNEMPLOYMENT_MEASURES.ilo2024}% (2024).</strong> Counts everyone without work who is available and looking, whether registered or not. That is why it runs higher. In the third quarter of 2026 it stood at 5.6%, against an EU average of 6.2% (FSO, 12 Nov 2026).</p>
      <p>Switzerland's registered rate is among the lowest in Europe, but the gap between the two measures matters: in October 2026 the SECO rate held at 3.0% while 230,001 people were registered as job seekers — 4.9% of the labour force.</p>
      ${sourceNote('SECO; FSO, Swiss Labour Force Survey')}
    </section>
  </div>
  <div class="grid-2">
    <section class="card"><h2>Unemployment: two measures, and Europe</h2>
      <div class="seg" role="group" aria-label="Benchmark">
        <button data-bench="swiss" class="active">Switzerland</button>
        <button data-bench="europe">Europe</button>
      </div>
      <div id="benchmark-chart"></div>
      <p class="note" id="benchmark-note"></p>
      ${sourceNote('FSO, Swiss Labour Force Survey Q3 2026; SECO, Oct 2026; Eurostat')}
    </section>
    <section class="card"><h2>What the figures mean</h2>
      <p>Real GDP per person grew only half as fast as total GDP since 2000, because the population grew too. Inflation stayed low: consumer prices rose 1.1% in 2024, after 2.1% in 2023 — then climbed to 1.5% by October 2026, the highest since December 2023, driven by petroleum products 40% dearer than a year earlier. SECO's Expert Group expects real growth of 1.7% in 2026 (forecast, September 2026).</p>
      <p>The median gross monthly wage was ${fmtChf(ECONOMY.medianWageChf)} in 2024, and 67.1% of residents were in the labour force in 2024.</p>
      ${sourceNote('FSO; OECD Economic Outlook; SECO')}
    </section>
  </div>`;
}

let benchMode = 'swiss';

function drawBench() {
  const el = document.getElementById('benchmark-chart');
  const note = document.getElementById('benchmark-note');
  if (!el) return;
  const rows = UNEMPLOYMENT_BENCHMARK[benchMode];
  el.innerHTML = barChart(rows.map((r) => ({
    label: r.label,
    value: r.value,
    valueLabel: r.value.toFixed(1) + '%',
    color: r.label.indexOf('Switzerland') === 0 || r.label === 'SECO registered' ? '#d52b1e' : '#1c3d5a',
  })), { labelWidth: 180 });
  if (note) note.textContent = benchMode === 'swiss'
    ? 'Three counts of the same labour market: registered at an employment centre (SECO, Oct 2026), registered job seekers (SECO, Oct 2026), and everyone without work who is available and looking (ILO, Q3 2026).'
    : 'ILO definition, Q3 2026. Switzerland sits below the EU average, but the gap is narrowing — the EU was 6.0% a year earlier.';
}

export function wire() {
  document.querySelectorAll('[data-bench]').forEach((b) => {
    b.addEventListener('click', () => {
      benchMode = b.dataset.bench;
      document.querySelectorAll('[data-bench]').forEach((x) => x.classList.toggle('active', x === b));
      drawBench();
    });
  });
  drawBench();
}
