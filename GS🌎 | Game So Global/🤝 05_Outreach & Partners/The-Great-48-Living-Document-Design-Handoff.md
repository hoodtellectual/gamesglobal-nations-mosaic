# The Great 48 - Living Document Design Handoff
**Project:** GAME S(O) GLOBAL / 48 Nations One City  
**Draft date:** 2026-05-28  
**Purpose:** Design direction for the next living document version

---

## Core Decision

48 Nations keeps its core name and story logic:

**48 Nations One City** remains the public editorial frame.

The new layer is:

**The Great 48** - a featured guide to 48 bars, restaurants, cultural spaces, and neighborhood gathering places across New York City showing World Cup games.

This should appear after the PDF / living document introduces the core project. It becomes the practical public-facing hook: people can read the story, then find places to watch, gather, vote, donate, and nominate communities.

---

## Product Separation Rule

Do not conflate:

- **Field Map:** private production tool, scouting system, notes, locations, leads, shoot planning.
- **48 Nations One City / The Great 48:** public editorial experience, guide, campaign, venue discovery, voting/donation layer.

The Field Map can feed the public guide, but the public guide should never expose private scouting notes, unconfirmed leads, sensitive contact info, or internal production strategy.

---

## Public Concept

The Great 48 is a curated citywide guide to 48 World Cup gathering places across NYC.

Each featured place can include:

- Venue name.
- Borough and neighborhood.
- Country or community connection.
- Match-day atmosphere.
- Why it matters culturally.
- Watch-party details if public.
- Donation/vote CTA for the nation or community.
- Photo/video status.
- Editorial status: nominated, confirmed, featured, filmed.

---

## Suggested Living Document Flow

1. Cover / title
2. Thesis: New York has already been carrying the world
3. What GAME S(O) GLOBAL is
4. What 48 Nations One City is
5. How donate = vote
6. The Great 48 introduction
7. Borough map / route overview
8. The 48 featured places
9. Nominate a venue / become a country captain
10. Sponsor a stop / give $26 for 2026
11. Partner and press contact

---

## Design Direction

The Great 48 should feel more public, editorial, and useful than the private Field Map.

Visual language:

- NYC transit influence without copying official MTA assets.
- Clean editorial cards.
- Borough color coding.
- Country/community tags.
- Venue status badges.
- Strong readable typography.
- Map/list toggle if interactive.
- Mobile-first layout for people searching on the way to a match.

Avoid making it look like a back-office spreadsheet. The public should feel like they are entering a cultural guide, not a database.

---

## Card Model

Each venue card should support:

```json
{
  "venue_name": "",
  "borough": "",
  "neighborhood": "",
  "country_tags": [],
  "community_tags": [],
  "venue_type": "bar | restaurant | cafe | cultural space | park | community center | other",
  "public_watch_status": "confirmed | likely | scouting | nominated",
  "story_angle": "",
  "match_relevance": "",
  "donation_vote_cta": "",
  "field_map_id": "",
  "public_notes": "",
  "private_notes_excluded": true
}
```

---

## Copy Direction

Lead line:

**The Great 48: 48 places across New York where the World Cup becomes local.**

Short description:

Across bars, restaurants, cafes, community rooms, and neighborhood corners, New York watches the world together. The Great 48 is a living guide to the places where the 2026 World Cup becomes a citywide story.

CTA:

**Nominate a place. Back a nation. Help document the World Cup already living in New York.**

---

## Codex / Design Next Steps

1. Add a "The Great 48" section to the existing 48 Nations prototype.
2. Build a 48-card venue data structure with placeholder entries.
3. Add filters for borough, country/community, and venue type.
4. Add status badges: Nominated, Confirmed, Featured, Filmed.
5. Add CTA modules for $26 for 2026, Country Captains, and Sponsor a Stop.
6. Keep all public data separate from private field-map.json.

