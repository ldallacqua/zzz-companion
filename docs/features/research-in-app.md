# Bringing the 3.4 research into ZZZ Companion: design guidance

- Author: design review (product design / UX / art direction), December 3, 2026
- Scope: teams, rotations, upgrades and progression, banners and events, shown in the app as a
  standard, glanceable UI
- Inputs: the repo on `main`, the dev server at http://localhost:3100, and `docs/research/*-3.4.*`
- Screenshots: about 30 Playwright captures of the running site (390 and 1440 wide, both locales,
  with and without a seeded roster). They were taken locally and aren't committed; names like
  `build-jane-*` below refer to them. Retake them with the `ux-reviewer.md` recipe.
- Status of claims: **Verified** means I checked it in code or in a screenshot. **Proposal** means
  something new. Each section says which one applies.

> **Owner decision, recorded (December 3, 2026).** The app shows **no percentages, damage numbers
> or guide calculations**. It always shows **which option is best, which is the alternative, which
> is free, and which isn't worth it**, with a short reason in our own words. The owner's brief:
> the app is a guide you take in at a glance ("this is probably the best build for these
> Agents: do this"). It is not the place for damage math. **ADR 0015 stays as it is, and its rule
> carries over to teams, rotations and upgrades.** Damage math and source detail stay in
> `docs/research/`. Game facts (worst-case pull costs, banner and event dates, kit thresholds,
> shop prices) are not guide calculations and **may be shown** (see §9.1).

---

## 0. Executive summary

1. **Lead every page with the answer.** At the top: "Your best team: Robin · Sunbringer · Nicole.
   You own all three." Then "Best overall: one Agent away." Detail comes below, in a fixed order.
2. **One team template, nine sections, always in the same order.** It mirrors
   `docs/research/AGENTS.md`. When a section doesn't apply, it stays on the page in a "Doesn't
   apply" state (for example, Potential on Sunbringer's team). It is never hidden.
3. **Rank instead of numbers.** Every list (lineups, slot alternatives, Bangboo, W-Engines,
   upgrades, pulls) is ordered and carries a `StandingBadge`: Best / Alternative / Free / Skip.
4. **General data, roster-aware view.** The notes are written for one account. The app stores the
   general ranking and works out "your best" with pure `@zzz/core` functions (`fieldable`,
   `bestFieldableLineup`, `missingFor`).
5. **Rotations as a broadcast run sheet.** A 5-step summary, a phase strip, step cards with
   input glyphs we draw ourselves, a hazard-framed "On Stun" burst block, a list of mistakes and
   variant swaps. Static HTML first. Motion is decoration and respects `data-motion`.
6. **No sixth tab.** Tab 5 (Builds) holds a _Builds | Teams_ switch. Tab 4 (Agents) becomes the
   player's hub: _My Agents | Plan | Banners_.
7. **Do a 3.4 data catch-up first.** `@zzz/game` stops at 3.3: Sunbringer, Robin, their W-Engines
   and Bangboo are missing. Neither researched team can render until that's done (§1.7).

---

## Part 1. What exists (verified)

### 1.1 Routes

All routes live under `apps/web/src/app/[locale]/` and ship as a static export (`AGENTS.md` rule 9).

| Route                               | File                                         | What it shows                                                                                                                                                               | Screenshots                                                                                          |
| ----------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `/` (landing)                       | `page.tsx` → `components/home-view.tsx`      | The "one episode" landing (ADR 0013): hero TV, Acts 1–4, "Next time on" with Teams / Rotations / Pull advisor as **Soon** cards                                             | `home-pt-390.png`, `home-pt-1440.png`, `home-fold-en-1440.png`, `home-next-act-pt-1440.png`          |
| `/recap/`                           | `recap/page.tsx`                             | Story recap, gated by progress                                                                                                                                              | `recap-en-390.png`, `recap-en-1440.png`                                                              |
| `/characters/`, `/characters/[id]/` | `characters/…`                               | Character grid and character files (generic shell, ADR 0010). The file ends with a **Build** panel linking to `/builds/[id]` (`character-file-view.tsx:175`)                | `characters-en-*.png`, `character-nicole-en-*.png`                                                   |
| `/glossary/`                        | `glossary/page.tsx`                          | Story glossary (time-aware)                                                                                                                                                 | `glossary-en-390.png`                                                                                |
| `/agents/`                          | `agents/page.tsx` → `agents-view.tsx`        | My Agents: tap to own, Mindscape stepper, filters, sync chip. Not owned = greyscale                                                                                         | `agents-en-390.png`, `agents-en-1440.png`, `agents-pt-390.png`                                       |
| `/builds/`                          | `builds/page.tsx` → `builds-view.tsx`        | Builds index: "Your Agents" then "Other Agents". With no roster, one grid ("All Agents") plus a hint linking to My Agents. Strip: "Builds for 62 Agents · Game version 3.3" | `builds-index-en-*.png`, `builds-index-empty-pt-390.png`                                             |
| `/builds/[agent]/`                  | `builds/[agent]/page.tsx` → `build-view.tsx` | Build page (below)                                                                                                                                                          | `build-jane-en-*.png`, `build-jane-pt-*.png`, `build-jane-fold-en-*.png`, `build-nicole-en-1440.png` |
| `/builds/pyrois/` (spoiler)         | same                                         | "Classified Agent" shell with a "Show…" tile                                                                                                                                | `build-classified-en-390.png`                                                                        |
| `/account/`                         | `account/page.tsx`                           | Sign in / create account                                                                                                                                                    | `account-en-390.png`                                                                                 |

No route exists yet for teams, rotations, upgrades, banners or events.

### 1.2 Navigation (verified, `components/site-header.tsx`)

- **Desktop (≥ lg):** Home · Recap · Characters · Glossary │ Agents · Builds. A divider separates
  the story items from the tools. A sliding lime chamfer marks the active item (`layoutId="nav-active"`).
  On the right: the progress chip, the account button and settings.
- **Phones and tablets (< lg):** a fixed bottom tab bar with 5 tabs (Recap · Characters · Glossary
  · Agents · Builds). The logo links home. The code comments that the tab bar keeps five tabs
  (`site-header.tsx:24`).
- **"Builds | Teams" switch:** only in the spec (`docs/features/teams.md`), not built. Note that
  `@zzz/ui`'s `Segmented` is a Radix **ToggleGroup** (`segmented.tsx:35`), which is state, not
  navigation. A page switch needs links with `aria-current` (see `HubSwitch`, §7).
- The lime marquee ticker under the header shows on every page except the landing.

### 1.3 Design system (verified, `packages/ui/src/styles.css`, `lib/motion.ts`)

- **Tokens:** background `#08080a`, bands, surface / surface-2 / surface-3, border and
  border-strong. Text: foreground, muted, subtle (≥ 4.5:1) and dim (large type only). Brand:
  primary lime `#c6ff2e`, accent orange `#ff5a1f`, info cyan `#2ee6ff`, danger `#ff3b5c`, warning
  `#ffd23f`. Attribute colors come from data (`traits.ts`) and are used as `--agent`.
- **Fonts:** display = Barlow (condensed italic 800 caps, `display` utility), body = Geist, meta =
  Geist Mono (uppercase, letterspaced 0.1–0.3em).
- **Motifs:** `chamfer`, `chamfer-sm`, `chamfer-lg`, `chamfer-tr(-lg)`, `clip-hex` (the build
  socket), `halftone(-lg)`, `scanlines`, `hazard` (tape stripes, `--hazard-color`), `sticker`,
  `text-outline`, `focus-inset`. The glitch keyframes power `GlitchText`.
- **Motion:** presets `riseIn`, `riseInSolid` (reading text: no fade), `slideInLeft`, `stagger`,
  `crtOn`, `pullBack`, `stampIn` (rubber stamp), `wipeIn` (decorative only). Springs `snappy`
  and `soft`. `data-motion` = full / reduced / off, gated in CSS (`.motion-ambient`, `[data-reveal]`).
- **`@zzz/ui` components:** Badge (default / primary / accent / warning / outline), Button
  (primary / accent / secondary / outline / ghost / danger × sm / md / lg / icon), Panel
  (chamfered frame, `frame` color), Segmented, ProgressTicks, Reveal/RevealItem, Sheet, Popover,
  GlitchText, Marquee (hazard / dark), Field/Input/PasswordInput, Switch.
- **App components reusable for this work** (`apps/web/src/components`): `PageHeading`,
  `AgentIcon`/`AgentTile`/`HiddenAgentTile`/`RankAttrTag`/`agentColor` (`agent-tile.tsx`),
  `BuildTile`, `GameIcon` (W-Engine/disc icon with a fallback glyph), `WEngineLadder`,
  `LoadoutBoard` + `loadout-parts`, `DiscSetCard`, `PriorityChain`, `ComingSoonPanel`,
  `SyncChip`, `RosterHint`/`RosterEmpty`/`Notice` (`roster-sections.tsx`),
  `FilterChip`/`AgentFilters`/`SortControl`, `Portrait`, `ActBumper`, `SpecFooter`, `Dossier`.

### 1.4 How Builds presents the data (verified, `build-view.tsx`, screenshots `build-jane-*`)

- **Header:** "BUILD" kicker, a huge glitch title, badges (S-Rank, attribute, specialty, "Picks
  from 3.1 · checked for 3.3"), a dashed roster row ("In My Agents · M0" + My Agents button, or
  "I have this Agent"), a stale warning when `BUILDS_REVIEWED_FOR < GAME_VERSION`, and variant
  tabs (URL hash).
- **Loadout board:** 6 disc bays around a hex portrait, 4+2 set bar, top W-Engine. It's sticky
  on md+ in a 5/7 grid (`GRID`, `build-view.tsx:68`). At 390 px it takes most of the first screen
  after the title (`build-jane-fold-en-390.png`).
- **W-Engines:** ranked ladder. #1 large with a big italic numeral. Badges: S/A, "Signature"
  (pt-BR "Exclusivo"), "P5" (the Overclock phase the ranking assumes). A one-line summary from
  `gear-notes.ts`. An "I have it" toggle stored in `zzz-arsenal`, this device only (a note says so).
- **Drive Discs:** a 4-piece and a 2-piece `DiscSetCard` with bonuses and "Also good".
- **Substats and skill priority:** `PriorityChain`, chamfered chips. The first group is framed in
  the Agent's color. Ties show as "=".
- **Teams & rotation:** `ComingSoonPanel` with a hazard strip and a "Soon" badge
  ("Equipes e rotação" / "Em breve" in pt-BR).
- **Sources:** guide link (Prydwen.gg) plus the wiki, and a note that the summaries are our words.
- **Dates:** `updated` per build, `BUILDS_REVIEWED_FOR = '3.3'` (`packages/game/src/builds.ts:15`).
  `GAME_VERSION` = the newest Agent's version, 3.3 today.
- Section headers use a private `Section` + `Kicker` inside `build-view.tsx`. `PageHeading` has its
  own kicker. Same look, two implementations (see §1.8).

### 1.5 My Agents and the roster (verified)

- `zzz-roster` (zustand persist, `lib/roster-store.ts`): `owned: Record<agentId, 0..6>` (Mindscape),
  `revealed: string[]` (spoiler Agents the reader chose to see), `owner`, `dirty`,
  `nudgeDismissed`. Synced to the account API (ADR 0011). The roster schema and `mergeRosters`
  live in `packages/core/src/roster.ts`.
- `zzz-arsenal`: owned W-Engine ids, device only.
- The boot script (`providers.tsx:96`) sets `data-roster="set"`, `data-progress="set"` and
  `data-account="in"` on `<html>` before first paint, so first-visit hints can hide without a
  flash. Reuse this for team pages.
- The roster stores **no Potential level** and **no Bangboo**. The research needs both (the
  research AGENTS.md lists Potential as an open question).

### 1.6 Placeholders for teams and rotation (verified)

- `features.ts`: `teams`, `rotations` and `pull-advisor` have status `planned` and act `next`. The
  pull advisor's description promises "odds from your pity and currency", which the research
  doesn't do: it works in worst-case pulls (see §5).
- Build page: the "Teams & rotation" `ComingSoonPanel` (`messages/*.json` `builds.rotation`,
  `rotationBody`).
- Landing "Next time on" cards: EP. 01 Equipes, EP. 02 Rotações, EP. 03 Conselheiro de pulls
  (`home-next-act-pt-1440.png`).
- Copy in `agents.lede` and `home.rosterBody` already promises teams, rotations and pull advice
  built on the roster.

### 1.7 Game data (verified, `packages/game/src`, `packages/core/src/game.ts`)

| Exists                                      | Shape                                                                                                                                                                    |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `agents.ts`                                 | 62 Agents: id, name (both locales), short, rank, attribute, specialty, faction, version, released, icon (wiki CDN), `spoiler` (only Pyrois)                              |
| `traits.ts`                                 | Attributes (with color and `base` for variants), specialties in pt-BR client terms (Atacante, Atordoador, Anômalo, Assistência, Defensor, Destruidor, Armeiro), factions |
| `w-engines.ts`                              | 103 W-Engines: rank, specialty, signature, released, icon                                                                                                                |
| `disc-sets.ts`, `stats.ts`, `gear-notes.ts` | Sets, stats and slot pools; our one-line summaries in both locales                                                                                                       |
| `builds.ts`                                 | One build per Agent, with variants: W-Engines (with phase), discs, main stats 4–6, substats, skills (`SKILL_KINDS` = basic, dodge, assist, special, chain)               |

**Missing for this work:**

- **3.4 content:** no `sunbringer`, `robin` or `kafka` in `agents.ts`. No Iridescent Starsong or
  Dragonfire Mirage in `w-engines.ts`. No faction for Robin's collaboration. The builds strip
  says "Game version 3.3" (`builds-index-en-1440.png`). **Neither researched team can render
  today.**
- **Core Skill** isn't a `SkillKind`. Every research note leads skill priority with "Core Skill
  first".
- **Ultimate, EX Special, Dodge Counter, Quick/Defensive/Evasive Assist, Chain Attack choice:**
  rotations need them as input glyphs. There is no vocabulary for them yet.
- **Bangboo:** no catalogue (id, names, rank, icon, team condition, how to get).
- **Teams, rotations, upgrades, progression systems (Potential, Collectible Exchange, Box Galaxy,
  Special Invitation Letters, Daily Performance), banners, events:** none.
- `SourceSchema` is `{ label, url }`. It has no checked-on date and no guide version (the research
  needs both: "Nicole's build is from 2.2").

### 1.8 Gaps and inconsistencies

1. **Phase vs copies wording.** The app says "P5" (Overclock **Phase**, `messages/en.json:342`).
   The research says "S5" ("5 copies"). Pick one in the app: Phase (P1–P5), as the app already
   does. When moving picks over, map "S5" in a note to `phase: 5`.
2. **Specialty names.** The research uses English game terms in both locales ("Support",
   "Defense", "Armorer"). The app uses the pt-BR client terms ("Assistência", "Defensor",
   "Armeiro"). App copy must use `traits.ts`, never the research's wording.
3. **"Team" in pt-BR.** The app already says "Equipes" (features registry, build panel), but
   `teams.md` asks to confirm the client's terms for "Squad" and "Additional Ability" first.
4. **Two kicker implementations** (`PageHeading` and `build-view.tsx`'s `Kicker`) and a private
   `Section`. New pages will need both, so extract `SectionHeader` before adding more pages.
5. **The pull-advisor promise** (odds from pity) doesn't match the research method (worst-case
   pulls). Re-word it when Banners ships.
6. **Owned W-Engines are device-only.** Roster-aware W-Engine advice ("you already have the free
   one") is only as good as `zzz-arsenal`. Say so in the UI, as the build page already does.

---

## Part 2. The research content that isn't in the app

Each row is one content type, its shape in the notes, and whether the app can show it (✓ yes,
◐ in a reduced form, ✗ stays in the notes).

| #   | Content type                           | Shape in the notes                                                                                                                                                                                                                                                                                                                                                                                                                                          | In the app?                                                                                                                                                                                                    |
| --- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Team**                               | 3 slots: Agent, role ("Main DPS (Armorer, Fire)"), "why she's in" (2–4 sentences), Mindscape from the roster. Alternatives for a slot ("Alternative: … + Anby (M6)"). "I checked your 19 Agents" (why each other owned Agent doesn't fit). "Who's worth pulling later".                                                                                                                                                                                     | ✓ Slots, roles, one-line "why" in our words, ranked alternatives. ◐ "Checked your Agents" becomes a computed "Why not X?" list from roles. ✗ Personal phrasing.                                                |
| 2   | **Team order**                         | "1st Robin, 2nd Sunbringer, 3rd Nicole". Rules (the first slot starts on field; Quick Assist calls the **next** Agent; Seth's held Basic calls the **previous** one). A "my deduction" label and "to check in the game".                                                                                                                                                                                                                                    | ✓ Order, starter, assist arrows, inference tag, "check in game" hint                                                                                                                                           |
| 3   | **Bangboo per team**                   | Table: Bangboo (rank), why, including the condition ("with 2 Physical Agents"), how to get. Best, free option, pt-BR names, an assessment between the free ones.                                                                                                                                                                                                                                                                                            | ✓ Ranked list with condition, roster-checked ("condition met") and how to get. ✗ The % values in "why"                                                                                                         |
| 4   | **Rotation**                           | "Before anything else" prerequisite (Chain Attack manual). A 5-step summary. A glossary table of kit terms. Phases: start of fight, outside Stun, per-Agent loops (Jane / Seth every-80-energy / Yuzuha every-40s), the burst on Stun (numbered, with branches: "if you reach Stun with 120 Wishfire…", "if the EX comes out normal…"). Combos as button sequences ("Basic ×4, EX, Basic, Basic, EX"). Common mistakes. Variant "If you play Anby instead". | ✓ All of it, restructured as data and rewritten in short steps. Kit numbers are game facts (§9.1).                                                                                                             |
| 5   | **W-Engines per Agent, for this team** | Table: best / alternative / free; rank; Prydwen %; how to get (banner and deadline, Box Galaxy, Collectible Exchange, battle pass); pt-BR names; icons; "Don't use X in this team".                                                                                                                                                                                                                                                                         | ✓ Ranking, standing labels, how to get, "skip in this team". ✗ Percentages (owner decision). The team-specific order can differ from the build page's general ladder (Nicole: The Vault first for Sunbringer). |
| 6   | **Drive Disc targets**                 | Per Agent: 4-piece, 2-piece, discs 4/5/6, a target ("26,000+ HP", "128% CRIT Rate", "375 Anomaly Proficiency"), disagreements (Nicole: Moonlight Lullaby vs Swing Jazz).                                                                                                                                                                                                                                                                                    | ✓ Sets and main stats (link to the build). ◐ Targets: kit thresholds only (§9.1). ✓ Disagreement callout                                                                                                       |
| 7   | **Skill priority**                     | One line per Agent, Core Skill first, source per line.                                                                                                                                                                                                                                                                                                                                                                                                      | ✓ Needs `core` added to `SKILL_KINDS` (or a separate `coreFirst` flag)                                                                                                                                         |
| 8   | **How to improve: free**               | Ordered checklist: Drive Discs → Levels 60 → Skills → Potential (or "this team has none") → free W-Engines (Box Galaxy) → free Bangboo → standard banner pick.                                                                                                                                                                                                                                                                                              | ✓ A checklist the player can tick (device)                                                                                                                                                                     |
| 9   | **How to improve: with Polychromes**   | Table ordered from most to least worthwhile: upgrade, gain (Prydwen %), worst-case cost in pulls, until (deadline). Ends with "Not worth it" rows.                                                                                                                                                                                                                                                                                                          | ✓ Order, gain as a **tier** (Big / Medium / Small), worst-case pulls (game rule), deadline, "Not worth it". ✗ % gains                                                                                          |
| 10  | **Progression systems**                | Potential is not Mindscape (Silhouettes, 1,000 Daily Performance each, limit 6, level I reworks the kit, II–VI add stats). Collectible Exchange (Special Invitation Letters → Agents from a fixed list; Microcontroller Units → S W-Engines). Box Galaxy (A W-Engines for Dennies and chips). Where each currency comes from.                                                                                                                               | ✓ As game-fact explainer data with sources                                                                                                                                                                     |
| 11  | **Banners and "worth pulling?"**       | Table: option, when, "fits one of your teams?". Caveats (Alice only pairs well with Jane at M2). Custom Search (unconfirmed). Pity carries over.                                                                                                                                                                                                                                                                                                            | ✓ Banner cards with dates, a verdict computed from the roster plus a researched "who it helps"                                                                                                                 |
| 12  | **Top-up event analysis**              | How the event works (what counts, ticket stubs), a reward track by threshold, "which Agent to pick" and "which W-Engine to pick" tables, a caveat (Ju Fufu's Additional Ability doesn't trigger with an Armorer), "is it worth spending money?"                                                                                                                                                                                                             | ✓ Reward track, ranked picks, caveat, a neutral spending note (§5.3)                                                                                                                                           |
| 13  | **Comparison with other sites**        | Table: point, Prydwen, other sites, match (Yes / Almost / Partly / No). Plus "corrections to the first conversation".                                                                                                                                                                                                                                                                                                                                       | ◐ A collapsed "Do the sites agree?" table: point, our pick, match chip, sources. ✗ The corrections (notes history)                                                                                             |
| 14  | **Sources with dates**                 | "All pages were opened on December 3, 2026". A guide's review version per source (Nicole 2.2, Anby 2.0).                                                                                                                                                                                                                                                                                                                                                    | ✓ `TrustStrip` + `SourceList`                                                                                                                                                                                  |
| 15  | **Labeled inferences**                 | "In my assessment", "it's my deduction".                                                                                                                                                                                                                                                                                                                                                                                                                    | ✓ `InferenceTag` ("Our call" / "Nossa avaliação") on the item                                                                                                                                                  |
| 16  | **Overview**                           | Teams at a glance, "What to do now" with deadlines, teams for Shiyu Defense (2) and Deadly Assault (3, nobody repeats), the roster table.                                                                                                                                                                                                                                                                                                                   | ✓ Becomes the Plan page (§4) and a team-set view (phase 5)                                                                                                                                                     |
| 17  | **Open questions**                     | "Confirm in client" items (Custom Search, Box Galaxy costs, Ju Fufu's Potential).                                                                                                                                                                                                                                                                                                                                                                           | ◐ An item with an unconfirmed fact gets a "Not confirmed in game" chip. The questions themselves stay in the notes.                                                                                            |

**The standard section order** (from `docs/research/AGENTS.md`, binding for every team): The team
(with a Bangboo table) → Team order → Step-by-step rotation → W-Engines → Drive Discs → Skill
priority → How to improve (Free, then With Polychromes) → Comparison with other sites → Sources.

---

## Part 3. The guidance

### 1. Information architecture

#### 1.1 Routes (proposal)

| Route                      | Purpose                                                                                                                                                                                                                                                                                                                                         | Rendering                                                                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `/[locale]/teams/`         | Teams index. "Ready to field", "One Agent away", "All teams", by anchor Agent. Search, filters and sort as in Builds.                                                                                                                                                                                                                           | Static. Roster sections after hydration, like `builds-view.tsx`                                                                       |
| `/[locale]/teams/[agent]/` | **Team guide for an anchor Agent** (the main DPS, like the notes' "Sunbringer's team"). The standard template (§2). The rotation is a section of this page (`#rotation`), not a separate route: a rotation is "how to play this build **in this team**" (`features.ts`). Lineup variants by URL hash (`#nicole`, `#stun`), like build variants. | Static per anchor with a guide, `dynamicParams = false`. A spoiler anchor gets a generic shell + `noindex` (ADR 0010, builds rule 6). |
| `/[locale]/plan/`          | **What to do now.** Roster-aware and aggregated over the teams you can field: deadlines first, free checklist, ranked paid upgrades, the Potential vs Mindscape explainer, and how each progression system works (`#potential`, `#exchange`, `#box-galaxy`).                                                                                    | Static shell. Personal content after hydration. A no-roster state.                                                                    |
| `/[locale]/banners/`       | **Banners and events.** Current and upcoming banners with countdowns, a "Worth pulling?" verdict per banner for the roster, event cards (top-up, login Agent, free Bangboo).                                                                                                                                                                    | Static. Verdicts after hydration. Generic "who it helps" before.                                                                      |

Not proposed: a separate `/rotations/` index. Rotations are reached from the team page, the
build page and the Teams index card. A separate list would duplicate the team list.

#### 1.2 How the pages connect

```
Character file ── Build panel ──▶ /builds/[agent]
                                      │  "Best teams" panel (replaces "Teams & rotation · Soon")
                                      ▼
/teams/ ◀──── Builds | Teams switch ────▶ /builds/
   │ card                                     ▲
   ▼                                          │ "Full build" links per slot
/teams/[anchor]#lineup ── #rotation ── #wengines ── #improve ──▶ /plan/#… (deadline items)
   │ slot (not owned) "How to get" ──▶ /banners/#banner-id
   └ roster state (owned, M-level) ◀── /agents/ (My Agents | Plan | Banners switch)
```

- **Build page** (`build-view.tsx`): replace the `ComingSoonPanel` with **"Best teams for
  {name}"**. List up to 3 `TeamCard`s (compact) where this Agent appears, anchor teams first.
  Each card shows its `FieldabilityBadge` and links to `/teams/[anchor]#lineup-id`. If there's
  no team yet: "No team guide for {name} yet", plus a link to the Teams index.
- **Team page → Build:** every slot links to `/builds/[agent]` (and to the variant hash when
  the team uses a named variant, for example `/builds/caesar/#anomaly`).
- **Team page → Banners/Plan:** a slot you don't own, a "With Polychromes" row or a W-Engine
  "how to get" with a deadline links to the banner or event card on `/banners/`.
- **My Agents:** keeps its job (the roster). A one-line "Your Agents field 2 teams → See teams"
  link after the grid (proposal), so the roster leads somewhere.
- **Character file:** no change beyond what Builds already links. Teams stay on game screens.
  Rule 4 of "Game data and the roster": no story text on game screens, and the reverse holds too.

#### 1.3 Navigation (respecting "no sixth tab")

`teams.md` decided "no sixth tab on phones; a _Builds | Teams_ switch". Keep that decision and
extend the same pattern once more. Don't add tabs.

| Tab (phone) / item (desktop) | Hub switch at the top of each page in the hub                            |
| ---------------------------- | ------------------------------------------------------------------------ |
| **Agents** (`/agents`)       | **My Agents · Plan · Banners** (pt-BR: Meus Agentes · Plano · Banners)   |
| **Builds** (`/builds`)       | **Builds · Teams** (pt-BR: Builds · Equipes, once the term is confirmed) |

- Why this grouping: Plan and Banners are about _your account_ (they read the roster, show
  deadlines, say "for you"). Builds and Teams are _the catalogue_ (in color for everyone, and
  useful without a roster). Each hub has one tab.
- Tab labels and icons stay the same. The active state covers the whole hub: the Agents tab is
  `aria-current="true"` on `/plan` and `/banners`; the Builds tab on `/teams/*`. Extend `NAV`
  with a `match: ['/agents', '/plan', '/banners']` list instead of `startsWith(href)` only
  (`site-header.tsx:34`).
- **Desktop header:** keep the two groups. At **xl and up**, show the hub pages as items (Agents ·
  Plan · Banners │ Builds · Teams). At **lg**, show only the hub names, as today, and rely on the
  switch. The header already shortens padding and tracking at lg (`site-header.tsx:80`). Test at
  1024 px before adding items there.
- **`HubSwitch`** looks like `Segmented` (same lime sliding chamfer, `layoutId` per hub) but is a
  `<nav aria-label>` with `Link`s and `aria-current="page"`. Not a ToggleGroup. It sits right under
  the page kicker, above the H1, so both pages in a hub share the same top 64 px and switching
  feels like changing channels, not leaving.
- **Landing page:** see Phasing (§10) for the registry and act changes.

### 2. The standard team page template

#### 2.1 Section order (fixed, mirrors the research)

| #   | Section (en / pt-BR)                       | Anchor       | Content                                                                                                             |
| --- | ------------------------------------------ | ------------ | ------------------------------------------------------------------------------------------------------------------- |
| 0   | Hero (no heading)                          | —            | Kicker "TEAM", the anchor's name as H1, the **answer card**, the lineup switch, `TrustStrip`                        |
| 1   | The team / A equipe                        | `#team`      | `TeamLineup` (3 slots with roles and a one-line "why"), slot alternatives, Bangboo picks, "Why not…" (roster-aware) |
| 2   | Team order / Ordem da equipe               | `#order`     | `OrderDiagram` (1 → 2 → 3, starter, assist arrows), rules, `InferenceTag` + "Check in game"                         |
| 3   | Rotation / Rotação                         | `#rotation`  | §3: prerequisites, 5-step summary, phase strip, phases, On Stun burst, mistakes, variants, terms                    |
| 4   | W-Engines / Motores-W                      | `#w-engines` | Per Agent: ranked picks with `StandingBadge`, how to get, "skip in this team"                                       |
| 5   | Drive Discs / Discos                       | `#discs`     | Per Agent: sets and slots 4–6 (compact), target (kit facts only), disagreement callout, "Full build →"              |
| 6   | Skill priority / Prioridade de habilidades | `#skills`    | Per Agent: `PriorityChain`, with Core Skill first                                                                   |
| 7   | How to improve / Como melhorar             | `#improve`   | `FreeChecklist`, then `UpgradeLadder` (With Polychromes)                                                            |
| 8   | Do the sites agree? / Os sites concordam?  | `#agreement` | `ConsensusTable`, collapsed                                                                                         |
| 9   | Sources / Fontes                           | `#sources`   | `SourceList` with checked-on dates and guide versions                                                               |

Rules:

- **A section is never hidden.** When it doesn't apply, it renders with its heading and a single
  `NotApplicable` line in the section's place, for example "None of these Agents has Potential,
  so there's nothing to buy in the Potential Archive." The data model makes this explicit
  (`notApplicable: Localized`), so it's a researched statement, not an empty array.
- **A sticky section index.** On phones, a horizontally scrolling chip row under the header
  (`Team · Order · Rotation · W-Engines · Discs · Skills · Improve · Sources`) with `aria-current`
  on the section in view. On md+, a left rail in the space the build page uses for the board.
  This is how a long page stays glanceable.
- Section headers use the build page's style (display 3xl, an icon in `--agent`, a muted lede).
  Each section opens with **the answer in one sentence** (the research's "answer first" rule),
  rendered as the lede.

#### 2.2 Above the fold

At 390 × 844 (keep it inside the first screen, under the 64 px header and the ticker):

```
┌──────────────────────────────────────┐
│ ← ALL TEAMS                          │
│ [ Builds | TEAMS ]   ← HubSwitch     │
│ ── TEAM                              │
│ SUNBRINGER                (H1, glitch)│
│ ┌──────────────────────────────────┐ │
│ │ ■ YOUR BEST            ✓ READY   │ │  ← AnswerCard (Panel, lime frame)
│ │ [Robin][Sunbringer][Nicole] +[bb]│ │     3 AgentIcons in order + Bangboo
│ │ You own all three. Play it.      │ │
│ │ ─────────────────────────────── │ │
│ │ BEST OVERALL     1 AGENT AWAY    │ │
│ │ Robin · Sunbringer · a Stun Agent│ │
│ │ Ju Fufu (event) or Koleda (std.) │ │
│ └──────────────────────────────────┘ │
│ CHECKED DEC 3, 2026 · FOR 3.4 · 4 SRC│  ← TrustStrip (mono, subtle)
│ [Team][Order][Rotation][W-Eng]…  ⟶  │  ← section index chips
└──────────────────────────────────────┘
```

At 1440 (12-col, `max-w-6xl` like every page):

```
┌ rail (3/12) ───────┬ main (9/12) ───────────────────────────────────────────┐
│ ── TEAM             │ SUNBRINGER                                             │
│ [Builds|TEAMS]      │ ┌ AnswerCard ─────────────────┐ ┌ Lineup switch ─────┐ │
│                     │ │ YOUR BEST · READY            │ │ ● With Nicole  BEST │ │
│ ● The team          │ │ [1 Robin][2 Sunb.][3 Nicole] │ │   YOU CAN FIELD     │ │
│ ○ Order             │ │ + Sleepwalkerboo / Booressure│ │ ○ With a Stun  BEST │ │
│ ○ Rotation          │ └──────────────────────────────┘ │   OVERALL · 1 AWAY  │ │
│ ○ W-Engines         │                                  │ ○ With Anby   FREE  │ │
│ ○ Drive Discs       │ TrustStrip                       └─────────────────────┘ │
│ ○ Skills            │ ───────────────────────────────────────────────────── │
│ ○ How to improve    │ THE TEAM …                                             │
│ ○ Sites agree?      │                                                        │
│ ○ Sources           │                                                        │
└─────────────────────┴────────────────────────────────────────────────────────┘
```

The **AnswerCard** is the page's thesis. It always answers two questions:

1. _What should I play?_ The best lineup **you can field**, with a `FieldabilityBadge`.
2. _What's better, and how far away is it?_ The best lineup overall, if it's different, with what's
   missing and where to get it (links to `/banners/`).

With no roster, it shows the best lineup overall only, plus a `RosterHint`-style line: "Mark your
Agents in My Agents to see which lineup you can field."

#### 2.3 Section by section

**§1 The team.** `TeamLineup`: three tall cards in the in-game order, each with the agent icon
(`AgentIcon`, attribute frame color), the slot number as a big italic numeral (like
`WEngineLadder`'s `01`), the role tag (`RoleTag`: Main DPS / Support / Debuffer / Stun, plus the
specialty icon from `TraitIcon`), the roster state ("M6" in lime, or "Not owned" in subtle mono),
and a **one-line why** in our words (≤ 120 characters, both locales). A card can expand
(`<details>`) to show its **alternatives**: a ranked mini-list, each with a `StandingBadge`, a
one-line reason, and the roster state.

```
 ┌01───────────┐ ┌02───────────┐ ┌03───────────┐
 │ [icon]  M0  │ │ [icon]  M0  │ │ [icon]  M6  │
 │ ROBIN       │ │ SUNBRINGER  │ │ NICOLE      │
 │ SUPPORT ◇   │ │ MAIN DPS ⚔  │ │ DEBUFFER ◇  │
 │ Shield, DEF │ │ On field;   │ │ Cuts enemy  │
 │ buff, starts│ │ her bonus   │ │ DEF in the  │
 │ the fight   │ │ needs Robin │ │ Stun window │
 │ ▸ 2 alts    │ │             │ │ ▸ 4 alts    │
 └─────────────┘ └─────────────┘ └─────────────┘
 BANGBOO  [Sleepwalkerboo] BEST · Bangboo banner   [Booressure] FREE · condition met ✓
 WHY NOT…  ▸ Yuzuha: buffs ATK, which Sunbringer doesn't use  ▸ Zhao, Seth, Ben: same role as Robin
```

- At 390 the three cards stack as rows (icon left, text right), still numbered 1–3, so the order
  reads top to bottom.
- **Bangboo** row: `BangbooPick` chips, ranked. Each shows the **condition** ("2 Physical Agents"),
  marked met or not met for this lineup. That's computable from traits: `bangbooConditionMet`.
  Each also shows how to get it.
- **"Why not…"** is a disclosure listing the player's other owned Agents grouped by reason. The
  reason comes from researched data (role conflict, stat mismatch) in our words. With no roster,
  it's hidden.

**§2 Team order.** `OrderDiagram`: three numbered sockets on a line. The starter gets an "ON
FIELD" lime tab. Arrows between sockets carry labeled edges: "Quick Assist →" (calls the next
Agent), "← Held Basic" (Seth calls the previous one). Under it: two or three rule lines, then an
`InferenceTag` ("Our call, from the guide's rules") and a `CheckInGame` hint ("After Robin's
Ultimate, the Quick Assist prompt should show Sunbringer.").

**§3 Rotation.** See §3.

**§4 W-Engines.** One block per Agent, in team order (the notes order Robin, Nicole, Sunbringer,
then the alternative Anby; the app uses lineup order plus the alternatives in a collapsed
"Alternative Agents" group). Each block reuses `WEngineLadder`'s row anatomy (icon, rank,
Signature, phase, our summary) with two additions: a `StandingBadge` (Best / Alternative / Free /
Skip) and an `ObtainLine` ("3.4 W-Engine banner · ends Jan 12, 2027" with a countdown, "Box
Galaxy · Defense component", "Collectible Exchange · 4 Microcontroller Units"). "Skip in this
team" rows (Kaboom the Cannon for Nicole here) appear muted with a danger-tinted Skip badge and the
reason. If the player owns the Agent and already marked the best one in `zzz-arsenal`, collapse
the block to "✓ Has the best: Dragonfire Mirage". The `I have it` toggle is the same one as on
the build page, with the same store.

**§5 Drive Discs.** A compact row per Agent: 4-piece icon and name, 2-piece icon and name,
then slot 4 / 5 / 6 stat chips (`statShort`), then a **target** line limited to kit facts ("HP
26,000: Robin's DEF buff peaks there"). Last, "Full build →". When sources disagree, a
`SitesDisagree` callout: "Game8 picks Swing Jazz 4-piece. Both put Energy Regen on disc 6."
Don't duplicate the loadout board: the build page owns that.

**§6 Skill priority.** One `PriorityChain` per Agent, labeled with the Agent's short name. Core
Skill first when the data says so. If a source is old, add a `StaleGuideChip` ("Guide from 2.2").

**§7 How to improve.** See §4.

**§8 Do the sites agree?** A collapsed disclosure: summary line "Sites agree on W-Engines and
Drive Discs. They split on the third Agent: try both." Expanded: `ConsensusTable`.

**§9 Sources.** `SourceList` (§6).

#### 2.4 States

| State                                       | What renders                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Before hydration** (static HTML)          | The full guide (game data, server-rendered like builds) with roster slots showing "—" (as the build roster row does, `build-view.tsx:298`). The AnswerCard shows "Best overall" only. No layout shift: reserve the "Your best" row's height and fill it after hydration. First-visit hints are in the HTML, hidden by `in-data-[roster=set]:hidden`.                                                |
| **No roster**                               | AnswerCard = best overall plus a hint linking to `/agents`. Lineup switch without fieldability badges. "Why not…" hidden. Free checklist works (device). Paid ladder shows every row.                                                                                                                                                                                                               |
| **Roster, all owned**                       | "Ready" lime badge. M-levels on slots. Upgrades that need an owned Agent ("Robin M1") show the current M and the next.                                                                                                                                                                                                                                                                              |
| **Roster missing an Agent**                 | The slot card turns into a **missing slot**: greyscale icon (like the not-owned tiles in `agents-en-390.png`), a dashed frame, "NOT OWNED" plus the top `ObtainLine` and a link to the banner. The AnswerCard swaps to the best lineup you _can_ field and says what the full one needs: "1 Agent away: Seth." The alternatives disclosure opens on that slot by default, owned alternatives first. |
| **Roster missing two or more**              | Badge "Needs 2". The AnswerCard says this guide isn't fieldable yet and points to the index's "Ready to field" list.                                                                                                                                                                                                                                                                                |
| **Spoiler anchor** (rule 10, builds rule 6) | A generic page, the same for every spoiler id: "Classified team", `HiddenAgentTile` with "Show…", metadata generic and `noindex`. Pass only the id to the client view.                                                                                                                                                                                                                              |
| **Spoiler teammate or alternative**         | The slot or alternative renders as `HiddenAgentTile` ("Classified" + "Show…"). Its signature W-Engine shows as classified (`isClassifiedWEngine`). Bangboo conditions that would name its faction show "Classified". A spoiler Agent never appears in "Why not…" until shown or owned.                                                                                                              |
| **Stale guide**                             | When `teamsReviewedFor < GAME_VERSION`, a warning line under the TrustStrip, worded like the build page's `stale` message.                                                                                                                                                                                                                                                                          |
| **Image fails**                             | `AgentIcon` / `GameIcon` fallbacks already exist. Bangboo icons need the same fallback (initial glyph).                                                                                                                                                                                                                                                                                             |

### 3. Rotation UI

Goal: someone with the game paused on a second screen can find "what do I press now" in under
3 seconds, and a beginner can learn the loop by reading once.

#### 3.1 Layout (top to bottom)

1. **Prerequisite banner** ("Before anything else"): a `Notice`-style strip with a settings
   icon, for example "Set Chain Attack to Manual in Settings." Warning token, because it breaks
   the rotation if missed.
2. **Rotation at a glance**: the 5-step summary as a numbered horizontal **run sheet**. At 390:
   a vertical list of 5 chamfered rows with big italic numerals. At md+: 5 columns joined by a
   thin line. Each step is ≤ 12 words with inline glyphs:
   `1  Robin [ULT] → swap to Sunbringer`
   `2  Sunbringer [B]×4 [EX] [B][B][EX] → build Wishfire`
   `3  Daze almost full → Nicole [EX] → back`
   `4  STUN → burst (see below)`
   `5  Robin's bar full → swap in and out · repeat from 2`
3. **Phase strip** (`PhaseStrip`): a VHS-tape-style segmented bar showing the fight loop. The
   segments are Opener → Neutral (outside Stun) → Pre-Stun setup → **STUN burst** → back to
   Neutral (a loop arrow). Each segment is a link to its phase below, and the segment in view is
   highlighted (an IntersectionObserver plus `aria-current`). The Stun segment uses the `hazard`
   pattern with `--hazard-color: var(--color-accent)`. On phones the strip is sticky under the
   section index while the reader is inside `#rotation`, 36 px tall, scrolling horizontally if
   needed (no overflow at 360: it scrolls inside its own box).
4. **Phases** (`PhaseBlock`), each a Panel with a header (phase name, the Agent's icon when the
   phase is one Agent's loop, for example "Seth: in and out quickly", and a trigger line such as
   "When Seth has 80 energy" or "Every 40 s") and **step cards**.
5. **On Stun: the burst** (`StunBurst`): the visual climax. A full-width Panel with an accent
   frame, a hazard strip on top, a "STUN" stamp (`stampIn`, triggered once in view, static when
   motion is off), and a numbered sequence. **Branches** ("If you reach Stun already holding 120
   Wishfire", "If the EX comes out normal") are `BranchCard`s indented under the step they fork
   from, with an info-colored "IF" label.
6. **Common mistakes** (`MistakeList`): danger-tinted ✕ rows, each "Don't … → because …".
   Max 6.
7. **Variants** (`VariantSwap`): "Playing Anby instead of Nicole?" A card showing the swap (Nicole
   icon struck → Anby icon), its own short steps, and "The burst stays the same." It's tied to
   the lineup switch: when the reader picks the Anby lineup in the hero, the rotation shows the
   variant's steps inline and the default ones collapse.
8. **Terms** (`TermSheet`): the glossary table becomes **tappable terms**. Kit terms in steps
   (Wishfire, Gash, Gnawed, Passion State) are `GameTerm` buttons that open a Popover with our
   definition. A "All terms (12)" button opens a `Sheet` with the full list. Game terms are not
   story, so they don't go through `EntityLink`/`tokenizeRich` (those are spoiler-gated story
   entities). Build a separate, simpler matcher in `@zzz/core` (first mention per step).

#### 3.2 The step card

```
┌───────────────────────────────────────────────┐
│ 03  [Sunbringer icon]                          │
│     [EX]  ← glyph sequence, large              │
│     Press EX. With Chain Teeth it becomes EEX1.│  ← text, body 16px
│     WHY · it's the heavy saw hit that eats Gash│  ← mono kicker + muted text
└───────────────────────────────────────────────┘
```

- Anatomy: the step numeral (display italic, `--agent` color of the acting Agent), the acting
  Agent's 28 px icon (helps when steps switch Agents), the **glyph sequence**, the instruction
  (≤ 2 short sentences), and an optional "WHY" line.
- Steps that switch Agents start with a **swap glyph** showing both icons (`[Nicole] ⇄
[Sunbringer]`), so the reader sees who's on field at each point.
- No step card has more than one action sequence. Split it otherwise.

#### 3.3 Input glyphs (`InputGlyph`, our own drawings, never game UI files)

The research and guides name buttons in English. The game's own button icons are HoYoverse
assets and **can't be used** (rule 6). Draw a small, consistent set of chamfered keycaps:

| Input                         | Glyph                                 | Color                 | Accessible name (en / pt-BR, confirm client terms) |
| ----------------------------- | ------------------------------------- | --------------------- | -------------------------------------------------- |
| Basic                         | keycap "B"                            | surface-3, foreground | "Basic Attack" / "Ataque Básico"                   |
| Basic (hold)                  | "B" + a hold bar under it             | same                  | "Hold Basic Attack" / "Segure o Ataque Básico"     |
| Special                       | keycap "S"                            | surface-3             | "Special Attack" / "Ataque Especial"               |
| EX Special                    | "EX" on a lime fill (energy)          | primary               | "EX Special Attack" / "Ataque Especial EX"         |
| Ultimate                      | "ULT" + star notch, accent fill       | accent                | "Ultimate" / pt-BR client term (to confirm)        |
| Dodge                         | arrow keycap                          | surface-3             | "Dodge" / "Esquiva"                                |
| Perfect Dodge → Dodge Counter | arrow + spark, then "B"               | info outline          | "Perfect Dodge, then Dodge Counter"                |
| Switch / Quick Assist         | ⇄ keycap (optional: target icon)      | surface-3             | "Switch to {Agent}" / "Troque para {Agent}"        |
| Defensive / Evasive Assist    | shield or arrow + ⇄                   | info outline          | "Defensive Assist" …                               |
| Chain Attack: pick            | link keycap + the picked Agent's icon | primary outline       | "Chain Attack into {Agent}"                        |
| Chain Attack: cancel          | link keycap struck                    | danger outline        | "Skip the Chain Attack"                            |
| Repeat                        | "×4" suffix in mono                   | —                     | "4 times"                                          |
| Mash                          | "B" with tremor marks                 | —                     | "Press Basic repeatedly"                           |
| Wait                          | "…" pause chip                        | subtle                | "Pause briefly"                                    |

- Size: 32 px keycaps on phones (inside a sequence, the sequence row is ≥ 40 px tall), 36 px on
  md+. Glyph letters are language-neutral. The text label shows on the first use per phase and
  in the `sr-only` name always.
- A sequence renders as an `<ol>` with each glyph an `<li>`, the full sequence read as "Basic
  Attack 4 times, then EX Special…". It never relies on color alone: every glyph has a distinct
  shape or letter.
- A **legend** ("How to read combos") sits in the `TermSheet` and once at the top of the first
  rotation the reader opens (dismissable, stored on the device).

#### 3.4 Motion (`data-motion`)

- **full:** step cards use `riseInSolid` (no fade: it's reading text), one `Reveal` per card,
  never per list (AGENTS.md: "Scroll reveals wrap one card each"). The Stun stamp uses `stampIn`
  once. The phase strip's active segment slides with `spring.snappy` (`layoutId`). An optional
  "play" mode lights glyphs in sequence (`wipeIn` on a decorative underline only, never the
  glyph itself) when the user taps a sequence. It's not automatic.
- **reduced:** no stagger and no stamp scaling (the stamp is simply there), the active segment
  changes color without sliding (copy the `Segmented` approach, `segmented.tsx:56`), no "play"
  animation.
- **off:** everything static. `[data-reveal]` is already forced visible by `styles.css`.
- Nothing in the rotation starts at `opacity: 0`. The hazard strip is static (no marquee: it
  would be ambient motion next to reading text).

### 4. Upgrades and progression UI

#### 4.1 On the team page (§7 "How to improve")

**Free first, always.** Two blocks, in this order:

**A. Free checklist** (`FreeChecklist`): numbered rows in the research's order. Each row has a
checkbox (stored on the device in a new `zzz-plan` store, keyed by `teamId:itemId`), a title
("Drive Discs"), a short line in our words, a deep link ("→ Robin's build", "→ Box Galaxy") and,
for Agent-specific items, the Agent's icon. A `ProgressTicks` bar (existing component) shows done
/ total. Items that don't apply render as `NotApplicable` rows, not removed (Potential on
Sunbringer's team: "None of these three has Potential.").

**B. With Polychromes** (`UpgradeLadder`): ranked from most to least worthwhile.

Phone (cards):

```
┌ 1 ─ BIG GAIN ─────────────────────────────┐
│ [icon] IRIDESCENT STARSONG · Robin's W-Eng.│
│ Team-wide Laceration bonus; beats the free │
│ pick clearly.                              │
│ ≤160 PULLS (worst case)   ⏱ 39 DAYS LEFT   │
│ W-Engine banner · ends Jan 12, 2027        │
└────────────────────────────────────────────┘
┌ 2 ─ BIG GAIN ── Robin M1 (you: M0) ────────┐
│ ≤180 PULLS per copy        ⏱ 39 DAYS LEFT  │
└────────────────────────────────────────────┘
 …
┌ 5 ─ NOT WORTH IT ─ more Dragonfire Mirage ─┐  (muted, danger chip)
```

Desktop: the same as a table (Upgrade · Gain · Worst-case cost · Until), with a sticky header.

- **Gain** is a **tier** (`Big` / `Medium` / `Small`), our call from the sources' rankings, with
  the reason in words. No percentage (owner decision).
- **Cost** (`PullCost`): "≤ 160 pulls" with a "worst case" caption, computed by
  `worstCasePulls(bannerKind, copies)` in `@zzz/core` from game rules (limited Agent 180 =
  90 pity + 50/50, limited W-Engine 160). A Collectible Exchange alternative shows as "or 4
  Special Invitation Letters". Costs are game facts, not guide calculations, so they're
  allowed (§9.1).
- **Until** (`DeadlineChip`): an absolute date plus a countdown ("39 days left"), warning-colored
  under 7 days, danger under 48 h, and "Ended" (struck, sorted last) after. "No date" and "When
  her banner returns" are valid states.
- **Roster-aware:** "Robin M1 (you: M0)", "Sunbringer M2 (you: M1)". Rows for Agents you don't own
  read "Pull Robin first" and link to the slot. A row for something you already have (the
  player marked Dragonfire Mirage in `zzz-arsenal`) shows "✓ You have it". It stays in place,
  muted, so the order still makes sense.

#### 4.2 Potential vs Mindscape (`PotentialVsMindscape`)

A recurring misunderstanding in the research ("Two Silhouettes put Jane at Potential II, not
M2"). One explainer component, used on `/plan/#potential` and inline in a team's free checklist
when Potential applies:

```
 ┌ POTENTIAL ────────────────┐   ≠   ┌ MINDSCAPE ─────────────────┐
 │ I  II III IV  V  VI        │       │ M1 M2 M3 M4 M5 M6           │
 │ ▮  ▯  ▯  ▯  ▯  ▯   (you: ?)│       │ ▯  ▯  ▯  ▯  ▯  ▯  (you: M0) │
 │ Potential Silhouettes      │       │ Copies of the Agent         │
 │ Logistics Shop › Potential │       │ Limited banner, or          │
 │ Archive · 1,000 Daily      │       │ Collectible Exchange        │
 │ Performance each · max 6   │       │ (2 Special Invitation       │
 │ Level I reworks the kit    │       │ Letters per copy)           │
 │ FREE                       │       │ PAID (pulls)                │
 └────────────────────────────┘       └─────────────────────────────┘
```

- Two side-by-side tracks (stacked on phones) with a large "≠" between them (display font,
  `text-outline`). Ticks use `ProgressTicks` styling. Potential in **info** cyan (free, earned),
  Mindscape in **primary** lime (the roster's color for M-levels today).
- "you: ?" for Potential until the app stores it (open question §11). Until then, show "Not
  tracked yet. Check in game."
- Only Agents that have Potential (game data: `potential.ts`, §9) get the explainer. Elsewhere
  the checklist's Potential row is the `NotApplicable` line.

#### 4.3 The Plan page (`/plan/`)

Order:

1. **Deadlines** strip: every dated item relevant to the roster (free Agent claims, top-up event,
   banners in the upgrade ladders of fieldable teams), sorted by end date, with `DeadlineChip`s.
   This is the overview's "What to do now", made live.
2. **Free this week**: the union of the free checklists of your fieldable teams, deduplicated
   (Levels 60 appears once), grouped by Agent, with progress.
3. **Best use of Polychromes**: the top 3 rows across your fieldable teams' `UpgradeLadder`s,
   ordered by tier, then deadline. Each links back to its team.
4. **How upgrades work**: anchored explainers for each progression system (Potential, Collectible
   Exchange, Box Galaxy, W-Engine Chips, Daily Performance), each a `SystemCard`: where (menu
   path), what it gives, what it costs, and how fast the currency comes in, with sources.
5. **Team sets for endgame** (later phase): Shiyu Defense = 2 teams, Deadly Assault = 3, nobody
   repeats. A `TeamSetBoard` built from your fieldable teams. The research's overview does this by
   hand.

No roster: sections 1 and 4 render (general deadlines, explainers). Sections 2–3 show a
`RosterHint`.

### 5. Banners and events UI (`/banners/`)

#### 5.1 Banner cards

A "TV guide" listing, current first, then upcoming:

```
┌ NOW · ENDS JAN 12, 2027 · ⏱ 39 DAYS ────────────────────────────┐
│ [portrait crop]  ROBIN                  LIMITED AGENT            │
│                  Rerun? No · 3.4                                 │
│  ┌ VERDICT ┐  You already have her (M0).                         │
│  │ HAVE IT │  M1 is a big gain for Sunbringer's team → see team  │
│  └─────────┘                                                     │
│  HELPS: [Sunbringer's team ✓ ready]                              │
└──────────────────────────────────────────────────────────────────┘
┌ JAN 1 – 12, 2027 · STARTS IN 29 DAYS ────────────────────────────┐
│ ALICE (rerun)   VERDICT: CONSIDER                                │
│ Strengthens Jane's team. Pairs best at Jane M2 (you: M0).        │
└──────────────────────────────────────────────────────────────────┘
```

- **Verdict** (`VerdictStamp`): **Pull** (lime) / **Consider** (warning) / **Skip** (muted with a
  danger outline) / **Have it** (outline) / **Free** (info). It stamps in with `stampIn` (full
  motion only). Verdicts are computed by `pullVerdict(banner, roster, teams)` from **researched
  inputs** (which teams it helps, at what standing, any caveat such as "pairs best at M2") plus
  the roster. The reason line is our words. No roster: the card shows "Helps: Jane's team
  (Alternative)" and no verdict.
- **Header band**: time is the first thing read (mono, uppercase). A countdown via `DeadlineChip`.
  Upcoming banners show "Starts in".
- **Standard banner** card: "After 300 pulls, pick 1 S-Rank once." Ranked picks for the roster
  (Koleda: Stun for Sunbringer, Lycaon: Stun for Ellen, Rina: debatable), with standing badges.
- **Unconfirmed mechanics** (Custom Search) get a `NotConfirmed` chip ("Not confirmed in game").
- **Pity note**: one shared line, "The limited Agent guarantee carries over between limited Agent
  banners", near the top, with its source.

#### 5.2 Events

`EventCard` variants: **Free Agent / login** (deadline-led: "Claim Robin: log in before Feb 23,
2027"), **Free Bangboo** (event name, "Gives Pom-Pom"), **Top-up event** (below).

#### 5.3 The top-up event analysis

```
┌ TOP-UP EVENT · PURCHASES ONLY · ENDS JAN 12, 2027 ───────────────┐
│ ⓘ Rewards only come from real-money purchases. Both your teams   │
│   work without it.                         ← neutral, first      │
│                                                                  │
│ REWARD TRACK (ticket stubs)                                      │
│ 300 ─ 1,000 ─ 2,000 ─ 4,000 ─ [7,000 PICK] ─ [10,000 PICK] ─ 15k │
│                                                                  │
│ 10,000 · PICK AN AGENT              7,000 · PICK A W-ENGINE      │
│ 1 Ju Fufu        BEST FOR YOU       1 Metanukimorphosis  BEST    │
│   Stun Agent your roster lacks        Yuzuha's signature         │
│   ⚠ Her bonus doesn't trigger         …                          │
│     with an Armorer                 Skip: Requiem Araneae (no     │
│ 2 Yuzuha  ALTERNATIVE (you own)       Kafka)                     │
│ – Evelyn  SKIP                                                   │
└──────────────────────────────────────────────────────────────────┘
```

- `EventRewardTrack`: a horizontal threshold track (it scrolls in its box at 360 px). Pick tiers
  get bigger nodes. Fixed rewards are small ticks.
- `PickRanking`: ranked options per pick tier with `StandingBadge`, our reason, a caveat line
  (warning icon) and roster state.
- **Ethics and tone (proposal, strongly recommended):** lead with "purchases only" and "your
  teams work without it". Never a countdown styled as urgency on a paid item: show the
  deadline as plain text, with no warning or danger coloring. No "Pull!" verdict on anything that
  requires money. The pick advice answers "_if_ you top up, pick X". This matches the research
  ("only worth it if you were going to top up anyway").

### 6. Trust and sourcing UI (the same on every page)

| Component        | Where                                          | Shows                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TrustStrip`     | Under every guide's hero                       | "CHECKED DEC 3, 2026 · FOR 3.4 · 4 SOURCES" (mono, subtle). Tap → jumps to `#sources`. Warning variant when stale.                                                                                                                                                                                                                                                                                                                                                         |
| `SourceList`     | Last section of every guide                    | Grouped: **Primary** (Prydwen), **Cross-checks** (Game8, Mobalytics), **Game facts** (Fandom, news). Each row: label, what we took from it (≤ 8 words: "teams, rotation"), checked-on date, the guide's own review version when older than the game's ("Guide reviewed in 2.2", warning chip). External link with the existing `NewTab` pattern (`build-view.tsx:463`). Footer: "Picks compiled from these guides, in our own words. Damage numbers stay with the guides." |
| `InferenceTag`   | Inline on any item marked `inferred`           | A small info-outline chip, "OUR CALL" / "NOSSA AVALIAÇÃO", with a Popover: "Not stated by a source. We worked it out from …". The app speaks as "we", not "I" (the notes say "my deduction").                                                                                                                                                                                                                                                                              |
| `CheckInGame`    | With inferences you can verify                 | A "Check in game" line with an eye icon: what to look for.                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `NotConfirmed`   | Facts that aren't confirmed in the client      | A warning-outline chip, "Not confirmed in game".                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `StaleGuideChip` | Next to picks from an old guide                | "Guide from 2.0".                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `SitesDisagree`  | Inline where a disagreement changes what to do | An info Panel: "Sites disagree: {other pick}. {what to do / test}."                                                                                                                                                                                                                                                                                                                                                                                                        |
| `ConsensusTable` | §8 of each guide, collapsed                    | Point · Our pick · Match (`MatchChip`: Yes = primary, Almost = info, Partly = warning, No = danger, each also with an icon and text) · Sources (links). The cells are picks, not write-ups. No percentages.                                                                                                                                                                                                                                                                |

Rules: every guide has `checkedOn` and `gameVersion`. Every item may carry `sourceIds` (index
into the guide's sources) and `inferred`. The global `GAME_VERSION` comparison drives the stale
warning, like builds.

### 7. Component inventory

#### 7.1 Reuse as is

`Panel`, `Badge`, `Button`, `Popover`, `Sheet`, `Reveal`/`RevealItem`, `ProgressTicks`,
`GlitchText`, `PageHeading`, `AgentIcon`, `HiddenAgentTile`, `RankAttrTag`, `agentColor`,
`TraitIcon`, `GameIcon`, `PriorityChain`, `DiscSetCard` (compact use), `SyncChip`, `RosterHint`,
`Notice`, `FilterChip`/`AgentFilters`/`SortControl`, `Portrait` (banner crops), `NewTab`.

#### 7.2 Refactor before reuse

| Component                             | Change                                                                                                                                                                                                            |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `build-view.tsx` `Section` + `Kicker` | Extract to `components/section-header.tsx` (`SectionHeader`: `title`, `icon`, `lede`, `id`, `first`) and `Kicker`. Use them in build, team, plan and banners pages.                                               |
| `WEngineLadder`                       | Add optional `standing?: Standing` and `obtain?: ObtainRef[]` per row, and a `muted` row state for "Skip". Keep the build page's output unchanged when they're absent. Stories: add "with standings", "skip row". |
| `ComingSoonPanel`                     | Remains for unbuilt sections in early phases.                                                                                                                                                                     |
| `site-header.tsx` `NAV`               | Add `match` arrays for hubs. Add xl-only hub items.                                                                                                                                                               |

#### 7.3 New components (proposal)

Location: generic visual primitives in `packages/ui` (no game data). Anything that reads
`@zzz/game` or stores goes in `apps/web/src/components`. Each needs a sibling `*.stories.tsx`
(gate 1) and passes axe (gate 2).

| Component                                       | Pkg | Props sketch                                                                                                              | Stories                                                                 |
| ----------------------------------------------- | --- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `HubSwitch`                                     | web | `items: {href, label}[]`, `label`, `layoutId`                                                                             | Builds/Teams, Agents/Plan/Banners, pt-BR long labels at 360, motion off |
| `AnswerCard`                                    | web | `yourBest?: LineupRef`, `bestOverall: LineupRef`, `missing?: AgentId[]`, `state: 'no-roster'\|'ready'\|'one-away'\|'far'` | each state, a spoiler teammate, pt-BR                                   |
| `TeamCard`                                      | web | `guide`, `lineupId?`, `fieldability`, `compact?`                                                                          | ready, one away, needs 2, classified member, no roster                  |
| `TeamLineup`                                    | web | `lineup`, `roster \| null`, `onReveal`                                                                                    | owned, missing slot, M-levels, classified, 360 stack                    |
| `SlotCard`                                      | web | `slot`, `level \| null`, `alternatives`, `expanded?`                                                                      | collapsed, expanded, missing                                            |
| `RoleTag`                                       | web | `role: RoleId`                                                                                                            | every role                                                              |
| `FieldabilityBadge`                             | web | `status`, `missing?: Agent[]`                                                                                             | ready, one away, needs n, hydrating                                     |
| `StandingBadge`                                 | ui  | `standing: 'best'\|'alternative'\|'free'\|'skip'`, `label`                                                                | all four, on surface-2/3 (contrast)                                     |
| `GainTier`                                      | ui  | `tier: 'big'\|'medium'\|'small'`                                                                                          | all three                                                               |
| `MatchChip`                                     | ui  | `match: 'yes'\|'almost'\|'partly'\|'no'`, `label`                                                                         | all four                                                                |
| `BangbooPick`                                   | web | `bangboo`, `standing`, `conditionMet: boolean \| null`                                                                    | met, not met, no roster, icon fails                                     |
| `OrderDiagram`                                  | web | `order: AgentId[]`, `starter`, `edges: {from,to,kind}[]`, `inferred`                                                      | Sunbringer team, Jane team (backward edge)                              |
| `ObtainLine`                                    | web | `obtain: ObtainRef`, `now: Date`                                                                                          | banner with countdown, shop, exchange, pass, ended                      |
| `DeadlineChip`                                  | ui  | `endsAt: string`, `now?: Date`, `tone?: 'auto'\|'plain'`                                                                  | > 7 days, < 7 days, < 48 h, ended, plain (paid)                         |
| `PullCost`                                      | ui  | `pulls: number`, `alt?: string`                                                                                           | agent, W-Engine, with exchange alt                                      |
| `InputGlyph`                                    | ui  | `input: InputKind`, `hold?`, `repeat?`, `agentIcon?`, `label` (localized)                                                 | every input, hold, ×4, chain pick/cancel, sizes                         |
| `InputSequence`                                 | ui  | `inputs: InputStep[]`, `label`                                                                                            | short combo, long combo wrapping at 360, sr-only text check             |
| `RotationSummary`                               | web | `steps: Localized[]` (≤ 5, with glyph tokens)                                                                             | 390, 1440                                                               |
| `PhaseStrip`                                    | web | `phases: {id,label,kind}[]`, `activeId`                                                                                   | default, Stun active, motion off, 360 scroll                            |
| `PhaseBlock`                                    | web | `phase`, `children`                                                                                                       | opener, agent loop with trigger                                         |
| `StepCard`                                      | web | `step`, `index`, `agent?`                                                                                                 | plain, with WHY, swap step, with `GameTerm`                             |
| `StunBurst`                                     | web | `steps`, `branches`                                                                                                       | default, with branches, motion off                                      |
| `BranchCard`                                    | web | `condition: Localized`, `steps`                                                                                           | —                                                                       |
| `MistakeList`                                   | web | `items: {dont, because}[]`                                                                                                | —                                                                       |
| `VariantSwap`                                   | web | `out: AgentId`, `in: AgentId`, `steps`, `note`                                                                            | —                                                                       |
| `GameTerm` / `TermSheet`                        | web | `term`, `definition` / `terms[]`                                                                                          | popover open (play fn), sheet open, Escape returns focus                |
| `NotApplicable`                                 | ui  | `children`                                                                                                                | —                                                                       |
| `FreeChecklist`                                 | web | `items`, `checked: Set`, `onToggle`, `hydrated`                                                                           | empty, partly done, all done, N/A row                                   |
| `UpgradeLadder`                                 | web | `items`, `roster`, `arsenal`, `now`                                                                                       | cards (390), table (1440), owned item, ended deadline                   |
| `PotentialVsMindscape`                          | web | `agent`, `mindscape \| null`, `potential \| null`                                                                         | no data, M0 + Potential unknown                                         |
| `SystemCard`                                    | web | `system`                                                                                                                  | Potential, Exchange, Box Galaxy                                         |
| `BannerCard`                                    | web | `banner`, `verdict \| null`, `now`                                                                                        | now, upcoming, ended, rerun, no roster, W-Engine banner                 |
| `VerdictStamp`                                  | ui  | `verdict`, `label`                                                                                                        | all five, motion off                                                    |
| `EventCard`                                     | web | `event`, `now`                                                                                                            | login, free Bangboo, top-up                                             |
| `EventRewardTrack`                              | web | `tiers`                                                                                                                   | 360 scroll, highlighted picks                                           |
| `PickRanking`                                   | web | `options`, `roster`                                                                                                       | top-up Agent pick, W-Engine pick                                        |
| `TrustStrip`                                    | web | `checkedOn`, `gameVersion`, `sourceCount`, `stale`                                                                        | fresh, stale                                                            |
| `SourceList`                                    | web | `sources` (grouped)                                                                                                       | with an old guide, pt-BR dates                                          |
| `InferenceTag`                                  | ui  | `label`, `detail`                                                                                                         | popover open (play)                                                     |
| `CheckInGame`, `NotConfirmed`, `StaleGuideChip` | ui  | `children` / `version`                                                                                                    | —                                                                       |
| `SitesDisagree`                                 | web | `text`, `sources`                                                                                                         | —                                                                       |
| `ConsensusTable`                                | web | `rows`                                                                                                                    | collapsed, expanded, 390 (stacked rows, not a wide table)               |
| `SectionIndex`                                  | web | `sections: {id,label}[]`                                                                                                  | 390 chips (scroll), 1440 rail, active state                             |

Phone tables: none of the research's wide tables survive as `<table>` below md. They become
stacked cards (`ConsensusTable`, `UpgradeLadder`, W-Engine blocks). `<table>` with proper `th`
scope is for md+ only. This is the "no horizontal overflow at 360 px" rule.

### 8. Art direction

#### 8.1 Principles

- **Same channel, new programmes.** The new pages are more broadcast-graphics vocabulary from
  ADR 0013 (channel bug, lower-thirds, run sheets, TV listings), on the same black asphalt with
  lime signage. No new fonts, no new base colors.
- **Color carries meaning, consistently across every page:**

| Meaning                             | Token               | Used for                                                      |
| ----------------------------------- | ------------------- | ------------------------------------------------------------- |
| Do this / best / owned M-level      | `primary` (lime)    | Best badges, Ready, EX glyph, AnswerCard frame                |
| Burst / Stun / Ultimate             | `accent` (orange)   | `StunBurst` frame and hazard, ULT glyph                       |
| Time pressure / unconfirmed / stale | `warning` (yellow)  | `DeadlineChip` < 7 days, `NotConfirmed`, stale guide          |
| Free / earned / our reasoning / tip | `info` (cyan)       | Free badge, Potential track, `InferenceTag`, branches ("IF")  |
| Mistake / skip / ends today         | `danger` (pink-red) | `MistakeList`, Skip badge outline, < 48 h                     |
| Agent identity                      | `--agent` (data)    | Slot frames, step numerals, section icons (as on build pages) |

`info` on `surface` is high contrast, but check `info` text on `surface-3` and the lime fill
plus `primary-foreground` in Storybook axe. Use fills for badges and outlines plus text for
chips, as `Badge` does today.

- **Type scale** (existing ramps): H1 `display text-[clamp(2.75rem,10vw,5.5rem)]` (build page);
  section H2 `display text-3xl`; card titles `display text-xl`; numerals `display` italic at
  2.5–3.5 rem (as the W-Engine ladder's `01`); meta `font-mono text-[0.64rem] tracking-[0.14em]
uppercase`; reading text `text-base` (16 px) with `max-w-[60ch]`. Steps use body 16 px, not
  mono: mono is for metadata only.
- **Layout:** `max-w-6xl` container like every page. Team guides use a 3/9 split on lg+ (rail +
  content). Plan and Banners use one 8-column reading column, with deadline strips full-bleed in a
  `band` color.
- **Iconography:** lucide (already used), `TraitIcon` for attributes and specialties, and the new
  input glyphs drawn in SVG by us. **Imagery:** Agent icons and portraits, W-Engine, disc and
  Bangboo icons are **hotlinked from the wiki CDN only** (`static.wikia.nocookie.net`, resized via
  `lib/wiki-image.ts`'s `resized`). Never commit any HoYoverse file. No game screenshots, no game
  button icons, no event key art.

#### 8.2 Moodboards (proposal)

**A. Team guide hero: "Squad select at 2 a.m."** Think of the game's squad screen redrawn as a
late-night broadcast lower-third. Three tall chamfered slot cards, each slightly skewed (`-skew-x-3`
on the frame, not the text), framed in the Agent's attribute color: Robin magenta, Sunbringer
orange-red, Nicole magenta. Big outlined italic numerals 1 / 2 / 3 behind each icon
(`text-outline`, `dim`). Over slot 1, a lime tab that reads "ON FIELD" like a "LIVE" bug.
Between the cards, thin chevrons labeled in mono ("QUICK ASSIST →"). Under the row, the Bangboo as
a smaller round sticker (`sticker` utility on cutout art) with a "BEST" or "FREE" badge, like a
sponsor bug. Behind it all, a faint `halftone-lg` in the anchor's color, as on the character
poster (`character-nicole-en-1440.png`). The AnswerCard sits to the right on desktop in a
lime-framed Panel with a `stampIn` "READY". A missing slot is the same card in greyscale with a
dashed frame and a hazard-striped bottom edge, reading "NOT OWNED · GET HER →".

**B. Rotation: "The run sheet."** A TV production run sheet crossed with VHS tape. The phase
strip is a long cassette spine split into labeled tape segments, each with a handwritten-style
mono label ("OPENER", "NEUTRAL", "STUN!"). The Stun segment is the only one in hazard orange.
Step cards look like rows on a cue card: a big italic step number in the acting Agent's color,
a row of chunky chamfered keycaps (lime EX, orange ULT), then plain, readable instructions. The
burst block is the "commercial break" moment: an accent-framed panel with tape stripes along the
top and a rubber-stamped "STUN" in the corner. Mistakes look like red-pen corrections in the
margin (danger ✕, struck-through glyph sequences). Faint `scanlines` on the burst panel only.

**C. Banners: "Tonight's listings."** A TV guide page. Each banner is a programme slot with a
time band on top ("NOW · ENDS JAN 12 · 39 DAYS" in mono on `band-strong`), a wide portrait crop
on the left (`Portrait` with `framing="bust"`, pulled from the wiki CDN), and the verdict as a
rubber stamp ("HAVE IT", "CONSIDER", "SKIP") rotated −8° (`stampIn`). Upcoming slots sit lower
in brightness (`muted` text) with "STARTS IN 29 DAYS". The top-up event is a sponsored-segment
card: a neutral `surface-2` frame (deliberately _not_ lime or accent), a horizontal ticket-stub
track with perforated edges (CSS `radial-gradient` notches), and the "purchases only" note in
the first line.

### 9. Data model proposal (`@zzz/core` schemas, `@zzz/game` data)

#### 9.1 What may be shown under ADR 0015 plus the owner's decision

| Category                                                    | Example                                                                                                                                                                                         | In the app?                                                                          | Where it lives        |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------- |
| **Picks and rankings**                                      | Sunbringer + Robin + Nicole; The Vault > Weeping Cradle > Slice of Time                                                                                                                         | ✓                                                                                    | `@zzz/game`           |
| **Standing labels**                                         | Best / Alternative / Free / Skip; gain tier Big / Medium / Small                                                                                                                                | ✓ (our call from the sources' rankings, sourced)                                     | `@zzz/game`           |
| **Short reasons in our words**                              | "Cuts enemy DEF during the Stun window"                                                                                                                                                         | ✓ (≤ 120 characters, both locales, like `gear-notes.ts`)                             | `@zzz/game`           |
| **Rotation steps** (instructions, button sequences)         | "Ultimate → Chain into Sunbringer → skip the next Chain"                                                                                                                                        | ✓ (paraphrased; the sequence is a fact about the kit)                                | `@zzz/game`           |
| **Game facts** (kit thresholds, rules, costs, dates)        | 120 Wishfire, Eternal Day 20 s, Robin's buff caps at 26,000 HP, 375 Anomaly Proficiency, 1,000 Daily Performance per Silhouette, 180 / 160 worst-case pulls, banner end dates, Box Galaxy price | ✓ (sourced to the wiki or game; facts, not guide calculations)                       | `@zzz/game`           |
| **Guide calculations**                                      | 92% / 107%, "+17.7% team DMG", "ignores 80% DEF by Prydwen's numbers", S5 113%                                                                                                                  | ✗                                                                                    | `docs/research/` only |
| **Guide-recommended stat targets** that aren't kit caps     | "2,300–2,600 DEF", "128% CRIT Rate"                                                                                                                                                             | ✗ by default (open question §11): ADR 0015 already lists "Target stats" as not in v1 | `docs/research/`      |
| **Guide write-ups, corrections history, personal phrasing** | "I checked your 19 Agents", "Corrections to the first conversation"                                                                                                                             | ✗                                                                                    | `docs/research/`      |

**No new ADR is needed to loosen ADR 0015.** It stays as is. **A new ADR is still needed to record
the new architecture** (AGENTS.md "Docs that must stay in sync" §4): "ADR 0016: Teams, rotations,
upgrades and banners as researched game data". It extends ADR 0015's rules to these types,
records the owner's decision (rank, don't quantify), draws the game-facts line in the table above,
and defines the static routes and the `zzz-plan` device store.

#### 9.2 Schemas (`packages/core/src/guides.ts`, proposal)

Conventions: ids are kebab-case; everything user-facing is `LocalizedText`; dates are ISO; data
over enums for game concepts where the game keeps adding them (roles, currencies), enums only for
the UI's own vocabulary (standing, tier, input kinds).

```ts
// --- shared ----------------------------------------------------------------
export const StandingSchema = z.enum(['best', 'alternative', 'free', 'skip'])
export const GainTierSchema = z.enum(['big', 'medium', 'small'])

/** A source with when we read it and how current the guide itself was. */
export const GuideSourceSchema = SourceSchema.extend({
  id: IdSchema, // 'prydwen-sunbringer'
  kind: z.enum(['primary', 'cross-check', 'game-facts']),
  checkedOn: z.iso.date(), // '2026-12-03'
  guideVersion: z
    .string()
    .regex(/^\d+\.\d+$/)
    .optional(), // 'reviewed in 2.2'
  took: LocalizedTextSchema.optional(), // "teams, rotation" (≤ 8 words)
})

/** Mixed into any item: which sources back it, and whether it's our inference. */
const Backed = {
  sources: z.array(IdSchema).default([]), // ids from the guide's `sources`
  inferred: z.boolean().default(false), // shows InferenceTag
  confirmInGame: LocalizedTextSchema.optional(), // shows CheckInGame
  unconfirmed: z.boolean().default(false), // shows NotConfirmed
}

/** How to get something. Refs point at catalogue ids; deadlines come from banners/events. */
export const ObtainSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('banner'), banner: IdSchema }),
  z.object({ kind: z.literal('standard-banner') }),
  z.object({ kind: z.literal('standard-pick') }), // the 300-pull choice
  z.object({ kind: z.literal('event'), event: IdSchema }),
  z.object({ kind: z.literal('shop'), shop: IdSchema, note: LocalizedTextSchema.optional() }), // 'box-galaxy'
  z.object({ kind: z.literal('exchange'), currency: IdSchema, amount: z.number().int() }),
  z.object({
    kind: z.literal('battle-pass'),
    tier: z.enum(['free', 'paid']),
    level: z.number().int().optional(),
  }),
  z.object({ kind: z.literal('any-banner') }), // A-Rank drop
  z.object({ kind: z.literal('other'), text: LocalizedTextSchema }),
])

// --- catalogues (game facts, wiki-sourced like w-engines.ts) ---------------
export const BangbooSchema = z.object({
  id: IdSchema,
  name: sameOrLocalized(nonEmpty),
  rank: z.enum(['S', 'A']),
  icon: z.url(), // wiki CDN, hotlinked
  condition: BangbooConditionSchema, // structured, so it can be checked
  summary: LocalizedTextSchema, // our words
  obtain: z.array(ObtainSchema).min(1),
})
export const BangbooConditionSchema = z.object({
  kind: z.enum(['attribute', 'faction', 'specialty', 'agent']),
  id: IdSchema,
  count: z.number().int().min(1).default(1),
})

export const RoleSchema = z.object({ id: IdSchema, name: LocalizedTextSchema }) // data: main-dps, sub-dps, support, debuffer, stun, defense…

// --- team guides ------------------------------------------------------------
export const SlotSchema = z.object({
  agent: IdSchema,
  role: IdSchema,
  variant: IdSchema.optional(), // build variant to link
  why: LocalizedTextSchema, // ≤ 120 chars
  alternatives: z
    .array(
      z.object({
        agent: IdSchema,
        standing: StandingSchema,
        why: LocalizedTextSchema,
        ...Backed,
      }),
    )
    .default([]),
  ...Backed,
})

export const LineupSchema = z.object({
  id: IdSchema, // also the URL hash: '#nicole'
  name: LocalizedTextSchema, // "With Nicole"
  standing: StandingSchema, // vs the anchor's other lineups
  slots: z.array(SlotSchema).length(3), // IN GAME ORDER: index 0 starts on field
  order: z.object({
    edges: z.array(
      z.object({
        from: IdSchema,
        to: IdSchema,
        kind: z.enum(['quick-assist', 'held-basic', 'other']),
        label: LocalizedTextSchema.optional(),
      }),
    ),
    notes: z.array(LocalizedTextSchema).max(3),
    ...Backed,
  }),
  bangboo: z
    .array(
      z.object({ id: IdSchema, standing: StandingSchema, why: LocalizedTextSchema, ...Backed }),
    )
    .min(1),
  rotation: IdSchema.optional(), // missing → section shows "Soon"
  whyNot: z.array(z.object({ agents: z.array(IdSchema), reason: LocalizedTextSchema })).default([]),
})

export const TeamGuideSchema = z.object({
  anchor: IdSchema, // route /teams/[anchor]
  gameVersion: z.string(),
  checkedOn: z.iso.date(),
  updated: z.string(),
  lineups: z.array(LineupSchema).min(1), // ranked; the first 'best' is "best overall"
  wEngines: z.array(
    z.object({
      // per Agent, team-specific ranking
      agent: IdSchema,
      picks: z
        .array(
          z.object({
            id: IdSchema,
            phase: z.number().int().min(1).max(5).default(1),
            standing: StandingSchema,
            why: LocalizedTextSchema.optional(),
            obtain: z.array(ObtainSchema).default([]),
            ...Backed,
          }),
        )
        .min(1),
    }),
  ),
  discs: z.array(
    z.object({
      agent: IdSchema,
      useBuild: z.boolean().default(true),
      targets: z.array(LocalizedTextSchema).default([]),
      disagreement: LocalizedTextSchema.optional(),
    }),
  ),
  skills: z.array(
    z.object({
      agent: IdSchema,
      coreFirst: z.boolean().default(false),
      order: z.array(SkillKindSchema).optional() /* default: from build */,
    }),
  ),
  improve: z.object({
    free: z.array(FreeItemSchema).min(1),
    paid: z.array(PaidItemSchema),
  }),
  agreement: z.array(
    z.object({
      point: LocalizedTextSchema,
      pick: LocalizedTextSchema,
      match: z.enum(['yes', 'almost', 'partly', 'no']),
      sources: z.array(IdSchema),
    }),
  ),
  notApplicable: z
    .record(z.enum(['potential', 'bangboo-free', 'w-engines']), LocalizedTextSchema)
    .default({}),
  sources: z.array(GuideSourceSchema).min(1),
})

export const FreeItemSchema = z.object({
  id: IdSchema,
  kind: z.enum([
    'discs',
    'levels',
    'skills',
    'potential',
    'free-w-engine',
    'free-bangboo',
    'standard-pick',
    'other',
  ]),
  agents: z.array(IdSchema).default([]),
  text: LocalizedTextSchema,
  link: z.string().optional(), // in-app path: '/builds/robin'
  notApplicable: z.boolean().default(false),
  ...Backed,
})
export const PaidItemSchema = z.object({
  id: IdSchema,
  kind: z.enum(['agent', 'mindscape', 'w-engine', 'w-engine-copies', 'bangboo']),
  target: IdSchema, // agent / W-Engine / Bangboo id
  level: z.number().int().optional(), // M1, M2 / copies
  gain: GainTierSchema,
  worth: z.enum(['yes', 'situational', 'no']),
  why: LocalizedTextSchema,
  obtain: z.array(ObtainSchema).min(1), // cost + deadline are DERIVED from these
  ...Backed,
})

// --- rotations --------------------------------------------------------------
export const INPUT_KINDS = [
  'basic',
  'basic-hold',
  'basic-mash',
  'special',
  'ex',
  'ultimate',
  'dodge',
  'perfect-dodge',
  'dodge-counter',
  'switch',
  'quick-assist',
  'defensive-assist',
  'evasive-assist',
  'chain-pick',
  'chain-skip',
  'wait',
] as const
export const InputSchema = z.object({
  kind: z.enum(INPUT_KINDS),
  agent: IdSchema.optional(),
  repeat: z.number().int().min(2).optional(),
  label: LocalizedTextSchema.optional(), // kit name, e.g. "EEX1", "Salchow Jump"
})
export const StepSchema = z.object({
  agent: IdSchema.optional(),
  inputs: z.array(InputSchema).default([]),
  text: LocalizedTextSchema,
  why: LocalizedTextSchema.optional(),
  branches: z
    .array(z.object({ when: LocalizedTextSchema, steps: z.array(z.lazy(() => StepSchema)) }))
    .default([]),
  ...Backed,
})
export const RotationSchema = z.object({
  id: IdSchema,
  lineup: IdSchema, // the lineup it plays
  prerequisites: z.array(LocalizedTextSchema).default([]),
  summary: z
    .array(z.object({ text: LocalizedTextSchema, inputs: z.array(InputSchema).default([]) }))
    .min(3)
    .max(5),
  phases: z
    .array(
      z.object({
        id: IdSchema,
        kind: z.enum(['opener', 'neutral', 'agent-loop', 'pre-stun', 'stun']),
        agent: IdSchema.optional(),
        title: LocalizedTextSchema,
        trigger: LocalizedTextSchema.optional(),
        steps: z.array(StepSchema).min(1),
      }),
    )
    .min(2)
    .refine((p) => p.some((x) => x.kind === 'stun'), 'every rotation has a Stun phase'),
  mistakes: z
    .array(z.object({ dont: LocalizedTextSchema, because: LocalizedTextSchema }))
    .min(1)
    .max(6),
  variants: z
    .array(
      z.object({
        id: IdSchema,
        out: IdSchema,
        in: IdSchema,
        lineup: IdSchema.optional(),
        note: LocalizedTextSchema,
        steps: z.array(StepSchema),
      }),
    )
    .default([]),
  terms: z
    .array(
      z.object({
        id: IdSchema,
        term: LocalizedTextSchema,
        definition: LocalizedTextSchema,
        aliases: z.array(z.string()).default([]),
      }),
    )
    .default([]),
  sources: z.array(IdSchema).min(1),
})

// --- progression, banners, events (game facts) ------------------------------
export const ProgressionSystemSchema = z.object({
  id: IdSchema, // 'potential' | 'collectible-exchange' | 'box-galaxy' | 'w-engine-chips' | 'daily-performance' …
  name: LocalizedTextSchema,
  where: LocalizedTextSchema,
  gives: LocalizedTextSchema,
  cost: LocalizedTextSchema.optional(),
  income: LocalizedTextSchema.optional(),
  sources: z.array(SourceSchema).min(1),
})
export const PotentialSchema = z.object({
  agent: IdSchema,
  since: z.string(),
  levels: z.array(LocalizedTextSchema).length(6),
  inShop: z.boolean(),
  unconfirmed: z.boolean().default(false),
})
export const ExchangeListSchema = z.object({
  currency: IdSchema,
  agents: z.array(IdSchema).default([]),
  wEngines: z.array(IdSchema).default([]),
  checkedOn: z.iso.date(),
  unconfirmed: z.boolean().default(false),
})

export const BannerSchema = z.object({
  id: IdSchema,
  kind: z.enum(['agent-limited', 'w-engine-limited', 'bangboo', 'standard']),
  featured: z.array(z.object({ kind: z.enum(['agent', 'w-engine', 'bangboo']), id: IdSchema })),
  rerun: z.boolean().default(false),
  version: z.string(),
  startsAt: z.iso.datetime({ offset: true }),
  endsAt: z.iso.datetime({ offset: true }).optional(),
  helps: z
    .array(
      z.object({
        anchor: IdSchema,
        lineup: IdSchema.optional(),
        standing: StandingSchema,
        caveat: LocalizedTextSchema.optional(),
      }),
    )
    .default([]),
  sources: z.array(SourceSchema).min(1),
})
export const EventSchema = z.object({
  id: IdSchema,
  kind: z.enum(['login', 'free-bangboo', 'top-up', 'other']),
  name: LocalizedTextSchema,
  purchaseOnly: z.boolean().default(false),
  startsAt: z.iso.datetime({ offset: true }),
  endsAt: z.iso.datetime({ offset: true }),
  rewards: z.array(
    z.object({
      threshold: z.number().int().optional(),
      fixed: LocalizedTextSchema.optional(),
      pick: z
        .array(
          z.object({
            kind: z.enum(['agent', 'w-engine', 'currency']),
            id: IdSchema,
            standing: StandingSchema,
            why: LocalizedTextSchema,
            caveat: LocalizedTextSchema.optional(),
          }),
        )
        .optional(),
    }),
  ),
  sources: z.array(SourceSchema).min(1),
})
```

**Agent references to unreleased Agents** (Kafka on a January banner): `featured` may name an
id not yet in `agents.ts`. Add a small `upcoming.ts` with `{ id, name, attribute, specialty,
releases }` (wiki-sourced), so banners can show it without adding it to My Agents early. The
content test checks that every id resolves to an Agent, an upcoming Agent, a W-Engine or a
Bangboo.

#### 9.3 Roster rules as pure functions (`@zzz/core`, tested like `mergeRosters`)

```ts
fieldable(lineup, roster): { status: 'ready' | 'one-away' | 'far', missing: AgentId[] }
bestFieldableLineup(guide, roster): Lineup | null       // first ranked lineup with status 'ready'
bestOverallLineup(guide): Lineup                        // first 'best'
teamsForAgent(guides, agentId): {guide, lineup, asAnchor}[] // for the build page panel
bangbooConditionMet(bangboo, lineup, agentsById): boolean
worstCasePulls(kind: 'agent-limited' | 'w-engine-limited', copies = 1): number // 180 / 160 per copy
paidCost(item, banners, now): { pulls?: number, exchange?: {...}, endsAt?: string, ended: boolean }
upgradeState(item, roster, arsenal): 'owned' | 'next' | 'needs-agent' | 'todo'
pullVerdict(banner, roster, guides): { verdict: 'pull' | 'consider' | 'skip' | 'have-it' | 'free', teams: ... }
                                     // never 'pull' when the only path is purchaseOnly
deadlineTone(endsAt, now): 'plain' | 'soon' | 'urgent' | 'ended'
partitionVisibleAgents(ids, roster, revealed)            // spoiler rule shared with builds' isHidden
```

The spoiler rule must reuse `isHidden` (now in `apps/web/src/lib/agent-filters.ts`). Move it to
`@zzz/core` so UI code doesn't re-implement gating (hard rule 1, applied to game spoilers).

#### 9.4 Files in `@zzz/game` (proposal)

`bangboo.ts`, `roles.ts`, `team-guides/sunbringer.ts`, `team-guides/jane.ts` (one file per
anchor keeps diffs readable), `rotations/…` (or inline in the guide file), `progression.ts`,
`potential.ts`, `exchange.ts`, `banners.ts`, `events.ts`, `upcoming.ts`, and
`TEAMS_REVIEWED_FOR`. **Tests** (`teams.test.ts`): every referenced id resolves; every
recommended W-Engine has a `gear-notes` summary; both locales are present; 3 slots with unique
Agents; `whyNot` never names a slot Agent; each standing list has at most one `best`; `why` texts
are ≤ 120 characters; every guide has every section (or an explicit `notApplicable`), which
enforces the owner's "same sections, same order" rule in CI; no `%` character in any localized
text inside `team-guides/` (a cheap guard for the owner's decision); dates are valid and
`endsAt > startsAt`.

#### 9.5 Device and account state

- `zzz-plan` (new, device only, like `zzz-arsenal`): checked free-checklist items, dismissed
  legend, and (if the owner agrees) Potential levels per Agent. Account sync can come later, like
  the arsenal (it needs an API migration, per ADR 0011).
- Timezone: store instants with offsets. Show them in the reader's timezone (`Intl.DateTimeFormat`
  with the locale), and put the zone in the label ("Jan 12, 2027, 18:59 BRT"). Countdowns are
  client-only (the static HTML shows the absolute date, then the countdown fills in after
  hydration).

### 10. Phasing

Each phase lands through a PR with gates 1–4 (`AGENTS.md`): `pnpm verify`, `pnpm e2e`,
`pnpm test:storybook` (stories + axe), `pnpm lighthouse` (add the new routes to
`lighthouserc.cjs`: `/en/teams/`, `/pt-BR/teams/jane/`, later `/en/plan/`, `/en/banners/`), and
one `ux-reviewer` pass with 390 / 768 / 1440 screenshots in both locales.

| Phase                                     | Scope                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Docs, registry and landing updates in the same PR                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **0. 3.4 data catch-up** (prerequisite)   | Add Sunbringer, Robin (and her faction), their W-Engines with `gear-notes`, builds for both. Re-check builds for 3.4 and bump `BUILDS_REVIEWED_FOR`. Add `core` to skill priority (or `coreFirst`). Confirm pt-BR terms for Squad/Team, Additional Ability, Ultimate, Chain Attack choices.                                                                                                                                                                                                                                                                      | README coverage and the builds count; `docs/features/builds.md` if the skill model changes                                                                                                                                                                                                                                                                               |
| **1. Teams v1** (smallest valuable slice) | Schemas + `fieldable`/`bestFieldableLineup` + `teamsForAgent`; `bangboo.ts` (only the referenced ones); two guides (Sunbringer, Jane). `/teams/` index and `/teams/[anchor]/` with **all 9 sections present**: Team, Order, W-Engines, Discs, Skills, Sources fully built; Rotation, How to improve and Sites agree as `ComingSoonPanel`s in their slots, so the order is fixed from day one. Hub switch Builds · Teams. Build page "Best teams" panel. `SectionHeader` refactor. ADR 0016. Raw-HTML spoiler test for team pages, like `character-file.spec.ts`. | `features.ts`: `teams` → `shipped`, move it from `next` to an act. Proposal: extend Act 4 "The loadout" into "Loadout & squad" with a team product shot, or add Act 5 (that changes `FeatureAct` and ADR 0013 needs a note). README feature table and a screenshot (`pnpm screenshots`). `docs/features/teams.md` rewritten from "planned" to the spec. Lighthouse URLs. |
| **2. Rotations**                          | Rotation schema, `InputGlyph`/`InputSequence`, `RotationSummary`, `PhaseStrip`, `StepCard`, `StunBurst`, `MistakeList`, `VariantSwap`, `GameTerm`/`TermSheet` + term matcher in core. Data for both teams, including the Anby variant.                                                                                                                                                                                                                                                                                                                           | `rotations` → shipped (`act` as in phase 1). README. New `docs/features/rotations.md`.                                                                                                                                                                                                                                                                                   |
| **3. Upgrades and Plan**                  | Paid/free items, `worstCasePulls`, `upgradeState`, progression data (`progression.ts`, `potential.ts`, `exchange.ts`), `FreeChecklist` with `zzz-plan`, `UpgradeLadder`, `DeadlineChip`, `PotentialVsMindscape`, `SystemCard`. `/plan/` and the Agents hub switch (My Agents · Plan). Team pages' §7 goes live.                                                                                                                                                                                                                                                  | New registry entry, e.g. `upgrade-plan` ("What to do now"), README mention (the `features.test.ts` title check). `docs/features/plan.md`.                                                                                                                                                                                                                                |
| **4. Banners and events**                 | `banners.ts`, `events.ts`, `upcoming.ts`, `pullVerdict`, `BannerCard`, `VerdictStamp`, `EventCard`, `EventRewardTrack`, `PickRanking`. `/banners/` and the third hub item. Team pages' "how to get" links go live. §8 Sites agree goes live everywhere.                                                                                                                                                                                                                                                                                                          | Re-scope `pull-advisor`: either ship it as "Banners & pull advice" (new English title, so update README) or keep "Pull advisor" planned for the odds/pity version and add a `banners` entry. `docs/features/banners.md`.                                                                                                                                                 |
| **5. Coverage and endgame**               | More guides (start with every anchor a roster commonly owns, then all), `TeamSetBoard` for Shiyu Defense (2) / Deadly Assault (3) on `/plan/`, account sync for `zzz-plan` and `zzz-arsenal` (API migration).                                                                                                                                                                                                                                                                                                                                                    | README, registry statuses, `docs/features/*`                                                                                                                                                                                                                                                                                                                             |

### 11. Open questions for the owner

1. **pt-BR terms:** confirm the client's words for Squad/Team ("Equipe"?), Additional Ability,
   Ultimate, Chain Attack, Quick/Defensive/Evasive Assist, EX Special, before Phase 1 copy
   (`teams.md` asks for the first two).
2. **Stat targets:** may the app show guide stat targets that aren't kit caps ("2,300–2,600 DEF",
   "128% CRIT Rate")? Default proposed: **no**, only kit-derived thresholds (26,000 HP, 375 Anomaly
   Proficiency), since ADR 0015 lists target stats as "not in v1".
3. **Potential tracking:** store each Agent's Potential level? Options: (a) device-only in
   `zzz-plan` now, (b) add it to the roster schema and API (a migration, synced), (c) don't track,
   show "Check in game".
4. **Which teams first, and how many per Agent?** Proposed: one guide per anchor with ranked
   lineups (as the notes do). Is "Prydwen's teams 1–4" coverage expected, or only the
   recommended lineup plus the fieldable alternatives?
5. **Timezone for deadlines:** the notes use Brasília time. Should the app show the reader's
   local time (proposed) and keep Brasília only in the notes? Which server region do the dates
   assume?
6. **Landing page:** extend Act 4 into "Loadout & squad", or add an Act 5 for Teams and Rotations
   (that touches ADR 0013)?
7. **Navigation:** OK to turn the Agents tab into the "My Agents · Plan · Banners" hub (no sixth
   tab), and to show hub pages as header items only at xl?
8. **Pull advisor scope:** ship the roster-based "worth pulling?" (no odds) under the existing
   "Pull advisor" entry with a re-worded description, or keep that entry for a later pity/odds
   calculator?
9. **Top-up event tone:** agree that paid-only rewards never get a "Pull" verdict or urgency
   styling, and that the card leads with "purchases only"?
10. **Unconfirmed facts** (Custom Search, Box Galaxy component cost, Ju Fufu's Potential in the
    shop, the Exchange list): show them with a "Not confirmed in game" chip, or hold them back
    until confirmed?
11. **Research note sync:** when a note changes, is the app expected to follow in the same PR
    (picks re-checked), or on a version cadence (`TEAMS_REVIEWED_FOR`), like builds?
