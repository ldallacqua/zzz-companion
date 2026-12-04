# Teams

The best teams for each main DPS, ranked, and which lineup the reader can field today. Status:
**shipped** (v1: Sunbringer and Jane, checked for 3.4). Data rules: [ADR 0016](../adr/0016-teams-data.md).

Design guidance for what comes next (rotation, how to improve, banners), built from the 3.4
research notes: [research-in-app.md](research-in-app.md).

## Principles

- **A guide to glance at.** Every comparison is a standing (Best, Alternative, Free, Not worth it)
  and a one-line reason. Never the guides' percentages or damage math.
- **The answer first.** The top of a team page says which lineup is best and which one the reader
  can field now.
- **Honest about what's ours.** Our deductions are marked "Our call, from the guides' rules", with
  what to check in the game.

## Routes

- **`/[locale]/teams/`**: one card per team guide (newest anchor first) showing the best lineup, its
  standing and its three Agents in game order. With a roster, "Ready to field" and "One Agent away"
  come first, and each card says Ready / 1 Agent away / Needs n, with who's missing. Without one, a
  hint links to My Agents. `#team-{anchor}` brings a card into view ("All teams" links back there).
- **`/[locale]/teams/[anchor]/`**: one static page per guide. The lineup is in the URL hash
  (`/teams/jane/#seth`); the first lineup has none.
- **Build pages** get a "Best teams" section: the lineups the Agent plays in (their own guide's
  first, up to four), titled by lineup with the anchor above, linking to each team page, or "No
  team guide yet".
- **Navigation**: Teams shares the Builds tab. A "Builds | Teams" switch (links with
  `aria-current`) sits under the title of both index pages, and the Builds tab stays active on
  `/teams`.

## Team page

1. **Header**: back link, the anchor's name, when the guide was checked, for which version and how
   many sources; a warning when the guide is older than the game.
2. **Answer cards**: "Best overall" and "Your best". Your best is the highest-ranked lineup the
   reader can field, or the nearest one and who it still needs, or a nudge to mark Agents (in the
   HTML from the start, so it never delays the largest paint). A card that isn't the lineup on
   show has a "Show this lineup" button.
3. **Lineup switch** (when there are several) and a **section index** of the sections with
   content (one sideways-scrolling row on phones) that scrolls without touching the hash.
4. Sections, in this order:
   1. **The team**: three slot cards in game order (role, Mindscape or "Not owned", the reason, who
      the reader would play instead, ranked alternatives behind a disclosure), the Bangboo ranked
      with "Bonus on/off" for this lineup and where to get each, and "Why not…" for Agents the
      reader owns that players often try here.
   2. **Team order**: the chain, who starts on the field, the edges ("Robin → Sunbringer: Quick
      Assist") and up to three notes.
   3. **Rotation**: reserved (coming soon).
   4. **W-Engines**: for each Agent, the team's ranking with standings, reasons and where to get
      them, or the build's list (its first pick Best, the rest Alternative). The "I have it"
      toggles are the build page's.
   5. **Drive Discs**: for each Agent, the build's 4-piece set, its 2-piece choice ("A or B") and
      slots 4–6, plus
      suggested targets and where the sites disagree, with a link to the full build.
   6. **Skill priority**: the build's order, with the Core Skill first when the guide says so.
   7. **How to improve** and 8. **Do the sites agree?**: reserved (coming soon).
   8. **Sources**: each source with its kind (main guide, cross-check, game facts), the version it
      covers and what we took from it.

## Roster rules (`@zzz/core`)

- `fieldable(lineup, owned)`: ready / one-away / far, who's missing, and who the reader would play
  in each slot (the slot's Agent, else their best owned alternative that isn't "Not worth it").
- `bestOverallLineup`, `bestFieldableLineup`, `teamsForAgent`, `bangbooConditionMet`.

## Spoilers

A spoiler anchor's page is "Classified team" until the reader shows or owns them (generic
metadata, `noindex`); cards show "Classified team" and a blank tile. A spoiler Agent can't be a
teammate in another guide (tested). `e2e/teams.spec.ts` checks the raw HTML of every team page.

## Adding a team guide

1. Research it (`docs/research/AGENTS.md`): the primary guide, the cross-checks and the wiki.
2. Add `packages/game/src/team-guides/<anchor>.ts` and list it in `team-guides/index.ts`; add any
   new Bangboo to `bangboo.ts`.
3. `pnpm --filter @zzz/game test`: references, standings, reason length, no "%", sources.
4. Add the page to `lighthouserc.cjs` only if it's a new kind of page.
