// Helvetia in Figures — Energy & climate view: the 2025 electricity balance
// and the greenhouse-gas inventory. The electricity mix can be read in
// shares or in terawatt-hours, with one toggle.

import { ELECTRICITY, GHG, GHG_SERIES } from '../data/energy.js';
import { donutChart, columnChart, stackedMixBars } from '../charts/bars.js';

function sourceNote(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function statTile(value, label, sub) {
  return `<div class="tile"><div class="tile-value">${value}</div><div class="tile-label">${label}</div><div class="tile-sub">${sub}</div></div>`;
}

let mixUnit = 'pct';

export function render() {
  return `
  <h1>Energy &amp; climate</h1>
  <p class="lede">Swiss electricity is overwhelmingly low-carbon — mostly Alpine hydropower — and the country has written net zero by 2050 into law. The harder problem is heat and transport, where fossil fuels still dominate.</p>
  <div class="tiles">
    ${statTile('67.5 TWh', 'Electricity generated', '2025 · SFOE · −16.7% vs 2024')}
    ${statTile('55.5%', 'From hydropower', '37.5 TWh · 2025 · SFOE')}
    ${statTile('94.7%', 'Low-carbon electricity', '2025 · SFOE')}
    ${statTile('43.0 Mt', 'Greenhouse gases', 'CO₂e · 2024 · FOEN · −19% vs 1990')}
  </div>
  <div class="seg" role="group" aria-label="Mix units">
    <button data-unit="pct" class="active">Share %</button>
    <button data-unit="twh">TWh</button>
  </div>
  <div class="grid-2" id="mix-grid"></div>
  <div class="grid-2">
    <section class="card"><h2>Greenhouse gases: 1990, 2024, 2030 target</h2>
      ${columnChart(GHG_SERIES.map((p) => ({ year: p.year, value: p.value, label: p.label })))}
      <p class="note">Million tonnes of CO₂-equivalent, excluding land use. The 2030 target is the CO₂ Act's −50% versus 1990.</p>
      ${sourceNote('Federal Office for the Environment (FOEN), greenhouse-gas inventory, April 2026')}
    </section>
    <section class="card"><h2>Emissions in context</h2>
      <dl class="facts">
        <div><dt>Total greenhouse gases, 2024</dt><dd>${GHG.total2024} Mt CO₂e</dd></div>
        <div><dt>Change vs 1990</dt><dd>${GHG.changeVs1990}%</dd></div>
        <div><dt>2030 target</dt><dd>${GHG.target2030} Mt CO₂e (−50% vs 1990)</dd></div>
        <div><dt>Per person, 2024</dt><dd>${GHG.perCapita2024} t CO₂e</dd></div>
        <div><dt>CO₂ alone, 2024</dt><dd>${GHG.co2Only2024} Mt</dd></div>
        <div><dt>Electricity consumed, 2025</dt><dd>${ELECTRICITY.consumption2025} TWh (+0.8%)</dd></div>
      </dl>
      <p class="note">Electricity is nearly solved; the remaining emissions sit in buildings, transport and imported goods.</p>
      ${sourceNote('FOEN; SFOE; World Bank')}
    </section>
  </div>
  <section class="card"><h2>The 2030 and 2050 goals</h2>
    <p>The revised CO₂ Act commits Switzerland to cut greenhouse-gas emissions to 50% below 1990 levels by 2030 — 26.6 million tonnes, against 43.0 in 2024. The Climate and Innovation Act, approved by 59.1% of voters in June 2023 and in force since 1 January 2025, writes the 2050 net-zero target into law.</p>
    ${sourceNote('Federal Office for the Environment (FOEN); SFOE')}
  </section>`;
}

function renderMix(unit) {
  const grid = document.getElementById('mix-grid');
  if (!grid) return;
  grid.innerHTML = `
    <section class="card"><h2>Electricity mix, 2025</h2>
      ${donutChart(ELECTRICITY.mix2025.map((m) => ({ label: m.label, value: m.value, color: m.color, twh: m.twh })), { center: '67.5', centerLabel: 'TWh generated 2025', unit })}
      <p class="note">Generation fell 16.7% after the record 2024 — a dry year for hydropower (48.3 → 37.5 TWh). Solar kept growing to 11.8% of generation.</p>
      ${sourceNote('Swiss Federal Office of Energy (SFOE), electricity balance 2025')}
    </section>
    <section class="card"><h2>Electricity mix, 2024 vs 2025</h2>
      ${stackedMixBars([
        { year: 2025, parts: ELECTRICITY.mix2025 },
        { year: 2024, parts: ELECTRICITY.mix2024 },
      ], { unit })}
      <p class="note">Hydropower fell 48.3 → 37.5 TWh in the dry year; solar grew 6.0 → 8.0 TWh. Low-carbon: 95.6% in 2024, 94.7% in 2025.</p>
      ${sourceNote('Swiss Federal Office of Energy (SFOE), electricity balances 2024 and 2025')}
    </section>`;
}

export function wire() {
  document.querySelectorAll('[data-unit]').forEach((b) => {
    b.addEventListener('click', () => {
      mixUnit = b.dataset.unit;
      document.querySelectorAll('[data-unit]').forEach((x) => x.classList.toggle('active', x === b));
      renderMix(mixUnit);
    });
  });
  renderMix(mixUnit);
}
