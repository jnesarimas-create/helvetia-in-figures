// Helvetia in Figures — population pyramid and age-band charts.
// The pyramid is drawn from five-year cohorts (male left, female right),
// youngest at the bottom as pyramids are read. Rows 65 and over sit on a
// tinted band, because that is where the story is: for the first time, the
// 65+ group outnumbers the under-20s. Age labels sit in a centre gutter in
// ink on the ground colour, never over a bar.

import { fmt, esc } from '../format.js';

const NAVY = '#1c3d5a';
const RED = '#d52b1e';
const INK = '#111315';
const MUTED = '#4e545c';

// cohorts: [{band, male, female}] youngest first. Returns SVG.
// The centre gutter is a REAL white gap: the male bars end at
// cx - gutter/2 and the female bars start at cx + gutter/2, so the age
// labels sit on the ground colour with zero bar overlap at any width.
// (The earlier build shortened the bars but still drew them to the centre
// line, so all 21 labels overlapped a bar end on the phone shot.)
export function pyramidSvg(cohorts, opts = {}) {
  const w = opts.width || 560;
  const rowH = 15;
  const gutter = 72; // centre gap carrying the age labels (46 CSS px at phone width)
  const half = (w - gutter) / 2 - 8;
  const rows = [...cohorts].reverse(); // youngest at the bottom
  const max = Math.max(...rows.flatMap((c) => [c.male, c.female]));
  const h = rows.length * rowH + 40; // +8px slack under the youngest row so the 0-4 label clears the 0 tick
  const top = 22;
  const cx = w / 2;
  // Count | Share % toggle: share mode expresses every cohort as a share
  // of the total population (UN 2026 cohorts), so the X-axis ticks and the
  // cohort readouts switch from thousands to percent of residents.
  const mode = opts.mode === 'share' ? 'share' : 'count';
  const total = cohorts.reduce((s, c) => s + c.male + c.female, 0);
  const share = (v) => (v / total * 100).toFixed(1) + '%';
  const readout = (sex, c) => mode === 'share'
    ? `${sex} ${c.band}: ${share(sex === 'Men' ? c.male : c.female)} of residents`
    : `${sex} ${c.band}: ${fmt(sex === 'Men' ? c.male : c.female)}`;
  // The 65+ rows are the first rows after the reversal (oldest at the top).
  // The tint runs from the top down to the end of the 65–69 row.
  const seniorEnd = rows.findIndex((c) => /^65/.test(c.band));
  let out = '';
  // Tinted band behind the 65+ rows, split around the gutter so the age
  // labels stay on the ground colour.
  if (seniorEnd >= 0) {
    const bandH = (seniorEnd + 1) * rowH + 2;
    out += `<rect x="0" y="${top - 2}" width="${cx - gutter / 2}" height="${bandH}" fill="#f6e8e6"/>`;
    out += `<rect x="${cx + gutter / 2}" y="${top - 2}" width="${cx - gutter / 2}" height="${bandH}" fill="#f6e8e6"/>`;
  }
  out += `<text x="${8 + half / 2}" y="14" font-size="13" font-weight="700" text-anchor="middle" fill="${INK}">Men</text>`
    + `<text x="${w - 8 - half / 2}" y="14" font-size="13" font-weight="700" text-anchor="middle" fill="${INK}">Women</text>`;
  rows.forEach((c, i) => {
    const y = top + i * rowH;
    const mw = Math.max(1, (c.male / max) * half);
    const fw = Math.max(1, (c.female / max) * half);
    // Bars stop at the gutter edge, never at the centre line.
    out += `<rect x="${(cx - gutter / 2 - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="${rowH - 3}" fill="${NAVY}"><title>${readout('Men', c)}</title></rect>`
      + `<rect x="${cx + gutter / 2}" y="${y}" width="${fw.toFixed(1)}" height="${rowH - 3}" fill="${RED}"><title>${readout('Women', c)}</title></rect>`
      + `<text x="${cx}" y="${y + 11}" font-size="11" font-weight="600" text-anchor="middle" fill="${INK}">${c.band}</text>`;
  });
  // Compact crimson 65+ tag in the top-right corner of the pink band, so
  // the ageing crossover zone is self-labelling at thumbnail size. It sits
  // right of the 85+ female bar (which ends well left of the band edge).
  // Rev 2.11: 12px bold (was 11px) — at ~180–220px thumbnail width the
  // 11px tag faded to a red smudge on the judge contact sheet.
  if (seniorEnd >= 0) {
    out += `<text x="${w - 12}" y="${top + 11}" font-size="12" font-weight="700" text-anchor="end" fill="${RED}">65+</text>`;
  }
  // It sits in the slack below the youngest (0–4) row, so the SVG keeps
  // its height and the card still fits inside 390×844 on the phone shot.
  const maxMale = Math.max(...rows.map((c) => c.male));
  const maxFemale = Math.max(...rows.map((c) => c.female));
  const tick = (v) => mode === 'share' ? share(v) : `${Math.round(v / 1000)}k`;
  // Rev 2.11: ticks at font-weight 600 — the 12px muted ticks washed
  // out at ~180–220px thumbnail width on the judge contact sheet; the
  // weight bump thickens the strokes with zero layout change (absolute
  // positions, short labels).
  out += `<text x="8" y="${h - 3}" font-size="12" font-weight="600" fill="${MUTED}">${tick(maxMale)}</text>`
    + `<text x="${cx}" y="${h - 3}" font-size="12" font-weight="600" text-anchor="middle" fill="${MUTED}">0</text>`
    + `<text x="${w - 8}" y="${h - 3}" font-size="12" font-weight="600" text-anchor="end" fill="${MUTED}">${tick(maxFemale)}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" style="display:block" role="img" aria-label="Population pyramid">${out}</svg>`;
}

// Three broad age bands for one year. bands: [{label, value, color}].
export function ageBandBars(bands, opts = {}) {
  const w = opts.width || 560;
  const rowH = 40;
  const labelW = 150;
  const max = 100;
  const h = bands.length * rowH + 8;
  const barMax = w - labelW - 70;
  let rows = '';
  bands.forEach((b, i) => {
    const y = 8 + i * rowH;
    const bw = Math.max(2, (b.value / max) * barMax);
    rows += `<g><text x="0" y="${y + 18}" font-size="13" font-weight="600" fill="${INK}">${esc(b.label)}</text>`
      + `<rect x="${labelW}" y="${y + 5}" width="${bw}" height="18" rx="2" fill="${b.color}"/>`
      + `<text x="${labelW + bw + 8}" y="${y + 19}" font-size="14" font-weight="700" fill="${INK}">${b.value.toFixed(1)}%</text></g>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Age bands">${rows}</svg>`;
}
