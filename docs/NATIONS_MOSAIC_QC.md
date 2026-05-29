# NATIONS Mosaic QC Checklist

## Current Workspace Inventory

- Flag assets: 48 source SVGs now exist under `assets/flags/source/`; 48 normalized tile-safe SVGs now exist under `assets/flags/normalized/`.
- SVG/PNG icons and visual assets: found PNG concept renders under `GS🌎/GAME S⚽️ GL🌎BAL - ART, ASSETS, AESTHETICS./`, including soccer glyphs, earth glyphs, workmark audits, and 48 Nations misc renders.
- HTML/CSS/JS prototypes: found `GS🌎 | Game So Global/🤝 05_Outreach & Partners/48-Nations-One-City-Prototype-V1.html` and `living doc files/WC2026_Field_Map_v2_LIVING_DOCUMENT.html`.
- PDF guide: found `GS🌎/Pitch decks, one sheets, Interactive PDFs 📊/48 Nations · One City — A Game So Global Guide · World Cup 2026.pdf`.
- Nation/team data: created `data/worldcup_2026_48_nations.json`; existing prototype nation list is a 20-entry voting/community mockup, not the qualified 48.
- Visual identity exports: found under `GS🌎/GAME S⚽️ GL🌎BAL - ART, ASSETS, AESTHETICS./PDF styles and unlocked renders/GS🌎 | Workmark audits./`.

## Data QC Gates

- [x] Source-of-truth JSON exists at `data/worldcup_2026_48_nations.json`.
- [x] JSON contains exactly 48 nations.
- [x] Haiti is present.
- [x] No duplicate nation names.
- [x] No invented placeholder nations.
- [x] Every nation has a verified flag asset path.
- [x] Every flag asset is sourced from either the workspace or a documented trusted reference.
- [ ] Every flag asset passes visual spot-check against a real reference.
- [x] Style exploration coverage validator exists at `scripts/validate-nations-mosaic.js`.
- [x] All three style explorations pass the coverage validator.
- [ ] Final production mosaic render uses the JSON source, not hardcoded nation lists.

## Missing Flag Asset Report

No missing flag files after asset intake. The `flag_asset` values now point to normalized SVG files, and `flag_source_asset` values point to the downloaded source SVGs.

Downloaded source report:

- `assets/flags/reports/source-download-report.json`

Normalization report:

- `assets/flags/reports/normalization-report.json`

Remaining blocker:

- Final production export still requires a generator-backed draft and a production coverage report. Style explorations now have coverage reports.

## Mosaic Visual QC Gates

- [ ] Rectangular ceramic tile grid is visible.
- [ ] Grout spacing is consistent and not decorative noise.
- [ ] The word `NATIONS` is large, readable, and built into the tile logic.
- [ ] All 48 nations appear at least once.
- [ ] No extra poster text, fake borough strips, unrelated footer content, or official MTA marks.
- [ ] Subway-station realism is present through material, spacing, and mural logic rather than logo copying.
- [ ] Export is checked at desktop and mobile/social crop sizes.

## Style Exploration Coverage Reports

- `assets/mosaics/nations/reports/subway-ceramic-grid.coverage.json`
- `assets/mosaics/nations/reports/station-name-frieze.coverage.json`
- `assets/mosaics/nations/reports/flag-quilt-letterfield.coverage.json`

## GAME SO GLOBAL Wordmark QC

- [ ] Soccer ball acts as the `O` in `SO`.
- [ ] Soccer ball is not spaced away from the `S`.
- [ ] Soccer glyph has black outline and black panel lines.
- [ ] Globe glyph reads as Earth, with blue outer ring and green country/continent outlines.
- [ ] Globe is not a soccer-ball recolor.
- [ ] No full-neon identity treatment; glow is only an optional accent.
