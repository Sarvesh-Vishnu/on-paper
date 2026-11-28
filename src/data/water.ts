// Water on Paper: data for the essay page.
//
// Two parts:
//  1. Kept from the original port (prototype "Water on Paper.dc.html"): the
//     stress scale, the Neer state cartogram rows and their helpers, and the
//     1,000-drops earth-grid constants. Straight apostrophes in prose were
//     converted to typographic ones; nothing else changed, except two Neer
//     notes revised in Nov 2026 (MP: the Indore toll is contested; TN: "Day
//     Zero" is a media phrase, not an official declaration).
//  2. Added for the Nov 2026 revision: the four figures' data, copied from the
//     revised draft's charts (Claude Doc "Water on Paper (revised)"), and the
//     2024 Functionality Assessment state scores that Neer now shows.
//
// Dependency-free.

/* ---------------------------------------------------------------- stress -- */

/** Groundwater-stress scale; index k maps to colour token `var(--s{k})`. */
export type StressLevel = 0 | 1 | 2 | 3 | 4;

/** STRESS — labels for stress levels 0–4. */
export const stress: string[] = [
  "Safe, under 40%",
  "Safe, 40–70%",
  "Semi-critical",
  "Critical",
  "Over-exploited",
];

/** Sources for the Neer state rows (Nov 2026 production pass). Stage of
 *  extraction = annual groundwater extraction ÷ annual extractable resource,
 *  state aggregates, CGWB 2025 Annexure-I; bands follow CGWB's unit bands
 *  (≤70 safe, 70–90 semi-critical, 90–100 critical, >100 over-exploited), with
 *  "safe" split at 40% for the colour scale. Contaminants = parameters above
 *  BIS limits in CGWB's Annual Ground Water Quality Report 2024 (May 2023
 *  samples; some iron/arsenic lists are 2019 data). Research trail:
 *  research/water/neer_states.json. */
export const neerSources = {
  stage: "https://www.jalshakti-dowr.gov.in/static/uploads/2025/11/711d8d476bbf498cd90f8038e7371227.pdf",
  quality: "https://cdnbbsr.s3waas.gov.in/s3a70dc40477bc2adceef4d2c90f47eb82/uploads/2024/12/202412311183956696.pdf",
  labs: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2225391",
};


/* ---------------------------------------------------------------- states -- */

export interface StateRow {
  /** Tile abbreviation shown on the cartogram. */
  ab: string;
  name: string;
  /** Cartogram grid position: CSS grid column (1–9)… */
  c: number;
  /** …and grid row. */
  r: number;
  region: string;
  stress: StressLevel;
  /** Stage of groundwater extraction, %, CGWB 2025 (state aggregate). */
  stage: number;
  source: string;
  /** Contaminant chips; the cartogram tile shows min(4, cont.length) dots. */
  cont: string[];
  note: string;
}

/** STATES — the 25 Indian states/UTs on the cartogram (grid-positioned). */
export const states: StateRow[] = [
  { ab: "LA", name: "Ladakh", c: 5, r: 1, region: "Trans-Himalaya", stress: 0, stage: 30.93, source: "Glacial melt & springs", cont: [], note: "CGWB’s 2024 quality report gives no separate figures for Ladakh, so a local test is the only guide." },
  { ab: "JK", name: "Jammu & Kashmir", c: 4, r: 1, region: "North", stress: 0, stage: 24.73, source: "Rivers & springs", cont: ["Nitrate", "Arsenic", "Iron"], note: "9.2% of CGWB’s 2024 samples were over the nitrate limit; arsenic and iron were over it in some districts." },
  { ab: "HP", name: "Himachal Pradesh", c: 4, r: 2, region: "Hills", stress: 0, stage: 38.5, source: "Himalayan rivers & springs", cont: ["Fluoride", "Nitrate", "Iron"], note: "9.4% of CGWB’s 2024 samples were over the nitrate limit." },
  { ab: "PB", name: "Punjab", c: 3, r: 2, region: "North-west", stress: 4, stage: 156.36, source: "Groundwater (tubewells)", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "Pumps 156% of the groundwater it can sustainably extract, the most of any state. 13.8% of CGWB’s 2024 samples were over the fluoride limit, and uranium was over it in 20 districts." },
  { ab: "UK", name: "Uttarakhand", c: 5, r: 2, region: "Hills", stress: 1, stage: 53.92, source: "Himalayan rivers & springs", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron"], note: "17.4% of CGWB’s 2024 samples were over the nitrate limit." },
  { ab: "HR", name: "Haryana", c: 3, r: 3, region: "North-west", stress: 4, stage: 136.75, source: "Groundwater & canals", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "Pumps 137% of its sustainable groundwater. 23.7% of CGWB’s 2024 samples were over the fluoride limit and 21.1% were too saline." },
  { ab: "DL", name: "Delhi", c: 4, r: 3, region: "Capital", stress: 3, stage: 92.1, source: "Yamuna, Ganga canal, groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "The only critical state or UT: it pumps 92% of its sustainable groundwater. 23.3% of CGWB’s 2024 samples were too saline and 20.4% were over the nitrate limit." },
  { ab: "RJ", name: "Rajasthan", c: 3, r: 4, region: "West (arid)", stress: 4, stage: 147.11, source: "Groundwater & tankers", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "Pumps 147% of its sustainable groundwater, and has India’s highest shares on all three state-level tests in CGWB’s 2024 samples: 49.5% over the nitrate limit, 48.6% too saline, 43.2% over the fluoride limit." },
  { ab: "UP", name: "Uttar Pradesh", c: 5, r: 3, region: "Gangetic plain", stress: 1, stage: 70.0, source: "Ganga basin & groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "Pumps exactly 70% of its sustainable groundwater, the edge of “safe”. Uranium was over the limit in 43 districts, more than in any other state, and arsenic in 29." },
  { ab: "BR", name: "Bihar", c: 6, r: 3, region: "Gangetic plain", stress: 1, stage: 46.2, source: "Groundwater & rivers", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "Arsenic was over the limit in 20 districts and iron in 33, in CGWB’s 2019 samples." },
  { ab: "AR", name: "Arunachal", c: 9, r: 2, region: "North-east", stress: 0, stage: 0.41, source: "Rain-fed rivers & springs", cont: ["Iron"], note: "CGWB tested only 12 samples here in 2024; iron was over the limit in two districts." },
  { ab: "GJ", name: "Gujarat", c: 2, r: 5, region: "West", stress: 1, stage: 55.95, source: "Narmada canal & groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Iron", "Salinity"], note: "19.6% of CGWB’s 2024 samples were too saline and 18.0% were over the nitrate limit." },
  { ab: "MP", name: "Madhya Pradesh", c: 4, r: 4, region: "Central", stress: 1, stage: 59.32, source: "Rivers, reservoirs & groundwater", cont: ["Fluoride", "Nitrate", "Uranium", "Iron", "Salinity"], note: "In Indore, named India’s cleanest city eight years running, sewage seeped into a drinking line in December 2025; how many died depends on who counted (chapter 04). Statewide, 22.6% of CGWB’s 2024 groundwater samples were over the nitrate limit." },
  { ab: "JH", name: "Jharkhand", c: 6, r: 4, region: "East", stress: 0, stage: 32.89, source: "Rivers & groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Iron"], note: "Iron was over the limit in 22 districts (2019 samples), and 5.8% of CGWB’s 2024 samples were over the nitrate limit." },
  { ab: "WB", name: "West Bengal", c: 7, r: 4, region: "East", stress: 1, stage: 45.19, source: "Groundwater & rivers", cont: ["Fluoride", "Nitrate", "Arsenic", "Iron", "Salinity"], note: "Arsenic was over the limit in six districts, including Malda, Murshidabad and Nadia; 8.7% of CGWB’s 2024 samples were over the nitrate limit." },
  { ab: "AS", name: "Assam", c: 8, r: 3, region: "North-east", stress: 0, stage: 14.45, source: "Brahmaputra basin & groundwater", cont: ["Arsenic", "Iron", "Salinity"], note: "Iron was over the limit in 17 districts; none of the 155 samples CGWB tested in 2024 was over the fluoride or nitrate limit." },
  { ab: "MH", name: "Maharashtra", c: 3, r: 5, region: "West", stress: 1, stage: 51.79, source: "Dams & reservoirs", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "35.7% of CGWB’s 2024 samples were over the nitrate limit." },
  { ab: "CG", name: "Chhattisgarh", c: 5, r: 4, region: "Central", stress: 1, stage: 48.18, source: "Rivers & groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "11.5% of CGWB’s 2024 samples were over the nitrate limit, and iron was over it in 18 districts." },
  { ab: "OD", name: "Odisha", c: 5, r: 5, region: "East coast", stress: 1, stage: 48.75, source: "Rivers & groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "14.4% of CGWB’s 2024 samples were over the nitrate limit, and iron was over it in 20 districts." },
  { ab: "TG", name: "Telangana", c: 4, r: 5, region: "South (Deccan)", stress: 1, stage: 46.69, source: "Reservoirs & groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Iron", "Salinity"], note: "27.5% of CGWB’s 2024 samples were over the nitrate limit and 14.9% over the fluoride limit, in 28 districts including Nalgonda." },
  { ab: "GA", name: "Goa", c: 3, r: 6, region: "West coast", stress: 0, stage: 23.3, source: "Rivers & reservoirs", cont: [], note: "None of the 10 samples CGWB tested in 2024 was over a limit, though ten samples cannot speak for a state." },
  { ab: "KA", name: "Karnataka", c: 4, r: 6, region: "South", stress: 1, stage: 66.49, source: "Reservoirs & groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "49.0% of CGWB’s 2024 samples were over the nitrate limit, second only to Rajasthan." },
  { ab: "AP", name: "Andhra Pradesh", c: 5, r: 6, region: "South-east coast", stress: 0, stage: 31.51, source: "Rivers & groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Iron", "Salinity"], note: "23.5% of CGWB’s 2024 samples were over the nitrate limit and 11.3% over the fluoride limit." },
  { ab: "KL", name: "Kerala", c: 3, r: 7, region: "South-west coast", stress: 1, stage: 49.95, source: "Rivers & high rainfall", cont: ["Fluoride", "Nitrate", "Arsenic", "Iron"], note: "6.7% of CGWB’s 2024 samples were over the nitrate limit; iron was over it in 10 districts (2019 samples)." },
  { ab: "TN", name: "Tamil Nadu", c: 4, r: 7, region: "South", stress: 2, stage: 73.5, source: "Reservoirs & groundwater", cont: ["Fluoride", "Nitrate", "Arsenic", "Uranium", "Iron", "Salinity"], note: "With Puducherry, one of only two semi-critical states and UTs: it pumps 73.5% of its sustainable groundwater. 37.8% of CGWB’s 2024 samples were over the nitrate limit." },
];


/* ---------------------------------------------- defaults (prototype state) -- */

/** Default neer-mini / state-dropdown selection (renderVals → selN*). */
export const defaultNeer = "MP";

/* ------------------------------------------------------------- helpers -- */

/** `stressLabel(k)` — label for a stress level; "" when out of range. */
export function stressLabel(k: number): string {
  return stress[k] ?? "";
}

/** Stress colour token: "var(--s" + stress + ")" (cartogram tiles, Neer pill). */
export function stressColor(k: number): string {
  return `var(--s${k})`;
}

/** `st(ab)` — state by abbreviation, falling back to the first row (Ladakh). */
export function stateByAb(ab: string): StateRow {
  return states.find((s) => s.ab === ab) ?? states[0]!;
}

/** STATES sorted by name for the Neer <select>, as `{ ab, name }`. */
export const stateOptions: { ab: string; name: string }[] = states
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((x) => ({ ab: x.ab, name: x.name }));

/** Neer region line: `region + " · " + stressLabel(stress)`. */
export function regionStressLine(row: { region: string; stress: number }): string {
  return `${row.region} · ${stressLabel(row.stress)}`;
}

/** Neer pill text: stage of extraction with its CGWB band. */
export function stageLine(row: { stage: number; stress: number }): string {
  const pct = row.stage.toLocaleString('en-IN', { maximumFractionDigits: 1 });
  return `${pct}% · ${stressLabel(row.stress)}`;
}

/* ------------------------------------------------------------ earth grid -- */
// buildEarth()/fillEarth() constants, for whichever section owns #wop_earth:
// 1000 dots total; on reveal (after a 420 ms delay) the LAST 25 dots are
// painted from the end backwards — 1 clay (scale 1.35, accessible surface
// freshwater), then 7 --water (scale 1.08, fresh groundwater), then 17
// --water-light (locked in ice); the other ~975 stay var(--paper-edge)
// (saltwater). Dot transition delay is randomised 0–0.6 s.
export const earthGrid = {
  total: 1000,
  delayMs: 420,
  fills: [
    { count: 1, bg: "var(--clay)", scale: 1.35 },
    { count: 7, bg: "var(--water)", scale: 1.08 },
    { count: 17, bg: "var(--water-light)", scale: 1.0 },
  ],
} as const;

/* ================================================================== *
 * Nov 2026 revision: figure data
 * ================================================================== */

/** Report links used by the figures and Neer. */
export const reportUrls = {
  fa2024: "https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf",
  fa2022: "https://jaljeevanmission.gov.in/sites/default/files/2022-10/national_report_of_functionality_assessment_2022.pdf",
  citizenCorner: "https://ejalshakti.gov.in/jjm/citizen_corner/villageinformation.aspx",
} as const;

/* ---- Figure 1: tests passed by households in villages reported fully tapped (FA 2024, s.4.7) ---- */
export interface TestRow {
  slug: string;
  test: string;
  pct: number;
}
export const villageTests: TestRow[] = [
  { slug: "tap", test: "Tap present", pct: 98.1 },
  { slug: "week", test: "Water in the last 7 days", pct: 86.5 },
  { slug: "schedule", test: "Water on schedule", pct: 83.6 },
  { slug: "quantity", test: "At least 55 litres a day", pct: 80.2 },
  { slug: "quality", test: "Passed microbial and pH tests", pct: 76.0 },
];
/** 2022 reference: homes meeting all three tests at once, Har Ghar Jal villages (FA 2022). */
export const allThree2022 = { label: "All three at once, 2022 (Har Ghar Jal villages)", pct: 69 };

/* ---- Figure 2: functionality by state, 2024 (FA 2024 national report, Table 6) ---- */
export interface FunctionalityRow {
  s: string;
  f: number;
}
export const functionalityByState: FunctionalityRow[] = [
  { s: "Ladakh", f: 96.2 },
  { s: "Puducherry", f: 92.3 },
  { s: "Himachal Pradesh", f: 89.2 },
  { s: "Andhra Pradesh", f: 86.6 },
  { s: "Jammu and Kashmir", f: 86.3 },
  { s: "Chhattisgarh", f: 85.2 },
  { s: "Tamil Nadu", f: 83.7 },
  { s: "Telangana", f: 83.0 },
  { s: "Odisha", f: 81.4 },
  { s: "Manipur", f: 81.2 },
  { s: "Maharashtra", f: 79.5 },
  { s: "Punjab", f: 79.0 },
  { s: "Uttarakhand", f: 78.4 },
  { s: "Haryana", f: 76.4 },
  { s: "India", f: 76.0 },
  { s: "Nagaland", f: 73.9 },
  { s: "West Bengal", f: 73.7 },
  { s: "Karnataka", f: 72.6 },
  { s: "Jharkhand", f: 72.0 },
  { s: "Andaman and Nicobar", f: 70.6 },
  { s: "Goa", f: 70.2 },
  { s: "Arunachal Pradesh", f: 69.4 },
  { s: "Assam", f: 69.0 },
  { s: "Meghalaya", f: 68.2 },
  { s: "Uttar Pradesh", f: 66.4 },
  { s: "Madhya Pradesh", f: 63.3 },
  { s: "Rajasthan", f: 60.1 },
  { s: "Mizoram", f: 59.6 },
  { s: "Bihar", f: 59.0 },
  { s: "Kerala", f: 56.4 },
  { s: "Gujarat", f: 47.3 },
  { s: "Lakshadweep", f: 41.4 },
  { s: "Tripura", f: 31.1 },
  { s: "Sikkim", f: 24.5 },
  { s: "Dadra & Nagar Haveli and Daman & Diu", f: 13.6 },
];

/** Neer tile abbreviation → the state's name in `functionalityByState`. Delhi is urban: not surveyed. */
const neerToFA: Record<string, string> = {
  LA: "Ladakh", JK: "Jammu and Kashmir", HP: "Himachal Pradesh", PB: "Punjab", UK: "Uttarakhand",
  HR: "Haryana", RJ: "Rajasthan", UP: "Uttar Pradesh", BR: "Bihar", AR: "Arunachal Pradesh",
  GJ: "Gujarat", MP: "Madhya Pradesh", JH: "Jharkhand", WB: "West Bengal", AS: "Assam",
  MH: "Maharashtra", CG: "Chhattisgarh", OD: "Odisha", TG: "Telangana", GA: "Goa",
  KA: "Karnataka", AP: "Andhra Pradesh", KL: "Kerala", TN: "Tamil Nadu",
};
export const functionalityIndia: number = functionalityByState.find((r) => r.s === "India")!.f;

/** Neer panel line for a state's 2024 functionality score. */
export function functionalityLine(ab: string): string {
  const name = neerToFA[ab];
  const row = name ? functionalityByState.find((r) => r.s === name) : undefined;
  if (!row) return "Not in the 2024 rural survey";
  return `${row.f}% · India ${functionalityIndia}%`;
}

/* ---- Figure 3: over-exploited groundwater assessment units, % (CGWB; PIB 2026) ---- */
export const overExploited: { year: number; pct: number }[] = [
  { year: 2004, pct: 14.7 },
  { year: 2009, pct: 13.7 },
  { year: 2011, pct: 16.2 },
  { year: 2013, pct: 15.7 },
  { year: 2017, pct: 17.2 },
  { year: 2020, pct: 16.0 },
  { year: 2022, pct: 14.2 },
  { year: 2023, pct: 11.2 },
  { year: 2024, pct: 11.13 },
  { year: 2025, pct: 10.8 },
];
/** Shares excluding Tamil Nadu, computed from CGWB unit counts. */
export const overExploitedExTN: { year: number; pct: number }[] = [
  { year: 2022, pct: 10.91 },
  { year: 2024, pct: 10.03 },
];
export const groundwaterMarks: { slug: string; year: number; label: string }[] = [
  { slug: "method", year: 2017, label: "Method changed" },
  { slug: "tn", year: 2023, label: "Tamil Nadu redrawn" },
];

/* ---- Figure 4: Bhagirathpura death toll, by who was counting ---- */
export interface TollRow {
  slug: string;
  date: string;
  who: string;
  /** Deaths the body linked to the water. */
  linked: number;
  /** Deaths it reviewed or had reported; 0 = no denominator given. */
  reported: number;
}
export const indoreToll: TollRow[] = [
  { slug: "jan2", date: "2 Jan", who: "State, first report", linked: 4, reported: 0 },
  { slug: "jan14", date: "14 Jan", who: "Medical-college audit", linked: 15, reported: 21 },
  { slug: "jan15", date: "15 Jan", who: "State to High Court", linked: 7, reported: 0 },
  { slug: "jan27", date: "27 Jan", who: "State, expert panel", linked: 16, reported: 23 },
  { slug: "feb12", date: "By 12 Feb", who: "Court commission", linked: 22, reported: 35 },
];

/** Contaminant line for a state (tool panel): the CGWB 2024 list, or an
 *  honest fallback when the report has no exceedance or no separate data. */
export function contLine(row: { ab: string; cont: string[] }): string {
  if (row.cont.length) return row.cont.join(', ');
  return row.ab === 'LA' ? 'No separate data for Ladakh' : 'None found in CGWB’s 2024 samples';
}
