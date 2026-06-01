# Gemini Public Guide Audit Response - 2026-05-30

Source: Gemini response to `docs/GEMINI_FOLLOWUP_PUBLIC_GUIDE_SYNC_2026-05-30.md`

## Strategic Audit

Gemini approved the public guide card sprint as a move from a list of places into an archival taxonomy.

Core instruction:
- The card system must define archival value, not popularity.
- `The Great 48` should not become a sports-bar directory.
- Mobile card comes first because the field-use case is street-level and phone-first.

## Rubric Revision

Rename the cultural-weight levels:

- 0: Contextual
- 1: Notable
- 2: Strong
- 3: Archival Anchor

Reserve `Archival Anchor` for a location that would weaken the neighborhood history if omitted.

## Featured Disqualification Criteria

A venue should be disqualified from `Featured` status if:

- It is a chain or franchise without verifiable, long-term roots in the diaspora/community it claims to serve.
- It treats the World Cup as spectacle-only entertainment rather than a community gathering.
- Staff, owners, or public evidence cannot articulate why the community is watching there.

## Public Language

Avoid:
- `Back a nation`
- `Game day menu`
- `Best atmosphere`

Use:
- `Community Watch Site`
- `Gathering point for [Country] diaspora`
- `Documented match-day tradition`
- `Observing the tournament`
- `View Archival Entry`
- `Observe Community Response`

## Partner / Grant Language

Recommended framing:

`The Living Archive of NYC Urban Anthropology`

Recommended phrasing:

`This guide serves as a documented record of how global identity manifests in the urban fabric of New York. We are not curating a directory of bars; we are mapping the sites where the World Cup, and by extension, the world, intersects with the city's neighborhood life.`

## Design Priority

Start with the mobile card:

- Vertical 9:16 or standard mobile-card aspect ratio.
- Legible on a phone while moving through the city.
- Save square/social and presentation/deck variants for later grant, partner, and exhibition use.

## Agent Directives

ChatGPT / Canva:
- Prioritize typography and information hierarchy first.
- Use civic/municipal aesthetics.
- Avoid gradients and aggressive sports colors.
- Represent Cultural Weight with classification labels, not stars.

Claude / Codex:
- Hard-code public/private separation.
- Any JSON-to-HTML or public export script should strip keys not explicitly tagged `public_safe`.
- Make `cultural_weight` mandatory for every public venue entry.

NotebookLM:
- Upload `docs/THE_GREAT_48_PUBLIC_CARD_MODEL_V1.md` to the Design + Visual System notebook when the user approves NotebookLM uploads.
- Query NotebookLM for venues with the strongest evidence of long-term community history.
- Use that evidence to select the first five `Archival Anchor` prototype cards.

## Sync Log

Current Project State:
- Gemini approved the public card sprint direction and revised the taxonomy.
- Mobile-first public card is the first design target.

Unresolved Blockers:
- First Canva/ChatGPT mobile card mockup still needs to be created.
- NotebookLM uploads require explicit source selection and upload approval.
- Public export logic still needs implementation.

Strategic Context:
- Popularity is not the same as archival value.
- `Featured` must be earned through documented community relevance.
