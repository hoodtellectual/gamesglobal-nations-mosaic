# The Great 48 Public Card Model V1

Project: Game So Global
Date: 2026-05-30
Purpose: Public-safe card system for `The Great 48`

## Design Principle

Each card must balance wayfinding with archival story.

The archive is vibrant. The card model now follows the high-contrast Color Bible V1 logic in `docs/HIGH_CONTRAST_MATCHDAY_CARD_DIRECTIVE_V2.md`.

The public card layout now follows `docs/POSTER_FIRST_CARD_RESET_V3.md`: poster hierarchy beats metadata completeness.

The card should help someone answer:

- Where can I go?
- What community does this place connect to?
- Why does this place matter beyond watching a match?
- What is safe to publish?

## Public / Private Boundary

The public guide may use:

- Venue name.
- Borough and neighborhood.
- Publicly shareable watch-party status.
- Country and community tags.
- Venue type.
- Public story angle.
- Public CTA.
- Photo/video status.
- Editorial status.

The public guide must not expose:

- Private scouting notes.
- Sensitive contact information.
- Unconfirmed claims framed as fact.
- Internal production strategy.
- Access notes that could compromise trust with a community or venue.

## Card Schema

```json
{
  "id": "great48_001",
  "venue_name": "",
  "borough": "",
  "neighborhood": "",
  "nearest_transit": [],
  "country_tags": [],
  "community_tags": [],
  "venue_type": "bar | restaurant | cafe | cultural_space | park | community_center | market | other",
  "public_watch_status": "confirmed | likely | nominated | scouting",
  "editorial_status": "listed | nominated | confirmed | featured | filmed",
  "cultural_weight": {
    "score": 0,
    "level": "contextual | notable | strong | archival_anchor",
    "classification": "CL-00 | CL-01 | CL-02 | CL-03",
    "reason": ""
  },
  "visual_data_anchors": {
    "nation_primary_color": "",
    "transit_primary_color": "",
    "matchday_accent": "energy_red | fan_purple | street_gold | pitch_green | ocean_blue | none"
  },
  "story_angle_public": "",
  "match_relevance_public": "",
  "public_notes": "",
  "cta": {
    "label": "",
    "type": "view_archival_entry | matchday_field_note | documented_watch_site | open_the_stop | explore_the_route | learn_more"
  },
  "field_map_id": "",
  "private_notes_excluded": true,
  "public_safe": true,
  "last_public_reviewed": ""
}
```

## Cultural Weight Rubric

0 - Contextual
- Useful background for the neighborhood, but not enough evidence yet for a deeper public story.

1 - Notable
- Clear community connection or consistent public matchday role.

2 - Strong
- Has visible neighborhood significance, diaspora relevance, or recurring cultural use.

3 - Archival Anchor
- Long-standing community pillar, rare access point, or essential narrative location for the archive.
- A location that, if omitted, would weaken the neighborhood history.

## Featured Disqualification Rules

A venue should not be marked `featured` if:

- It is a chain or franchise without verifiable, long-term roots in the community it claims to serve.
- It treats the World Cup as spectacle-only entertainment rather than community gathering.
- There is no public-safe evidence of cultural or neighborhood relevance.
- Its inclusion would expose private scouting information or sensitive access context.

## Sample Public Card

```json
{
  "id": "great48_001",
  "venue_name": "43 Bar and Grill",
  "borough": "Queens",
  "neighborhood": "Sunnyside",
  "nearest_transit": ["7"],
  "country_tags": ["Ecuador", "Colombia", "Argentina"],
  "community_tags": ["Latin America", "Soccer pub culture", "Queens matchday"],
  "venue_type": "bar",
  "public_watch_status": "confirmed",
  "editorial_status": "featured",
  "cultural_weight": {
    "score": 2,
    "level": "strong",
    "classification": "CL-02",
    "reason": "Recognized Queens soccer gathering place with recurring Latin American matchday energy."
  },
  "visual_data_anchors": {
    "nation_primary_color": "street_gold",
    "transit_primary_color": "7_train_purple",
    "matchday_accent": "fan_purple"
  },
  "story_angle_public": "A Queens soccer bar where World Cup matchdays become neighborhood gatherings.",
  "match_relevance_public": "Useful anchor for Latin American group-stage and knockout-stage watch culture.",
  "public_notes": "Public-facing guide entry only. Internal scouting details remain excluded.",
  "cta": {
    "label": "View Archival Entry",
    "type": "view_archival_entry"
  },
  "field_map_id": "import_0_1779966664895",
  "private_notes_excluded": true,
  "public_safe": true,
  "last_public_reviewed": "2026-05-30"
}
```

## Layout Requirements

- The venue name is the strongest text element and must never truncate.
- If metadata causes a messy layout, remove secondary metadata before shrinking the venue.
- Borough and neighborhood should be readable, but secondary.
- Transit line identifiers must be accurate and vivid, but must not compete with the venue name.
- If a card features a nation, use the nation's flag-primary color as the border, header, badge, or other data anchor.
- Matchday Accents from Color Bible V1 should energize the header or one major flag/data block, not every badge.
- Black, cream, and gray are scaffolding; they must not drain the card.
- Every saturated color should map to real data: nation, transit, matchday, status, or cultural weight.
- Cultural tags are optional if they clutter the poster.
- Status, transit, and cultural-weight badges should be discreet footer stamps.
- The cultural-weight reason does not need to appear on the card if it harms the poster.
- CTA should be present only when it does not overpower the rhythm.
- CTA language should avoid betting, ranking, tourism, and fandom extraction.
- Use phrases such as `Community Watch Site`, `Documented Match-Day Site`, or `View Archival Entry`.

## Poster-First Display Budget

The source schema can keep full archival data, but the public-facing card should start with:

- `MATCHDAY ALERT`
- Venue name.
- Borough / neighborhood.
- One short public story line.
- Small footer stamps for line, status, and cultural weight.
- Optional quiet CTA.

Everything else is conditional.

## Sync Log

Current Project State:
- Public guide card model now includes `cultural_weight`.
- Public guide card model now includes `visual_data_anchors` for nation, transit, and matchday accent color logic.
- Poster-first reset now authorizes removing secondary labels when they damage visual rhythm.
- Gemini revised the taxonomy to `Contextual`, `Notable`, `Strong`, and `Archival Anchor`.
- Public/private boundary is explicit.
- First sample card is drafted from public-safe import data.
- High Contrast Matchday Card Directive V2 restores Color Bible V1 and Transit Poster System energy.

Unresolved Blockers:
- Gemini should audit the rubric for cultural integrity.
- Claude should enforce this schema in any future public export pipeline.
- Existing Canva mockups generated under the muted directive should be visually audited and revised against V2.
- Existing Canva mockups generated under the cluttered V2 prompt should be visually audited and revised against V3.

Strategic Context:
- `Featured` must mean culturally meaningful, not simply popular or visually convenient.
- Cultural Weight is an archival classification, not a rating system.
- `Documentary, Not Spectacle` does not mean desaturated; the archive can be vibrant when color is data-driven.
- A card can be public-safe and archival without displaying every source field.
