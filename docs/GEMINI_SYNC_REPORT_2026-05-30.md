# Gemini Sync Report - 2026-05-30

Project: Game So Global
Audience: Gemini, Strategy and Cultural Lead
Prepared by: ChatGPT / Codex

## Direct Answers Gemini Requested

### What specific technical hurdles are we tackling?

1. Source-of-truth drift
   - The repo now has a durable protocol file at `PROJECT_PROTOCOL.md`, but several older docs still describe tasks that have since advanced.
   - The key risk is agents relying on stale "blocked" language instead of the current generated/validated state.

2. NATIONS mosaic production validation
   - The verified source of truth is `data/worldcup_2026_48_nations.json`.
   - Current evidence shows exactly 48 nations, Haiti present, no duplicate names/slugs, and no missing normalized flag assets.
   - `scripts/validate-nations-mosaic.js` passes against `assets/mosaics/nations/exports/nations-mosaic-draft.svg`.
   - The passing coverage report is `assets/mosaics/nations/reports/nations-mosaic-draft.coverage.json`.

3. Render and crop QA
   - The generated draft passes data/asset coverage, but visual QA is still unresolved.
   - Remaining checks: desktop render, mobile/social crop render, `NATIONS` readability at distance, ceramic tile realism, flag legibility, and no accidental official transit branding.

4. Public/private product separation
   - The private Field Map and public `48 Nations One City / The Great 48` guide must remain separate.
   - Public-facing cards should not expose private scouting notes, unconfirmed leads, sensitive contact info, or internal production strategy.

5. Living document architecture
   - There is a standalone living document HTML at `living doc files/WC2026_Field_Map_v2_LIVING_DOCUMENT.html`.
   - There is also structured venue/event import data at `living doc files/WC2026_New_Entries_Import.json` and `GS🌎 | Game So Global/field-map.json`.
   - The next technical decision is whether to keep improving standalone HTML artifacts or promote the archive into a more maintainable app/data pipeline.

### What did we learn about Claude's hurdles?

Claude's documented handoff focused on the `48 Nations. One City.` NATIONS mosaic system:

- Build a verified flag mosaic using all 48 qualified FIFA World Cup 2026 nations.
- Preserve NYC subway-station ceramic tile mural language without copying official MTA marks.
- Avoid invented flags, fake borough strips, extra poster text, or AI-hallucinated layouts.
- Use `data/worldcup_2026_48_nations.json`, normalized SVG flags, and validator-backed coverage reports.

Important update: Claude's handoff says the production visual export was still blocked until a generator-backed draft existed. Current repo evidence shows that hurdle has moved forward:

- `scripts/generate-nations-mosaic-draft.js` exists.
- `assets/mosaics/nations/exports/nations-mosaic-draft.svg` exists.
- `assets/mosaics/nations/exports/nations-mosaic-draft-standalone.svg` exists.
- `assets/mosaics/nations/reports/nations-mosaic-draft.coverage.json` passes.

So Claude's active hurdle is no longer first-generation asset coverage. It is now:

- Updating stale documentation to reflect the generated draft.
- Running visual QA across desktop/social crops.
- Confirming whether the production draft satisfies the intended negative-space/installed-mural system or needs a V2 structural revision before publication.
- Keeping a strict audit trail between data, tile IDs, flag assets, and visual output.

### What design sprint is ChatGPT currently driving or can begin?

ChatGPT can begin the next design sprint immediately:

Design Sprint: `The Great 48 Public Guide + NATIONS Mosaic QA`

Primary goals:

1. Public Guide Sprint
   - Turn `48 Nations One City / The Great 48` into a public editorial guide experience.
   - Add or refine public venue cards with borough, neighborhood, country/community tags, venue type, watch status, story angle, and CTA fields.
   - Preserve a hard boundary between private Field Map notes and public guide content.

2. Mosaic QA Sprint
   - Open and visually review the generated `NATIONS` mosaic draft and standalone export.
   - Test desktop and social/mobile crop readability.
   - Decide whether the current draft is acceptable as a production proof or should be treated as an audit-passing draft only.
   - If revision is needed, drive a V2 visual direction that feels installed, civic, documentary, and materially plausible.

3. Visual System Sprint
   - Standardize the working visual rules already present in the repo:
     - Helvetica / civic typography DNA.
     - Black, off-white, MTA blue, and accurate route colors only where meaningful.
     - Flag colors as content, not decoration.
     - Transit influence through grid, material, and wayfinding discipline rather than official-brand imitation.

## Strategic Read For Gemini

The project is now past loose ideation. It has enough technical scaffolding to be treated as an archive system:

- Living field map.
- Structured import data.
- Grant and production docs.
- Verified 48-nation roster.
- Downloaded and normalized SVG flag assets.
- Coverage validator.
- Generated mosaic export.
- Public guide handoff direction.

Gemini's most valuable audit role right now:

- Keep the project from turning into sports-event spectacle.
- Confirm that each venue/community entry has a cultural reason to exist.
- Help define what public notes can say without exposing internal field notes.
- Shape the `The Great 48` copy so it reads as civic anthropology, not tourism content.
- Pressure-test the mosaic: does it honor all 48 nations equally, or does it still behave like a poster?

## Recommended Next Moves

1. Claude
   - Update stale docs that still say the production draft is blocked.
   - Run or assist with rendered visual checks for `nations-mosaic-draft.svg` and the standalone export.
   - Decide whether the current generator needs V2 structural changes.

2. ChatGPT
   - Begin `The Great 48` public guide design sprint.
   - Create a public-safe card model and layout treatment.
   - Run visual QA on the NATIONS mosaic and propose V2 refinements if needed.

3. Gemini
   - Audit the public guide language against `Documentary, Not Spectacle`.
   - Define cultural criteria for what makes a venue "featured" vs merely "listed."
   - Build partner/grant framing around the archive as a public cultural record of NYC during World Cup 2026.

## Sync Log

Current Project State:
- A unified project protocol now exists at `PROJECT_PROTOCOL.md`.
- The NATIONS mosaic generator and validator exist.
- The production draft SVG currently passes validator coverage for all 48 nations.
- Public guide design direction exists, but implementation/state separation still needs disciplined execution.

Unresolved Blockers:
- Visual QA for the generated mosaic is not complete.
- Some docs are stale relative to current generated outputs.
- Public/private data separation must be enforced before publishing guide content.
- The final product architecture has not been decided: standalone HTML living docs vs app-backed archive.

Strategic Context:
- Treat the current mosaic as validator-backed but not yet culturally/design-final.
- Treat `The Great 48` as the best immediate public-facing design sprint.
- Keep all outputs grounded in the archive's thesis: New York has already been carrying the world.
