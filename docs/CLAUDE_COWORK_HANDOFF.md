# Claude Co-Work Handoff

## Current Lock

This workspace is the active GAME SO GLOBAL local build environment. Stay inside:

`/Users/ee/Desktop/GS🌍 – Game So Global.`

Do not touch parent folders, Desktop outside this mounted project folder, Downloads, iCloud, Photos, or Documents.

## Mission

Build the verified `NATIONS` flag mosaic system for the `48 Nations. One City.` visual identity.

The direction is NYC subway-station-inspired ceramic tile mural:

- rectangular ceramic tile grid
- real grout spacing
- all 48 qualified FIFA World Cup 2026 nations represented
- big readable word: `NATIONS`
- no extra poster text
- no fake borough strips
- no official MTA marks
- no invented flags
- no AI-hallucinated layouts

## Locked Data And Assets

- Source of truth: `data/worldcup_2026_48_nations.json`
- Source flags: `assets/flags/source/`
- Normalized flags: `assets/flags/normalized/`
- Download report: `assets/flags/reports/source-download-report.json`
- Normalization report: `assets/flags/reports/normalization-report.json`

Current verified state:

- 48 nations in JSON
- Haiti present
- no duplicate nation names
- 48 source SVGs downloaded
- 48 normalized SVGs generated
- mosaic tile coverage validator exists
- all three style explorations pass coverage validation
- generator-backed production draft now exists and passes coverage validation
- visual export is still blocked pending desktop/social crop QA and final design approval

## Important Reference Docs

- `docs/NATIONS_MOSAIC_QC.md`
- `docs/NATIONS_MOSAIC_BUILD_PLAN.md`
- `docs/PRODUCTION_ASSET_REFERENCE_INVENTORY.md`
- `GS🌎 | Game So Global/📚 References/Visual-Identity-V1.md`
- `GS🌎 | Game So Global/📚 References/Logo-System-Design-V1.md`

Brand rules to preserve:

- transit/industrial authority
- documentary texture
- meaningful color only
- Helvetica / civic typography DNA
- soccer ball acts as the `O` in `SO`
- globe acts as the `O` in `GLOBAL`
- no full-neon identity

## Style Explorations Produced

- `assets/mosaics/nations/style-explorations/subway-ceramic-grid.svg`
- `assets/mosaics/nations/style-explorations/station-name-frieze.svg`
- `assets/mosaics/nations/style-explorations/flag-quilt-letterfield.svg`

Rationale docs:

- `docs/style-explorations/subway-ceramic-grid.md`
- `docs/style-explorations/station-name-frieze.md`
- `docs/style-explorations/flag-quilt-letterfield.md`

Recommended read:

- Primary lock-in lane: `subway-ceramic-grid`
- Clean deck/presentation lane: `station-name-frieze`
- Inclusion/control lane: `flag-quilt-letterfield`

## Validator

The mosaic validator now exists:

`scripts/validate-nations-mosaic.js`

It:

- load `data/worldcup_2026_48_nations.json`
- confirm exactly 48 nations
- confirm Haiti exists
- confirm no duplicate nation names or slugs
- confirm every `flag_asset` path exists
- accept an SVG path argument
- resolve each SVG image `href` relative to the SVG file
- count unique normalized flag assets used in the SVG
- confirm every nation appears at least once
- write a JSON coverage report under `assets/mosaics/nations/reports/`
- fail closed with nonzero exit code if any check fails

Example:

```bash
node scripts/validate-nations-mosaic.js \
  assets/mosaics/nations/style-explorations/subway-ceramic-grid.svg
```

Existing passing reports:

- `assets/mosaics/nations/reports/subway-ceramic-grid.coverage.json`
- `assets/mosaics/nations/reports/station-name-frieze.coverage.json`
- `assets/mosaics/nations/reports/flag-quilt-letterfield.coverage.json`

## Next Co-Work Task

The `subway-ceramic-grid` lane has been promoted into a generated production draft that writes:

- `assets/mosaics/nations/exports/nations-mosaic-draft.svg`
- `assets/mosaics/nations/reports/nations-mosaic-draft.coverage.json`

Current evidence:

- `scripts/generate-nations-mosaic-draft.js`
- `assets/mosaics/nations/exports/nations-mosaic-draft.svg`
- `assets/mosaics/nations/exports/nations-mosaic-draft-standalone.svg`
- `assets/mosaics/nations/reports/nations-mosaic-draft.coverage.json`

Keep final visual export blocked until rendered visual QA passes at desktop and social crop sizes.
