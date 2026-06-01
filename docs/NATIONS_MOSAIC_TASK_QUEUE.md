# NATIONS Mosaic Task Queue

## Locked

- [x] Inspect workspace tree.
- [x] Identify flag, icon, prototype, PDF, nation data, and visual identity locations.
- [x] Create `data/worldcup_2026_48_nations.json`.
- [x] Create `docs/NATIONS_MOSAIC_QC.md`.
- [x] Create `docs/NATIONS_MOSAIC_BUILD_PLAN.md`.
- [x] Download 48 source SVG flags.
- [x] Generate 48 normalized flag SVGs.
- [x] Produce three flag-presentation style explorations.
- [x] Create production asset reference inventory.
- [x] Create Claude co-work handoff.

## Next

- [x] Build `scripts/validate-nations-mosaic.js`.
- [x] Validate all three style explorations.
- [x] Pick primary lane for production draft.
- [x] Generate `assets/mosaics/nations/exports/nations-mosaic-draft.svg`.
- [x] Generate coverage report for the draft.
- [ ] Render/check visual output at desktop and social crop sizes.

## Current Recommendation

Use `subway-ceramic-grid` as the primary lane, with selected cleanliness from `station-name-frieze`. Keep `flag-quilt-letterfield` as the audit/control proof that all 48 flags can be shown plainly.

Current evidence:

- `scripts/generate-nations-mosaic-draft.js` now generates the validator-compatible draft and a standalone self-contained SVG.
- `assets/mosaics/nations/reports/nations-mosaic-draft.coverage.json` passes.
- The remaining blocker is visual QA, not data coverage.
