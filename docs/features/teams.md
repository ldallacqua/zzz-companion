# Teams

The best teams for each main DPS, ranked, and which lineup the reader can field today. Status:
**shipped** (v1: Sunbringer and Jane, checked for 3.4). Data rules: [ADR 0016](../adr/0016-teams-data.md);
what the page shows: [ADR 0018](../adr/0018-team-pages-show-the-team.md); rotations:
[ADR 0019](../adr/0019-rotations.md).

Design guidance for what comes next (how to improve, banners) and for the rotation's later parts
(the sticky phase strip, swapping in a variant's steps), built from the 3.4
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
  come first, and each card says Ready / 1 Agent away / Needs Potential / Needs n, with who's
  missing and whose Potential is short. Without one, a
  hint links to My Agents. `#team-{anchor}` brings a card into view ("All teams" links back there).
- **`/[locale]/teams/[anchor]/`**: one static page per guide. The lineup is in the URL hash
  (`/teams/jane/#seth`); the first lineup has none. A link can add a section after a slash
  (`#seth/rotation`): the page opens that lineup, jumps to the section and focuses its heading,
  then keeps only the lineup in the hash. The Rotation section repeats the lineup's name and
  standing, so a reader who lands there knows which lineup they're reading.
- **Build pages** get a "Best teams" section: the lineups the Agent plays in (their own guide's
  first, up to four), titled by lineup with the anchor above. Each card says "See the rotation"
  and opens the lineup at its rotation; a lineup without one opens its team page. With no guide,
  the section says there's no rotation yet either.
- **Navigation**: Teams shares the Builds tab. A "Builds | Teams" switch (links with
  `aria-current`) sits under the title of both index pages, and the Builds tab stays active on
  `/teams`.

## Team page

1. **Header**: back link, the anchor's name, when the guide was checked and for which version; a
   warning when the guide is older than the game. No sources on the page: the guides are credited
   once, in the site footer ([ADR 0017](../adr/0017-sources-backstage.md)).
2. **Answer cards**: "Best overall" and "Your best". Your best is the highest-ranked lineup the
   reader can field, or the nearest one and who it still needs, or a nudge to mark Agents (in the
   HTML from the start, so it never delays the largest paint). A card that isn't the lineup on
   show has a "Show this lineup" button.
3. **Lineup switch** (when there are several) and a **section index** of the sections with
   content (one sideways-scrolling row on phones) that scrolls without touching the hash.
4. Sections, in this order:
   1. **The team**: three slot cards in game order (role, Mindscape or "Not owned", the reason, who
      the reader would play instead, ranked alternatives behind a disclosure) and "Why not…" for
      Agents the reader owns that players often try here.
   2. **Team order**: the chain, who starts on the field, the edges ("Robin → Sunbringer: Quick
      Assist") and up to three notes.
   3. **Rotation** ([ADR 0019](../adr/0019-rotations.md)): a setting to change first (Sunbringer
      needs manual Chain Attack), the loop at a glance (3–5 numbered lines, each with the Agent on
      the field and the inputs as the game's skill icons, named in folded legends above it and at the foot of each phase), then one card per phase (start of the fight, outside the Stun, the
      burst on Stun) with its steps, its other paths ("Already at 120 Wishfire?") and tips, the
      usual mistakes, and the kit's terms behind a disclosure. A lineup not researched yet says so.
   4. **Builds for this team**: each Agent plays their own build, so the page doesn't repeat it.
      A card for each Agent the team changes: a W-Engine that does more here or isn't worth it here
      (standing and why, "Not worth it" greyed), suggested targets for the role, then "Full build:
      {name}". The other Agents share one line ("Nothing changes for Sunbringer and Roxy in this
      team") with their "Full build" links.
   5. **Bangboo**: ranked for this lineup, with "Bonus on/off" and where to get each. The least
      important pick in a team, so it comes last.
   6. **How to improve**: reserved (coming soon).

## Roster rules (`@zzz/core`)

- `fieldable(lineup, owned, potential)`: ready / one-away / far, who's missing, whose Potential is
  below what the slot needs (`Slot.potential`, [ADR 0020](../adr/0020-potential.md)), and who the
  reader would play in each slot (the slot's Agent at the Potential it needs, else their best owned
  alternative that isn't "Not worth it"). A slot that needs Potential says so on the team page
  ("Needs Potential 1 · you have 0", with a link that opens My Agents on that Agent).
- `potentialPlan`: the buying order shown on My Agents (ADR 0020).
- `bestOverallLineup`, `bestFieldableLineup`, `teamsForAgent`, `bangbooConditionMet`.

## Spoilers

A spoiler anchor's page is "Classified team" until the reader shows or owns them (generic
metadata, `noindex`); cards show "Classified team" and a blank tile. A spoiler Agent can't be a
teammate in another guide (tested). `e2e/teams.spec.ts` checks the raw HTML of every team page.

## Adding a team guide

1. Research it (`docs/research/AGENTS.md`): the primary guide, the cross-checks and the wiki.
2. Add `packages/game/src/team-guides/<anchor>.ts` and list it in `team-guides/index.ts`; add any
   new Bangboo to `bangboo.ts`. Sort each finding: what holds for the Agent in any team (reasons,
   stat targets from their kit, Core Skill first) goes in their build, where to get a W-Engine
   goes in `w-engines.ts` (it also decides if the W-Engine is Free), and the guide keeps only what
   this team changes.
3. `pnpm --filter @zzz/game test`: references, standings, reason length, no "%", sources.
4. Add the page to `lighthouserc.cjs` only if it's a new kind of page.
