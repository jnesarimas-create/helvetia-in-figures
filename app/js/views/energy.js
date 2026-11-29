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
let ghgUnit = 'mt';

// Compact Climate Target Progress strip: one horizontal bar from the 1990
// baseline, filled to 2024, with the 2030 CO2 Act target ticked. All three
// values are the site's verified figures (1990: 55.2 Mt, 2024: 40.1 Mt,
// 2030 target: 27.6 Mt — the CO2 Act's -50% versus the 1990 baseline in
// the current FOEN inventory submission: 55.2 x 0.5 = 27.6 Mt, so the
// strip's arithmetic reconciles at a glance). The 2030 label sits ABOVE
// the bar and the 2024 label BELOW it: both middle-anchored, they would
// overlap (their centres are only ~123px apart); split across the bar
// they clear each other and the 1990 label with room to spare.
// Rev 2.7: the micro-heading is shortened to "Total vs 1990 baseline"
// and sits on its own tier — its right edge now ends ~75px left of the
// 2030 label instead of 6px away, and its baseline sits 15px above the
// label baseline (9 vs 24), so it never crowds 2030 horizontally. The
// labels, bar and 2024 line all shift 1px down inside the same 64-unit
// viewBox, so the card heights — and the identical 781px mix-card fold —
// do not move.
function targetStripSvg() {
  const w = 560, x0 = 8, x1 = 552, y = 36;
  const span = x1 - x0;
  const fillEnd = x0 + (GHG.total2024 / GHG.total1990) * span;
  const tickX = x0 + (GHG.target2030 / GHG.total1990) * span; // 27.6/55.2 = exactly 50.0%
  return `<svg viewBox="0 0 ${w} 64" width="100%" role="img" aria-label="Climate target progress: 1990 to 2030 target">`
    + `<text x="8" y="9" font-size="11" fill="#4e545c">Total vs 1990 baseline</text>`
    + `<text x="${x1}" y="24" font-size="12" font-weight="700" text-anchor="end" fill="#111315">1990 · 55.2 Mt</text>`
    + `<text x="${tickX.toFixed(1)}" y="24" font-size="12" font-weight="700" text-anchor="middle" fill="#d52b1e">2030 · 27.6 Mt (−50%)</text>`
    + `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#d6d3cb" stroke-width="8" stroke-linecap="round"/>`
    + `<line x1="${x0}" y1="${y}" x2="${fillEnd.toFixed(1)}" y2="${y}" stroke="#1c3d5a" stroke-width="8" stroke-linecap="round"/>`
    + `<line x1="${tickX.toFixed(1)}" y1="${y - 8}" x2="${tickX.toFixed(1)}" y2="${y + 8}" stroke="#d52b1e" stroke-width="2"/>`
    + `<text x="${fillEnd.toFixed(1)}" y="56" font-size="12" font-weight="700" text-anchor="middle" fill="#1c3d5a">2024 · 40.1 Mt (−27.3%)</text>`
    + `</svg>`;
}

export function render() {
  return `
  <h1>Energy &amp; climate</h1>
  <p class="lede">Swiss electricity is overwhelmingly low-carbon — mostly Alpine hydropower — and the country has written net zero by 2050 into law. The harder problem is heat and transport, where fossil fuels still dominate.</p>
  <div class="tiles">
    ${statTile('67.5 TWh', 'Electricity generated', '2025 · SFOE · <span class="delta-down">−16.7% vs 2024</span>')}
    ${statTile('55.5%', 'From hydropower', '37.5 TWh · 2025 · SFOE')}
    ${statTile('94.7%', 'Low-carbon electricity', '2025 · SFOE · 95.6% in 2024')}
    ${statTile('40.1 Mt', 'Greenhouse gases', 'CO₂e · 2024 · FOEN · <span class="delta-up">−27.3% vs 1990</span>')}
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
    <p>The revised CO₂ Act commits Switzerland to cut greenhouse-gas emissions to 50% below 1990 levels by 2030 — 27.6 million tonnes, against 40.1 in 2024. The Climate and Innovation Act, approved by 59.1% of voters in June 2023 and in force since 1 January 2025, writes the 2050 net-zero target into law.</p>
    ${sourceNote('Federal Office for the Environment (FOEN); SFOE')}
  </section>`;
}

function renderMix(unit, ghg) {
  const grid = document.getElementById('mix-grid');
  if (!grid) return;
  // GHG sector values in Mt or as % of the 40.1 Mt total (33.4 / 22.2 /
  // 21.9 / 22.4). Bar widths are proportional either way.
  const sectorItems = GHG_SECTORS.map((s) => {
    const pct = (s.value / GHG.total2024) * 100;
    return ghg === 'pct'
      ? { label: s.label, value: pct, valueLabel: pct.toFixed(1) + '%', color: s.color }
      : { label: s.label, value: s.value, valueLabel: s.value.toFixed(1) + ' Mt', color: s.color };
  });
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
      <div class="seg" role="group" aria-label="Sector units">
        <button data-ghg-unit="mt" class="${ghg === 'mt' ? 'active' : ''}">Mt CO₂e</button>
        <button data-ghg-unit="pct" class="${ghg === 'pct' ? 'active' : ''}">% of total</button>
      </div>
      ${barChart(sectorItems, { labelWidth: 190, rowHeight: 36 })}
      ${targetStripSvg()}
      <p class="note">40.1 Mt CO₂e in 2024, excluding land use and international aviation &amp; shipping (5.5 Mt). FOEN's sectors sum to 40.0 Mt; the 9.0 Mt Agriculture, waste &amp; other bar closes the 0.1 Mt rounding gap.</p>
      ${sourceNote('FOEN, greenhouse-gas inventory, April 2026')}
    </section>`;
}

export function wire() {
  // Both toggles live inside cards that renderMix re-renders on every
  // click — so clicks are delegated to the #mix-grid element itself (it
  // survives re-renders) instead of binding the buttons once. The active
  // classes come from mixUnit / ghgUnit at render time.
  const grid = document.getElementById('mix-grid');
  if (grid) {
    grid.addEventListener('click', (e) => {
      const u = e.target.closest('[data-unit]');
      if (u) { mixUnit = u.dataset.unit; renderMix(mixUnit, ghgUnit); return; }
      const g = e.target.closest('[data-ghg-unit]');
      if (g) { ghgUnit = g.dataset.ghgUnit; renderMix(mixUnit, ghgUnit); }
    });
  }
  renderMix(mixUnit, ghgUnit);
}
