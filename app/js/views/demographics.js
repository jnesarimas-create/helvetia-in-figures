// Helvetia in Figures — Demographics view: the age turning point, the
// population pyramid, age structure over time, languages, and the full
// sortable canton table.

import { AGE_2025, AGE_BANDS, PYRAMID_2026, LANGUAGES, VITALS } from '../data/demographics.js';
import { CANTONS, density, growth5, share } from '../data/cantons.js';
import { barChart } from '../charts/bars.js';
import { pyramidSvg, ageBandBars } from '../charts/pyramid.js';
import { fmt, downloadCsv } from '../format.js';

function sourceNote(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function statTile(value, label, sub) {
  return `<div class="tile"><div class="tile-value">${value}</div><div class="tile-label">${label}</div><div class="tile-sub">${sub}</div></div>`;
}

let bandYear = 2025;
let sortKey = 'pop2024';
let sortDir = -1;
let filterText = '';
let pyramidMode = 'count';

function cantonRows() {
  const q = filterText.trim().toLowerCase();
  let rows = CANTONS.filter((c) => !q || c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q) || c.code.toLowerCase() === q);
  rows = [...rows].sort((a, b) => {
    const av = sortKey === 'density' ? density(a) : sortKey === 'growth' ? growth5(a) : sortKey === 'share' ? share(a, 9051029) : a[sortKey];
    const bv = sortKey === 'density' ? density(b) : sortKey === 'growth' ? growth5(b) : sortKey === 'share' ? share(b, 9051029) : b[sortKey];
    if (typeof av === 'string') return sortDir * av.localeCompare(bv);
    return sortDir * (av - bv);
  });
  return rows;
}

export function render() {
  const rows = cantonRows();
  const body = rows.map((c) => `<tr><td><strong>${c.name}</strong> <span class="code">${c.code}</span></td><td>${c.capital}</td><td class="num">${fmt(c.area)}</td><td class="num">${fmt(c.pop2024)}</td><td class="num">${fmt(density(c))}</td><td class="num">+${growth5(c)}%</td><td class="num">${share(c, 9051029)}%</td><td>${c.lang}</td><td class="num">${c.joined}</td></tr>`).join('');
  const arrow = (k) => sortKey === k ? (sortDir === -1 ? ' ▼' : ' ▲') : '';
  const band = AGE_BANDS.find((b) => b.year === bandYear);
  return `
  <h1>Demographics</h1>
  <p class="lede">Switzerland passed 9.1 million residents in 2025 — and for the first time, the country has more people over 65 than under 20.</p>
  <div class="tiles">
    ${statTile('9,127,100', 'Permanent residents', '31 Dec 2025 · FSO')}
    ${statTile(AGE_2025.under20Pct.toFixed(2) + '%', 'Under 20', (AGE_2025.under20 / 1e6).toFixed(2) + 'm · Dec 2025 · FSO')}
    ${statTile(AGE_2025.over65Pct.toFixed(2) + '%', '65 and over', (AGE_2025.over65 / 1e6).toFixed(2) + 'm · Dec 2025 · FSO')}
    ${statTile('43.9', 'Median age, years', '2025 · UN')}
  </div>
  <div class="grid-2">
    <section class="card"><div class="card-head"><h2>Population pyramid, 2026</h2>
      <div class="seg mini" role="group" aria-label="Pyramid units">
        <button data-pyr="count" class="active">Count</button><button data-pyr="share">Share %</button>
      </div></div>
      <div id="pyramid-wrap">${pyramidSvg(PYRAMID_2026)}</div>
      <p class="note">Five-year cohorts, 1 July 2026, youngest at the bottom; tinted rows are 65+.</p>
      ${sourceNote('UN World Population Prospects 2024, medium-variant projection')}
    </section>
    <section class="card"><h2>Main languages, 2023</h2>
      ${barChart([...LANGUAGES.map((l, i) => ({ label: l.lang, value: l.share, valueLabel: l.share.toFixed(1) + '%', color: ['#d52b1e', '#1c3d5a', '#266d7a', '#c27d1a', '#4e545c'][i] })), { label: 'Other languages', value: 1.4, valueLabel: '1.4%', color: '#8a8f96' }], { labelWidth: 130 })}
      <p class="note">People may name more than one main language, so these shares are not parts of a whole — they sum to 98.6%, and the rest named other languages. That is why they are drawn as bars, not a donut.</p>
      ${sourceNote('FSO, survey on language, religion and culture, 2023')}
    </section>
  </div>
  <div class="grid-2">
    <section class="card"><h2>The turning point</h2>
      <p>At the end of 2025, <strong>1,810,648</strong> residents were 65 or older and <strong>1,804,540</strong> were under 20 — a gap of 6,108 people. In ${VITALS.cantonsTurned} of the 26 cantons, seniors already outnumber the young.</p>
      <p>Births keep falling (81,819 in 2025) while life expectancy keeps rising (82.3 years for men, 85.9 for women, 2023). Growth now comes almost entirely from migration: the foreign share reached 27.7% in 2025.</p>
      ${sourceNote('Federal Statistical Office (FSO), STATPOP 2025 definitive, 20 Aug 2026; UN World Population Prospects 2024')}
    </section>
    <section class="card"><h2>Age structure over time</h2>
      <div class="seg" role="group" aria-label="Year">
        ${AGE_BANDS.map((b) => `<button data-year="${b.year}" class="${b.year === bandYear ? 'active' : ''}">${b.year}</button>`).join('')}
      </div>
      <div id="agebands"></div>
      <p class="note" id="band-note"></p>
      ${sourceNote('UN World Population Prospects 2024')}
    </section>
  </div>
  <h2>All 26 cantons</h2>
  <p class="lede">From Zurich's 1.62 million people to Appenzell Innerrhoden's 16,733. Click a column heading to sort; type in the box to filter; the CSV button downloads the table as shown.</p>
  <div class="controls">
    <label>Find a canton <input id="canton-filter" type="search" placeholder="Name or capital…" value="${filterText}" autocomplete="off"></label>
    <span class="count">${rows.length} of 26 cantons</span>
    <button class="btn" id="csv-btn" type="button">Download CSV</button>
  </div>
  <div class="table-wrap"><table id="canton-table">
    <thead><tr>
      <th data-sort="name">Canton${arrow('name')}</th><th data-sort="capital">Capital${arrow('capital')}</th>
      <th data-sort="area">Area km²${arrow('area')}</th><th data-sort="pop2024">Population 2024${arrow('pop2024')}</th>
      <th data-sort="density">Density /km²${arrow('density')}</th><th data-sort="growth">Growth 2020–24${arrow('growth')}</th>
      <th data-sort="share">Share${arrow('share')}</th><th data-sort="lang">Languages${arrow('lang')}</th>
      <th data-sort="joined">Joined${arrow('joined')}</th>
    </tr></thead>
    <tbody>${body}</tbody>
  </table></div>
  ${sourceNote('Federal Statistical Office (FSO), official estimates at 31 Dec 2024; areas from FSO')}`;
}

function drawPyramid() {
  const el = document.getElementById('pyramid-wrap');
  if (!el) return;
  el.innerHTML = pyramidSvg(PYRAMID_2026, { mode: pyramidMode });
  document.querySelectorAll('[data-pyr]').forEach((b) => b.classList.toggle('active', b.dataset.pyr === pyramidMode));
}

function drawBands() {
  const band = AGE_BANDS.find((b) => b.year === bandYear);
  const el = document.getElementById('agebands');
  const note = document.getElementById('band-note');
  if (!el || !band) return;
  el.innerHTML = ageBandBars([
    { label: 'Under 15', value: band.under15, color: '#1c3d5a' },
    { label: 'Age 15–64', value: band.age15to64, color: '#266d7a' },
    { label: '65 and over', value: band.over65, color: '#d52b1e' },
  ]);
  if (note) note.textContent = `${fmt(band.total)} residents · median age ${band.medianAge} years · ${band.year === 2025 ? 'the 65+ share passed the under-15 share' : band.year === 1980 ? 'a young country: nearly one in five under 15' : 'ageing underway: 65+ at 15.3%'}.`;
}

function cantonCsv() {
  const header = ['Canton', 'Code', 'Capital', 'Area km²', 'Population 2024', 'Density /km²', 'Growth 2020–24 %', 'Share %', 'Languages', 'Joined'];
  const rows = cantonRows().map((c) => [c.name, c.code, c.capital, c.area, c.pop2024, density(c), growth5(c), share(c, 9051029), c.lang, c.joined]);
  return [header, ...rows];
}

export function wire() {
  document.querySelectorAll('[data-pyr]').forEach((b) => {
    b.addEventListener('click', () => {
      pyramidMode = b.dataset.pyr;
      drawPyramid();
    });
  });
  drawPyramid();
  document.querySelectorAll('.seg [data-year]').forEach((b) => {
    b.addEventListener('click', () => {
      bandYear = Number(b.dataset.year);
      document.querySelectorAll('.seg [data-year]').forEach((x) => x.classList.toggle('active', x === b));
      drawBands();
    });
  });
  drawBands();
  const csvBtn = document.getElementById('csv-btn');
  if (csvBtn) csvBtn.addEventListener('click', () => downloadCsv('helvetia-cantons.csv', cantonCsv()));
  const table = document.getElementById('canton-table');
  if (!table) return;
  table.querySelectorAll('th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === 'name' || key === 'capital' || key === 'lang' ? 1 : -1; }
      document.getElementById('view-root').innerHTML = render();
      wire();
    });
  });
  const input = document.getElementById('canton-filter');
  if (input) {
    input.addEventListener('input', () => {
      filterText = input.value;
      document.getElementById('view-root').innerHTML = render();
      wire();
      const again = document.getElementById('canton-filter');
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
  }
}
