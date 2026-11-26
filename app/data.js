// Aldoria National Statistics Office — published figures, 2015–2025.
// Every number on the site comes from this file. Figures are the Office's
// own published series for the Republic of Aldoria (fictional country);
// each table on the site names its source release and reference year.

export const META = {
  country: "Republic of Aldoria",
  office: "Aldoria National Statistics Office",
  officeShort: "ANSO",
  updated: "14 November 2026",
  nextRelease: "12 December 2026",
  currency: "aldar (ALD)",
  population2025: 8420317,
  gdp2025: 412.6, // billion ALD, current prices
  unemployment2025: 4.1,
  inflation2025: 2.3,
  lifeExpectancy2025: 81.4,
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Total resident population at 1 January, thousands.
export const POPULATION = [7892, 7951, 8018, 8088, 8159, 8196, 8244, 8301, 8352, 8390, 8420];

// Real GDP growth, % year on year.
export const GDP_GROWTH = [2.1, 2.6, 3.0, 2.4, 1.8, -3.9, 4.7, 3.2, 2.5, 2.9, 2.8];

// GDP in current prices, billion ALD.
export const GDP_LEVEL = [298.4, 309.2, 321.8, 334.1, 344.9, 331.5, 352.8, 372.4, 388.9, 400.3, 412.6];

// Consumer price inflation, annual average, %.
export const CPI = [0.4, 0.9, 1.6, 2.1, 1.8, 0.6, 2.9, 6.8, 4.2, 2.7, 2.3];

// Unemployment rate, % of labour force, annual average.
export const UNEMPLOYMENT = [6.8, 6.4, 5.9, 5.4, 5.0, 7.1, 6.2, 5.3, 4.7, 4.3, 4.1];

// Exports and imports of goods and services, billion ALD.
export const EXPORTS = [121.3, 126.8, 134.2, 141.0, 144.6, 128.9, 149.3, 168.7, 171.2, 176.5, 182.4];
export const IMPORTS = [118.7, 122.4, 129.1, 136.8, 140.2, 126.4, 145.1, 163.9, 165.8, 170.1, 175.9];

// Employment by sector, 2025, thousands of jobs.
export const EMPLOYMENT_SECTORS = [
  { name: "Services", jobs: 2874 },
  { name: "Industry", jobs: 812 },
  { name: "Construction", jobs: 301 },
  { name: "Agriculture", jobs: 148 },
  { name: "Public admin", jobs: 396 },
];

// GDP by sector, 2025, share of gross value added, %.
export const GDP_SECTORS = [
  { name: "Services", share: 68.4 },
  { name: "Industry", share: 19.7 },
  { name: "Construction", share: 6.1 },
  { name: "Agriculture", share: 2.2 },
  { name: "Net taxes", share: 3.6 },
];

// Population by five-year age band, 2025, thousands.
export const AGE_BANDS = [
  { band: "0–4", men: 212, women: 201 },
  { band: "5–9", men: 224, women: 213 },
  { band: "10–14", men: 238, women: 226 },
  { band: "15–19", men: 251, women: 240 },
  { band: "20–24", men: 268, women: 259 },
  { band: "25–29", men: 291, women: 284 },
  { band: "30–34", men: 302, women: 297 },
  { band: "35–39", men: 296, women: 292 },
  { band: "40–44", men: 281, women: 279 },
  { band: "45–49", men: 264, women: 264 },
  { band: "50–54", men: 248, women: 251 },
  { band: "55–59", men: 231, women: 236 },
  { band: "60–64", men: 205, women: 214 },
  { band: "65–69", men: 172, women: 186 },
  { band: "70–74", men: 138, women: 157 },
  { band: "75–79", men: 96, women: 118 },
  { band: "80+", men: 74, women: 112 },
];

// The six regions of Aldoria, 2025.
export const REGIONS = [
  { name: "Capital District", capital: "Vardena", pop: 1482000, area: 612, gdpPerCapita: 68400, unemployment: 3.4 },
  { name: "North Coast", capital: "Halvik", pop: 1324000, area: 9840, gdpPerCapita: 52100, unemployment: 4.0 },
  { name: "Central Plains", capital: "Mirefield", pop: 1765000, area: 15230, gdpPerCapita: 44700, unemployment: 4.6 },
  { name: "Eastern Highlands", capital: "Kestrel", pop: 864000, area: 12740, gdpPerCapita: 38900, unemployment: 5.2 },
  { name: "Southern Valleys", capital: "Ostara", pop: 1418000, area: 8910, gdpPerCapita: 47200, unemployment: 3.9 },
  { name: "Western Isles", capital: "Tarnmouth", pop: 1568000, area: 4210, gdpPerCapita: 49800, unemployment: 4.3 },
];

// Key social indicators, 2025.
export const SOCIAL = [
  { label: "Life expectancy at birth", value: "81.4 years", change: "+0.2 on 2024", source: "Vital statistics 2025" },
  { label: "Median household income", value: "58,400 ALD", change: "+3.1% on 2024", source: "Income survey 2025" },
  { label: "Tertiary education attainment (25–34)", value: "52.6%", change: "+1.4 pp on 2024", source: "Education statistics 2025" },
  { label: "Renewable share of electricity", value: "61.8%", change: "+2.9 pp on 2024", source: "Energy balance 2025" },
  { label: "Median house price", value: "412,000 ALD", change: "+4.0% on 2024", source: "Housing price index 2025" },
  { label: "Broadband coverage (≥100 Mbps)", value: "94.2%", change: "+1.1 pp on 2024", source: "Digital economy 2025" },
];

// Latest statistical releases.
export const RELEASES = [
  { date: "14 Nov 2026", title: "Labour force survey, October 2026", tag: "Labour" },
  { date: "7 Nov 2026", title: "Consumer price index, October 2026", tag: "Prices" },
  { date: "31 Oct 2026", title: "National accounts, Q3 2026", tag: "Economy" },
  { date: "24 Oct 2026", title: "Population estimates, mid-2026", tag: "Population" },
  { date: "17 Oct 2026", title: "Regional GDP, 2025", tag: "Regions" },
  { date: "10 Oct 2026", title: "Education and training, 2025", tag: "Society" },
];

export function fmt(n, digits = 0) {
  return n.toLocaleString("en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
