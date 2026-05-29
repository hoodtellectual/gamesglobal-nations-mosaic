const fs = require("fs");
const path = require("path");

const root = process.cwd();
const dataPath = path.join(root, "data/worldcup_2026_48_nations.json");
const reportsDir = path.join(root, "assets/mosaics/nations/reports");

function fail(message, details = {}) {
  const error = new Error(message);
  error.details = details;
  throw error;
}

function unique(values) {
  return [...new Set(values)];
}

function resolveHref(svgPath, href) {
  if (/^https?:\/\//.test(href) || href.startsWith("data:")) {
    return null;
  }
  return path.resolve(path.dirname(svgPath), href);
}

function normalizeAssetPath(filePath) {
  return path.relative(root, filePath).split(path.sep).join("/");
}

function extractImageHrefs(svgText) {
  const hrefs = [];
  const imageTagPattern = /<image\b[^>]*>/gi;
  const hrefPattern = /\b(?:href|xlink:href)=["']([^"']+)["']/i;
  const tags = svgText.match(imageTagPattern) || [];

  for (const tag of tags) {
    const match = tag.match(hrefPattern);
    if (match) hrefs.push(match[1]);
  }

  return hrefs;
}

function validateData(data) {
  const names = data.nations.map(nation => nation.name);
  const slugs = data.nations.map(nation => nation.slug);
  const duplicateNames = unique(names.filter((name, index) => names.indexOf(name) !== index));
  const duplicateSlugs = unique(slugs.filter((slug, index) => slugs.indexOf(slug) !== index));
  const missingFlagAssets = data.nations.filter(nation => !nation.flag_asset);
  const missingFlagFiles = data.nations.filter(nation => {
    return nation.flag_asset && !fs.existsSync(path.join(root, nation.flag_asset));
  });

  return {
    nation_count: data.nations.length,
    haiti_present: names.includes("Haiti"),
    duplicate_names: duplicateNames,
    duplicate_slugs: duplicateSlugs,
    missing_flag_assets: missingFlagAssets.map(nation => nation.name),
    missing_flag_files: missingFlagFiles.map(nation => ({
      name: nation.name,
      flag_asset: nation.flag_asset
    }))
  };
}

function main() {
  const svgArg = process.argv[2];
  if (!svgArg) {
    fail("Usage: node scripts/validate-nations-mosaic.js <path-to-mosaic.svg>");
  }

  const svgPath = path.resolve(root, svgArg);
  if (!svgPath.startsWith(root + path.sep)) {
    fail("SVG path must be inside the project workspace", { svg: svgArg });
  }
  if (!fs.existsSync(svgPath)) {
    fail("SVG file does not exist", { svg: svgArg });
  }

  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const dataChecks = validateData(data);
  const expectedAssets = new Map(data.nations.map(nation => [nation.flag_asset, nation]));

  const svgText = fs.readFileSync(svgPath, "utf8");
  const hrefs = extractImageHrefs(svgText);
  const resolvedAssets = hrefs
    .map(href => {
      const resolved = resolveHref(svgPath, href);
      return resolved ? normalizeAssetPath(resolved) : href;
    })
    .filter(asset => asset.startsWith("assets/flags/normalized/"));

  const uniqueResolvedAssets = unique(resolvedAssets);
  const usedNationRows = uniqueResolvedAssets
    .map(asset => expectedAssets.get(asset))
    .filter(Boolean);
  const usedSlugs = new Set(usedNationRows.map(nation => nation.slug));
  const missingNationsInSvg = data.nations
    .filter(nation => !usedSlugs.has(nation.slug))
    .map(nation => ({
      name: nation.name,
      slug: nation.slug,
      expected_asset: nation.flag_asset
    }));
  const unrecognizedFlagAssets = uniqueResolvedAssets
    .filter(asset => !expectedAssets.has(asset));
  const unresolvedFlagFiles = uniqueResolvedAssets
    .filter(asset => !fs.existsSync(path.join(root, asset)));

  const report = {
    generated_at: new Date().toISOString(),
    svg: normalizeAssetPath(svgPath),
    data_source: normalizeAssetPath(dataPath),
    passed: false,
    checks: {
      data: dataChecks,
      svg: {
        image_href_count: hrefs.length,
        normalized_flag_reference_count: resolvedAssets.length,
        unique_normalized_flag_reference_count: uniqueResolvedAssets.length,
        covered_nation_count: usedNationRows.length,
        missing_nations: missingNationsInSvg,
        unrecognized_flag_assets: unrecognizedFlagAssets,
        unresolved_flag_files: unresolvedFlagFiles
      }
    }
  };

  const failures = [];
  if (dataChecks.nation_count !== 48) failures.push("Data source must contain exactly 48 nations.");
  if (!dataChecks.haiti_present) failures.push("Haiti is missing from data source.");
  if (dataChecks.duplicate_names.length) failures.push("Data source has duplicate nation names.");
  if (dataChecks.duplicate_slugs.length) failures.push("Data source has duplicate nation slugs.");
  if (dataChecks.missing_flag_assets.length) failures.push("Data source has nations without flag_asset.");
  if (dataChecks.missing_flag_files.length) failures.push("One or more data flag_asset files are missing.");
  if (uniqueResolvedAssets.length !== 48) failures.push("SVG must reference 48 unique normalized flag assets.");
  if (missingNationsInSvg.length) failures.push("SVG is missing one or more nations.");
  if (unrecognizedFlagAssets.length) failures.push("SVG references unrecognized normalized flag assets.");
  if (unresolvedFlagFiles.length) failures.push("SVG references normalized flag files that do not exist.");

  report.failures = failures;
  report.passed = failures.length === 0;

  fs.mkdirSync(reportsDir, { recursive: true });
  const reportBase = path.basename(svgPath, ".svg");
  const reportPath = path.join(reportsDir, `${reportBase}.coverage.json`);
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);

  if (!report.passed) {
    console.error(`Validation failed: ${normalizeAssetPath(svgPath)}`);
    console.error(failures.join("\n"));
    console.error(`Report: ${normalizeAssetPath(reportPath)}`);
    process.exit(1);
  }

  console.log(`Validation passed: ${normalizeAssetPath(svgPath)}`);
  console.log(`Report: ${normalizeAssetPath(reportPath)}`);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  if (error.details) console.error(JSON.stringify(error.details, null, 2));
  process.exit(1);
}
