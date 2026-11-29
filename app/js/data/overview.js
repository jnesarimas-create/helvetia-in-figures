// Helvetia in Figures — overview data.
// Headline figures are the latest published by each office at the time this
// site was built, 29 November 2026.

export const SITE = {
  name: 'Helvetia in Figures',
  tagline: 'Switzerland in numbers — population, economy, prices and energy, from the official statistics.',
  updated: '29 November 2026',
};

// Permanent resident population, FSO STATPOP definitive, 31 Dec 2025.
export const POPULATION = {
  total2025: 9127100,
  total2024: 9051029,
  growth2025: 0.8, // percent, FSO 2025
  foreignShare2025: 27.7, // percent, FSO 2025
  foreign2025: 2528100,
  swiss2025: 6599000,
  density2025: 221, // residents per km2, 9,127,100 / 41,285 km2
  areaKm2: 41285,
  cantons: 26,
  source: 'Federal Statistical Office (FSO), STATPOP',
  year: 2025,
};

// FSO STATPOP end-of-year totals.
export const POP_SERIES = [
  { year: 1980, pop: 6365960 },
  { year: 1990, pop: 6873687 },
  { year: 2000, pop: 7288010 },
  { year: 2010, pop: 7870134 },
  { year: 2020, pop: 8670300 },
  { year: 2024, pop: 9051029 },
  { year: 2025, pop: 9127100 },
];

// Latest releases — each dated and sourced.
export const RELEASES = [
  { date: '20 Aug 2026', title: 'Population 9,127,100 at end-2025', detail: 'Definitive STATPOP: +0.8% in 2025; for the first time, residents 65+ outnumber those under 20.', source: 'FSO' },
  { date: '5 Nov 2026', title: 'Unemployment 3.0% in October', detail: '141,015 registered unemployed; seasonally adjusted 3.1%; Geneva highest at 5.3%.', source: 'SECO' },
  { date: '3 Nov 2026', title: 'Consumer prices +1.5% in October', detail: 'CPI 101.7 (Dec 2025 = 100); petroleum products 40% dearer than a year earlier.', source: 'FSO' },
  { date: 'Jul 2026', title: 'Electricity balance 2025: 67.5 TWh', detail: 'Generation fell 16.7% after the record 2024; hydropower 55.5%, nuclear 27.2%, solar 11.8%.', source: 'SFOE' },
  { date: '13 Apr 2026', title: 'Greenhouse-gas inventory 2024: 40.1 Mt', detail: 'Total CO2-equivalent, excl. land use; 27.3% below 1990; 2030 target 27.6 Mt.', source: 'FOEN' },
];
