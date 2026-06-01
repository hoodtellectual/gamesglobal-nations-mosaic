#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const ROOT =
  "/Users/ee/Desktop/GS🌍 – Game So Global./GS🌎 | Game So Global/GSG Wordmark — Color Pack";
const OUT = path.join(ROOT, "Cleaned SVG Vectors");

const variants = [
  ["Brown", "#5C3A21"],
  ["Cerulean", "#0096C7"],
  ["Classic Blue", "#2563EB"],
  ["Favela Yellow", "#FFC914"],
  ["Forest Green", "#165228"],
  ["Grassy Green", "#6EB42E"],
  ["Indigo", "#3F1C87"],
  ["Kelly Green", "#26AA5A"],
  ["Mono Black", "#111111"],
  ["Mono White", "#F7F6F2"],
  ["Mustard", "#C7961C"],
  ["Navy", "#121E42"],
  ["Orange", "#FF6A1A"],
  ["Purple", "#7A218C"],
  ["Red", "#E22A26"],
  ["Royal Blue", "#2234A0"],
  ["Violet", "#8A2BE2"],
];

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const soccerGlyph = `
  <g transform="translate(466 33) scale(.92)">
    <circle cx="62" cy="62" r="56" fill="#fff"/>
    <circle cx="62" cy="62" r="56" fill="none" stroke="currentColor" stroke-width="5"/>
    <polygon points="62,22 91,43 80,78 44,78 33,43" fill="currentColor"/>
    <path d="M62 22 L62 5 M91 43 L113 31 M80 78 L94 111 M44 78 L30 111 M33 43 L11 31" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    <path d="M91 43 L112 60 M80 78 L66 116 M44 78 L58 116 M33 43 L12 60" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
  </g>`;

const globeGlyph = `
  <g transform="translate(154 190) scale(.90)">
    <circle cx="62" cy="62" r="58" fill="#fff"/>
    <circle cx="62" cy="62" r="56" fill="none" stroke="currentColor" stroke-width="7"/>
    <path d="M28 37 C38 22 55 18 66 21 C58 28 50 32 51 43 C42 40 36 41 28 37 Z" fill="#04763D"/>
    <path d="M23 58 C33 50 47 52 54 61 C62 71 49 80 52 94 C37 86 27 75 23 58 Z" fill="#04763D"/>
    <path d="M72 27 C91 27 105 40 111 57 C98 54 86 49 80 39 C77 34 74 30 72 27 Z" fill="#04763D"/>
    <path d="M74 58 C91 59 101 70 101 84 C91 82 84 88 80 101 C68 89 66 74 74 58 Z" fill="#04763D"/>
    <path d="M54 111 C61 98 70 96 80 102 C73 113 64 119 54 111 Z" fill="#04763D"/>
  </g>`;

function svgFor(name, color) {
  const title = `GSG Wordmark — ${name}`;
  const textColor = color;
  const contrastStroke = name === "Mono White" || name === "Favela Yellow" ? "#0A0A0A" : "none";
  const strokeAttrs =
    contrastStroke === "none" ? "" : ` stroke="${contrastStroke}" stroke-width="1.5" paint-order="stroke"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="636" height="372" viewBox="0 0 636 372" role="img" aria-labelledby="title desc">
  <title id="title">${title}</title>
  <desc id="desc">Clean vector recreation of the Game So Global wordmark. Soccer ball forms the O in SO; globe forms the O in GLOBAL.</desc>
  <style>
    .word { font-family: "Helvetica Neue", "Arial Black", Impact, sans-serif; font-weight: 900; letter-spacing: -8px; }
    .tight { letter-spacing: -10px; }
  </style>
  <g color="${textColor}" fill="${textColor}"${strokeAttrs}>
    <text class="word" x="-4" y="154" font-size="138">GAME</text>
    <text class="word" x="382" y="154" font-size="138">S</text>
    ${soccerGlyph}
    <text class="word" x="-3" y="320" font-size="138">GL</text>
    ${globeGlyph}
    <text class="word tight" x="286" y="320" font-size="138">BAL</text>
  </g>
</svg>
`;
}

fs.mkdirSync(OUT, { recursive: true });

const manifest = {
  generated_at: new Date().toISOString(),
  source_folder: ROOT,
  output_folder: OUT,
  note:
    "Original Color Pack files are PNG rasters. These cleaned SVG vectors preserve the color-pack palette and rebuild the logo as editable vector/text elements without altering originals.",
  variants: [],
};

for (const [name, color] of variants) {
  const filename = `GSG Wordmark — ${name}.svg`;
  const filePath = path.join(OUT, filename);
  fs.writeFileSync(filePath, svgFor(name, color), "utf8");
  manifest.variants.push({ name, color, file: filename });
}

fs.writeFileSync(
  path.join(OUT, "manifest.json"),
  JSON.stringify(manifest, null, 2) + "\n",
  "utf8"
);

fs.writeFileSync(
  path.join(OUT, "README.md"),
  `# GSG Wordmark - Cleaned SVG Vectors

Generated: ${manifest.generated_at}

This folder contains cleaned SVG vector recreations for every PNG in the parent \`GSG Wordmark — Color Pack\` folder.

## Notes

- Original PNG files were preserved.
- SVGs use transparent backgrounds.
- Wordmark construction follows Logo-System-Design-V1: soccer ball as the \`O\` in \`SO\`, globe as the \`O\` in \`GLOBAL\`.
- Type stack is Helvetica Neue / Arial Black / Impact fallback to preserve heavy transit-industrial DNA.
- Mono White and Favela Yellow include a thin black paint-order stroke for visibility on light review surfaces.

## Variants

${variants.map(([name, color]) => `- ${name}: \`${color}\``).join("\n")}
`,
  "utf8"
);

console.log(`Wrote ${variants.length} SVG vectors to ${OUT}`);
