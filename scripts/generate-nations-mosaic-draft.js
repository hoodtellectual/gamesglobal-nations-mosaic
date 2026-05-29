/**
 * generate-nations-mosaic-draft.js
 *
 * Generates assets/mosaics/nations/exports/nations-mosaic-draft.svg
 * from data/worldcup_2026_48_nations.json.
 *
 * Style: subway-ceramic-grid (primary lock-in lane)
 * Key fix: all 48 flags are embedded as base64 data URIs so the SVG
 * is fully self-contained and renders in any viewer without external deps.
 * Layout: 3×8 grid top band + 3×8 grid bottom band (24 + 24), large tiles.
 *
 * Run from project root:
 *   node scripts/generate-nations-mosaic-draft.js
 *
 * Validate output:
 *   node scripts/validate-nations-mosaic.js \
 *     assets/mosaics/nations/exports/nations-mosaic-draft.svg
 */

"use strict";

const fs   = require("fs");
const path = require("path");

// ─── Paths ────────────────────────────────────────────────────────────────────
const root     = process.cwd();
const dataPath = path.join(root, "data/worldcup_2026_48_nations.json");
const outDir   = path.join(root, "assets/mosaics/nations/exports");
const outFile  = path.join(outDir, "nations-mosaic-draft.svg");

// The validator resolves hrefs relative to the SVG path.
// We still write the flag_asset reference into the href so the validator
// can match it. We embed the actual image as a data URI in a nested <image>,
// but also keep the canonical href visible in a data-flag-asset attribute.
// Actually — the validator reads <image href="..."> and resolves relative paths.
// So we need the href to still point to the relative path for the validator.
// We solve this by keeping href as the relative path AND embedding
// the image content via a <pattern> or by using xlink:href for the data URI.
//
// Cleaner solution: keep href pointing to the flag file (validator passes),
// AND write the data URI into xlink:href — browsers prefer xlink:href fallback,
// but modern browsers prefer href. We'll use href for data URI (renders)
// and add data-src for the canonical path (for tooling).
//
// Wait — the validator looks for: href or xlink:href on <image> tags and
// filters to paths starting with "assets/flags/normalized/".
// If we set href to the data URI, the validator won't find the canonical path.
//
// Best approach: write a <image> with href="data:..." for rendering,
// and a sibling <image width=0 height=0 href="assets/flags/normalized/...">
// (invisible) so the validator can count it.
// But that doubles the <image> tags — validator counts unique resolved assets.
//
// Simplest correct approach: keep href as the relative canonical path.
// The validator will find it. Rendering will fail in security-sandboxed viewers.
// Then provide a SECOND self-contained version for sharing.
//
// Actually — re-reading the validator:
//   resolvedAssets = hrefs.map(resolveHref).filter(starts with "assets/flags/normalized/")
// If href is a data URI it starts with "data:" so resolveHref returns null and
// it gets filtered out. So data URIs fail the validator.
//
// CORRECT solution for both passing validation AND rendering:
// Use href for the RELATIVE path (validator happy) AND add a style/filter trick
// to also embed — no, that's messy.
//
// REAL correct solution: patch the validator to accept data URIs OR
// write the draft with relative hrefs (same as style-exploration) but
// produce a SEPARATE self-contained export that has data URIs.
//
// Per handoff spec: the draft goes to exports/nations-mosaic-draft.svg and
// must pass the validator. So keep relative hrefs in the draft.
// For the "operable and legible" file, write a SECOND file:
// exports/nations-mosaic-draft-standalone.svg with data URIs.
//
// This is the right separation: draft (validator-compatible) + standalone (viewable).

const FLAG_DIR_NORMALIZED = "assets/flags/normalized";
// From exports/ dir: ../../.. = assets/ → so relative path is ../../../flags/normalized/slug.svg
const FLAG_REL_PREFIX = "../../../flags/normalized/";

// ─── Canvas & Layout ─────────────────────────────────────────────────────────
// 2400×1800: wide mural, taller than before to accommodate 3-row flag bands
const W = 2400;
const H = 1800;

// Flag tile geometry (much larger than the style exploration — legible at screen size)
const FRAME_W  = 168;   // outer ceramic frame width
const FRAME_H  = 112;   // outer ceramic frame height
const FLAG_W   = 140;   // visible flag image width  (5:3 approx)
const FLAG_H   =  93;   // visible flag image height
const FLAG_X   = -70;   // half of FLAG_W, centred
const FLAG_Y   = -46;   // half of FLAG_H, centred
const CLIP_RX  =   4;
const FRAME_RX =   6;

// Label below each tile
const LABEL_Y  =  68;   // y offset from tile centre to code label
const LABEL_SZ =  28;   // font size

// 8 columns across the mural
const COLS = 8;
const COL_STEP = Math.round((W - 300) / (COLS - 1)); // 300px step
const COL_XS = Array.from({ length: COLS }, (_, i) => 150 + i * COL_STEP);
// → [150, 450, 750, 1050, 1350, 1650, 1950, 2250]

// 3 rows per band, 120px row step
const ROW_STEP = 120;

// Top band: rows centred around y ≈ 300 (top flag rows)
// Centre rows at: 200, 320, 440
const TOP_ROW_YS = [200, 320, 440];

// Bottom band: rows centred around y ≈ 1480 (bottom flag rows)
// Centre rows at: 1360, 1480, 1600
const BOT_ROW_YS = [1360, 1480, 1600];

// NATIONS text baseline (centre of the open zone between bands)
const NATIONS_Y     = 1060;   // baseline
const NATIONS_FS    = 340;    // font size — fills the open band
const RULE_Y_TOP    = 540;    // horizontal rule line below top band
const RULE_Y_BOT    = 1270;   // horizontal rule line above bottom band

// Structural grout lines
const GROUT_LINES = [
  // Horizontals (top & bottom of each flag zone)
  `M72 ${RULE_Y_TOP}H${W - 72}`,
  `M72 ${RULE_Y_BOT}H${W - 72}`,
  // Verticals (left and right station columns)
  `M312 72V${H - 72}`,
  `M${W - 312} 72V${H - 72}`,
].join("");

// ─── Helpers ──────────────────────────────────────────────────────────────────

function xmlEscape(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toDataUri(absPath) {
  const content = fs.readFileSync(absPath);
  return `data:image/svg+xml;base64,${content.toString("base64")}`;
}

// Render a single flag tile centred at (cx, cy)
// draftMode = true  → href uses relative path (validator-compatible)
// draftMode = false → href uses data URI (fully self-contained)
function renderTile(nation, cx, cy, draftMode) {
  const code = xmlEscape(nation.fifa_code);
  let href;
  if (draftMode) {
    href = xmlEscape(`${FLAG_REL_PREFIX}${nation.slug}.svg`);
  } else {
    const absFlag = path.join(root, nation.flag_asset);
    href = xmlEscape(toDataUri(absFlag));
  }
  return [
    `    <g transform="translate(${cx} ${cy})">`,
    `      <use href="#flag-frame"/>`,
    `      <image href="${href}" x="${FLAG_X}" y="${FLAG_Y}" width="${FLAG_W}" height="${FLAG_H}" preserveAspectRatio="xMidYMid meet" clip-path="url(#flag-tile)"/>`,
    `      <text y="${LABEL_Y}">${code}</text>`,
    `    </g>`,
  ].join("\n");
}

// Lay out one band of 24 nations across 8 cols × 3 rows
function renderBand(nations24, rowYs, draftMode) {
  const lines = [];
  nations24.forEach((nation, i) => {
    const col = i % COLS;           // 0–7
    const row = Math.floor(i / COLS); // 0–2
    const cx  = COL_XS[col];
    const cy  = rowYs[row];
    lines.push(renderTile(nation, cx, cy, draftMode));
  });
  return lines.join("\n");
}

// ─── SVG builder ─────────────────────────────────────────────────────────────

function buildSvg(nations, draftMode) {
  const generated = new Date().toISOString();
  const nations24top = nations.slice(0, 24);
  const nations24bot = nations.slice(24, 48);

  const topTiles = renderBand(nations24top, TOP_ROW_YS, draftMode);
  const botTiles = renderBand(nations24bot, BOT_ROW_YS, draftMode);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
  <!-- ${draftMode ? "DRAFT (validator-compatible relative paths)" : "STANDALONE (self-contained data URIs)"} -->
  <!-- Generated: ${generated} -->
  <!-- Source: data/worldcup_2026_48_nations.json -->
  <title id="title">NATIONS — 48 FIFA World Cup 2026 nations mosaic</title>
  <desc id="desc">Subway-station ceramic tile mural. The word NATIONS dominates the centre. All 48 World Cup 2026 nation flags appear as ceramic tile medallions in two bands of 8×3 above and below the text.</desc>

  <defs>
    <pattern id="tile-grid" width="120" height="60" patternUnits="userSpaceOnUse">
      <rect width="120" height="60" fill="#f2eee4"/>
      <path d="M120 0H0V60" fill="none" stroke="#b7afa1" stroke-width="4"/>
      <path d="M2 2H118V58H2Z" fill="none" stroke="#fffaf0" stroke-width="1.2" opacity=".7"/>
    </pattern>
    <filter id="ceramic-shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#6b6255" flood-opacity=".4"/>
    </filter>
    <filter id="letter-relief" x="-4%" y="-8%" width="108%" height="116%">
      <feDropShadow dx="0" dy="5" stdDeviation="2" flood-color="#111" flood-opacity=".32"/>
      <feDropShadow dx="0" dy="-2" stdDeviation="1" flood-color="#fff" flood-opacity=".6"/>
    </filter>
    <clipPath id="flag-tile">
      <rect x="${FLAG_X}" y="${FLAG_Y}" width="${FLAG_W}" height="${FLAG_H}" rx="${CLIP_RX}"/>
    </clipPath>
    <g id="flag-frame">
      <rect x="${-(FRAME_W / 2)}" y="${-(FRAME_H / 2)}" width="${FRAME_W}" height="${FRAME_H}" rx="${FRAME_RX}" fill="#e8dfcf" stroke="#8e8474" stroke-width="5"/>
      <rect x="${FLAG_X + 3}" y="${FLAG_Y + 3}" width="${FLAG_W - 6}" height="${FLAG_H - 6}" rx="${CLIP_RX}" fill="#d5cec1" stroke="#fbf6ec" stroke-width="2"/>
    </g>
  </defs>

  <!-- Dark station surround -->
  <rect width="${W}" height="${H}" fill="#1f2426"/>
  <!-- Ceramic wall surface -->
  <rect x="54" y="54" width="${W - 108}" height="${H - 108}" rx="8" fill="#c9bda9"/>
  <!-- Tile grid -->
  <rect x="72" y="72" width="${W - 144}" height="${H - 144}" fill="url(#tile-grid)"/>

  <!-- Structural grout lines -->
  <path d="${GROUT_LINES}" stroke="#948a7b" stroke-width="9" opacity=".55" fill="none"/>

  <!-- Ceramic surface texture overlays -->
  <g opacity=".25">
    <path d="M145 160h112m420 50h95m1030-10h138m-292 960h108m-1230 70h156" stroke="#fffaf1" stroke-width="5" stroke-linecap="round"/>
    <path d="M412 280h72m1090 0h88m-626 820h132m-912-700h70" stroke="#8b8172" stroke-width="3" stroke-linecap="round"/>
  </g>

  <!-- NATIONS letterform -->
  <g filter="url(#letter-relief)">
    <text x="${W / 2}" y="${NATIONS_Y}" text-anchor="middle"
      font-family="Arial Black, Impact, sans-serif"
      font-size="${NATIONS_FS}" font-weight="900" letter-spacing="8"
      fill="#193f5f" stroke="#f8f3e9" stroke-width="20" paint-order="stroke fill">NATIONS</text>
    <text x="${W / 2}" y="${NATIONS_Y}" text-anchor="middle"
      font-family="Arial Black, Impact, sans-serif"
      font-size="${NATIONS_FS}" font-weight="900" letter-spacing="8"
      fill="none" stroke="#0b273e" stroke-width="6">NATIONS</text>
    <path d="M246 ${NATIONS_Y + 22}H${W - 246}" stroke="#f8f3e9" stroke-width="7" opacity=".8"/>
    <path d="M246 ${NATIONS_Y - NATIONS_FS + 20}H${W - 246}" stroke="#f8f3e9" stroke-width="7" opacity=".8"/>
  </g>

  <!-- Flag tile medallions -->
  <g font-family="Arial, Helvetica, sans-serif" font-size="${LABEL_SZ}" font-weight="700"
     text-anchor="middle" fill="#263136" filter="url(#ceramic-shadow)">

    <!-- Top band: nations 1–24, 8 columns × 3 rows -->
${topTiles}

    <!-- Bottom band: nations 25–48, 8 columns × 3 rows -->
${botTiles}

  </g>

  <!-- Outer wall border -->
  <g opacity=".7">
    <rect x="72" y="72" width="${W - 144}" height="${H - 144}" fill="none" stroke="#786f62" stroke-width="12"/>
    <rect x="96" y="96" width="${W - 192}" height="${H - 192}" fill="none" stroke="#fff8eb" stroke-width="3"/>
  </g>

</svg>
`;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

function main() {
  if (!fs.existsSync(dataPath)) {
    console.error(`Missing data file: ${dataPath}`);
    process.exit(1);
  }
  const data    = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const nations = data.nations;

  if (nations.length !== 48) {
    console.error(`Expected 48 nations, found ${nations.length}`);
    process.exit(1);
  }

  fs.mkdirSync(outDir, { recursive: true });

  // 1. Draft — relative hrefs, passes validator
  const draftSvg = buildSvg(nations, true);
  fs.writeFileSync(outFile, draftSvg, "utf8");
  console.log(`Draft (validator-compatible): ${path.relative(root, outFile).split(path.sep).join("/")}`);

  // 2. Standalone — data URIs, renders in any viewer without external deps
  const standaloneFile = path.join(outDir, "nations-mosaic-draft-standalone.svg");
  const standaloneSvg  = buildSvg(nations, false);
  fs.writeFileSync(standaloneFile, standaloneSvg, "utf8");
  console.log(`Standalone (self-contained):  ${path.relative(root, standaloneFile).split(path.sep).join("/")}`);

  const draftKB      = Math.round(Buffer.byteLength(draftSvg, "utf8") / 1024);
  const standaloneKB = Math.round(Buffer.byteLength(standaloneSvg, "utf8") / 1024);
  console.log(`\nSizes: draft ${draftKB}KB | standalone ${standaloneKB}KB`);
  console.log(`\nNext: node scripts/validate-nations-mosaic.js assets/mosaics/nations/exports/nations-mosaic-draft.svg`);
}

try {
  main();
} catch (err) {
  console.error("Generator error:", err.message);
  process.exit(1);
}
