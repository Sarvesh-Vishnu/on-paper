// Generate the Open Graph share images (1200x630 PNG) from the design tokens.
//
//   node scripts/generate-og.mjs
//
// Renders an SVG (drawn from the token palette: paper bg, ruled lines, the
// 2024 survey funnel, the italic-serif wordmark) at 2x and downsamples for
// crisp text. Georgia stands in for Instrument Serif — it is the design's own
// serif fallback — so generation needs no font download and stays offline.
// Uses the `sharp` that ships with Astro; the PNGs are committed to public/og/
// so the CI build never has to run this.

import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const C = {
  paper: '#f8f5ee',
  paperEdge: '#e1dccf',
  ink: '#23262c',
  inkSoft: '#545860',
  rule: 'rgba(35,38,44,0.14)',
  water: '#3f7ea6',
  waterDeep: '#2c5878',
  clay: '#bd7048',
};

const W = 1200;
const H = 630;
const SCALE = 2; // render 2x, downsample for anti-aliased text

/** The signature (Dec 2026): the 2024 survey funnel from the essay, each
 *  test dropping more homes (FA 2024, s.4.7). Replaced the 100-drop grid. */
const TESTS = [
  ['Tap present', 98.1],
  ['Water in the last 7 days', 86.5],
  ['Water on schedule', 83.6],
  ['At least 55 litres a day', 80.2],
  ['Passed microbial and pH tests', 76.0],
];
function funnel(x, y, w, rows = TESTS, fmt = (v) => `${v.toFixed(1)}%`, max = 100, bar = C.water) {
  const out = [];
  rows.forEach(([label, pct], i) => {
    const yy = y + i * 64;
    const last = i === rows.length - 1;
    out.push(`<text x="${x}" y="${yy}" font-family="Helvetica Neue, Helvetica, Arial" font-size="19" fill="${C.inkSoft}">${label}</text>`);
    out.push(`<text x="${x + w}" y="${yy}" text-anchor="end" font-family="Menlo, monospace" font-size="19" fill="${C.ink}">${fmt(pct)}</text>`);
    out.push(`<rect x="${x}" y="${yy + 12}" width="${w}" height="12" rx="2" fill="${C.paperEdge}"/>`);
    out.push(`<rect x="${x}" y="${yy + 12}" width="${(w * pct) / max}" height="12" rx="2" fill="${last ? C.clay : bar}"/>`);
  });
  return out.join('\n    ');
}

/** Five faint ruled lines, echoing the masthead. */
function ruledLines() {
  return [0.19, 0.37, 0.54, 0.71, 0.88]
    .map((f) => `<rect x="0" y="${Math.round(H * f)}" width="${W}" height="1" fill="${C.rule}"/>`)
    .join('\n    ');
}

/**
 * @param {object} v
 * @param {string} v.eyebrow  small-caps kicker line
 * @param {Array<{t: string, italic?: boolean, color?: string}>} v.title
 * @param {number} v.titleSize
 * @param {string[]} v.sub  one or two sub lines
 */
function svg(v) {
  const titleSpans = v.title
    .map(
      (p) =>
        `<tspan fill="${p.color ?? C.ink}"${p.italic ? ' font-style="italic"' : ''}>${p.t}</tspan>`,
    )
    .join('');
  const subLines = v.sub
    .map(
      (line, i) =>
        `<text x="72" y="${470 + i * 42}" font-family="Georgia" font-size="29" fill="${C.inkSoft}">${line}</text>`,
    )
    .join('\n    ');
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="${C.paper}"/>
    ${ruledLines()}
    <text x="72" y="200" font-family="Helvetica Neue, Helvetica, Arial" font-size="21" letter-spacing="5" fill="${v.deep ?? C.waterDeep}">${v.eyebrow}</text>
    <text x="66" y="380" font-family="Georgia" font-size="${v.titleSize}" letter-spacing="-2" xml:space="preserve">${titleSpans}</text>
    ${subLines}
    ${v.bars ? funnel(790, 150, 340, v.bars, (n) => n.toLocaleString('en-IN'), v.barsMax, v.bar) : funnel(790, 190, 340)}
  </svg>`;
}

const VARIANTS = {
  'hub.png': {
    eyebrow: 'AN ESSAY SERIES · INDIA AS THE CENTREPIECE',
    title: [
      { t: 'On', italic: true, color: C.waterDeep },
      { t: ' Paper' },
    ],
    titleSize: 150,
    sub: ['The distance between what the paper says', 'and what actually reaches you.'],
  },
  'air.png': {
    eyebrow: 'ON PAPER · ESSAY TWO OF THE SERIES',
    title: [
      { t: 'Air' },
      { t: ' on ', italic: true, color: '#7a5a22' },
      { t: 'Paper' },
    ],
    titleSize: 96,
    sub: ['The paper counts the fires the satellite sees.', 'The air keeps the rest.'],
    // Punjab's counted farm fires by season (MoEFCC via PIB; Lok Sabha via AIR).
    bars: [['2020 season', 83002], ['2021 season', 71304], ['2022 season', 49922], ['2023 season', 36663], ['2024 season', 10909], ['2025 season', 5114]],
    barsMax: 90000,
    // Air's ochre accent (matches --water-deep / --water on /air/).
    deep: '#7a5a22',
    bar: '#b8862f',
  },
  'water.png': {
    eyebrow: 'ON PAPER · ESSAY ONE OF THE SERIES',
    title: [
      { t: 'Water' },
      { t: ' on ', italic: true, color: C.waterDeep },
      { t: 'Paper' },
    ],
    titleSize: 96,
    sub: ['The paper counts the tap.', 'Nobody counts the water.'],
  },
};

await mkdir(new URL('../public/og/', import.meta.url), { recursive: true });
for (const [file, variant] of Object.entries(VARIANTS)) {
  const out = new URL(`../public/og/${file}`, import.meta.url).pathname;
  const png = await sharp(Buffer.from(svg(variant)), { density: 72 * SCALE })
    .resize(W, H)
    .png()
    .toBuffer();
  await writeFile(out, png);
  console.log(`wrote ${out} (${png.length} bytes)`);
}
