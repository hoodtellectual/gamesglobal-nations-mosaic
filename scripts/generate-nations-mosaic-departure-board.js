/**
 * generate-nations-mosaic-departure-board.js
 *
 * Alternate visual lane for click-through UX:
 * a brutalist transit departure board where nation codes/names carry the image.
 *
 * Run:
 *   node scripts/generate-nations-mosaic-departure-board.js
 */

"use strict";

const fs = require("fs");
const path = require("path");

const root = process.cwd();
const dataPath = path.join(root, "data/worldcup_2026_48_nations.json");
const outDir = path.join(root, "assets/mosaics/nations/exports");
const outFile = path.join(outDir, "nations-mosaic-departure-board.svg");

const W = 1800;
const H = 3000;
const TUNNEL_BLACK = "#0A0A0A";
const ENERGY_RED = "#FF3D30";
const STREET_GOLD = "#FFC53D";
const SEVEN_PURPLE = "#B933AD";
const WHITE = "#FFFFFF";

const CONFED_ORDER = ["Concacaf", "CONMEBOL", "UEFA", "CAF", "AFC", "OFC"];
const CONFED_LABELS = {
  Concacaf: "CONCACAF",
  CONMEBOL: "CONMEBOL",
  UEFA: "UEFA",
  CAF: "CAF",
  AFC: "AFC",
  OFC: "OFC",
};

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function routeBullet(x, y, size, label) {
  const r = size / 2;
  return [
    `<circle cx="${x + r}" cy="${y + r}" r="${r}" fill="${SEVEN_PURPLE}"/>`,
    `<text x="${x + r}" y="${y + r + size * 0.24}" text-anchor="middle" class="display" font-size="${Math.round(size * 0.72)}" fill="${WHITE}">${esc(label)}</text>`,
  ].join("\n");
}

function confedBuckets(nations) {
  const buckets = new Map(CONFED_ORDER.map((key) => [key, []]));
  for (const nation of nations) {
    const key = nation.confederation === "CONCACAF" ? "Concacaf" : nation.confederation;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(nation);
  }
  return buckets;
}

function fitName(name) {
  const upper = name.toUpperCase();
  return upper.length > 22 ? `${upper.slice(0, 21)}.` : upper;
}

function lane(confed, nations, index) {
  const col = index % 2;
  const x = 96 + col * 810;
  const yPositions = [720, 720, 1120, 1120, 1940, 1940];
  const y = yPositions[index];
  const laneW = 708;
  const headerH = 56;
  const itemH = 40;
  const laneH = headerH + 52 + nations.length * itemH + 28;
  const label = CONFED_LABELS[confed] || confed.toUpperCase();
  const count = String(nations.length).padStart(2, "0");

  const rows = nations
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((nation, itemIndex) => {
      const yy = y + headerH + 30 + itemIndex * itemH;
      const stripe = itemIndex % 2 === 0 ? "#171717" : "#101010";
      return [
        `<rect x="${x}" y="${yy - 28}" width="${laneW}" height="36" fill="${stripe}"/>`,
        `<text x="${x + 18}" y="${yy}" class="mono" font-size="28" fill="${STREET_GOLD}">${esc(nation.fifa_code)}</text>`,
    `<text x="${x + 116}" y="${yy}" class="display" font-size="23" fill="${WHITE}" letter-spacing="0.6">${esc(fitName(nation.name))}</text>`,
        `<text x="${x + laneW - 18}" y="${yy}" class="mono" font-size="18" fill="${STREET_GOLD}" text-anchor="end">${String(itemIndex + 1).padStart(2, "0")}</text>`,
      ].join("\n");
    })
    .join("\n");

  return `<g id="lane-${esc(label.toLowerCase())}">
    <rect x="${x - 10}" y="${y - 10}" width="${laneW + 20}" height="${laneH + 20}" fill="${index % 2 ? ENERGY_RED : STREET_GOLD}"/>
    <rect x="${x}" y="${y}" width="${laneW}" height="${laneH}" fill="${TUNNEL_BLACK}"/>
    <rect x="${x}" y="${y}" width="${laneW}" height="${headerH}" fill="${index % 2 ? ENERGY_RED : STREET_GOLD}"/>
    <text x="${x + 18}" y="${y + 39}" class="display" font-size="30" fill="${TUNNEL_BLACK}">${esc(label)}</text>
    <text x="${x + laneW - 18}" y="${y + 39}" class="display" font-size="30" fill="${TUNNEL_BLACK}" text-anchor="end">${count}</text>
${rows}
  </g>`;
}

function buildSvg(nations) {
  const buckets = confedBuckets(nations);
  const lanes = CONFED_ORDER.map((confed, index) => lane(confed, buckets.get(confed) || [], index)).join("\n");
  const generated = new Date().toISOString();

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
  <title id="title">Game So Global - 48 Nations Departure Board</title>
  <desc id="desc">A brutalist transit departure board listing all 48 World Cup 2026 nations by confederation.</desc>
  <!-- Generated: ${generated} -->
  <style>
    .display { font-family: "Helvetica Neue", Helvetica, "Arial Black", Arial, sans-serif; font-weight: 900; }
    .mono { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; font-weight: 900; }
  </style>

  <rect width="${W}" height="${H}" fill="${TUNNEL_BLACK}"/>
  <rect x="42" y="42" width="${W - 84}" height="${H - 84}" fill="none" stroke="${STREET_GOLD}" stroke-width="18"/>

  <rect x="76" y="76" width="${W - 152}" height="500" fill="${STREET_GOLD}"/>
  <rect x="76" y="76" width="${W - 152}" height="116" fill="${TUNNEL_BLACK}"/>
  ${routeBullet(112, 104, 74, "7")}
  <text x="214" y="160" class="display" font-size="50" letter-spacing="2.2" fill="${STREET_GOLD}">QUEENS MATCHDAY BOARD</text>
  <text x="${W - 116}" y="158" class="display" font-size="30" letter-spacing="1.4" fill="${WHITE}" text-anchor="end">PUBLIC ARCHIVE / V2</text>

  <text x="104" y="362" class="display" font-size="162" fill="${TUNNEL_BLACK}">48 NATIONS</text>
  <text x="108" y="500" class="display" font-size="56" letter-spacing="2" fill="${TUNNEL_BLACK}">PLATFORM MANIFEST / ONE CITY</text>

  <rect x="76" y="576" width="${W - 152}" height="92" fill="${ENERGY_RED}"/>
  <text x="108" y="636" class="display" font-size="48" letter-spacing="1.8" fill="${TUNNEL_BLACK}">MATCHDAY SYSTEM ACTIVE</text>
  <text x="${W - 108}" y="634" class="display" font-size="25" letter-spacing="1" fill="${TUNNEL_BLACK}" text-anchor="end">NO CTA / NO CLUTTER</text>

${lanes}

  <rect x="76" y="${H - 158}" width="${W - 152}" height="82" fill="${STREET_GOLD}"/>
  <text x="108" y="${H - 105}" class="display" font-size="28" letter-spacing="1.1" fill="${TUNNEL_BLACK}">DATA VERIFIED: 48 / HAITI PRESENT / FIELD RECORDS STILL NEED CONFIRMATION</text>
  ${routeBullet(W - 176, H - 144, 56, "7")}
</svg>
`;
}

function main() {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const nations = data.nations;
  if (nations.length !== 48) throw new Error(`Expected 48 nations, found ${nations.length}`);

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, buildSvg(nations), "utf8");
  console.log(`Wrote ${path.relative(root, outFile).split(path.sep).join("/")}`);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
