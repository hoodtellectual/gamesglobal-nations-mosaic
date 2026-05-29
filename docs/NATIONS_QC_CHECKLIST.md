# NATIONS QC Checklist

Production status: required before artwork. Do not generate artwork until this checklist is passed.

## Roster Integrity

- [ ] Exactly 48 nations present.
- [ ] Haiti present.
- [ ] Haiti appears exactly once.
- [ ] No duplicated nations.
- [ ] No omitted nations.
- [ ] No placeholder nations.
- [ ] All host nations present: Canada, Mexico, United States.
- [ ] Tile IDs run continuously from `TILE_01` to `TILE_48`.
- [ ] Every tile ID is assigned to exactly one nation.
- [ ] No nation is assigned to more than one tile ID.

## Flag Accuracy

- [ ] Every nation has a verified normalized flag asset.
- [ ] Every flag asset path resolves locally.
- [ ] Every flag is visually spot-checked against a trusted reference.
- [ ] England and Scotland use the correct football association flags, not generic UK substitutions.
- [ ] Curacao, Cabo Verde, Cote d'Ivoire, IR Iran, Korea Republic, Congo DR, and Bosnia and Herzegovina receive extra spot-checks because naming/file conventions can drift.
- [ ] Flag emoji is treated only as a roster reference, not as final artwork.

## Grid Integrity

- [ ] Rectangular tile field is maintained.
- [ ] `NATIONS` is formed by negative space only.
- [ ] Letter voids are not filled with flags.
- [ ] Typography is readable at intended scale.
- [ ] Tile spacing is consistent.
- [ ] Grout spacing is consistent.
- [ ] No tile overlaps a letter void.
- [ ] No tile is cropped in a way that makes the nation untraceable.

## Traceability

- [ ] Companion audit map exists.
- [ ] Every visual tile links back to `NATIONS_MOSAIC_MASTER_LIST.md`.
- [ ] Tile IDs are visible in wireframe or audit layer.
- [ ] Production file includes a hidden/non-print layer or sidecar map with tile IDs.
- [ ] Any reordered layout is documented.
- [ ] Any naming alias is documented.

## Project Fit

- [ ] Reads as NYC civic infrastructure, subway mosaic, public art, or museum installation.
- [ ] Does not read as generic sports graphics.
- [ ] Does not read as FIFA-style fan art.
- [ ] Does not read as tourism poster.
- [ ] Does not use flag-collage typography.
- [ ] Does not mimic official MTA marks or protected signage too directly.

## Signoff

- [ ] Structural system approved.
- [ ] Roster approved.
- [ ] Flag QC approved.
- [ ] Grid/void logic approved.
- [ ] Visual exploration authorized.

