# Brutalist Transit Identity Reset V5

Project: Game So Global
Surface: The Great 48 43 Bar and Grill card
Date: 2026-05-31
Status: Supersedes V4 for the current 43 Bar and Grill regeneration

## Mandate

Stop making archival designs.

The card is a Brutalist Transit Identity graphic: a Roosevelt Ave platform sign crossed with the Genesis Matchday Card UI V1 grid and the high-contrast force of the design-advice posters.

It should feel urgent, blunt, public, and street-ready.

## Source References Inspected

Genesis source inspected:

- `/Users/ee/Desktop/GS🌍 – Game So Global./GS🌎/Pitch decks, one sheets, Interactive PDFs 📊/Misc. images and pitch deck materials/Design mockup and sketches/A7147427-F19D-4B81-9A23-C3B643EF6628 2.png`

Advice-poster sources inspected:

- `/Users/ee/Desktop/GS🌍 – Game So Global./GS🌎/Pitch decks, one sheets, Interactive PDFs 📊/Misc. images and pitch deck materials/IMG_4715.JPG`
- `/Users/ee/Desktop/GS🌍 – Game So Global./GS🌎/Pitch decks, one sheets, Interactive PDFs 📊/Misc. images and pitch deck materials/IMG_4716.JPG`
- `/Users/ee/Desktop/GS🌍 – Game So Global./GS🌎/Pitch decks, one sheets, Interactive PDFs 📊/Misc. images and pitch deck materials/IMG_4712.JPG`
- `/Users/ee/Desktop/GS🌍 – Game So Global./GS🌎/Pitch decks, one sheets, Interactive PDFs 📊/Misc. images and pitch deck materials/IMG_4719.JPG`

Note: the exact requested names `A7147427-F19D-4B81-9A23-C3B643EF6628 2_3.png`, `IMG_4715_2.jpeg`, `IMG_4716_2.jpeg`, `IMG_4719_2.jpg`, and `IMG_4712_2.jpeg` were not found locally. The matching Genesis/advice-poster originals above are the active references.

## Grid

Use Matchday Card UI V1 structure:

- Heavy Tunnel Black top bar.
- Clear transit route icon.
- Dominant venue name.
- Hard edge blocks.
- No decorative archive panels.
- No visible metadata clutter.

If the card feels crowded, delete metadata before shrinking the identity.

## Color-Way

Use pure pigment only.

- Tunnel Black: `#0A0A0A`
- Energy Red: `#FF3D30`
- Street Gold: `#FFC530`
- 7 Train Purple: `#B933AD`

The user-provided `#FFCS3D` is not a valid hex value. Use Genesis Street Gold `#FFC530` unless a corrected pigment is provided.

Rules:

- Primary background: Street Gold `#FFC530`.
- Header: Tunnel Black `#0A0A0A`.
- Matchday alert: Energy Red `#FF3D30`.
- Text: Tunnel Black `#0A0A0A`.
- Transit accent: Purple `7` only.
- No off-white.
- No cream.
- No beige.
- No gray metadata blocks.
- No gradients.

## Typography

Use Helvetica Neue Black / Bold logic.

- Venue name is all caps.
- No serif fonts.
- No polite editorial type.
- Venue name occupies 30-40% of card height.
- If `43 BAR AND GRILL` risks truncation, adjust tracking density or scale down within the same heavy style.
- Do not replace the style with a lighter font.

## Content Budget

Only these elements are required:

1. `43 BAR AND GRILL`
2. `MATCHDAY ALERT`
3. Purple `7`
4. `CL-02 STRONG`

Optional only if it does not soften the card:

- `SUNNYSIDE / QUEENS`

Delete:

- Story paragraphs.
- CTAs.
- Long country lists.
- Editorial labels.
- Repeated route metadata.
- Library-style brackets.
- Secondary form fields.

## Transit Icon

The Purple `7` must be the cleanest, most recognizable non-black/non-red/non-gold element on the card.

It should read immediately as a transit route mark, but it must not overpower the venue name.

## Acceptance Test

Ask:

```text
Would this feel like a sign on Roosevelt Ave, or does it still look like an AI archive card?
```

If it still feels mid, identify the soft element and delete or harden it:

- Header too polite.
- Badge too cute.
- Gold too cream.
- Venue type too small.
- Transit icon too decorative.
- Metadata still cluttering the field.

## Sync Log

Current Project State:
- V5 reinstates Genesis Matchday Card UI V1 as the skeleton and removes archival-card politeness from the visual target.
- The 43 Bar and Grill card should regenerate as a Street Gold, Tunnel Black, Energy Red, Purple 7 transit identity graphic.

Unresolved Blockers:
- Canva generation cannot guarantee exact Helvetica Neue Black or perfect line fitting; final pass requires visual review for headline dominance.
- Exact `_2_3` and `_2` reference filenames were not found locally, so closest matching source files were inspected and logged.

Strategic Context:
- Claude can keep archive/data architecture unchanged.
- Gemini should audit the output against "Documentary, Not Spectacle" through clarity and public usefulness, not muted archival styling.
- ChatGPT owns the snap test: if it does not feel like a Roosevelt Ave sign, name the soft element and remove it.
