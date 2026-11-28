// Source to Tap data. Originally extracted from the prototype's logic class;
// route text rewritten from sourced fact-checks in Nov 2026 (see `km` below).
//
// Extracted from `Source to Tap.dc.html` (class Component extends DCLogic,
// lines 256–623). Table names mirror the prototype's, lowercased:
//   STATIONS → stations, STRESS → stress, FEATURED → featured,
//   STATES → states, JOURNEYS → journeys.
// The only transform applied is the repo standard: the prototype's JS
// escape sequences (backslash-u2019 etc.) are decoded to the literal
// characters ’ “ ” … ≈ –. No straight apostrophes existed in the prose;
// numbers, URLs and proper names are untouched.
//
// ROUTE vs SNAPSHOT (the prototype's `hasRoute()` gate):
//   Exactly the 8 `featured` states — TN, RJ, DL, KL, MH, PB, GJ, WB — have a
//   key in `journeys` and therefore a full six-stage source-to-tap route (plus
//   a seventh "Where it leaks" loss step). The other 17 `states` rows are
//   SNAPSHOT-ONLY: the cartogram renders them dimmed (opacity .34), the pick
//   panel shows region/source/contaminants/stress, and the journey section
//   falls back to `copy.snapshotTagline` + the featured-list chips instead of
//   the scroll route. Render code must gate on `hasRoute(ab)` exactly as the
//   prototype does (`!!JOURNEYS[selected]`).

/** The six fixed stations of every route (prototype STATIONS, lines 257–264).
 *  `label` is the spine/step kicker; index order is the stage order. */
export interface Station {
  k: 'source' | 'store' | 'treat' | 'distribute' | 'local' | 'tap';
  label: string;
}

export const stations: Station[] = [
  { k: 'source', label: 'Source' },
  { k: 'store', label: 'Storage' },
  { k: 'treat', label: 'Treatment' },
  { k: 'distribute', label: 'Distribution' },
  { k: 'local', label: 'Local tank' },
  { k: 'tap', label: 'Your tap' },
];

/** Stress scale and state rows are shared with the essay's Neer map, so the
 *  tool and the essay show the same sourced data: stage of groundwater
 *  extraction (CGWB 2025) and contaminants above BIS limits (CGWB quality
 *  report 2024). See src/data/water.ts and research/water/neer_states.json. */
export { stress, states, neerSources } from './water';
export type { StateRow, StressLevel as StressIndex } from './water';

/** The 8 states with a full charted route (prototype FEATURED, line 266). */
export type FeaturedAb = 'TN' | 'RJ' | 'DL' | 'KL' | 'MH' | 'PB' | 'GJ' | 'WB';

/** Order matters: it is the cartogram lit-tile set, the featured-chip list,
 *  the <select> option order, and the tie-break order of the compare chart. */
export const featured: FeaturedAb[] = ['TN', 'RJ', 'DL', 'KL', 'MH', 'PB', 'GJ', 'WB'];

/** Default selection (prototype data-props `defaultState` default, line 255;
 *  the state initialiser also falls back to 'TN' on any invalid prop). */
export const defaultState: FeaturedAb = 'TN';

/** One of the six route stages; `stages[i]` pairs with `stations[i]`. */
export interface JourneyStage {
  /** The stage headline (serif h3 in the step; spine label when active). */
  facility: string;
  /** The stage body paragraph. */
  detail: string;
}

/** The seventh, clay-coloured "Where it leaks" step. */
export interface JourneyLoss {
  title: string;
  points: string[];
}

export interface Journey {
  /** "Following the route" line, e.g. 'Chennai · Tamil Nadu'. */
  context: string;
  /** Italic serif dek under "How the water reaches you in {state}." */
  tagline: string;
  /** The route's longest sourced leg, in km, or null when no single leg could
   *  be sourced (DL, KL, PB). It measures different things per state, and
   *  `kmNote` says which: RJ 649 = Indira Gandhi feeder + main canal from
   *  Harike; GJ 458 = Narmada Main Canal; TN 177 = Krishna canal, Kandaleru to
   *  Poondi; MH 110 = Tansa lake to the city; WB 40 = treated-water main from
   *  Palta. Nov 2026 production pass: every route was fact-checked; the
   *  research trail is research/water/routes_a.json and routes_b.json. */
  km: number | null;
  /** Mono caption under the big km figure — the per-state disclosure of what
   *  `km` actually measures. */
  kmNote: string;
  /** The quoted serif line closing the dark "Distance" section. */
  signature: string;
  /** Exactly 6, in `stations` order. */
  stages: JourneyStage[];
  loss: JourneyLoss;
  /** 2–4 sources for the route's claims, shown under the route. */
  sources: { title: string; url: string }[];
}

/** Full routes for the 8 featured states (prototype JOURNEYS, lines 296–409). */
export const journeys: Record<FeaturedAb, Journey> = {
  TN: {
    context: "Chennai · Tamil Nadu",
    tagline: "The city that added the sea to its sources.",
    km: 177,
    kmNote: "Krishna water runs about 177 km by open canal from Kandaleru reservoir in Andhra Pradesh to Poondi lake; desalinated seawater supplies part of the city every day.",
    signature: "Rain-fed lakes, a distant river, groundwater and the sea, all for one city’s taps.",
    stages: [
      { facility: "Rain, lakes, a distant river and the sea", detail: "Chennai’s lakes fill mainly in the north-east monsoon, which brings about half of Tamil Nadu’s yearly rain; Krishna water arrives by a 177 km open canal, and three desalination plants supply part of the city daily." },
      { facility: "Poondi · Red Hills · Cholavaram · Chembarambakkam · Thervoy Kandigai · Veeranam", detail: "The lakes carry the city through the dry months. On 21 June 2019 the four main reservoirs held 0.2% of capacity; the press called it Chennai’s “Day Zero,” though officials ran no countdown." },
      { facility: "Conventional plants and reverse osmosis", detail: "Lake water is filtered and chlorinated in conventional plants; seawater is pushed through reverse-osmosis membranes at high pressure to remove the salt." },
      { facility: "Metro Water mains and a fleet of tanker lorries", detail: "Chennai Metro Water (CMWSSB) pipes reach much of the city; where they don’t, or run short, Metro Water runs about 3,200 tanker trips a day (May 2026)." },
      { facility: "Rooftop harvesting and a household sump", detail: "A 2003 state law made rainwater harvesting compulsory for buildings, on pain of losing the water connection; homes store water in sumps and rooftop tanks and book tankers to top up." },
      { facility: "Rationed, and uneven street by street", detail: "Supply varies by street: parts of Kolathur get water three days a week, and in Pulianthope families get about 100 litres every other day from a tanker and buy cans for the rest." },
    ],
    loss: {
      title: "One monsoon, and the sea every day",
      points: [
        "After the poor 2018 monsoon, Puzhal and Cholavaram lakes dried up completely by June 2019.",
        "Desalination is energy-hungry, about 100 megawatts for the planned 400-million-litre-a-day plant, and returns very salty brine to the sea.",
        "In June 2019 the four main lakes fell to 0.2% of capacity, which shows how thin the margin is.",
      ],
    },
    sources: [
      { title: "DT Next: Chennai's three desalination plants and daily supply (3 Sept 2026)", url: "https://www.dtnext.in/news/chennai/new-desal-plant-to-reduce-chennais-dependence-on-monsoon" },
      { title: "DT Next: Krishna canal runs 177 km from Kandaleru to Poondi (30 Aug 2026)", url: "https://www.dtnext.in/news/tamilnadu/tamil-nadu-residents-seek-krishna-canal-repairs-before-monsoon-2" },
      { title: "NASA Earth Observatory: Chennai's four reservoirs at 0.2% capacity, June 2019", url: "https://science.nasa.gov/earth/earth-observatory/water-shortages-in-india-145242" },
      { title: "Tamil Nadu Municipal Laws (Second Amendment) Act, 2003: rainwater harvesting mandate", url: "https://www.legitquest.com/act/tamil-nadu-municipal-laws-second-amendment-act-2003/4380" },
    ],
  },
  RJ: {
    context: "Jaipur & the Thar · Rajasthan",
    tagline: "Half its rural homes still had no tap in January 2025.",
    km: 649,
    kmNote: "The Indira Gandhi Canal carries Sutlej and Beas water from Harike barrage in Punjab: a 204 km feeder, then a 445 km main canal into the Thar, one of India’s biggest canal projects.",
    signature: "A 649 km canal, and still a pot carried home.",
    stages: [
      { facility: "Deep borewells, a desert canal, and the rain", detail: "Villages pump groundwater, and 43% of CGWB’s Rajasthan samples exceeded the fluoride limit; the Indira Gandhi Canal brings Sutlej and Beas water 649 km into the Thar; tankas store the rain." },
      { facility: "Household tankas and the Bisalpur dam", detail: "Underground cisterns called tankas hold a family’s drinking water in the Thar; Jaipur pipes water from the Bisalpur dam, 120 km away." },
      { facility: "Defluoridation and RO, where they exist", detail: "Community RO and defluoridation units treat some of the worst water, but in April 2024 over half of Rajasthan’s quality-affected habitations still had no JJM coverage (CAG)." },
      { facility: "Long pipelines, tankers, and a walk", detail: "Rural pipelines run long distances. Where water is not piped to the home, a woman usually fetches it: in 71% of such households across India (NFHS-5)." },
      { facility: "The household tanka and matka", detail: "In the Thar, a family’s underground tanka is often its drinking-water store; where the pipe has reached, a village overhead tank feeds the taps." },
      { facility: "Intermittent, or none at all", detail: "In January 2025 only 49.61% of rural households had a tap connection, and Rajasthan ranked 30th to 34th of 34 in the Jal Jeevan Survekshan (CAG)." },
    ],
    loss: {
      title: "Half the homes, no tap yet",
      points: [
        "Years of high-fluoride water can cause skeletal fluorosis; WHO says the crippling form usually needs over 10 mg per litre.",
        "Rajasthan has India’s highest share of groundwater samples over the fluoride limit: 43%.",
        "The west leans on one canal, and Jaipur on the rain-fed Bisalpur dam, which never filled between 2007 and 2010 (CAG).",
      ],
    },
    sources: [
      { title: "CAG: Performance audit of Jal Jeevan Mission in Rajasthan, executive summary (2026)", url: "https://cag.gov.in/uploads/download_audit_report/2026/3.-Executive-Summary-06a87f03eeec952.22369051.pdf" },
      { title: "CGWB: Annual Ground Water Quality Report 2024 (fluoride, sec. 4.3)", url: "https://cdnbbsr.s3waas.gov.in/s3a70dc40477bc2adceef4d2c90f47eb82/uploads/2024/12/202412311183956696.pdf" },
      { title: "IWAI: Feasibility report, Indira Gandhi Canal (NW-45), canal lengths", url: "https://iwai.gov.in/sites/default/files/2024-06/nw-45_final_fr_igl_canal.pdf" },
      { title: "CAG Rajasthan Civil 2010, ch. 2: Drinking water supply in Jaipur (Bisalpur)", url: "https://www.cag.gov.in/uploads/download_audit_report/2010/Rajasthan_Civil_2010_Chapter-2.pdf" },
    ],
  },
  DL: {
    context: "Delhi · National Capital Territory",
    tagline: "A capital that brings about nine-tenths of its piped water from other states.",
    km: null,
    kmNote: "The Upper Ganga Canal carries Ganga water from Haridwar to Muradnagar, where a pipeline takes it to Delhi; with Yamuna and Bhakra-Beas water, about 90% of the Delhi Jal Board’s (DJB) supply comes from other states.",
    signature: "Borrowed rivers, then a grid where half the water goes unbilled.",
    stages: [
      { facility: "About 90% river water from other states", detail: "Delhi draws Yamuna water released in Haryana, Bhakra-Beas water through the Munak canals and Ganga water from the Upper Ganga Canal, while groundwater has fallen 20 to 30 metres in places." },
      { facility: "Wazirabad pond and feeder canals", detail: "The Yamuna is held at the Wazirabad pond; when its level fell short on 27% of days in 2017-22, two plants could not run at full capacity (CAG)." },
      { facility: "Nine plants, from Wazirabad to Sonia Vihar", detail: "When ammonia from upstream spikes at Wazirabad, the Wazirabad and Chandrawal plants cut output, and DJB warns of low pressure across their areas." },
      { facility: "15,000 km of mains, and the tanker", detail: "About half of DJB’s water, 51-53% in 2017-22, earns no revenue (CAG); areas without pipes rely on some 1,240 tankers a day." },
      { facility: "Sumps, rooftop tanks and pumps", detail: "Many homes store the intermittent supply in sumps and rooftop tanks; NDMC calls booster pumps fitted directly on supply lines illegal." },
      { facility: "A few hours a day, and unequal", detail: "Homes get about four hours of water a day on average; CAG found shortfalls far worse in Seemapuri, Burari and Mehrauli than in Greater Kailash or Malviya Nagar." },
    ],
    loss: {
      title: "Borrowed water, leaking grid",
      points: [
        "In 2017-22, 51-53% of DJB’s water earned no revenue, against a 20% benchmark (CAG).",
        "Ammonia spikes in the Yamuna cut output at the Wazirabad and Chandrawal plants.",
        "Supply is split unequally, colony by colony.",
      ],
    },
    sources: [
      { title: "CAG Report No. 3 of 2025: Functioning of Delhi Jal Board", url: "https://cag.gov.in/webroot/uploads/download_audit_report/2025/Delhi_PA-Report-on-3_DJB_English-069c2836793c603.23213132.pdf" },
      { title: "Delhi Jal Board press note on Yamuna ammonia, 21 Jan 2026", url: "https://delhijalboard.delhi.gov.in/sites/default/files/Jalboard/press_releases/21012026.pdf" },
      { title: "ORF: Exploring ways to fill Delhi's unmet water needs", url: "https://www.orfonline.org/index.php/research/exploring-ways-to-fill-delhi-s-unmet-water-needs" },
    ],
  },
  KL: {
    context: "Kochi & the coast · Kerala",
    tagline: "One of India’s wettest states, and still a state of wells.",
    km: null,
    kmNote: "Distance isn’t the problem here. Kerala’s rivers are short and steep, and a CWRDM scientist estimated in 2019 that rain reaches the sea within about 22 hours.",
    signature: "Nearly three metres of rain a year, and the well is still the main tap.",
    stages: [
      { facility: "44 rivers, nearly three metres of rain, and a well in the yard", detail: "Kerala is one of India’s top states for rainfall, but its rivers are short and steep; in 2011, 62% of households drew drinking water mainly from a well." },
      { facility: "Dams for power, wells for drinking", detail: "Most big dams belong to the electricity board; for drinking water, rural Kerala depends on the household well (CAG)." },
      { facility: "Kerala Water Authority plants", detail: "Four Kerala Water Authority plants at Aluva treat 225 million litres a day from the Periyar for Kochi. Household wells are seldom chlorinated enough; a Trivandrum study found coliform bacteria in 73% of them." },
      { facility: "KWA pipes beside the household well", detail: "Tap connections reached 52% of rural homes by March 2024, up from under 25% in 2019; many of the rest still rely on wells (CAG)." },
      { facility: "The yard well and a rooftop tank", detail: "Homes pump from the well to a rooftop tank; in Thrissur, the Mazhapolima scheme, begun in 2008, pipes rooftop rain back into wells." },
      { facility: "Piped in town, a well elsewhere", detail: "Three in four Keralites have drinking water on their premises, from 41% in Idukki to 85% in Kollam (CAG)." },
    ],
    loss: {
      title: "Plenty of rain, too little kept",
      points: [
        "Rain is plentiful; keeping it in the ground and making well water safe are the gaps.",
        "Septic tanks close to wells spread coliform, and the 2018 floods filled many wells with dirty water.",
        "Near river mouths, seawater pushes in each summer and turns some coastal wells brackish.",
      ],
    },
    sources: [
      { title: "CAG: Jal Jeevan Mission in Kerala, Report No. 10 of 2025, executive summary", url: "https://cag.gov.in/uploads/download_audit_report/2025/5.Executive-Summary-0699d4ee5311f02.68851137.pdf" },
      { title: "KWA for ADB: New Aluva WTP due-diligence report (Aug 2023), existing plants on the Periyar", url: "https://www.adb.org/sites/default/files/project-documents/49106/49106-006-sddr-en.pdf" },
      { title: "IMD: Mean rainfall over met sub-divisions, 1971-2020 (Kerala 289 cm)", url: "https://mausam.imd.gov.in/responsive/pdf_viewer_css/met1/Chapter-3%20page%2037-51/Chapter-3.1.pdf" },
      { title: "Ananth et al. 2018, Environmental Health Insights: contamination of household open wells, Trivandrum", url: "https://doi.org/10.1177/1178630218806892" },
    ],
  },
  MH: {
    context: "Mumbai · Maharashtra",
    tagline: "Lakes up to 110 km away, and half the water pumped on the way.",
    km: 110,
    kmNote: "Tansa lake lies about 110 km north of the city. Tansa and Vaitarna water flows by gravity, but Bhatsa water, about half the supply, is pumped twice before it arrives.",
    signature: "Gravity from the old lakes, pumps for the newest, then pumps again up the towers.",
    stages: [
      { facility: "Seven lakes, five of them in the hills", detail: "Mumbai draws on seven reservoirs: Bhatsa, Upper and Middle Vaitarna, Modak Sagar, Tansa, Vihar and Tulsi. Bhatsa alone supplies about half, and Tansa lies about 110 km north." },
      { facility: "A year's supply, counted on 1 October", detail: "The city corporation (BMC) needs about 14.47 lakh million litres in the seven lakes on 1 October to last the year; when the monsoon falls short, it cuts supply, as with the 10% cut from 15 May 2026." },
      { facility: "Bhandup, Asia's largest plant when it opened in 1981", detail: "Bhatsa water is treated at Panjrapur; the rest is treated at the Bhandup complex, rated at 2,810 million litres a day." },
      { facility: "Tunnels and trunk mains into the city", detail: "About 100 km of tunnels and trunk mains carry treated water into the city. It is pumped into a balancing reservoir at Bhandup and then flows by gravity to the service reservoirs." },
      { facility: "Building sumps, then rooftop tanks", detail: "Supply comes for a few hours a day in each zone, so buildings store it in sumps and pump it to rooftop tanks." },
      { facility: "Rationed by type of home", detail: "BMC allocates 135 litres per person a day to residential buildings and 45 to slums. In one unrecognised slum, households paid 52 to 206 times the municipal rate." },
    ],
    loss: {
      title: "Far lakes, then a slum tap",
      points: [
        "About a third of supply is unaccounted for, though BMC puts actual leakage at 6 to 7%.",
        "With water flowing only a few hours a day, empty pipes draw in sewage, and slum pipes suffer most.",
        "In the dry summer of 2024, Marathwada, in the same state, needed 1,758 tankers for 1,193 villages.",
      ],
    },
    sources: [
      { title: "MCGM, Water Supply Projects and Water Distribution System: Operation & Maintenance (handbook)", url: "https://cdem.somaiya.edu/media/pdf/Water%20hand%20book%20.pdf" },
      { title: "Free Press Journal, BMC says Mumbai could recover nearly 400 MLD by cutting distribution losses (1 Oct 2026)", url: "https://www.freepressjournal.in/mumbai/bmc-says-mumbai-could-recover-nearly-400-mld-water-by-cutting-distribution-losses-10-per-cent" },
      { title: "Subbaraman et al., The social ecology of water in a Mumbai slum, BMC Public Health (2013)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3599692/" },
      { title: "Free Press Journal, BMC charts mega water supply expansion (27 Sep 2025)", url: "https://www.freepressjournal.in/mumbai/mumbai-news-bmc-charts-mega-water-supply-expansion-with-dams-desalination-reuse-projects-to-meet-soaring-demand" },
    ],
  },
  PB: {
    context: "Punjab",
    tagline: "The breadbasket is drawing more water than the rain puts back.",
    km: null,
    kmNote: "No single canal leg could be sourced for Punjab’s drinking water. The deeper story is depth: the water table has fallen about half a metre a year on average (Rajya Sabha reply, 2024).",
    signature: "Free power, a falling table, and a slow switch back to canal water.",
    stages: [
      { facility: "Canals for the fields, tubewells for the glass", detail: "Bhakra canals irrigate the farms, but rural drinking water is mostly pumped groundwater: 364 million cubic metres a year against 82 from surface water." },
      { facility: "Bhakra and Pong reservoirs", detail: "The dams were built for irrigation and power. Below ground, Punjab pumps out 156% of what the aquifer gets back each year." },
      { facility: "A shift to canal water and RO", detail: "Where wells fail tests for uranium, nitrate or fluoride, the state installs RO plants for now and builds canal-water plants, like Patiala's for 316 villages, for the long term." },
      { facility: "Rural piped schemes to village tanks", detail: "Every Punjab village was certified as having tap water in April 2023, fed through about 8,500 village reservoirs." },
      { facility: "The village overhead tank", detail: "An overhead service reservoir in each village holds the day's supply." },
      { facility: "Taps everywhere, quality the fight now", detail: "Every village now has piped water, but in 2024 only 79% of household samples passed bacteriological tests, and 20 districts have quality-affected habitations." },
    ],
    loss: {
      title: "Drinking its own future",
      points: [
        "Uranium, nitrate and fluoride exceed safe limits in parts of the groundwater.",
        "Paddy pumping draws out 156% of yearly recharge, and the table falls about half a metre a year.",
        "Free power for 14 lakh farm tubewells, Rs 10,000 crore in 2025-26, keeps the pumps running.",
      ],
    },
    sources: [
      { title: "The Tribune, Water table depleting fast in Punjab (Rajya Sabha reply, 25 Jul 2024)", url: "https://www.tribuneindia.com/news/punjab/in-parliament-water-table-depleting-fast-in-punjab-65-wells-register-fall-642975/" },
      { title: "CGWB, Annual Ground Water Quality Report 2024", url: "https://cdnbbsr.s3waas.gov.in/s3a70dc40477bc2adceef4d2c90f47eb82/uploads/2024/12/202412311183956696.pdf" },
      { title: "Jal Jeevan Mission, Functionality Assessment of Household Tap Connections 2024: Punjab", url: "https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_Punjab_State%20Report.pdf" },
      { title: "The Tribune, Punjab spent Rs 1.25 lakh crore on free farm power since rollout (22 Apr 2025)", url: "https://www.tribuneindia.com/news/punjab/punjab-spent-rs-1-34-lakh-crore-on-free-farm-power-since-rollout" },
    ],
  },
  GJ: {
    context: "Gujarat",
    tagline: "One dam, one canal, half a state's villages.",
    km: 458,
    kmNote: "The Narmada Main Canal runs 458 km. Water bound for Kutch leaves it at km 386 and runs up to 360 km more along the Kachchh Branch Canal.",
    signature: "458 kilometres of lined canal, then pipelines to the village sump.",
    stages: [
      { facility: "One river, one dam", detail: "The Narmada, dammed at Sardar Sarovar, feeds a canal Gujarat calls the world's biggest lined irrigation canal. One in five groundwater samples is too salty to drink." },
      { facility: "Sardar Sarovar and a branching grid", detail: "The reservoir feeds a canal network of about 64,000 km built so far, out of about 70,000 km planned." },
      { facility: "Treatment plants on the pipeline grid", detail: "Bulk pipelines carry raw canal water; the Water Supply Board treats it in regional schemes and pipes it to each village sump." },
      { facility: "A statewide bulk-pipeline grid", detail: "Gujarat Water Infrastructure Ltd's bulk pipelines carry Narmada water to about half of Gujarat's villages, many in Kutch and Saurashtra." },
      { facility: "Village sumps and overhead tanks", detail: "Each village takes its share into an underground sump, and its water committee runs the pipes from there." },
      { facility: "Taps everywhere, water less so", detail: "Nearly every rural home has a working tap, but in 2024 only 59% got 55 litres a person a day and only 47% of samples passed bacterial tests." },
    ],
    loss: {
      title: "Half a state on one river",
      points: [
        "Seawater is pushing into coastal aquifers where pumping exceeds recharge.",
        "About one in seven groundwater samples exceeds the fluoride limit.",
        "About half the state’s villages drink from one river, a single point of failure.",
      ],
    },
    sources: [
      { title: "CAG, Performance Audit: Implementation of Rural Drinking Water Supply Programme in Gujarat (Report 2017-18, ch.2)", url: "https://cag.gov.in/uploads/download_audit_report/2020/ARG&SS2017-18%20Eng%20-CHAPTER-2-05f8d7b33a061c8.89292249%20(2)-06012d793b5d1b3.27545067.pdf" },
      { title: "Jal Jeevan Mission, Functionality Assessment of Household Tap Connections 2024: Gujarat", url: "https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_Gujarat_State%20Report.pdf" },
      { title: "Government of Gujarat (NRI portal), Contemporary Gujarat: Narmada Main Canal", url: "https://nri.gujarat.gov.in/Home/ContemporaryGujarat" },
      { title: "CGWB, Annual Ground Water Quality Report 2024", url: "https://cdnbbsr.s3waas.gov.in/s3a70dc40477bc2adceef4d2c90f47eb82/uploads/2024/12/202412311183956696.pdf" },
    ],
  },
  WB: {
    context: "Kolkata and the delta · West Bengal",
    tagline: "Clear water that can carry a slow poison.",
    km: 40,
    kmNote: "Treated river water travels about 40 km from Palta into Kolkata. The distance that matters runs down: arsenic sits in aquifers within 100 m of the surface.",
    signature: "Arsenic was first found in Bengal's groundwater in 1980, and it is still there.",
    stages: [
      { facility: "A great river up top, arsenic underneath", detail: "Kolkata drinks the Hooghly, drawn at Palta and Garden Reach. Across the delta, rural supply still leans on groundwater, and 1.09 crore people live in arsenic-affected blocks." },
      { facility: "The Palta intake", detail: "River water is settled and filtered at Palta, Kolkata's oldest works. In villages, two of every three scheme sources are wells." },
      { facility: "Palta and Garden Reach, plus arsenic plants", detail: "The city plants treat river water. In two worst-hit districts, 73% of people on groundwater taps had no arsenic removal plant (CAG, 2025)." },
      { facility: "City network and a shift off tubewells", detail: "Kolkata's grid runs mostly on treated river water. In two worst-hit districts, fewer than half of people with taps get surface water; the rest still get groundwater." },
      { facility: "Overhead tanks, and the hand-pump", detail: "In the delta the hand-pump is still a main source: a third of samples from two districts failed the arsenic limit." },
      { facility: "Treated river in the city, a slow fix in the delta", detail: "Kolkata's taps run mostly on treated river water. In the countryside, only 41% of households had a tap by December 2023." },
    ],
    loss: {
      title: "A decades-old poison",
      points: [
        "Arsenic still affects 83 blocks and about 1.09 crore people, and reported arsenicosis cases rose from 125 to 339 a year.",
        "Iron, found above limits in 21 districts, spoils taste and colour well before it harms health.",
        "After Cyclone Amphan in 2020, Sundarbans hand-pumps gave brackish water and ponds turned salty.",
      ],
    },
    sources: [
      { title: "CAG, Performance Audit on containing water pollution in West Bengal, ch.6 Ground Water Quality Management (2025)", url: "https://cag.gov.in/uploads/download_audit_report/2025/Chapter-6_English-06a672c753232f0.12861631.pdf" },
      { title: "CGWB, Annual Ground Water Quality Report 2024 (s.4.7 Arsenic)", url: "https://cdnbbsr.s3waas.gov.in/s3a70dc40477bc2adceef4d2c90f47eb82/uploads/2024/12/202412311183956696.pdf" },
      { title: "Kolkata Municipal Corporation, Indira Gandhi Water Treatment Plant, Palta", url: "https://www.kmcgov.in/KMCPortal/jsp/IndiraGandhi.jsp" },
      { title: "Jal Jeevan Mission, Functionality Assessment of Household Tap Connections 2024: West Bengal", url: "https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_West%20Bengal_State%20Report.pdf" },
    ],
  },
};

/** The prototype's `hasRoute()`: true iff `ab` has a full charted journey.
 *  Everything else in `states` is snapshot-only. */
export function hasRoute(ab: string): ab is FeaturedAb {
  return Object.prototype.hasOwnProperty.call(journeys, ab);
}

// ---------------------------------------------------------------------------
// Compare chart (prototype compareEl(), lines 557–574).
// The chart has NO table of its own — each row is derived per featured state:
//   label  = states[ab].name            (serif, left column)
//   bar    = width % = max(3, km/compareMax*100), water/water-deep fill
//   value  = `${journeys[ab].km} km` + compareStarSuffix for starred states
//   row    = a <button> that selects that state's route
// What the number measures: "The farthest a drop travels, by state" — but per
// the section dek ("Distance is only one way a journey gets hard") and the
// footnote, the km values are approximate longest-leg distances mixing canal
// lengths (RJ, GJ, TN, DL, PB) with source-to-city hops (MH, WB, KL); the
// footer adds "distances are approximate and mix bulk-transfer, canal and
// network lengths. Verify before citing."
// ---------------------------------------------------------------------------

/** Routes with a sourced distance, longest first (Delhi, Kerala and Punjab
 *  have no single sourced long leg, so they carry km: null and stay off the chart). */
export const compareOrder: FeaturedAb[] = featured
  .filter((ab) => journeys[ab].km !== null)
  .sort((x, y) => (journeys[y].km ?? 0) - (journeys[x].km ?? 0));

/** Bar-scale denominator: the longest charted route. */
export const compareMax: number = Math.max(...compareOrder.map((ab) => journeys[ab].km ?? 0));

/** Rows whose km value gets the ' *' footnote marker. */
export const compareStarred: FeaturedAb[] = ['WB'];

/** Suffix appended to the km label of starred rows (note the leading space). */
export const compareStarSuffix = ' *';

// ---------------------------------------------------------------------------
// Copy strings buried in the logic class (renderVals(), lines 576–622) that
// the render code needs verbatim.
// ---------------------------------------------------------------------------
export const copy = {
  /** Journey-section tagline fallback for snapshot-only states (line 607). */
  snapshotTagline: 'A snapshot — pick a lit state for the full route.',
  /** Seventh step's number glyph and kicker (line 591). */
  lossNum: '!',
  lossKicker: 'Where it leaks',
  /** Stage counter once the loss step is active (line 596). While on stages
   *  0–5 the counter is `Stage ${n + 1} of 6 · ${stations[n].label}`. */
  stageCounterEnd: 'The route — and where it leaks',
} as const;
