// Helvetia in Figures — Data explorer: every indicator on the site in one
// searchable registry, with domain filters, sorting, per-row copy-citation
// and an offline CSV download.

import { CATALOG } from '../data/catalog.js';
import { downloadCsv, copyText, esc } from '../format.js';

const DOMAINS = ['All', 'Population', 'Economy', 'Prices', 'Energy'];

let query = '';
let domain = 'All';
let sortKey = 'indicator';
let sortDir = 1;

function filtered() {
  const q = query.trim().toLowerCase();
  let rows = CATALOG.filter((r) =>
    (domain === 'All' || r.domain === domain) &&
    (!q || r.indicator.toLowerCase().includes(q) || r.agency.toLowerCase().includes(q) || r.survey.toLowerCase().includes(q)));
  rows = [...rows].sort((a, b) => {
    if (sortKey === 'period') return sortDir * String(b.period).localeCompare(String(a.period));
    return sortDir * String(a[sortKey]).localeCompare(String(b[sortKey]));
  });
  return rows;
}

function citation(r) {
  return `${r.indicator} — ${r.value} ${r.unit} (${r.agency}, ${r.survey}, ${r.period})`;
}

export function render() {
  const rows = filtered();
  const body = rows.map((r, i) => `<tr>
    <td><strong>${esc(r.indicator)}</strong></td><td class="num">${esc(r.value)}</td><td>${esc(r.unit)}</td>
    <td>${esc(r.period)}</td><td>${esc(r.agency)}</td><td>${esc(r.survey)}</td>
    <td><button class="btn copy-btn" data-i="${i}">Copy citation</button></td></tr>`).join('');
  return `
  <h1>Data explorer</h1>
  <p class="lede">Every indicator on this site in one registry — ${CATALOG.length} figures, each with its value, unit, period, agency and survey. Search, filter, sort, copy a citation, or download the whole table.</p>
  <div class="controls">
    <label>Search <input id="explorer-search" type="search" placeholder="Indicator, agency, survey…" value="${esc(query)}" autocomplete="off"></label>
    <button class="btn" id="csv-btn">Download CSV</button>
    <span class="count">${rows.length} of ${CATALOG.length} indicators</span>
  </div>
  <div class="seg" role="group" aria-label="Domain">
    ${DOMAINS.map((d) => `<button data-domain="${d}" class="${d === domain ? 'active' : ''}">${d}</button>`).join('')}
  </div>
  <div class="table-wrap"><table id="explorer-table">
    <thead><tr>
      <th data-sort="indicator">Indicator</th><th data-sort="value">Value</th><th>Unit</th>
      <th data-sort="period">Period</th><th data-sort="agency">Agency</th><th>Survey</th><th></th>
    </tr></thead>
    <tbody>${body}</tbody>
  </table></div>
  <p class="source">Source: Federal Statistical Office (FSO), SECO, SFOE, FOEN, OECD, World Bank, United Nations — see each row. Figures are the latest published by each office at the time this site was built, 29 November 2026. Greenhouse-gas sectors sum to 40.0 Mt against a 40.1 Mt total — the 0.1 Mt gap is rounding (FOEN).</p>`;
}

export function wire() {
  const input = document.getElementById('explorer-search');
  if (input) {
    input.addEventListener('input', () => {
      query = input.value;
      document.getElementById('view-root').innerHTML = render();
      wire();
      const again = document.getElementById('explorer-search');
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
  }
  document.querySelectorAll('.seg [data-domain]').forEach((b) => {
    b.addEventListener('click', () => {
      domain = b.dataset.domain;
      document.getElementById('view-root').innerHTML = render();
      wire();
    });
  });
  document.querySelectorAll('#explorer-table th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = 1; }
      document.getElementById('view-root').innerHTML = render();
      wire();
    });
  });
  document.querySelectorAll('.copy-btn').forEach((b) => {
    b.addEventListener('click', async () => {
      const rows = filtered();
      const ok = await copyText(citation(rows[Number(b.dataset.i)]));
      b.textContent = ok ? 'Copied' : 'Copy failed';
      b.classList.toggle('copied', ok);
      setTimeout(() => { b.textContent = 'Copy citation'; b.classList.remove('copied'); }, 1500);
    });
  });
  const csv = document.getElementById('csv-btn');
  if (csv) {
    csv.addEventListener('click', () => {
      downloadCsv('helvetia-in-figures.csv', [
        ['Indicator', 'Value', 'Unit', 'Period', 'Agency', 'Survey'],
        ...filtered().map((r) => [r.indicator, r.value, r.unit, r.period, r.agency, r.survey]),
      ]);
    });
  }
}
