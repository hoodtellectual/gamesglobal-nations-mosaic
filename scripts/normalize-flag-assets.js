const fs = require("fs");
const path = require("path");

const root = process.cwd();
const dataPath = path.join(root, "data/worldcup_2026_48_nations.json");
const normalizedDir = path.join(root, "assets/flags/normalized");
const reportPath = path.join(root, "assets/flags/reports/normalization-report.json");

function indent(text) {
  return text
    .trim()
    .split("\n")
    .map(line => `    ${line}`)
    .join("\n");
}

function main() {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  fs.mkdirSync(normalizedDir, { recursive: true });
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });

  const report = {
    generated_at: new Date().toISOString(),
    normalized_canvas: {
      width: 300,
      height: 200,
      viewBox: "0 0 300 200",
      preserve_aspect_ratio: "xMidYMid meet"
    },
    normalized: [],
    failed: []
  };

  for (const nation of data.nations) {
    if (!nation.flag_asset) {
      report.failed.push({ name: nation.name, slug: nation.slug, reason: "Missing source flag_asset" });
      continue;
    }

    const sourcePath = path.join(root, nation.flag_asset);
    const normalizedRelativePath = `assets/flags/normalized/${nation.slug}.svg`;
    const normalizedPath = path.join(root, normalizedRelativePath);

    try {
      const sourceSvg = fs.readFileSync(sourcePath, "utf8").trim();
      if (!sourceSvg.includes("<svg")) {
        throw new Error("Source file does not contain an SVG element");
      }

      const wrapped = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="300" height="200" role="img" aria-label="${nation.name} flag">
  <rect width="300" height="200" fill="#f8f6ef"/>
  <svg x="0" y="0" width="300" height="200" preserveAspectRatio="xMidYMid meet">
${indent(sourceSvg)}
  </svg>
</svg>
`;

      fs.writeFileSync(normalizedPath, wrapped);
      nation.flag_source_asset = nation.flag_asset;
      nation.flag_asset = normalizedRelativePath;
      report.normalized.push({
        name: nation.name,
        slug: nation.slug,
        source_asset: nation.flag_source_asset,
        normalized_asset: normalizedRelativePath
      });
    } catch (error) {
      report.failed.push({ name: nation.name, slug: nation.slug, reason: error.message });
    }
  }

  data.status.workspace_flag_assets_verified = report.failed.length === 0 && report.normalized.length === 48;
  data.status.normalized_flag_assets_verified = data.status.workspace_flag_assets_verified;
  data.status.visual_export_allowed = false;
  data.status.visual_export_blocker = data.status.workspace_flag_assets_verified
    ? "Normalized flag assets are present. Mosaic tile coverage validation is still required before final visual export."
    : "One or more normalized flag assets are missing.";

  fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);

  if (report.failed.length) {
    console.error(`Failed to normalize ${report.failed.length} flag asset(s).`);
    process.exitCode = 1;
    return;
  }

  console.log(`Normalized ${report.normalized.length} flag SVG assets.`);
}

main();
