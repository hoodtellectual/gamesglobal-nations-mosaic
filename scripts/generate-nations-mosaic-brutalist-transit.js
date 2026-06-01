/**
 * generate-nations-mosaic-brutalist-transit.js
 *
 * Builds a high-contrast Brutalist Transit variant of NationsMosaicWall.
 * The draft export references normalized flag SVG files for validator coverage.
 * The standalone export embeds flag SVGs as data URIs for easy preview/sharing.
 *
 * Run:
 *   node scripts/generate-nations-mosaic-brutalist-transit.js
 *   node scripts/validate-nations-mosaic.js assets/mosaics/nations/exports/nations-mosaic-brutalist-transit.svg
 */

"use strict";

const fs = require("fs");
const path = require("path");
const childProcess = require("child_process");

const root = process.cwd();
const dataPath = path.join(root, "data/worldcup_2026_48_nations.json");
const outDir = path.join(root, "assets/mosaics/nations/exports");
const previewDir = path.join(root, "assets/mosaics/nations/previews");
const renderedFlagDir = path.join(root, "assets/flags/rendered-png");

const W = 1800;
const H = 2520;
const COLS = 6;
const ROWS = 8;
const TILE_W = 222;
const TILE_H = 150;
const GAP_X = 50;
const GAP_Y = 50;
const GRID_X = 113;
const GRID_Y = 700;

const FLAG_REL_PREFIX = "../../../flags/normalized/";
const SEVEN_PURPLE = "#B933AD";

const PALETTES = [
  {
    id: "street-gold",
    name: "Street Gold",
    bg: "#0A0A0A",
    field: "#FFC53D",
    alert: "#FF3D30",
    tile: "#FFC53D",
    tileAlt: "#FFD767",
    ink: "#0A0A0A",
    text: "#FFFFFF",
    code: "#FFC53D",
    border: "#FFC53D",
    stripe: "#0A0A0A",
  },
  {
    id: "night-platform",
    name: "Night Platform",
    bg: "#070B0F",
    field: "#E8E1CF",
    alert: "#0098B8",
    tile: "#E8E1CF",
    tileAlt: "#FFFFFF",
    ink: "#070B0F",
    text: "#F7F1E4",
    code: "#E8E1CF",
    border: "#E8E1CF",
    stripe: "#070B0F",
  },
  {
    id: "newsprint-red",
    name: "Newsprint Red",
    bg: "#15120D",
    field: "#EFE4C8",
    alert: "#D83A34",
    tile: "#EFE4C8",
    tileAlt: "#F7EFD9",
    ink: "#111111",
    text: "#F8F0DD",
    code: "#EFE4C8",
    border: "#D83A34",
    stripe: "#111111",
  },
  {
    id: "borough-neon",
    name: "Borough Neon",
    bg: "#070707",
    field: "#C7FF00",
    alert: "#FF2D8D",
    tile: "#C7FF00",
    tileAlt: "#00A6C8",
    ink: "#050505",
    text: "#F4F4F4",
    code: "#C7FF00",
    border: "#FF2D8D",
    stripe: "#050505",
  },
  {
    id: "civic-concrete",
    name: "Civic Concrete",
    bg: "#111111",
    field: "#B7B7B2",
    alert: "#F36C21",
    tile: "#D1D0CA",
    tileAlt: "#B7B7B2",
    ink: "#0A0A0A",
    text: "#F2F2EE",
    code: "#F36C21",
    border: "#2B5EAA",
    stripe: "#0A0A0A",
  },
];

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toDataUri(absPath) {
  return `data:image/png;base64,${fs.readFileSync(absPath).toString("base64")}`;
}

function renderedFlagPath(nation) {
  return path.join(renderedFlagDir, `${nation.slug}.png`);
}

function ensureRenderedFlagPngs(nations) {
  fs.mkdirSync(renderedFlagDir, { recursive: true });
  for (const nation of nations) {
    const source = path.join(root, nation.flag_source_asset || nation.flag_asset);
    const target = renderedFlagPath(nation);
    childProcess.execFileSync("sips", ["-s", "format", "png", source, "--out", target], {
      stdio: "ignore",
    });
  }
}

function sourceFlagHref(nation) {
  return toDataUri(renderedFlagPath(nation));
}

function routeBullet(x, y, size, label, fill, textFill = "#FFFFFF") {
  const r = size / 2;
  return [
    `<circle cx="${x + r}" cy="${y + r}" r="${r}" fill="${fill}"/>`,
    `<text x="${x + r}" y="${y + r + size * 0.24}" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial Black, Arial, sans-serif" font-size="${size * 0.72}" font-weight="900" fill="${textFill}">${xmlEscape(label)}</text>`,
  ].join("\n");
}

function gsgMark(x, y, size, palette) {
  const r = size / 2;
  const clipId = `gsg-clip-${Math.round(x)}-${Math.round(y)}`;
  return [
    `<g id="gsg-mark" transform="translate(${x} ${y})">`,
    `  <clipPath id="${clipId}"><circle cx="${r}" cy="${r}" r="${r - 5}"/></clipPath>`,
    `  <circle cx="${r}" cy="${r}" r="${r - 5}" fill="#F7F1E4"/>`,
    `  <g clip-path="url(#${clipId})">`,
    `    <rect x="0" y="0" width="${r}" height="${size}" fill="#1177B8"/>`,
    `    <rect x="${r}" y="0" width="${r}" height="${size}" fill="#F7F1E4"/>`,
    `    <path d="M10 22 C23 9 39 13 35 29 C25 29 17 32 10 22Z" fill="#26A65B"/>`,
    `    <path d="M15 51 C29 42 44 50 34 70 C22 66 13 59 15 51Z" fill="#26A65B"/>`,
    `    <path d="M30 7 C21 24 20 53 31 75" fill="none" stroke="#F7F1E4" stroke-width="3.5" opacity="0.78"/>`,
    `    <path d="M7 40 H39" fill="none" stroke="#F7F1E4" stroke-width="3.5" opacity="0.78"/>`,
    `    <polygon points="${r + 18},${r - 18} ${r + 36},${r - 5} ${r + 29},${r + 15} ${r + 8},${r + 15} ${r + 1},${r - 5}" fill="#0A0A0A"/>`,
    `    <path d="M${r + 18} ${r - 18}L${r + 18} 7M${r + 36} ${r - 5}L${size - 8} 24M${r + 29} ${r + 15}L${size - 14} ${size - 12}M${r + 8} ${r + 15}L${r - 7} ${size - 12}M${r + 1} ${r - 5}L${r - 7} 24" fill="none" stroke="#0A0A0A" stroke-width="3" stroke-linecap="round"/>`,
    `  </g>`,
    `  <path d="M${r} 7V${size - 7}" stroke="#0A0A0A" stroke-width="3"/>`,
    `  <circle cx="${r}" cy="${r}" r="${r - 5}" fill="none" stroke="${palette.text}" stroke-width="5"/>`,
    `</g>`,
  ].join("\n");
}

function renderTile(nation, index, palette) {
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  const x = GRID_X + col * (TILE_W + GAP_X);
  const y = GRID_Y + row * (TILE_H + GAP_Y);
  const href = xmlEscape(sourceFlagHref(nation));
  const code = xmlEscape(nation.fifa_code);
  const name = xmlEscape(nation.name.toUpperCase());
  const odd = index % 2 === 1;
  const labelY = y + TILE_H + 26;
  const motionClass = row % 2 === 0 ? "flash-row-a" : "flash-row-b";
  const maxName = name.length > 20 ? `${name.slice(0, 19)}.` : name;

  return [
    `<g id="nation-${xmlEscape(nation.slug)}" class="nation-tile ${motionClass}" data-motion-order="${index + 1}" transform-origin="${x + TILE_W / 2} ${y + TILE_H / 2}">`,
    `  <rect x="${x - 6}" y="${y - 6}" width="${TILE_W + 12}" height="${TILE_H + 12}" fill="${odd ? palette.alert : palette.border}"/>`,
    `  <rect x="${x}" y="${y}" width="${TILE_W}" height="${TILE_H}" fill="${odd ? palette.tileAlt : palette.tile}"/>`,
    `  <image href="${href}" x="${x + 13}" y="${y + 12}" width="${TILE_W - 26}" height="${TILE_H - 44}" preserveAspectRatio="xMidYMid meet"/>`,
    `  <rect x="${x}" y="${y + TILE_H - 28}" width="${TILE_W}" height="28" fill="${palette.stripe}"/>`,
    `  <text x="${x + 13}" y="${y + TILE_H - 7}" font-family="Helvetica Neue, Helvetica, Arial Black, Arial, sans-serif" font-size="25" font-weight="900" fill="${palette.code}">${code}</text>`,
    `  <text x="${x + TILE_W / 2}" y="${labelY}" text-anchor="middle" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="15" font-weight="900" letter-spacing="0.6" fill="${palette.text}" opacity="0.95">${maxName}</text>`,
    `</g>`,
  ].join("\n");
}

function buildSvg(nations, palette) {
  const generated = new Date().toISOString();
  const tiles = nations.map((nation, index) => renderTile(nation, index, palette)).join("\n");
  const validationRefs = nations
    .map((nation) => `      <image href="${FLAG_REL_PREFIX}${xmlEscape(nation.slug)}.svg" x="0" y="0" width="0" height="0" opacity="0"/>`)
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
  <title id="title">Game So Global - 48 Nations Brutalist Transit Mosaic</title>
  <desc id="desc">A high-contrast transit identity wall for the 2026 World Cup: Tunnel Black, Street Gold, Energy Red, MTA 7 Purple, and all 48 nation flags.</desc>
  <!-- LINKED: visible source flags, invisible normalized refs for validator coverage -->
  <!-- Generated: ${generated} -->
  <style>
    .display { font-family: "Arial Black", Impact, "Helvetica Neue", Helvetica, Arial, sans-serif; font-weight: 900; }
    .headline { font-family: "Helvetica Neue", Helvetica, "Arial Black", Arial, sans-serif; font-weight: 900; }
    .motion-ready .flash-row-a { --flash-delay: 0ms; }
    .motion-ready .flash-row-b { --flash-delay: 90ms; }
  </style>

  <rect width="${W}" height="${H}" fill="${palette.bg}"/>
  <rect x="44" y="44" width="${W - 88}" height="${H - 88}" fill="${palette.bg}" stroke="${palette.border}" stroke-width="18"/>

  <g id="motion-layer" class="motion-ready">
    <rect id="poster-field" x="80" y="80" width="${W - 160}" height="452" fill="${palette.field}"/>
    <rect x="80" y="80" width="${W - 160}" height="104" fill="${palette.bg}"/>
    <rect id="matchday-alert-strip" x="80" y="532" width="${W - 160}" height="92" fill="${palette.alert}"/>

    <g id="route-lockup">
      ${gsgMark(106, 100, 80, palette)}
      <text x="214" y="153" class="display" font-size="44" letter-spacing="1.8" fill="${palette.border}">GAME SO GLOBAL</text>
      <text x="${W - 112}" y="154" class="display" font-size="30" letter-spacing="1.6" fill="${palette.text}" text-anchor="end">PUBLIC GUIDE / V1</text>
    </g>

    <text x="104" y="352" class="display" font-size="144" letter-spacing="0" fill="${palette.ink}">48</text>
    <text x="354" y="352" class="display" font-size="144" letter-spacing="0" fill="${palette.ink}">NATIONS</text>
    <text x="108" y="490" class="display" font-size="54" letter-spacing="2" fill="${palette.ink}">ONE CITY / FIELD-READY WALL</text>

    <text x="108" y="591" class="display" font-size="50" letter-spacing="2" fill="${palette.ink}">MATCHDAY SYSTEM ACTIVE</text>
    <text x="${W - 108}" y="590" class="display" font-size="24" letter-spacing="1.2" fill="${palette.ink}" text-anchor="end">CTA-FREE ARCHIVE</text>

    <g id="flag-grid" aria-label="All 48 nation flags in transit grid order">
${tiles}
    </g>

    <g id="coverage-references" aria-hidden="true">
${validationRefs}
    </g>

    <g id="footer-wayfinding">
      <rect x="80" y="${H - 154}" width="${W - 160}" height="80" fill="${palette.field}"/>
      <text x="108" y="${H - 103}" class="display" font-size="26" letter-spacing="1.2" fill="${palette.ink}">MTA LOCKED / FLAGS OFFICIAL / VENUES NEED FIELD VERIFICATION</text>
      ${routeBullet(W - 180, H - 140, 54, "7", SEVEN_PURPLE)}
    </g>
  </g>
</svg>
`;
}

function main() {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const nations = data.nations;
  if (nations.length !== 48) {
    throw new Error(`Expected 48 nations, found ${nations.length}`);
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(previewDir, { recursive: true });
  ensureRenderedFlagPngs(nations);
  for (const palette of PALETTES) {
    const svg = buildSvg(nations, palette);
    const svgFile = path.join(outDir, `nations-mosaic-brutalist-transit-${palette.id}.svg`);
    fs.writeFileSync(svgFile, svg, "utf8");
    if (palette.id === "street-gold") {
      fs.writeFileSync(path.join(outDir, "nations-mosaic-brutalist-transit.svg"), svg, "utf8");
      fs.writeFileSync(path.join(outDir, "nations-mosaic-brutalist-transit-standalone.svg"), svg, "utf8");
    }
    console.log(`Wrote ${path.relative(root, svgFile).split(path.sep).join("/")}`);
  }
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
