const fs = require("fs");
const https = require("https");
const path = require("path");

const root = process.cwd();
const dataPath = path.join(root, "data/worldcup_2026_48_nations.json");
const sourceDir = path.join(root, "assets/flags/source");
const reportPath = path.join(root, "assets/flags/reports/source-download-report.json");

const flagCdnCodes = {
  algeria: "dz",
  argentina: "ar",
  australia: "au",
  austria: "at",
  belgium: "be",
  "bosnia-and-herzegovina": "ba",
  brazil: "br",
  "cabo-verde": "cv",
  canada: "ca",
  colombia: "co",
  "congo-dr": "cd",
  croatia: "hr",
  curacao: "cw",
  czechia: "cz",
  "cote-divoire": "ci",
  ecuador: "ec",
  egypt: "eg",
  england: "gb-eng",
  france: "fr",
  germany: "de",
  ghana: "gh",
  haiti: "ht",
  "ir-iran": "ir",
  iraq: "iq",
  japan: "jp",
  jordan: "jo",
  "korea-republic": "kr",
  mexico: "mx",
  morocco: "ma",
  netherlands: "nl",
  "new-zealand": "nz",
  norway: "no",
  panama: "pa",
  paraguay: "py",
  portugal: "pt",
  qatar: "qa",
  "saudi-arabia": "sa",
  scotland: "gb-sct",
  senegal: "sn",
  "south-africa": "za",
  spain: "es",
  sweden: "se",
  switzerland: "ch",
  tunisia: "tn",
  turkiye: "tr",
  "united-states": "us",
  uruguay: "uy",
  uzbekistan: "uz"
};

function download(url, target) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(target);
    https
      .get(url, response => {
        if (response.statusCode !== 200) {
          file.close();
          fs.rmSync(target, { force: true });
          reject(new Error(`${response.statusCode} ${url}`));
          return;
        }
        response.pipe(file);
        file.on("finish", () => {
          file.close();
          resolve();
        });
      })
      .on("error", error => {
        file.close();
        fs.rmSync(target, { force: true });
        reject(error);
      });
  });
}

async function main() {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  fs.mkdirSync(sourceDir, { recursive: true });
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });

  const report = {
    source: "https://flagcdn.com, SVG files derived from Wikimedia Commons flag assets",
    generated_at: new Date().toISOString(),
    downloaded: [],
    failed: []
  };

  for (const nation of data.nations) {
    const code = flagCdnCodes[nation.slug];
    if (!code) {
      report.failed.push({ slug: nation.slug, name: nation.name, reason: "No flagcdn code mapping" });
      continue;
    }

    const filename = `${nation.slug}.svg`;
    const relativeAssetPath = `assets/flags/source/${filename}`;
    const target = path.join(root, relativeAssetPath);
    const url = `https://flagcdn.com/${code}.svg`;

    try {
      await download(url, target);
      const text = fs.readFileSync(target, "utf8");
      if (!text.includes("<svg")) {
        throw new Error("Downloaded file does not contain an SVG element");
      }
      nation.flag_asset = relativeAssetPath;
      nation.flag_source = url;
      report.downloaded.push({ name: nation.name, slug: nation.slug, code, path: relativeAssetPath, source: url });
    } catch (error) {
      report.failed.push({ slug: nation.slug, name: nation.name, source: url, reason: error.message });
    }
  }

  data.status.workspace_flag_assets_verified = report.failed.length === 0 && report.downloaded.length === 48;
  data.status.visual_export_allowed = false;
  data.status.visual_export_blocker = data.status.workspace_flag_assets_verified
    ? "Flag source assets are present. Normalized assets and mosaic tile coverage validation are still required before final visual export."
    : "One or more flag source assets are missing.";
  data.provenance.flag_asset_source = report.source;

  fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);

  if (report.failed.length) {
    console.error(`Failed to download ${report.failed.length} flag asset(s).`);
    process.exitCode = 1;
    return;
  }

  console.log(`Downloaded ${report.downloaded.length} flag SVG assets.`);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
