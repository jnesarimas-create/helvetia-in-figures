// Helvetia in Figures — Energy & climate view: the 2025 electricity balance
// and the greenhouse-gas inventory. The electricity mix can be read in
// shares or in terawatt-hours, with one toggle.

import { ELECTRICITY, GHG, GHG_SERIES, GHG_SECTORS } from '../data/energy.js';
import { donutChart, columnChart, barChart } from '../charts/bars.js';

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
    ${statTile('40.1 Mt', 'Greenhouse gases', 'CO₂e · 2024 · FOEN · −27.3% vs 1990')}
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
    <p>The revised CO₂ Act commits Switzerland to cut greenhouse-gas emissions to 50% below 1990 levels by 2030 — 26.6 million tonnes, against 40.1 in 2024. The Climate and Innovation Act, approved by 59.1% of voters in June 2023 and in force since 1 January 2025, writes the 2050 net-zero target into law.</p>
    ${sourceNote('Federal Office for the Environment (FOEN); SFOE')}
  </section>`;
}

function renderMix(unit) {
  const grid = document.getElementById('mix-grid');
  if (!grid) return;
  grid.innerHTML = `
    <section class="card"><h2>Electricity mix, 2025</h2>
      <div class="seg" role="group" aria-label="Mix units">
        <button data-unit="pct" class="${unit === 'pct' ? 'active' : ''}">Share %</button>
        <button data-unit="twh" class="${unit === 'twh' ? 'active' : ''}">TWh</button>
      </div>
      ${donutChart(ELECTRICITY.mix2025.map((m) => ({ label: m.label, value: m.value, color: m.color, twh: m.twh })), { center: '67.5', centerLabel: 'TWh generated 2025', unit })}
      <p class="note">Generation fell 16.7% after the record 2024 — a dry year for hydropower (48.3 → 37.5 TWh). Solar kept growing to 11.8% of generation. Low-carbon: 95.6% in 2024, 94.7% in 2025.</p>
      ${sourceNote('Swiss Federal Office of Energy (SFOE), electricity balance 2025')}
    </section>
    <section class="card"><h2>Greenhouse gases by sector, 2024</h2>
      ${barChart(GHG_SECTORS.map((s) => ({ label: s.label, value: s.value, valueLabel: s.value.toFixed(1) + ' Mt', color: s.color })), { labelWidth: 190, rowHeight: 36 })}
      <p class="note">Total 40.1 Mt CO₂e in 2024, excluding land use and international aviation &amp; shipping (5.5 Mt). Transport is the largest single source. FOEN's sector figures sum to 40.0 Mt; the 9.0 Mt Agriculture, waste &amp; other bar closes the 0.1 Mt rounding gap to the 40.1 Mt total.</p>
      ${sourceNote('Federal Office for the Environment (FOEN), greenhouse-gas inventory, April 2026')}
    </section>`;
}

export function wire() {
  // The unit toggle lives inside the Electricity mix card, which renderMix
  // re-renders on every toggle click — so the click is delegated to the
  // #mix-grid element itself (it survives re-renders) instead of binding
  // the buttons once. The active class comes from mixUnit at render time.
  const grid = document.getElementById('mix-grid');
  if (grid) {
    grid.addEventListener('click', (e) => {
      const b = e.target.closest('[data-unit]');
      if (!b) return;
      mixUnit = b.dataset.unit;
      renderMix(mixUnit);
    });
  }
  renderMix(mixUnit);
}
