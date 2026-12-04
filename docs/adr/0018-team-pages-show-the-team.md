# ADR 0018 — Team pages show the team; builds own the gear

- Status: accepted
- Date: 2026-12-04
- Supersedes the gear sections of [ADR 0016](0016-teams-data.md) (team W-Engine rankings, Drive
  Discs, skill priority on the team page). Builds on [ADR 0017](0017-sources-backstage.md).

## Context

Team pages repeated each Agent's build: a W-Engine section, a Drive Disc section and a skill
priority section for all three Agents. Comparing the data, 6 of the 7 team W-Engine rankings were
the Agent's build ranking with standings added, Drive Discs and skills came straight from the builds
(ADR 0016 did that so the two never drift), and the rest was small. The owner asked whether the
team page should leave the build to the build page and focus on the team: who plays, why they work
together, the order and how to play it.

Going through the team data item by item, most of what looked team-specific was about the Agent or
the item, not the team:

- where to get a W-Engine (a banner and its last day, a shop) is a fact about the W-Engine;
- the free pick, and reasons such as "one copy does about what five of Weeping Cradle do", hold for
  the Agent in any team;
- stat targets such as Sunbringer's CRIT Rate near 200% or Robin's 26,000 HP come from the Agent's
  own kit, and so does "Core Skill first".

What does depend on the team is short: a W-Engine that does more here (Iridescent Starsong gives
Laceration DMG, Sunbringer's damage type), one not worth it here (Kaboom the Cannon raises ATK,
which Sunbringer doesn't use), and what to build differently in this role (Nicole: Energy Regen
first).

## Decision

- **The team page shows the team.** Sections: the team (who plays and why), team order, rotation
  (reserved), **Builds for this team**, Bangboo, how to improve (reserved). The W-Engines, Drive
  Discs and Skill priority sections are gone.
- **"Builds for this team" shows only what the team changes.** A card for each Agent the team
  changes: the team's W-Engine notes (a standing and why, e.g. "Not worth it: Kaboom the
  Cannon"), the team's suggested targets, and a link to the full build. The other Agents share
  one line ("Nothing changes for Sunbringer and Roxy in this team") with their full-build links.
- **Builds own the gear.** On the build page every W-Engine has a standing (the first is Best;
  below it, one that can be had without pulls is Free, the rest Alternative), where to get it when
  researched, and the build's own reason, under the W-Engine's summary, when it has one. Free comes
  from the W-Engine's `obtain` (`canGetWithoutPulls`: Box Galaxy shop, free battle pass, free
  rewards), so the same W-Engine is Free on every build that ranks it below the top. The build
  page also shows suggested targets and the Core Skill first when the Agent's kit calls for it.
- **The data follows the page.**
  - `WEngineSchema.obtain` holds where to get a W-Engine (was on each team pick).
  - `BuildVariant` gains `why` per W-Engine, `targets` and `coreFirst`.
  - `TeamGuide.wEngines` keeps only team notes, each with a required `why`; `TeamGuide.discs.targets`
    only team targets (plus the maintainers' `disagreement`); `TeamGuide.skills` is removed.
  - Tests: a team W-Engine note is about a W-Engine in that Agent's build, or one to skip; the
    researched free W-Engines say where to get them without pulls; build reasons stay one line
    without "%".

## Consequences

- A team page no longer repeats three builds; a reader who wants the gear follows "Full build".
- Every build page shows Best / Alternative / Free on its W-Engines, so the comparison is the same
  everywhere. Where to get a W-Engine shows on every build that recommends it, not just on team
  pages, but only for the W-Engines researched so far (22 as of v3.4).
- Researching a team means sorting each finding: the Agent or the item goes to the build or the
  W-Engine, only what the team changes goes to the team guide.
- Rotation is now the team page's main missing piece: it is the next team feature.
