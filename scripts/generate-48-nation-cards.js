#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = process.cwd();
const dataPath = path.join(root, "data/worldcup_2026_48_nations.json");
const svgDir = path.join(root, "assets/cards/nations/golden-master-v1/svg");
const pngDir = path.join(root, "assets/cards/nations/golden-master-v1/png");
const reportDir = path.join(root, "assets/cards/nations/golden-master-v1/reports");

const PALETTE = {
  tunnelBlack: "#0A0A0A",
  energyRed: "#FF3D30",
  signalWhite: "#FFFFFF"
};

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function wrapName(name) {
  const words = name.toUpperCase().split(/\s+/);
  if (words.length === 1) return words;
  if (name.length <= 10) return [name.toUpperCase()];
  if (words.length === 2) return words;

  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > 13 && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function headlineSize(lines) {
  const longest = Math.max(...lines.map(line => line.length));
  if (lines.length >= 3) return longest > 13 ? 126 : 142;
  if (lines.length === 2 && longest > 9) return 136;
  if (lines.length === 2 && longest > 6) return 184;
  if (longest > 18) return 128;
  if (longest > 14) return 154;
  if (longest > 10) return 184;
  return 220;
}

function headlineFitAttributes(line, size) {
  const maxWidth = 964;
  const estimatedWidth = line.length * size * 0.66;
  if (estimatedWidth <= maxWidth) return "";
  return ` textLength="${maxWidth}" lengthAdjust="spacingAndGlyphs"`;
}

function addMissingViewBox(svg) {
  const openTag = svg.match(/<svg\b[^>]*>/i);
  if (!openTag || /\sviewBox=/i.test(openTag[0])) return svg;

  const width = openTag[0].match(/\swidth=["']([0-9.]+)(?:px)?["']/i);
  const height = openTag[0].match(/\sheight=["']([0-9.]+)(?:px)?["']/i);
  if (!width || !height) return svg;

  const viewBox = ` viewBox="0 0 ${width[1]} ${height[1]}"`;
  return svg.replace(openTag[0], openTag[0].replace(/>$/, `${viewBox}>`));
}

function flagDataUri(flagAsset) {
  const flagPath = path.join(root, flagAsset);
  const raw = addMissingViewBox(fs.readFileSync(flagPath, "utf8").trim());
  return `data:image/svg+xml;base64,${Buffer.from(raw).toString("base64")}`;
}

function nationSvg(nation, index) {
  const filename = `${String(index + 1).padStart(2, "0")}-${nation.slug}.svg`;
  const flagAsset = nation.flag_source_asset || nation.flag_asset;
  const flagHref = flagDataUri(flagAsset);
  const lines = wrapName(nation.name);
  const size = headlineSize(lines);
  const lineGap = Math.round(size * 0.98);
  const startY = lines.length >= 3 ? 565 : lines.length === 2 ? 620 : 700;
  const nameText = lines
    .map((line, i) => {
      return `<text x="58" y="${startY + i * lineGap}" font-size="${size}" letter-spacing="-7"${headlineFitAttributes(line, size)}>${esc(line)}</text>`;
    })
    .join("\n    ");

  return {
    filename,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920" role="img" aria-labelledby="title desc">
  <title id="title">${esc(nation.name)} Nation Badge Card</title>
  <desc id="desc">Tunnel Black Game So Global nation card using data-driven color only: Energy Red identity block and verified nation flag badge.</desc>

  <rect width="1080" height="1920" fill="${PALETTE.tunnelBlack}"/>

  <rect x="58" y="70" width="622" height="118" fill="${PALETTE.energyRed}"/>
  <text x="94" y="148" fill="${PALETTE.tunnelBlack}" font-family="Helvetica Neue, Helvetica, Arial Black, Arial, sans-serif" font-size="58" font-weight="900" letter-spacing="-1">NATION BADGE</text>

  <rect x="800" y="62" width="204" height="136" rx="0" fill="${PALETTE.signalWhite}"/>
  <image x="816" y="78" width="172" height="104" preserveAspectRatio="xMidYMid meet" href="${flagHref}"/>

  <rect x="58" y="308" width="964" height="18" fill="${PALETTE.signalWhite}"/>

  <g fill="${PALETTE.signalWhite}" font-family="Helvetica Neue, Helvetica, Arial Black, Arial, sans-serif" font-weight="900">
    ${nameText}
  </g>

  <rect x="58" y="1186" width="548" height="16" fill="${PALETTE.signalWhite}"/>
  <text x="58" y="1284" fill="${PALETTE.signalWhite}" font-family="Helvetica Neue, Helvetica, Arial Black, Arial, sans-serif" font-size="64" font-weight="900" letter-spacing="1">${esc(nation.fifa_code)} / ${esc(nation.confederation.toUpperCase())}</text>

  <rect x="58" y="1422" width="842" height="148" fill="${PALETTE.signalWhite}"/>
  <text x="96" y="1518" fill="${PALETTE.tunnelBlack}" font-family="Helvetica Neue, Helvetica, Arial Black, Arial, sans-serif" font-size="58" font-weight="900" letter-spacing="-1">${esc(nation.qualification_path.toUpperCase())}</text>

  <rect x="58" y="1736" width="964" height="18" fill="${PALETTE.signalWhite}"/>
  <text x="58" y="1818" fill="${PALETTE.signalWhite}" font-family="Helvetica Neue, Helvetica, Arial Black, Arial, sans-serif" font-size="54" font-weight="900" letter-spacing="2">48 NATIONS / ONE CITY</text>
</svg>
`
  };
}

async function main() {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const nations = data.nations;
  if (nations.length !== 48) throw new Error(`Expected 48 nations, found ${nations.length}`);

  fs.mkdirSync(svgDir, { recursive: true });
  fs.mkdirSync(pngDir, { recursive: true });
  fs.mkdirSync(reportDir, { recursive: true });

  const manifest = {
    generated_at: new Date().toISOString(),
    source_data: path.relative(root, dataPath),
    template_basis: "assets/designs/43-bar-and-grill-tunnel-black-golden-master.svg",
    palette: PALETTE,
    card_count: nations.length,
    color_rule: "Saturated color appears only in the Energy Red data block and verified flag/nation badge.",
    cards: []
  };

  for (let i = 0; i < nations.length; i += 1) {
    const nation = nations[i];
    const flagPath = path.join(root, nation.flag_asset);
    if (!fs.existsSync(flagPath)) throw new Error(`Missing flag asset for ${nation.name}: ${nation.flag_asset}`);

    const { filename, svg } = nationSvg(nation, i);
    const svgPath = path.join(svgDir, filename);
    const pngFilename = filename.replace(/\.svg$/, ".png");
    const pngPath = path.join(pngDir, pngFilename);

    fs.writeFileSync(svgPath, svg, "utf8");
    await sharp(svgPath, { density: 144 })
      .resize(1080, 1920, { fit: "fill" })
      .png()
      .toFile(pngPath);

    manifest.cards.push({
      tile_id: `NATION_${String(i + 1).padStart(2, "0")}`,
      nation: nation.name,
      slug: nation.slug,
      fifa_code: nation.fifa_code,
      confederation: nation.confederation,
      flag_asset: nation.flag_asset,
      rendered_flag_asset: nation.flag_source_asset || nation.flag_asset,
      svg: path.relative(root, svgPath).split(path.sep).join("/"),
      png: path.relative(root, pngPath).split(path.sep).join("/")
    });
  }

  fs.writeFileSync(path.join(reportDir, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Generated ${manifest.cards.length} nation cards`);
  console.log(path.relative(root, path.join(reportDir, "manifest.json")));
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
