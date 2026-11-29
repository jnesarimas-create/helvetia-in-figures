// Helvetia in Figures — prices and wages data.
// FSO Consumer Price Index (LIK), press release 3 Nov 2026 (base Dec 2025 = 100).

export const CPI = {
  indexOct2026: 101.7, // Dec 2025 = 100
  indexSep2026: 101.5,
  momOct2026: 0.2, // percent vs Sep 2026
  yoyOct2026: 1.5, // percent vs Oct 2025
  yoySep2026: 1.0, // percent vs Sep 2025
  yoyOct2025: 0.1, // percent, a year earlier
  coreOct2026: 100.6, // core inflation 1 (excl. fresh/seasonal, energy, fuel)
  coreYoy: 0.5,
  domesticIndex: 100.7, // domestic products
  domesticYoy: 0.8,
  importedIndex: 105.0, // imported products
  importedYoy: 3.7,
  domesticWeight: 77.8, // percent of basket, 2026 weights
  importedWeight: 22.2, // percent of basket, 2026 weights
  goodsIndex: 102.8,
  servicesIndex: 101.0,
  foodIndex: 102.0, // food and non-alcoholic beverages
  foodYoy: -0.2,
  foodWeight: 10.307, // percent of basket
  petroleumIndex: 139.4, // petroleum products
  petroleumYoy: 40, // percent vs Oct 2025
  housingRentalIndex: 101.4,
};

// CPI component index levels, October 2026 (Dec 2025 = 100), for the bar chart.
export const CPI_COMPONENTS = [
  { label: 'Petroleum products', value: 139.4 },
  { label: 'Imported products', value: 105.0 },
  { label: 'Goods', value: 102.8 },
  { label: 'Food & soft drinks', value: 102.0 },
  { label: 'Total index', value: 101.7 },
  { label: 'Housing rental', value: 101.4 },
  { label: 'Services', value: 101.0 },
  { label: 'Domestic products', value: 100.7 },
  { label: 'Core inflation', value: 100.6 },
];

// Year-on-year inflation, the three published points.
export const INFLATION_YOY = [
  { label: 'Oct 2025', value: 0.1 },
  { label: 'Sep 2026', value: 1.0 },
  { label: 'Oct 2026', value: 1.5 },
];

// Personal inflation calculator.
// The FSO publishes year-on-year change for domestic products (+0.8%) and
// imported products (+3.7%). A household's own inflation is the weighted
// average of the two, using its own domestic/imported spending mix. The
// presets are illustrative mixes, labelled as such on the page.
export const CALCULATOR = {
  domesticYoy: 0.8,
  importedYoy: 3.7,
  officialYoy: 1.5,
  presets: [
    { id: 'zurich', label: 'Zurich', spend: 4200, imported: 40, note: 'Electronics, clothes, travel' },
    { id: 'bern', label: 'Bern', spend: 7800, imported: 25, note: 'Mostly Swiss food and services' },
    { id: 'ticino', label: 'Ticino', spend: 3400, imported: 12, note: 'Small flat, local services' },
  ],
};

// Wages: FSO Swiss Earnings Structure Survey (LSE) 2024, first results
// published 25 Nov 2025. Gross monthly wage, full-time (100%), standardised
// to 40 hours, including one twelfth of the 13th salary and bonuses.
export const WAGES = {
  medianMonthly: 7024, // CHF gross, median, 2024 (6,788 in 2022)
  bottomDecile: 4635, // CHF, 10% earn less than this
  topDecile: 12526, // CHF, 10% earn more than this
  // Quartiles from the same FSO LSE 2024 release (percentile table:
  // P10 4,635, P25 5,500, P50 7,024, P75 9,300, P90 12,526).
  bottomQuartile: 5500, // CHF, 25% earn less than this
  topQuartile: 9300, // CHF, 25% earn more than this
  // Median gross monthly wage by major region, 2024 (FSO LSE 2024, table px-x-0304010000_204).
  regions: [
    { label: 'Zurich', value: 7502 },
    { label: 'Northwestern Switzerland', value: 7156 },
    { label: 'Central Switzerland', value: 7092 },
    { label: 'Lake Geneva', value: 6998 },
    { label: 'Espace Mittelland', value: 6964 },
    { label: 'Eastern Switzerland', value: 6623 },
    { label: 'Ticino', value: 5708 },
  ],
};
