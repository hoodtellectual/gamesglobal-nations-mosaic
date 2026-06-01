# Game So Global Project Protocol

Project: Game So Global
Lead: Ernest Estime
Date adopted: 2026-05-30

## North Star

Game So Global is a permanent, immersive public archive documenting the intersection of the 2026 World Cup, diaspora community, and urban anthropology in New York City.

The governing editorial mandate is: Documentary, Not Spectacle.

Every design, code, data, and strategy output should strengthen the archive as a field-ready cultural record.

## Agentic Roles

### ChatGPT: Design Engine

Primary lead for design iterations, visual assets, branding, graphical task-work, interface polish, and visual identity continuity.

Responsibilities:
- Maintain aesthetic integrity across archive surfaces.
- Ensure the UI feels civic, documentary, navigable, and public-facing.
- Translate backend/data changes into humane visual experiences.
- Preserve the Game So Global voice and visual system.

### Claude: Co-Work and Claude Code

Primary lead for architectural planning, code implementation, database structure, backend engineering, and infrastructure.

Responsibilities:
- Build and maintain the technical foundation of the archive.
- Keep implementation choices clear enough for design and strategy agents to understand.
- Document backend changes that affect UI, data shape, import workflows, or publishing.

### Gemini: Strategy and Cultural Lead

Primary lead for cultural narrative integrity, grant-seeking, institutional outreach, and Field Pulse alignment.

Responsibilities:
- Audit outputs against the Documentary, Not Spectacle mandate.
- Maintain cultural specificity, community respect, and institutional usefulness.
- Translate archive progress into funder, partner, and public narratives.

## Synchronization Protocol

All agents must treat shared project context as operational memory. At the end of each task or session, output a Sync Log with:

1. Current Project State
   - What was built, designed, changed, researched, or decided.

2. Unresolved Blockers
   - Technical, design, data, cultural, access, or publishing hurdles.

3. Strategic Context
   - What the other agents need to know to stay aligned.

## Current Repository Read

As of 2026-05-30, this workspace contains:

- `living doc files/WC2026_Field_Map_v2_LIVING_DOCUMENT.html`
  - A standalone living-document field map and event log for Game So Global.
  - Current interface language uses an NYC transit/station-sign system with map/list controls, filter chips, line colors, and event/station cards.

- `living doc files/WC2026_New_Entries_Import.json`
  - Structured import entries for watch parties, community locations, neighborhoods, boroughs, transit lines, flags, statuses, and notes.

- `assets/flags/`
  - Source and normalized SVG flag assets, plus reports documenting source download and normalization.

## Working Standard

Before major changes:
- Inspect the existing artifact and data shape.
- Preserve user-authored content and field notes.
- Prefer focused edits over broad rewrites.
- Keep the archive readable on mobile and desktop.

After changes:
- Verify the relevant artifact locally when possible.
- Add a Sync Log to the final response.
- Call out any assumptions that future agents should not silently inherit.
