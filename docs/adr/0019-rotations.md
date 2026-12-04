# ADR 0019 — Rotations live in the lineup, as steps with keycaps

- Status: accepted
- Date: 2026-12-04
- Builds on [ADR 0016](0016-teams-data.md) (team data), [ADR 0017](0017-sources-backstage.md)
  (sources backstage) and [ADR 0018](0018-team-pages-show-the-team.md) (the team page's sections).

## Context

The team page reserved a "Rotation" section (ADR 0018). The research notes
(`docs/research/*-team-3.4.*.md`) already explain each team's loop for a beginner, and
`docs/features/research-in-app.md` §3 sketches the full Rotation UI: a prerequisite banner, a run
sheet, a sticky phase strip, phase blocks, a Stun burst with branches, mistakes, variants and
tappable terms. A rotation is how three particular Agents play together, so it can't belong to an
Agent's build: the same Sunbringer burst follows a different setup with Roxy, Nicole or Anby.

## Decision

1. **A rotation belongs to a lineup** (`LineupSchema.rotation`, optional). A lineup without one
   shows "still being researched" instead of an empty block. Shared pieces (Sunbringer's burst,
   Jane's own loop, Anby's and Nicole's steps) are TypeScript constants reused across lineups
   (`team-guides/rotation-parts.ts`), so the data stays one value per lineup and the page needs no
   merging rules.
2. **Shape** (`RotationSchema` in `@zzz/core`): `before` (a game setting to change first), a
   `summary` of 3–5 lines, up to three `phases` in fight order (`opener`, `neutral`, `stun`), each
   with steps, up to three `branches` ("Already at 120 Wishfire?") and tips, then up to six
   `mistakes` and the kit's `terms`. A step names the Agent on the field, its inputs and one line of
   text; it can carry `inferred` / `confirmInGame` like any researched item.
3. **Inputs are data, drawn by us.** `COMBO_KEYS` (Basic, Hold Basic, EX, Ultimate, Parry, Chain,
   Skip Chain…) with an optional count render as keycaps (`InputGlyph`) showing an icon of our own
   (generic Lucide icons: a sword for Basic, sparkles for EX, a flame for the Ultimate…), never the
   game's button art (hard rule 6). A hold keeps the move's icon and adds a charge bar, a mash adds
   three taps. EX and the Ultimate are tinted, since they spend energy and Decibels. The action's
   name in each locale is the keycap's text for screen readers and its tooltip, and a folded legend
   above the loop names every icon the rotation uses. (First shipped as written names; icons read
   faster mid-fight and fit a phone's width.)
4. **Same rules as the rest of the guide**: our words, no "%" (kit thresholds such as 120 Wishfire
   or 40 s are fine), each line ≤ `ROTATION_LINE_MAX` (140) and each term ≤ `TERM_MAX` (180),
   steps played only by the lineup's Agents, phases in fight order, no site named on the page.
   `teams.test.ts` enforces them. Where we combine Agents' guides into one loop (Jane with Velina
   and Remielle, Jane with Anby and Nicole), the rotation is marked as our call with what to check
   in the game.
5. **Words.** Generic moves use the pt-BR client's words already in the app (Básico, Especial EX,
   Ataque em Cadeia, Assistência Rápida, Atordoamento). Kit names (Wishfire, Passion State, Eye of
   the Storm) stay as the guides write them, explained in the terms, until their pt-BR names are
   checked on the wiki's "Other Languages" tables.

## What v1 leaves for later

From `research-in-app.md` §3: the sticky phase strip, the "STUN" stamp, tapping a kit term in a
step to open its definition (v1 keeps the terms in one disclosure under the phases), and showing a
variant's steps inline (v1 gives each lineup its own full rotation, chosen with the lineup switch).

## Consequences

- Every lineup of Sunbringer and Jane has a rotation; a new team guide should ship its rotations or
  say they're coming, and `teams.test.ts` asks for one on every lineup.
- The rotation is the longest section on the page; each card reveals on its own (one `Reveal` per
  card), and nothing in it starts invisible.
- The pt-BR kit names are a known gap, tracked in AGENTS.md (Teams rule 6).
