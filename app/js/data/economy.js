// Helvetia in Figures — economy and labour data.
// FSO/SECO (CHF) figures; every figure names its year. GDP growth and CPI
// annual averages are the FSO national-accounts / CPI series; the 2026
// growth figure is the SECO Expert Group forecast of September 2026.

export const ECONOMY = {
  gdpNominalUsd: 937.4, // billion USD, World Bank 2024
  gdpPerCapitaUsd: 104340, // USD, World Bank 2024
  gdpNominalChf: 805, // billion CHF, nominal, FSO national accounts 2024
  gdpPerCapitaNominalChf: 88900, // CHF, nominal, 805bn / 9.05m residents 2024
  gdpRealChf: 742, // billion CHF, real, FSO/BFS 2024
  gdpPerCapitaChf: 82284, // CHF, real, FSO/BFS 2024
  realGrowth2024: 1.5, // percent, OECD/SECO 2024
  realGrowth2025: 1.3, // percent, FSO national accounts 2025
  forecast2026: 1.7, // percent, SECO Expert Group forecast, Sep 2026
  inflation2024: 1.1, // CPI, percent, FSO 2024
  medianWageChf: 7024, // gross monthly wage, median, FSO LSE 2024 (6,788 in 2022)
  labourForce2024: 67.1, // participation rate, percent, 2024
  sectors: [
    { name: 'Services', share: 73.8 },
    { name: 'Industry', share: 25.6 },
    { name: 'Agriculture', share: 0.6 },
  ], // percent of GDP, FSO 2022
  gdpSeries: [
    { year: 2000, chf: 477 },
    { year: 2005, chf: 507 },
    { year: 2010, chf: 603 },
    { year: 2015, chf: 668 },
    { year: 2020, chf: 706 },
    { year: 2024, chf: 742 },
  ], // real GDP, billion CHF, FSO/BFS
};

// SECO labour market, October 2026 (press release 5 Nov 2026).
export const JOBS_2026 = {
  rate: 3.0, // registered unemployment, percent, Oct 2026
  rateAdjusted: 3.1, // seasonally adjusted, percent
  unemployed: 141015, // registered at end of Oct 2026
  moreThanYearAgo: 5803, // +4.3% year on year
  jobSeekers: 230001, // registered job seekers, 4.9% of labour force
  youth: 3.2, // age 15-24
  age25to49: 3.3,
  age50to64: 2.7,
  frenchSpeaking: 4.1, // French-speaking Switzerland + Ticino
  germanSpeaking: 2.5,
  geneva: 5.3, // highest canton
  vaud: 4.8,
  baselStadt: 4.4,
  zurich: 2.9,
  ticino: 2.9,
};

// The two official unemployment measures, 2024 (same year, both verified).
export const UNEMPLOYMENT_MEASURES = {
  seco2024: 2.4, // registered, percent, SECO 2024 average
  secoPersons2024: 112563, // registered on average, 2024
  ilo2024: 4.1, // ILO definition, percent, 2024
};

// Macro dual series for the cover chart: real GDP growth (FSO national
// accounts; 2026 is the SECO Expert Group forecast, Sep 2026) against CPI
// inflation (FSO annual averages; 2026 is the October year-on-year rate,
// not an annual average, and is labelled as such on the chart).
export const MACRO = {
  gdp: [
    { year: 2019, value: 1.2 },
    { year: 2020, value: -2.4 },
    { year: 2021, value: 4.2 },
    { year: 2022, value: 2.7 },
    { year: 2023, value: 0.7 },
    { year: 2024, value: 1.5 },
    { year: 2025, value: 1.3 },
    { year: 2026, value: 1.7, forecast: true },
  ],
  cpi: [
    { year: 2019, value: 0.4 },
    { year: 2020, value: -0.7 },
    { year: 2021, value: 0.6 },
    { year: 2022, value: 2.8 },
    { year: 2023, value: 2.1 },
    { year: 2024, value: 1.1 },
    { year: 2025, value: 0.2 },
    { year: 2026, value: 1.5, octYoy: true },
  ],
};

// Unemployment benchmark, Q3 2026 / October 2026 (latest published).
// Swiss ILO rate from the FSO Swiss Labour Force Survey (press release
// 12 Nov 2026); EU and neighbours from the same FSO release and Eurostat.
export const UNEMPLOYMENT_BENCHMARK = {
  swiss: [
    { label: 'SECO registered', value: 3.0, note: 'Oct 2026' },
    { label: 'Registered job seekers', value: 4.9, note: 'Oct 2026' },
    { label: 'ILO definition', value: 5.6, note: 'Q3 2026' },
  ],
  europe: [
    { label: 'Switzerland (ILO)', value: 5.6 },
    { label: 'European Union', value: 6.2 },
    { label: 'Germany', value: 4.2 },
    { label: 'Austria', value: 6.1 },
    { label: 'Italy', value: 6.5 },
    { label: 'France', value: 8.4 },
  ],
};
