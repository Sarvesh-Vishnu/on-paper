// Air on Paper: figure data. Every value is the verified chart data from the
// Claude Doc "On Paper — Volume I", tab "02 · Air on Paper" (rev 39, drafted
// and fact-checked Nov 2026); sources are in each Figure's source line and in
// the Ledger (src/components/air/EndMatter.astro).

/* ---- Punjab's counted farm fires, 15 Sep–30 Nov each season (MoEFCC via PIB; Lok Sabha via AIR) ---- */
export const fireSeasons: { year: string; fires: number }[] = [
  { year: '2020', fires: 83002 },
  { year: '2021', fires: 71304 },
  { year: '2022', fires: 49922 },
  { year: '2023', fires: 36663 },
  { year: '2024', fires: 10909 },
  { year: '2025', fires: 5114 },
];

/* ---- Annual PM2.5 standards against the air (WHO 2021; CPCB NAAQS 2009; AQLI 2025, 2023 data) ---- */
export const ladder: { key: string; label: string; v: number; kind: 'science' | 'paper' | 'air' }[] = [
  { key: 'who-aqg', label: 'WHO guideline, 2021', v: 5, kind: 'science' },
  { key: 'who-it4', label: 'WHO interim target 4', v: 10, kind: 'science' },
  { key: 'who-it3', label: 'WHO interim target 3', v: 15, kind: 'science' },
  { key: 'who-it2', label: 'WHO interim target 2', v: 25, kind: 'science' },
  { key: 'who-it1', label: 'WHO interim target 1, the weakest', v: 35, kind: 'science' },
  { key: 'naaqs', label: 'India’s legal limit, since 2009', v: 40, kind: 'paper' },
  { key: 'india', label: 'Average Indian, 2023', v: 41, kind: 'air' },
  { key: 'delhi', label: 'Delhi resident, 2023', v: 88.4, kind: 'air' },
];

/* ---- PM2.5 by state and UT, 2023, and years gained at WHO's line (AQLI 2025; 37 regions) ---- */
export const statePM: { label: string; pm: number; yrs: number }[] = [
  { label: 'Delhi', pm: 88.4, yrs: 8.2 },
  { label: 'Bihar', pm: 60.1, yrs: 5.4 },
  { label: 'Haryana', pm: 58.7, yrs: 5.3 },
  { label: 'Uttar Pradesh', pm: 56.2, yrs: 5.0 },
  { label: 'Chhattisgarh', pm: 51.5, yrs: 4.6 },
  { label: 'Punjab', pm: 49.6, yrs: 4.4 },
  { label: 'Tripura', pm: 47.1, yrs: 4.1 },
  { label: 'West Bengal', pm: 46.9, yrs: 4.1 },
  { label: 'Chandigarh', pm: 44.8, yrs: 3.9 },
  { label: 'Jharkhand', pm: 42.1, yrs: 3.6 },
  { label: 'Rajasthan', pm: 38.3, yrs: 3.3 },
  { label: 'Sikkim', pm: 37.2, yrs: 3.2 },
  { label: 'Madhya Pradesh', pm: 36.8, yrs: 3.1 },
  { label: 'Odisha', pm: 36.4, yrs: 3.1 },
  { label: 'Maharashtra', pm: 33.9, yrs: 2.8 },
  { label: 'Uttarakhand', pm: 33.2, yrs: 2.8 },
  { label: 'Daman and Diu', pm: 31.9, yrs: 2.6 },
  { label: 'Gujarat', pm: 29.5, yrs: 2.4 },
  { label: 'Telangana', pm: 29.3, yrs: 2.4 },
  { label: 'Meghalaya', pm: 28.8, yrs: 2.3 },
  { label: 'Dadra and Nagar Haveli', pm: 28.7, yrs: 2.3 },
  { label: 'Assam', pm: 28.4, yrs: 2.3 },
  { label: 'Goa', pm: 27.4, yrs: 2.2 },
  { label: 'Andhra Pradesh', pm: 26.0, yrs: 2.1 },
  { label: 'Manipur', pm: 25.5, yrs: 2.0 },
  { label: 'Himachal Pradesh', pm: 24.5, yrs: 1.9 },
  { label: 'Mizoram', pm: 24.5, yrs: 1.9 },
  { label: 'Nagaland', pm: 22.5, yrs: 1.7 },
  { label: 'Tamil Nadu', pm: 22.5, yrs: 1.7 },
  { label: 'Puducherry', pm: 22.2, yrs: 1.7 },
  { label: 'Karnataka', pm: 21.4, yrs: 1.6 },
  { label: 'Jammu and Kashmir', pm: 21.3, yrs: 1.6 },
  { label: 'Lakshadweep', pm: 19.6, yrs: 1.4 },
  { label: 'Kerala', pm: 18.5, yrs: 1.3 },
  { label: 'Andaman and Nicobar', pm: 14.9, yrs: 1.0 },
  { label: 'Arunachal Pradesh', pm: 14.2, yrs: 0.9 },
  { label: 'Ladakh', pm: 7.8, yrs: 0.3 },
];

/* ---- Delhi's monthly average of daily AQI, 2025 (CAQM via PIB, 31 Dec 2025; December may be partial) ---- */
export const delhiAQI: { month: string; aqi: number }[] = [
  { month: 'Jan', aqi: 306 }, { month: 'Feb', aqi: 214 }, { month: 'Mar', aqi: 170 },
  { month: 'Apr', aqi: 210 }, { month: 'May', aqi: 170 }, { month: 'Jun', aqi: 141 },
  { month: 'Jul', aqi: 78 }, { month: 'Aug', aqi: 89 }, { month: 'Sep', aqi: 105 },
  { month: 'Oct', aqi: 223 }, { month: 'Nov', aqi: 354 }, { month: 'Dec', aqi: 351 },
];

/* ---- NCAP funds used, by category, 2019-20 to 18 Feb 2026 (CSE analysis of PRANA, via Down To Earth) ---- */
export const spending: { key: string; label: string; pct: number }[] = [
  { key: 'dust', label: 'Road dust', pct: 67.13 },
  { key: 'vehicles', label: 'Vehicle emissions', pct: 13.71 },
  { key: 'biomass', label: 'Biomass burning', pct: 11.47 },
  { key: 'industry', label: 'Industrial pollution', pct: 0.8 },
];
export const spendingOther = Math.round((100 - spending.reduce((s, r) => s + r.pct, 0)) * 100) / 100;

/* ---- Programme cities, PM10 2025-26 against 2017-18 (Rajya Sabha via PIB, 2026; PIB 7 Sep 2026) ---- */
export const cityCount: { key: string; stage: string; n: number }[] = [
  { key: 'all', stage: 'Cities in the programme', n: 130 },
  { key: 'lower', stage: 'Less PM10 than in 2017-18', n: 108 },
  { key: 'cut20', stage: 'Cut by more than 20%', n: 72 },
  { key: 'cut40', stage: 'Cut by more than 40% (top goal)', n: 26 },
  { key: 'meets', stage: 'Within India’s PM10 limit', n: 14 },
];
