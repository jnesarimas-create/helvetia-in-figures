# Helvetia in Figures — Switzerland in numbers

[![Best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/bounty/best-national-statistics-site-20261126-0539/jnesarimas-create/helvetia-in-figures/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/bounty/best-national-statistics-site-20261126-0539/jnesarimas-create/helvetia-in-figures/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An original national statistics site for Switzerland: population, economy,
prices and energy, every figure with its source and year — built to Revision 2
of the make.fun bounty brief (Gemini's strict audit applied).

- **Overview** — 9,127,100 residents at 31 Dec 2025 (FSO, +0.8% YoY),
  3.0% unemployment (SECO, Oct 2026), +1.5% inflation (FSO, Oct 2026),
  CHF 805bn GDP (FSO, 2024). A 26-canton hex choropleth with a metric
  toggle and live canton inspector, beside a growth-vs-inflation chart
  (real GDP vs CPI, 2019–2026, SECO forecast +1.7% for 2026).
- **Demographics** — the 2025 turning point (65+ now outnumber under-20),
  a 21-cohort population pyramid, age structure 1980 / 2000 / 2025,
  languages as bars (multi-response shares sum to 98.6%), and all 26
  cantons in a sortable, searchable table with offline CSV download.
- **Economy & labour** — CHF 805bn GDP, CHF 88,900 per person (FSO 2024),
  real growth +1.5% (2024) and +1.3% (2025), SECO vs ILO unemployment
  explained (2.4% vs 4.1% in 2024; ILO 5.6% in Q3 2026), jobs by age
  and region.
- **Prices & wages** — CPI 101.7, +1.5% YoY (FSO, Oct 2026), a personal
  inflation calculator (domestic +0.8% / imported +3.7%, three household
  presets), and an unemployment benchmark (SECO 3.0% vs ILO 5.6% vs EU
  6.2%, with a Switzerland / Europe toggle).
- **Energy & climate** — 67.5 TWh generated in 2025 (SFOE, −16.7% after
  the record 81.1 TWh of 2024), 55.5% hydropower, 94.7% low-carbon,
  43.0 Mt of greenhouse gases in 2024 (FOEN, −27.3% vs 1990), with a
  share-% / TWh toggle on the electricity mix.
- **Data explorer** — 50 indicators, searchable, filterable by domain,
  sortable, with copy-citation per row.

The site is plain static files under `app/` — no build step, no network
requests, works on desktop and phone. Charts are hand-drawn SVG from the
site's own data. Only the shell, one stylesheet and a tiny router load
first (3 files, 4,100 bytes gzip-9); every view, chart and dataset loads
on demand via dynamic `import()`. Run it with `node serve.ts`
(http://localhost:8080). Screenshots: `screenshots/` (4 shots, each
≤256 KiB, 0 console errors, 0 external requests).

Entry for the make.fun bounty
[best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
Proposed repository name: **helvetia-in-figures**.
