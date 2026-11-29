// Helvetia in Figures — 26-canton hex choropleth.
// Pointy-top hexagons on an odd-row offset grid. Each canton sits on the
// cell (col, row) stored in its data record, roughly where it sits on the
// map. Metric values are shaded on a sequential scale; the selected canton
// gets a red outline. Clicks and hovers are wired by the view.

import { fmt, esc } from '../format.js';

const SIZE = 23; // hexagon radius in px — small enough that Valais (row 6) fits the cover shot
const W = Math.sqrt(3) * SIZE; // hexagon width
const H = 2 * SIZE;

// Sequential ramp: pale paper -> navy. Steps are precomputed for speed.
const RAMP = ['#e9e6dd', '#d3dbe2', '#b3c3d2', '#87a3b8', '#5d829e', '#3a6486', '#1c3d5a'];

function hexPoints(cx, cy) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - 30); // pointy-top
    pts.push(`${(cx + SIZE * Math.cos(a)).toFixed(1)},${(cy + SIZE * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function cellXY(col, row) {
  const x = W * (col + 0.5 * (row % 2)) + W / 2 + 4;
  const y = H * 0.75 * row + H / 2 + 4;
  return [x, y];
}

function shadeIdx(value, min, max) {
  if (max <= min) return 3;
  const t = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return Math.min(RAMP.length - 1, Math.floor(t * RAMP.length));
}

// cantons: full records with .hex [col, row]. metric: function(canton) -> number.
// selected: canton code or null. Returns the SVG string; each hexagon carries
// data-code so the view can wire clicks.
export function hexMapSvg(cantons, metric, selected) {
  const values = cantons.map(metric);
  const min = Math.min(...values);
  const max = Math.max(...values);
  let cells = '';
  for (const c of cantons) {
    const [x, y] = cellXY(c.hex[0], c.hex[1]);
    const idx = shadeIdx(metric(c), min, max);
    const fill = RAMP[idx];
    const isSel = c.code === selected;
    // Dark bins (#5d829e and darker) take crisp white labels: dark ink
    // washes out on mid-blue at 768x480, and the red selection text
    // washes out on navy. The red selection ring still marks the
    // selected canton.
    const labelFill = idx >= 4 ? '#ffffff' : (isSel ? '#d52b1e' : '#111315');
    cells += `<g class="hex${isSel ? ' selected' : ''}" data-code="${c.code}" tabindex="0" role="button" aria-label="${esc(c.name)}">`
      + `<polygon points="${hexPoints(x, y)}" fill="${fill}" stroke="${isSel ? '#d52b1e' : '#f6f5f1'}" stroke-width="${isSel ? 3 : 2}"/>`
      + `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-size="12" font-weight="700" text-anchor="middle" fill="${labelFill}">${c.code}</text>`
      + `<title>${esc(c.name)} — ${fmt(metric(c))}</title></g>`;
  }
  const width = Math.ceil(W * 12.5 + 8); // a little side padding flattens the aspect so the map fits the cover
  const height = Math.ceil(H * 0.75 * 6 + H + 8);
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Hex map of the 26 cantons">${cells}</svg>`;
}

// Inspector strip for one canton: name line plus four key figures in a
// compact row, so it fits under the map on the cover without pushing the
// chart below the fold.
export function inspectorHtml(c, density, growth, share) {
  return `<div class="inspector"><strong>${esc(c.name)}</strong> <span class="code">${c.code}</span> · capital ${esc(c.capital)} · ${esc(c.lang)}`
    + `<div class="inspector-mini">`
    + `<div><span>Population</span><strong>${fmt(c.pop2024)}</strong></div>`
    + `<div><span>Share</span><strong>${share}%</strong></div>`
    + `<div><span>Density</span><strong>${fmt(density)} / km²</strong></div>`
    + `<div><span>Growth ’20–’24</span><strong>+${growth}%</strong></div>`
    + `</div></div>`;
}
