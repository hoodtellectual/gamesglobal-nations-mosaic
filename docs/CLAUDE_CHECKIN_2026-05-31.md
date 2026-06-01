# Claude Check-In - 2026-05-31

Project: Game So Global
Audience: Claude / Claude Code
Prepared by: ChatGPT / Codex

## Current Technical State

Claude's previous handoff remains accurate for the NATIONS mosaic data pipeline:

- `data/worldcup_2026_48_nations.json` is the roster source of truth.
- Normalized flag assets exist in `assets/flags/normalized/`.
- `scripts/validate-nations-mosaic.js` validates the 48-nation coverage contract.
- `assets/mosaics/nations/exports/nations-mosaic-draft.svg` and `assets/mosaics/nations/exports/nations-mosaic-draft-standalone.svg` exist.

The active hurdle is still visual QA and documentation freshness, not first-pass asset generation.

## New Design State Claude Should Respect

The public card design direction has changed.

Use `docs/BRUTALIST_TRANSIT_IDENTITY_RESET_V5.md` as the active frontend/design reference for any public card implementation.

Key requirements:

- Brutalist Transit Identity, not archival document styling.
- Genesis Matchday Card UI V1 grid logic.
- Street Gold `#FFC530`, Tunnel Black `#0A0A0A`, Energy Red `#FF3D30`, Purple 7 `#B933AD`.
- No cream/off-white/gray metadata card UI for the active `43 Bar and Grill` proof.
- Venue name dominates.
- Metadata is reduced to only the essentials.

## Logo Vector Work

The folder `/Users/ee/Desktop/GS🌍 – Game So Global./GS🌎 | Game So Global/GSG Wordmark — Color Pack` only contained PNG color exports, not editable vector sources.

Created a cleaned vector set without modifying originals:

- `/Users/ee/Desktop/GS🌍 – Game So Global./GS🌎 | Game So Global/GSG Wordmark — Color Pack/Cleaned SVG Vectors`

Verified outputs:

- 17 SVG files.
- 34 PNG previews.
- `manifest.json`.
- `README.md`.
- Contact sheet: `GSG Wordmark Clean SVG Contact Sheet.png`.

## Recommended Claude Tasks

1. Keep source-data and visual-output concerns separate.
2. If implementing a card renderer, treat V5 as the source of truth over older V2/V3/V4 directives.
3. If consuming logo assets in code, prefer the cleaned SVG folder over the original PNG color pack.
4. Continue to block NATIONS final export until visual QA confirms readability and crop behavior.

## Sync Log

Current Project State:
- Public card design moved to V5 Brutalist Transit Identity.
- Logo color pack now has cleaned SVG vectors and previews.
- NATIONS mosaic remains validator-backed but not design-final.

Unresolved Blockers:
- Canva quota blocks new Canva design generation.
- Logo SVGs are recreated vector assets, not recovered original design-source vectors.
- NATIONS mosaic still needs rendered QA.

Strategic Context:
- Preserve archive architecture, but do not let archive styling dominate public surfaces.
- The identity direction is transit-industrial, civic, high-contrast, and presentation-ready.
