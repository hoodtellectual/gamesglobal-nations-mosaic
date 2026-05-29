# Subway Ceramic Grid

## Intent

This style exploration treats the NATIONS mosaic as an installed NYC subway station ceramic wall without copying MTA marks, route bullets, or station typography. The composition uses a wide rectangular tile grid, visible grout, bevel-like highlights, and a dominant `NATIONS` wordmark set into the field like fired tile.

## Flag Treatment

All 48 nations come directly from `data/worldcup_2026_48_nations.json`, and every flag reference points to the normalized SVG assets in `assets/flags/normalized`. The flags are integrated as ceramic medallion tiles in two station-wall bands above and below the word, using `preserveAspectRatio="xMidYMid meet"` so the artwork is not distorted into false proportions.

## Visual Notes

- Off-white tile and dark grout establish the station-wall realism.
- The central word is oversized, blue, and relief-shadowed so it reads first from a distance.
- Flag medallions alternate vertically to avoid a poster-like straight strip while still giving every nation equal presence.
- FIFA codes act as small tile labels, not transit branding.
- The SVG is intentionally an exploration, not a final export; it should remain subject to the project coverage and visual QA gates before production use.
