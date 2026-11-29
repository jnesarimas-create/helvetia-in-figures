// Helvetia in Figures — pure SVG chart builders. No library, no network:
// every chart is drawn from the site's own data at render time. All charts
// use the site's ink/navy/red palette and carry direct data labels that stay
// legible when the screenshot is shrunk to a thumbnail.

import { fmt, esc } from '../format.js';

export const RED = '#d52b1e';
export const INK = '#111315';
export const MUTED = '#4e545c';
export const HAIR = '#d6d3cb';
export const NAVY = '#1c3d5a';
export const TEAL = '#266d7a';
export const OCHRE = '#c27d1a';
export const SAGE = '#2f7a4d';

// Horizontal bars. items: [{label, value, valueLabel?, color?}].
export function barChart(items, opts = {}) {
  const w = opts.width || 560;
  const rowH = opts.rowHeight || 32;
  const labelW = opts.labelWidth || 150;
  const max = Math.max(...items.map((i) => i.value));
  const h = items.length * rowH + 8;
  const barMax = w - labelW - 78;
  let rows = '';
  items.forEach((item, i) => {
    const y = 8 + i * rowH;
    const bw = Math.max(2, (item.value / max) * barMax);
    const color = item.color || (i === 0 ? RED : NAVY);
    rows += `<g><text x="0" y="${y + 16}" font-size="13" font-weight="600" fill="${INK}">${esc(item.label)}</text>`
      + `<rect x="${labelW}" y="${y + 4}" width="${bw}" height="17" rx="2" fill="${color}"/>`
      + `<text x="${labelW + bw + 8}" y="${y + 17}" font-size="13" font-weight="700" fill="${INK}">${esc(item.valueLabel || fmt(item.value))}</text></g>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Bar chart">${rows}</svg>`;
}

// Vertical columns for a time series. points: [{year, value, label?}].
export function columnChart(points, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 230;
  const padL = 8, padB = 30, padT = 16; // no y-axis labels: no left margin
  const max = Math.max(...points.map((p) => p.value)) * 1.08;
  const cw = (w - padL - 12) / points.length;
  const bw = Math.min(64, cw * 0.62);
  let cols = '';
  points.forEach((p, i) => {
    const bh = (p.value / max) * (h - padT - padB);
    const x = padL + i * cw + (cw - bw) / 2;
    const y = h - padB - bh;
    cols += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${i === points.length - 1 ? RED : NAVY}"/>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" font-size="13" font-weight="700" text-anchor="middle" fill="${INK}">${esc(p.label || fmt(p.value))}</text>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 9}" font-size="12" text-anchor="middle" fill="${MUTED}">${p.year}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Column chart">`
    + `<line x1="${padL}" y1="${h - padB}" x2="${w - 8}" y2="${h - padB}" stroke="${HAIR}" stroke-width="1"/>`
    + cols + `</svg>`;
}

// Simple line chart with direct end labels. points: [{label, value}].
export function lineChart(points, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 190;
  const padL = 8, padR = 70, padB = 28, padT = 12; // no y-axis labels: no left margin
  const vals = points.map((p) => p.value);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const x = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const y = (v) => padT + ((max - v) / span) * (h - padT - padB);
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ');
  let dots = '';
  points.forEach((p, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="${RED}"/>`
      + `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 9).toFixed(1)}" font-size="13" font-weight="700" text-anchor="middle" fill="${INK}">${esc(p.valueLabel || String(p.value))}</text>`
      + `<text x="${x(i).toFixed(1)}" y="${h - 8}" font-size="12" text-anchor="middle" fill="${MUTED}">${esc(p.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Line chart">`
    + `<line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="${HAIR}" stroke-width="1"/>`
    + `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="3"/>` + dots + `</svg>`;
}

// Two-series line chart with direct end-of-line labels (no legend box).
// a, b: [{year, value, forecast?, octYoy?}]. A point flagged forecast or
// octYoy is joined by a dashed segment and drawn as a hollow dot, so a
// forecast and a single-month rate are never mistaken for annual data.
// End labels are staggered (first series above its point, second below)
// so they never collide when the two series end close together.
export function dualLineChart(a, b, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 230;
  const padL = 8, padR = 104, padB = 28, padT = 14;
  const n = a.length;
  const all = [...a.map((p) => p.value), ...b.map((p) => p.value)];
  const min = Math.min(0, ...all) - 0.4;
  const max = Math.max(...all) + 0.4;
  const x = (i) => padL + (i * (w - padL - padR)) / (n - 1);
  const y = (v) => padT + ((max - v) / (max - min)) * (h - padT - padB);
  const fmtPct = (v) => (v > 0 ? '+' : '') + v.toFixed(1) + '%';
  function seriesPaths(series, color) {
    const fIdx = series.findIndex((p) => p.forecast || p.octYoy);
    const solid = fIdx < 0 ? series : series.slice(0, fIdx);
    let out = '';
    if (solid.length > 1) {
      const d = solid.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ');
      out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    if (fIdx > 0) {
      const p0 = series[fIdx - 1], p1 = series[fIdx];
      out += `<path d="M ${x(fIdx - 1).toFixed(1)} ${y(p0.value).toFixed(1)} L ${x(fIdx).toFixed(1)} ${y(p1.value).toFixed(1)}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/>`;
    }
    return out;
  }
  function dots(series, color, lastDx = 0) {
    return series.map((p, i) => {
      const hollow = p.forecast || p.octYoy;
      // The two series end at nearly the same value (+1.7% vs +1.5%), so
      // their hollow endpoint dots nearly touch: shift the last hollow dot
      // of each series sideways (GDP left, CPI right) so they read as two.
      const dx = hollow && i === series.length - 1 ? lastDx : 0;
      return `<circle cx="${(x(i) + dx).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" fill="${hollow ? '#fff' : color}" stroke="${color}" stroke-width="2"/>`;
    }).join('');
  }
  // The 0% reference line: a visible rule with its own label, so the two
  // series can be read against zero at a glance (the earlier hairline was
  // too faint to see on the cover shot). The label sits at the RIGHT end
  // of the line: at the left edge it collided with the CPI line, whose
  // 2019 point sits almost on zero.
  let svg = `<line x1="${padL}" y1="${y(0).toFixed(1)}" x2="${w - padR}" y2="${y(0).toFixed(1)}" stroke="#b0aca0" stroke-width="1.5"/>`
    + `<text x="${w - padR - 4}" y="${(y(0) - 5).toFixed(1)}" font-size="11" font-weight="700" text-anchor="end" fill="${MUTED}">0%</text>`;
  svg += seriesPaths(a, NAVY) + seriesPaths(b, RED) + dots(a, NAVY, -5) + dots(b, RED, 5);
  a.forEach((p, i) => {
    // First and last year labels anchor inward so they are never clipped.
    const anchor = i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle';
    const lx = i === 0 ? padL : i === n - 1 ? x(i) : x(i);
    svg += `<text x="${lx.toFixed(1)}" y="${h - 8}" font-size="12" text-anchor="${anchor}" fill="${MUTED}">${p.year}</text>`;
  });
  const aLast = a[n - 1], bLast = b[n - 1];
  const lx = x(n - 1) + 8;
  svg += `<text x="${lx}" y="${(y(aLast.value) - 8).toFixed(1)}" font-size="13" font-weight="700" fill="${NAVY}">GDP ${fmtPct(aLast.value)}${aLast.forecast ? ' (f)' : ''}</text>`;
  svg += `<text x="${lx}" y="${(y(bLast.value) + 16).toFixed(1)}" font-size="13" font-weight="700" fill="${RED}">CPI ${fmtPct(bLast.value)}${bLast.octYoy ? ' Oct' : ''}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Real GDP growth and CPI inflation, 2019 to 2026">${svg}</svg>`;
}

// Two stacked horizontal bars for comparing two years of the same mix
// (e.g. electricity 2024 vs 2025). series: [{year, parts: [{label, value,
// twh, color}]}]. opts.unit 'twh' labels segments in terawatt-hours.
// Segment labels sit inside segments wide enough to hold them; the legend
// below carries every value either way, so no figure is ever hidden.
export function stackedMixBars(series, opts = {}) {
  const w = opts.width || 560;
  const rowH = 46;
  const labelW = 52;
  const barMax = w - labelW - 8;
  const h = series.length * rowH + 8;
  let rows = '';
  series.forEach((s, si) => {
    const y = 8 + si * rowH;
    const total = s.parts.reduce((t, p) => t + (opts.unit === 'twh' ? (p.twh || 0) : p.value), 0);
    let x = labelW;
    let segs = '';
    s.parts.forEach((p) => {
      const v = opts.unit === 'twh' ? (p.twh || 0) : p.value;
      const bw = Math.max(0, (v / total) * barMax);
      const lab = opts.unit === 'twh' ? v.toFixed(1) : v.toFixed(1) + '%';
      segs += `<rect x="${x.toFixed(1)}" y="${y}" width="${bw.toFixed(1)}" height="24" fill="${p.color}"/>`;
      if (bw >= 44) segs += `<text x="${(x + bw / 2).toFixed(1)}" y="${y + 16}" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">${lab}</text>`;
      x += bw;
    });
    rows += `<text x="0" y="${y + 16}" font-size="13" font-weight="700" fill="${INK}">${s.year}</text>` + segs;
  });
  // Legend carries both years side by side, so the comparison is readable
  // without hovering: "Hydropower 55.5% · 59.6%" (first year · second year).
  const legend = series[0].parts.map((p, i) => {
    const q = series[1].parts[i];
    const show = (part) => opts.unit === 'twh' ? part.twh.toFixed(1) + ' TWh' : part.value + '%';
    return `<li><span class="swatch" style="background:${p.color}"></span>${esc(p.label)} <strong>${show(p)} · ${show(q)}</strong></li>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Stacked mix comparison">${rows}</svg>`
    + `<ul class="legend legend-cols">${legend}</ul>`
    + `<p class="note">First figure ${series[0].year}, second ${series[1].year}.</p>`;
}
// opts.unit 'twh' shows terawatt-hours in the legend instead of shares;
// the angles are identical either way (twh is proportional to share).
export function donutChart(parts, opts = {}) {
  const size = opts.size || 200;
  const r = 80, cx = size / 2, cy = size / 2;
  const val = (p) => (opts.unit === 'twh' && p.twh != null ? p.twh : p.value);
  const total = parts.reduce((s, p) => s + val(p), 0);
  let a0 = -Math.PI / 2;
  let arcs = '';
  parts.forEach((p) => {
    const a1 = a0 + (val(p) / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${p.color}" stroke-width="28"/>`;
    a0 = a1;
  });
  const legend = parts.map((p) =>
    `<li><span class="swatch" style="background:${p.color}"></span>${esc(p.label)} <strong>${opts.unit === 'twh' && p.twh != null ? p.twh.toFixed(1) + ' TWh' : p.value + '%' + (p.twh != null ? ' · ' + p.twh.toFixed(1) + ' TWh' : '')}</strong></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart">${arcs}`
    + `<circle cx="${cx}" cy="${cy}" r="58" fill="#fff"/>`
    + `<text x="${cx}" y="${cy - 4}" font-size="24" font-weight="800" text-anchor="middle" fill="${INK}">${opts.center || ''}</text>`
    + `<text x="${cx}" y="${cy + 16}" font-size="12" text-anchor="middle" fill="${MUTED}">${esc(opts.centerLabel || '')}</text></svg>`
    + `<ul class="legend">${legend}</ul></div>`;
}
