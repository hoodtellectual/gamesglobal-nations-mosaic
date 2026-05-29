# Flag Quilt Letterfield

This exploration treats the NATIONS mosaic as a complete 48-flag quilt first, then uses the word `NATIONS` as a repeated letterfield cut through the same tile grid. Every nation remains present in the base 8 by 6 quilt, while the overlaid type gives the composition a presentation-ready read from a distance.

## Source And Structure

- Data source: `data/worldcup_2026_48_nations.json`
- Flag assets: `assets/flags/normalized/*.svg`
- Output: `assets/mosaics/nations/style-explorations/flag-quilt-letterfield.svg`
- Grid: 8 columns by 6 rows, preserving one visible tile per nation
- Tile order: matches the source JSON order

## Rationale

The base quilt keeps the democratic all-nations logic intact: no flag is hidden, substituted, or enlarged into a hero position. The dark veil and repeated `NATIONS` cut create a second read without breaking the tile system, so this can be compared against other mosaic treatments on both inclusion and immediate legibility.

The style is intentionally direct and production-minded: real normalized SVG flag references, fixed tile dimensions, source-order placement, nation code labels for auditability, and a reusable `flag-grid` definition inside the SVG for easier iteration.

## Comparison Notes

- Strongest use: deck/title-card contexts where the word `NATIONS` needs to resolve quickly.
- Risk: the repeated wordform adds density; a single-line version may be cleaner for small social crops.
- Next iteration option: test clipping only one larger `NATIONS` line and moving the nation codes outside the letterfield layer.
