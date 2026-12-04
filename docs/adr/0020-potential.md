# ADR 0020 — Potential: a level per Agent, a gate on lineups, and a buying order

- Status: accepted
- Date: 2026-12-04
- Builds on [ADR 0011](0011-accounts-and-roster-sync.md) (roster), [ADR 0015](0015-builds-data.md)
  (device-only gear), [ADR 0016](0016-teams-data.md) (team data and fieldability).

## Context

Thirteen older Agents can be raised with **Potential**, bought in the Logistics Shop's Potential
Archive: 1,000 of its currency per level, up to level 6. Level 1 reworks the Agent's kit (Ju Fufu's
Tiger's Roar, Jane's improved Salchow Jump and new EX in Passion State); levels 2–6 only add stats.
The currency is scarce (about 1,000 a week from Ridu Weekly, up to 2,000 a month from the shop, plus
events), so players ask "1,000 on Jane and 1,000 on Ju Fufu, or 2,000 on Jane?".

The app couldn't answer: it only knew who the reader owns and their Mindscape. The Sunbringer guide's
Ju Fufu lineup assumes her reworked kit, yet the team page called it "Ready" for anyone who owned
her, and "Your best" picked it over Nicole even at level 0.

## Decision

1. **Data.** `Agent.potential` (boolean, default false) marks the 13 Agents the Potential Archive
   sells levels for (wiki "Potential", v3.4). `POTENTIAL_MAX = 6`, `POTENTIAL_COST = 1000` and
   `PotentialSchema` live beside the roster in `@zzz/core`. A content test pins the list of 13.
2. **A lineup slot can need Potential** (`Slot.potential`, 1–6), when the guide's play assumes the
   reworked kit. The Ju Fufu lineup of the Sunbringer guide needs Ju Fufu at level 1. A data test
   checks the requirement is only on Agents that have Potential.
3. **Fieldability counts it.** `fieldable(lineup, owned, potential)` treats a slot Agent below the
   required level as an open slot: an owned alternative still fills it; otherwise it's listed in
   `potential` (not in `missing`, which stays "Agents you don't have"). Status counts both kinds of
   gap. "Your best" therefore shows Nicole until Ju Fufu reaches level 1. Cards say "Needs
   Potential" and "Ju Fufu needs Potential 1" (so does the lineup on show, in The Team section);
   the slot says "Needs Potential 1 · you have 0" with a link that opens My Agents on her
   (`/agents?agent=ju-fufu`, which fills the search and drops the parameter).
4. **Stored per device, apart from the roster** (`zzz-potential`, a zustand store like the
   arsenal). An Agent's Potential doesn't depend on owning them in the app, and a level is permanent
   in the game, so removing an Agent from My Agents keeps it. The store only keeps Agents that have
   Potential, at levels 1–6. **Not synced to accounts yet**: that needs a column on the production
   roster table (a migration), which waits for the owner's go-ahead. The UI says "saved on this
   device only, for now".
5. **Where it's set.** On My Agents, an owned tile of an Agent with Potential splits its strip: the
   Mindscape button (no pips, the level alone) and a "P0–P6" button with its own popover (the
   levels, what level 1 vs 2–6 do, the price). Same pattern as Mindscape: pick, close, focus back.
6. **The buying order** (`potentialPlan`, `@zzz/core`), shown folded at the top of My Agents ("Next:
   Ju Fufu, Potential 1"), unfolded as the full list. One step per owned Agent whose Potential can
   still rise, ranked: first a level that lets the reader field a lineup **better than any they
   field today** (it names the lineups), then level 1 (the reworked kit), then stats-only levels.
   Within each, Agents already in a lineup the reader can field come first. Each step shows its
   price; nothing else is quantified (ADR 0016).

## Consequences

- The answer to "1,000 + 1,000 or 2,000 on one Agent?" is on the screen: level 1 on both comes
  before anyone's level 2, and a level that unlocks a team comes first.
- Only lineups whose play assumes the rework carry a requirement. Jane's lineups don't: her kit
  works at level 0, so her level 1 is a "kit" step, not a gate.
- The ranking only knows the teams the app has guides for; an Agent the reader uses elsewhere can
  rank lower than they'd expect. The order within "kit" steps is a nudge, not a damage comparison.
- A signed-in reader who sets Potential on the iPad won't see it on the phone until syncing lands.
