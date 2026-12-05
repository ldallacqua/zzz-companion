# Builds

What to equip on every Agent. Data and sourcing: [ADR 0015](../adr/0015-builds-data.md).

## Index (`/[locale]/builds/`)

- Every released Agent as a tile that opens their build. Tiles are in colour for everyone (a
  catalogue, not a checklist); owned Agents add their frame colour and Mindscape (M0–M6).
- **The player's Agents come first** ("Your Agents"), then "Other Agents". With no roster there is
  one grid ("All Agents") and a hint that links to My Agents.
- My Agents' search, filters (rank, attribute, specialty) and sort. Spoiler Agents show as
  "Classified" until shown or owned.
- A strip says how many Agents have builds and the game version the data describes.

## Agent page (`/[locale]/builds/[agent]/`)

- **Identity**: name, rank, attribute (variants show their base, e.g. "Ice · Frost"), specialty and
  "Picks from {version} · checked for {reviewed}". A row says whether the Agent is in My Agents
  (with their Mindscape) or offers "I have this Agent", which adds them at M0.
- **Variants**: when an Agent has several builds, tabs switch between them; the URL hash names the
  variant (`#crit`), so each one has a link. A line says what changes between them ("slot 4 and
  substats"). Only the slots that change roll to their new stat.
- **Loadout board**: the six disc slots around the Agent where the game puts them: 1–3 down the
  left, 6–4 down the right, the middle two further out (the game's hexagon).
  Slots 1–3 are fixed (HP, ATK, DEF) and recede; 4–6 show the main stat to aim for and the
  fallbacks. Below: the 4 + 2 set split and the top W-Engine, plus "Best you have" when the player
  owns a lower-ranked one.
- **W-Engines**: ranked list (#1 large), each with rank, a standing (the first Best; below it, one
  to get without pulls Free, the same on every build; the rest Alternative), "Signature" for the
  Agent's own, the Overclock phase when the ranking assumes duplicates (P5), the item's one-line
  summary, the build's reason when it has one, where to get it (once researched) and an "I have
  it" toggle. Lists longer than four collapse.
- **Drive Discs**: the best 4-piece set (both bonuses) and 2-piece set, each with up to two
  alternatives. When the source names no 2-piece set, the board says the other two slots can be
  any set.
- **Where the sets go**: under the set bonus, one line says sets have no fixed slot (the 4 pieces
  go in any 4 slots, the 2 in the other 2); what counts in each slot is the main stat and substats.
- **Substats** and **skill priority** as ordered chains (ties shown with "="). Substats are followed
  by suggested targets, on every build (e.g. "139–160+ Impact, 3,100–3,400 ATK and 50%+ CRIT Rate
  for King of the Summit"), and skill priority starts with the Core Skill when the Agent's kit calls
  for it.
- **Best teams**: the lineups the Agent plays in. Each card opens that lineup's rotation on its team
  page (`/teams/sunbringer/#nicole/rotation`), or the team when the lineup has no rotation yet
  ([Teams](teams.md), [ADR 0019](../adr/0019-rotations.md)). This is how a build page answers "how do I
  play this Agent?": a rotation belongs to a lineup, so the build has no rotation section of its own.
  A team page shows only what the team changes in this build ([ADR 0018](../adr/0018-team-pages-show-the-team.md)).
- No sources section: the guides are credited once, in the site footer
  ([ADR 0017](../adr/0017-sources-backstage.md)); each build keeps its source link in the data. If
  builds were last reviewed for an older version than the game's, a warning under the title says
  some picks may have changed.
- Spoiler Agents: a generic "Classified Agent" page (no name, art or picks) until shown or owned.

## Navigation

- Header (from lg): Home · Recap · Characters · Glossary | Agents · Builds. Below lg (phones and
  tablets) the tab bar has Recap · Characters · Glossary · Agents · Builds; the logo links home.
- The character file's Build section links to the Agent's build; the landing page's Act 4
  (the loadout) shows a build page and links to the index. "All builds" returns to the Agent's
  tile in the index.

## Data on the device

- Owned W-Engines are saved in this browser (`zzz-arsenal`), marked from any build page. They are
  not synced to accounts yet.

## Not in v1

- W-Engine sync with accounts, a Drive Disc inventory and "what your gear is missing".
- Mindscape-specific notes.
