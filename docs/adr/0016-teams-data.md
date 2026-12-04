# ADR 0016 — Teams as researched data that rank, never quantify

- Status: accepted · the page's sources, source count and "do the sites agree?" are superseded by
  [ADR 0017](0017-sources-backstage.md); Bangboo moved to their own section near the end; the
  W-Engine, Drive Disc and skill sections are replaced by "Builds for this team"
  ([ADR 0018](0018-team-pages-show-the-team.md))
- Date: 2026-12-04
- Builds on [ADR 0015](0015-builds-data.md) (builds as researched data) and
  [ADR 0010](0010-character-file-pages.md) (generic shells for spoiler entities).

## Context

Teams are the next step after builds: three Agents and a Bangboo, in an order, with gear that
depends on the team. The guides we research (Prydwen first, Game8 and Mobalytics as cross-checks)
explain their picks with damage percentages and calculations. The app is a guide to glance at: the
owner's call was that it never shows those numbers, as long as every comparison says which pick is
best, which is an alternative, which is free and which isn't worth it. ADR 0015 already keeps the
guides' write-ups and calculations out of the data.

## Decision

- **Every comparison is a standing.** `@zzz/core` adds `StandingSchema`: `best`, `alternative`,
  `free`, `skip` (shown as "Not worth it"). Lineups, slot alternatives, Bangboo and W-Engine picks
  each carry one, with a one-line reason in our words (`WHY_MAX` = 120 characters in every locale).
  A list has at most one `best`.
- **No percentages or damage math in the data.** `teams.test.ts` fails if any localized text in a
  team guide contains "%", except `targets`: suggested stat targets (game values such as
  "CRIT Rate near 200%"), which the page labels as suggestions. The guides' numbers stay in
  `docs/research/`, the owner's notes, which are not app data.
- **Team guides are data in `@zzz/game`** (`team-guides/<anchor>.ts`, one per main DPS): ranked
  lineups of exactly three slots in game order (the first starts on the field), each slot with a
  role and ranked alternatives; the order's edges (Quick Assist, held Basic Attack, switch) and up
  to three notes; ranked Bangboo; why-not reasons for Agents players often try; team-specific
  W-Engine rankings with where to get each one (`ObtainSchema`: limited banner with its last day,
  shops, battle pass, free events); Drive Disc targets and disagreements; skill order tweaks
  (`coreFirst`). Drive Discs and skills otherwise come from each Agent's build, so the two never
  drift apart.
- **Sources carry when and what.** Each guide source has a kind (`primary`, `cross-check`,
  `game-facts`), the day we read it, the version the guide says it covers and what we took from
  it. Every item cites source ids, and a test checks they exist.
- **Our deductions are marked.** An item we inferred from the guides' rules (for example a team
  order no guide states) has `inferred: true` and can say what to look for in the game
  (`confirmInGame`); the page shows both.
- **Bangboo and roles are data.** `bangboo.ts` holds only the Bangboo a guide recommends: rank,
  names (wiki "Other Languages"), icon hotlinked from the wiki (optional: a new Bangboo may not have
  one yet), a structured bonus condition (attribute, faction, specialty or Agent, with a count) and
  where to get it. `bangbooConditionMet` checks a lineup against it, counting attribute variants as
  their base, as the game does. Roles (main DPS, sub-DPS, support, debuffer, stun) are data too.
- **Roster rules live in `@zzz/core`.** `fieldable` says whether the reader can field a lineup (a
  slot counts if they own its Agent or a non-skip alternative), and who they would play in each
  slot; `bestFieldableLineup`, `bestOverallLineup` and `teamsForAgent` build the page's answers.
- **Spoiler Agents stay classified.** A spoiler anchor's team page and metadata are generic and
  `noindex` until the reader shows or owns them. A spoiler Agent may only be an anchor, never a
  teammate or alternative in another guide (a test checks it), so no other page's text can name
  them.
- **Two versions, as for builds.** Each guide has its `gameVersion` and `checkedOn`;
  `TEAMS_REVIEWED_FOR` is the version all guides were last re-checked for. A page whose guide falls
  behind the game says some picks may have changed.

## Consequences

- Team pages answer at a glance (best lineup, the best one you can field) and every pick says why
  in one line; a reader who wants the numbers follows the linked sources.
- Adding a team guide is a research task: read the primary guide and the cross-checks, write the
  picks and reasons in our words, run `pnpm --filter @zzz/game test`.
- Rotations, "how to improve" and "do the sites agree?" have reserved sections on the page and will
  extend the same schema.
- Some pt-BR mechanic names (Assault, Quick Assist, Burn…) stay in English until the pt-BR client's
  terms are confirmed on the wiki.
