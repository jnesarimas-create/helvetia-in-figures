// Helvetia in Figures — energy and climate data.
// SFOE Swiss electricity balance 2025; FOEN greenhouse-gas inventory, April 2026.

export const ELECTRICITY = {
  generation2025: 67.5, // TWh, SFOE 2025 (down 16.7% after the record 2024)
  generation2024: 81.1, // TWh, record year, SFOE 2024
  consumption2025: 58.0, // TWh, +0.8% vs 2024
  consumption2024: 57.5, // TWh
  mix2025: [
    { label: 'Hydropower', value: 55.5, color: '#1c3d5a', twh: 37.5, note: 'Run-of-river 24.2%, pumped storage 31.3%' },
    { label: 'Nuclear', value: 27.2, color: '#d52b1e', twh: 18.4 },
    { label: 'Solar', value: 11.8, color: '#c27d1a', twh: 8.0 },
    { label: 'Thermal', value: 5.3, color: '#4e545c', twh: 3.6 },
    { label: 'Wind', value: 0.2, color: '#266d7a', twh: 0.1 },
  ],
  mix2024: [
    { label: 'Hydropower', value: 59.6, color: '#1c3d5a', twh: 48.3 },
    { label: 'Nuclear', value: 28.4, color: '#d52b1e', twh: 23.0 },
    { label: 'Solar', value: 7.4, color: '#c27d1a', twh: 6.0 },
    { label: 'Thermal', value: 4.4, color: '#4e545c', twh: 3.6 },
    { label: 'Wind', value: 0.2, color: '#266d7a', twh: 0.2 },
  ],
  lowCarbon2025: 94.7, // hydro + nuclear + solar + wind, percent of generation
  lowCarbon2024: 95.6, // hydro + nuclear + solar + wind = 100 - thermal 4.4% (SFOE 2024 balance)
};

// FOEN greenhouse-gas inventory, April 2026 (years 1990-2024, excl. LULUCF).
// Verified against the primary source: FOEN National Inventory Document 2026
// (bafu.admin.ch) — 2024 total excl. LULUCF is 40,111 kt CO2e (40.1 Mt),
// 4.5 t per person, 27.3% below 1990; FOEN press release 13 Apr 2026.
// The earlier 43.0 Mt / -19% / 1990 53.2 Mt figures were the previous
// inventory vintage (2020 total, mislabeled as 2024) — corrected here.
export const GHG = {
  total2024: 40.1, // Mt CO2-equivalent, 2024, excl. LULUCF (FOEN NID 2026)
  total1990: 55.2, // Mt CO2-equivalent, 1990 baseline (40.1 is 27.3% below it)
  target2030: 27.6, // Mt, 2030 target: CO2 Act -50% vs the 1990 baseline
  // of 55.2 Mt in the current FOEN inventory submission (55.2 x 0.5 = 27.6)
  perCapita2024: 4.5, // tonnes CO2e per person (FOEN NID 2026)
  co2Only2024: 33.7, // Mt CO2, World Bank 2024
  changeVs1990: -27.3, // percent, FOEN press release 13 Apr 2026
};

// Greenhouse gases by sector, 2024 (FOEN press release 13 Apr 2026):
// transport 13.4, industry 8.9, buildings 8.8 Mt CO2e. The remaining 9.0 Mt
// is agriculture, waste and other sources (residual to the 40.1 Mt total).
// International aviation and shipping (5.5 Mt) is excluded from the total.
export const GHG_SECTORS = [
  { label: 'Transport', value: 13.4, color: '#1c3d5a' },
  { label: 'Industry', value: 8.9, color: '#266d7a' },
  { label: 'Buildings', value: 8.8, color: '#c27d1a' },
  { label: 'Agriculture, waste & other', value: 9.0, color: '#4e545c' },
];

// Trajectory points, all verified: 1990 baseline, 2024 inventory, 2030 target.
export const GHG_SERIES = [
  { year: 1990, value: 55.2, label: '55.2 Mt' },
  { year: 2024, value: 40.1, label: '40.1 Mt' },
  { year: 2030, value: 27.6, label: '27.6 Mt target' },
];
