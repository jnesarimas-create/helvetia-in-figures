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
export const GHG = {
  total2024: 43.0, // Mt CO2-equivalent, 2024
  total1990: 53.2, // Mt CO2-equivalent, 1990 baseline
  target2030: 26.6, // Mt, -50% vs 1990 (CO2 Act)
  perCapita2024: 4.8, // tonnes CO2e per person
  co2Only2024: 33.7, // Mt CO2, World Bank 2024
  changeVs1990: -19, // percent
};

// Trajectory points, all verified: 1990 baseline, 2024 inventory, 2030 target.
export const GHG_SERIES = [
  { year: 1990, value: 53.2, label: '53.2 Mt' },
  { year: 2024, value: 43.0, label: '43.0 Mt' },
  { year: 2030, value: 26.6, label: '26.6 Mt target' },
];
