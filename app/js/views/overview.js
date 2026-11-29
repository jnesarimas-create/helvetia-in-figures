// Helvetia in Figures — Overview view: headline figures, the 26-canton hex
// map with a live inspector, and the macro picture (growth vs inflation).

import { POPULATION, RELEASES } from '../data/overview.js';
import { MACRO } from '../data/economy.js';
import { CANTONS, density, growth5, share } from '../data/cantons.js';
import { dualLineChart } from '../charts/bars.js';
import { hexMapSvg, inspectorHtml } from '../charts/hexmap.js';
import { fmt } from '../format.js';

function sourceNote(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function statTile(value, label, sub) {
  return `<div class="tile"><div class="tile-value">${value}</div><div class="tile-label">${label}</div><div class="tile-sub">${sub}</div></div>`;
}

const METRICS = {
  pop: { label: 'Population', fn: (c) => c.pop2024, fmt: (v) => fmt(v) },
  density: { label: 'Density', fn: (c) => density(c), fmt: (v) => fmt(v) + ' / km²' },
  growth: { label: 'Growth 2020–2024', fn: (c) => growth5(c), fmt: (v) => '+' + v + '%' },
};

let metric = 'pop';
let selected = 'ZH';

export function render() {
  const releases = RELEASES.map((r) =>
    `<li><span class="rel-date">${r.date}</span><strong>${r.title}</strong> — ${r.detail} <em>(${r.source})</em></li>`).join('');
  return `
  <p class="kicker">Official Swiss releases · 2024–Oct 2026</p>
  <h1>Switzerland in numbers</h1>
  <p class="lede">The latest official figures, each with its source and year.</p>
  <div class="tiles">
    ${statTile('9,127,100', 'Permanent residents', '<span class="delta-up">+0.8% YoY</span> · 31 Dec 2025 · FSO')}
    ${statTile('3.0%', 'Registered unemployment', 'Oct 2026 · SECO · <span class="delta-down">jobless +4.3% YoY</span>')}
    ${statTile('+1.5%', 'Consumer prices, year on year', 'Oct 2026 · FSO · <span class="delta-down">up from +1.0% in Sep</span>')}
    ${statTile('CHF 805bn', 'GDP, nominal', '2024 · FSO · <span class="delta-up">+1.5% real growth</span>')}
  </div>
  <div class="grid-2">
    <section class="card">
      <h2>26 cantons, one map</h2>
      <div class="map-controls">
        <div class="seg" role="group" aria-label="Map measure">
          <button data-metric="pop" class="active">Population</button>
          <button data-metric="density">Density</button>
          <button data-metric="growth">Growth ’20–’24</button>
        </div>
        <div class="ramp-legend" aria-label="Colour scale: low to high"><span>Low</span><span class="ramp-bar"><i style="background:#e9e6dd"></i><i style="background:#b3c3d2"></i><i style="background:#1c3d5a"></i></span><span>High</span></div>
      </div>
      <div id="hexmap"></div>
      <div id="inspector"></div>
      ${sourceNote('Federal Statistical Office (FSO), official estimates at 31 Dec 2024')}
    </section>
    <section class="card"><h2>Growth vs inflation, 2019–2026</h2>
      ${dualLineChart(MACRO.gdp, MACRO.cpi, { height: 202, tintDip: true, callouts: [
        { series: 'a', index: 1, label: '−2.4%', dx: 8, dy: 5, anchor: 'start' },
        { series: 'a', index: 2, label: '+4.2%', dx: 0, dy: -11, anchor: 'middle' },
        { series: 'b', index: 3, label: '+2.8%', dx: 0, dy: -12, anchor: 'middle' },
      ] })}
      <dl class="facts">
        <div><dt><span class="dot" style="background:#1c3d5a"></span>Real GDP growth, 2025</dt><dd>+1.3%</dd></div>
        <div><dt><span class="dot" style="background:#1c3d5a"></span>Growth forecast, 2026</dt><dd>+1.7% (SECO Expert Group, Sep 2026)</dd></div>
        <div><dt><span class="dot" style="background:#d52b1e"></span>CPI, annual average 2025</dt><dd>+0.2%</dd></div>
        <div><dt><span class="dot" style="background:#d52b1e"></span>CPI, October 2026</dt><dd>+1.5% year on year</dd></div>
      </dl>
      <p class="note">Dashed: the 2026 growth figure is a forecast; the 2026 CPI point is the October rate, not an annual average.</p>
      ${sourceNote('FSO, national accounts and Consumer Price Index; SECO Expert Group')}
    </section>
  </div>
  <div class="grid-2">
    <section class="card"><h2>Latest releases</h2>
      <ul class="releases">${releases}</ul>
    </section>
    <section class="card"><h2>Explore the statistics</h2>
      <p><a href="#/demographics"><strong>Demographics</strong></a><br><span class="note">9.13 million people, the age turning point, four languages</span></p>
      <p><a href="#/economy"><strong>Economy &amp; labour</strong></a><br><span class="note">GDP, jobs, and the two unemployment measures</span></p>
      <p><a href="#/prices"><strong>Prices &amp; wages</strong></a><br><span class="note">Inflation at 1.5% and your own personal rate</span></p>
      <p><a href="#/energy"><strong>Energy &amp; climate</strong></a><br><span class="note">67.5 TWh of electricity, 40.1 Mt of greenhouse gases</span></p>
    </section>
  </div>`;
}

function drawMap() {
  const map = document.getElementById('hexmap');
  const insp = document.getElementById('inspector');
  if (!map || !insp) return;
  map.innerHTML = hexMapSvg(CANTONS, METRICS[metric].fn, selected);
  const c = CANTONS.find((x) => x.code === selected) || CANTONS[0];
  insp.innerHTML = inspectorHtml(c, density(c), growth5(c), share(c, POPULATION.total2024));
  map.querySelectorAll('.hex').forEach((g) => {
    g.addEventListener('click', () => { selected = g.dataset.code; drawMap(); });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selected = g.dataset.code; drawMap(); }
    });
  });
}

export function wire() {
  document.querySelectorAll('.seg [data-metric]').forEach((b) => {
    b.addEventListener('click', () => {
      metric = b.dataset.metric;
      document.querySelectorAll('.seg [data-metric]').forEach((x) => x.classList.toggle('active', x === b));
      drawMap();
    });
  });
  drawMap();
}
