// Helvetia in Figures — demographics data.
// FSO STATPOP 2025 (definitive, 20 Aug 2026) for the headline figures;
// UN World Population Prospects 2024 for the age-structure series and the
// five-year pyramid cohorts (1 July 2026, medium-variant projection).

// FSO STATPOP, 31 Dec 2025: the historic crossover.
// Exact shares: under-20 1,804,540 / 9,127,100 = 19.77%; 65+ 1,810,648 /
// 9,127,100 = 19.84% — two decimals so the crossover is visible, not a tie.
export const AGE_2025 = {
  under20: 1804540, // 19.77% of residents
  under20Pct: 19.77,
  age20to64: 5513912, // 60.4%
  over65: 1810648, // 19.84%
  over65Pct: 19.84,
  total: 9127100,
  source: 'Federal Statistical Office (FSO), STATPOP 2025',
};

// Age structure by broad band, UN World Population Prospects 2024.
// Shares are of the total population; 15-64 is the residual.
export const AGE_BANDS = [
  { year: 1980, total: 6319846, medianAge: 34.8, under15: 19.7, age15to64: 66.4, over65: 13.9 },
  { year: 2000, total: 7184006, medianAge: 38.7, under15: 17.4, age15to64: 67.3, over65: 15.3 },
  { year: 2025, total: 8967408, medianAge: 43.9, under15: 14.9, age15to64: 64.7, over65: 20.4 },
];

// Five-year age cohorts, 1 July 2026 (UN World Population Prospects 2024,
// medium-variant projection). Male on the left of the pyramid, female right.
export const PYRAMID_2026 = [
  { band: '0–4', male: 217323, female: 207026 },
  { band: '5–9', male: 232486, female: 220904 },
  { band: '10–14', male: 234335, female: 221210 },
  { band: '15–19', male: 231918, female: 220287 },
  { band: '20–24', male: 237848, female: 225152 },
  { band: '25–29', male: 258822, female: 242869 },
  { band: '30–34', male: 294046, female: 283828 },
  { band: '35–39', male: 323477, female: 315812 },
  { band: '40–44', male: 322243, female: 316290 },
  { band: '45–49', male: 309547, female: 305674 },
  { band: '50–54', male: 304114, female: 302205 },
  { band: '55–59', male: 326818, female: 326273 },
  { band: '60–64', male: 324381, female: 321839 },
  { band: '65–69', male: 260255, female: 267489 },
  { band: '70–74', male: 201038, female: 221574 },
  { band: '75–79', male: 170733, female: 199558 },
  { band: '80–84', male: 128896, female: 162538 },
  { band: '85–89', male: 66895, female: 101790 },
  { band: '90–94', male: 26345, female: 51507 },
  { band: '95–99', male: 5462, female: 14673 },
  { band: '100+', male: 479, female: 1838 },
];

// Main languages named by residents, FSO survey on language, 2023.
// People may name more than one main language, so the shares are not
// parts of a whole: they sum to 98.6%, the rest named other languages.
export const LANGUAGES = [
  { lang: 'German', share: 61.4, note: 'German or Swiss German' },
  { lang: 'French', share: 22.6, note: 'French or Romand patois' },
  { lang: 'Italian', share: 7.7, note: 'Italian or Ticino dialect' },
  { lang: 'English', share: 6.4, note: 'No official status' },
  { lang: 'Romansh', share: 0.5, note: 'Fourth national language' },
];

// Vitals: FSO 2023 unless noted.
export const VITALS = {
  lifeMen: 82.3, // years at birth, 2023
  lifeWomen: 85.9, // years at birth, 2023
  fertility: 1.33, // children per woman, 2023
  births2025: 81819, // UN World Population Prospects 2024
  medianAge2025: 43.9, // years, UN 2025
  cantonsTurned: 17, // of 26 cantons now have more 65+ than under-20, FSO STATPOP 2025
};
