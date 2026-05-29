# NATIONS Mosaic Build Plan

## Goal

Build a verified `NATIONS` mosaic system for GAME SO GLOBAL that feels like an NYC subway station ceramic tile mural while accurately representing all 48 qualified FIFA World Cup 2026 nations.

## Non-Negotiables

- Use `data/worldcup_2026_48_nations.json` as the only nation source.
- Do not generate final visuals while any flag asset is missing.
- Do not improvise missing flags.
- Do not duplicate nations unless a repeat pattern is explicitly documented.
- Keep the final face clean: `NATIONS`, flags, tile grid, grout, station-mosaic realism.
- Avoid official MTA marks, fake borough strips, and footer/poster content.

## Proposed Asset Structure

```text
assets/
  flags/
    source/
      algeria.svg
      argentina.svg
      ...
    normalized/
      algeria.svg
      argentina.svg
      ...
  mosaics/
    nations/
      drafts/
      exports/
```

Each JSON `flag_asset` should point to the normalized asset once verified.

## Build Phases

1. Flag asset intake

Collect or add one real flag asset per nation. Prefer SVG for clean scaling. Record source notes and update each `flag_asset` path in `data/worldcup_2026_48_nations.json`.

2. Flag normalization

Normalize every flag into a consistent tile-safe viewBox and aspect wrapper. Preserve official proportions inside each tile instead of stretching flags into false geometry.

3. Mosaic layout system

Generate a rectangular tile grid with consistent grout. Reserve the central or dominant band for `NATIONS`; use flag tiles around and inside the letterfield only where readability survives.

4. Letter construction

Build `NATIONS` from a tile matrix, not loose poster typography. The letters should feel installed in a station wall: hard edges, ceramic modules, controlled spacing.

5. Nation coverage validation

Before every render, run a validation pass:

- exactly 48 nations loaded
- Haiti present
- zero duplicate nation records
- every nation assigned to at least one tile
- every assigned tile references a verified flag asset

6. Draft export

Export a first SVG/PNG draft only after validation passes. Include a sidecar report listing nation coverage and asset paths used.

7. Visual QA

Check the render at full size and reduced sizes. Confirm tile realism, flag legibility, `NATIONS` readability, and no accidental official transit branding.

## Recommended Generator Interface

```bash
node scripts/generate-nations-mosaic.js \
  --data data/worldcup_2026_48_nations.json \
  --out assets/mosaics/nations/exports/nations-mosaic.svg \
  --report assets/mosaics/nations/exports/nations-mosaic-report.json
```

The generator should fail closed if any asset or coverage gate fails.

## Draft Layout Direction

- Canvas: wide station-panel proportion, with a mobile crop variant later.
- Grid: rectangular ceramic tiles, visible grout, subtle bevel/imperfection.
- Main word: `NATIONS` spans the field and remains readable from a distance.
- Flag treatment: each nation appears as a tile group or single tile medallion depending on complexity; flags with seals/crests require enough tile area to avoid distortion.
- Color discipline: let flag colors drive the mural; use off-white ceramic and dark grout as the stabilizing system.

## Immediate Next Task

Add or source the 48 flag assets, then update `flag_asset` paths in `data/worldcup_2026_48_nations.json`. After that, create a validator script before any visual generator work begins.
