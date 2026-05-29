# NATIONS Mosaic Grid Plan

Production status: structural system only. Do not generate artwork until this system is approved.

## System Concept

The NATIONS mosaic is a rectangular architectural tile field. The 48 nation tiles form the occupied field. The word `NATIONS` emerges through negative space: the letters are not filled, painted, or overprinted. They are made by the absence of nation tiles.

The final object should read like civic infrastructure: subway mosaic, station wall, museum frieze, public art installation, and wayfinding surface. It must not read as generic sports graphics, FIFA-style fan art, a tourism poster, or flag-collage typography.

## Field Rules

- Field type: rectangular nation-tile field.
- Tile count: 48 nation-bearing tiles, one per nation.
- Void count: variable by format; voids build the `NATIONS` letterforms.
- Letter construction: negative space only.
- Nation tiles: flags may appear inside tiles only after flag QC passes.
- Typography: `NATIONS` must be readable from the primary viewing distance without any label overlay.
- Tile ID visibility: every production comp must preserve a non-rendered audit layer or companion map that links each visual tile to `TILE_01` through `TILE_48`.

## Geometry

Recommended base module:

- Tile module: 1 unit wide by 1 unit high.
- Grout/spacer: 0.08 to 0.12 unit.
- Minimum wall field: 16 rows by 42 columns.
- Negative-space letter zone: centered across the field.
- Nation tile zone: top rail, bottom rail, left return, right return, and inter-letter infill.

The 48 nation tiles should be distributed around the void word rather than used to fill the word. This keeps `NATIONS` as an architectural absence and keeps nations functioning as the civic surface.

## Placement Strategy

Use four bands so no nation is visually privileged by default:

| Band | Tile IDs | Count | Role |
|---|---|---:|---|
| North rail | TILE_01-TILE_12 | 12 | Top edge of field |
| South rail | TILE_13-TILE_24 | 12 | Bottom edge of field |
| West return | TILE_25-TILE_36 | 12 | Left vertical edge and left infill |
| East return | TILE_37-TILE_48 | 12 | Right vertical edge and right infill |

Optional later curatorial variants may reorder tiles by NYC neighborhood, confederation balance, group draw, or story priority. Any reorder must preserve the 48 IDs exactly once and must update the companion audit map.

## Negative-Space Letter Logic

Use a block-grid stencil for `NATIONS`.

- `#` = occupied mosaic field, available for nation tile, repeated filler tile, or grout matrix.
- `.` = intentional void, no nation tile.
- The voids create the letters.

```text
##########################################
##...###...###...#####...###...###...#####
##.#.###.#.##.#.####.#.###.#.###.#.######
##.##.##.#.##...####.#.###.#.###...######
##.###.#.#.##.#.####.#.###.#.#####.#.####
##...###...##.#.####.#.###...###...######
##########################################
```

This is a schematic only. The production grid may add rows, columns, and perimeter field tiles, but the letter rule remains fixed: `NATIONS` is made from absence.

## Auditable Output Layers

Every future visual execution should include:

- Render layer: final visual mosaic.
- Audit layer: tile ID map.
- Void layer: negative-space letter mask.
- Data layer: source nation list and flag asset paths.
- QC layer: checklist signoff.

