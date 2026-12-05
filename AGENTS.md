# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Cursor, Copilot, Gemini CLI…) and humans.
This is the single source of truth; tool-specific files only point here.

## What this is

**ZZZ Companion** — an unofficial, spoiler-safe companion web app for _Zenless Zone Zero_.
MVP feature: a story recap that stops exactly at the player's progress. Players can also record the
Agents they own ("My Agents", with optional account sync), see a recommended build for every
Agent ("Builds"), the best teams for each main DPS ("Teams") and how each team plays
("Rotations", on the team pages). Next: pull (gacha) recommendations, built on that roster. See `docs/features/` for specs and `docs/adr/` for decisions.

## Commands (run from the repo root)

| Command                | What it does                                                                 |
| ---------------------- | ---------------------------------------------------------------------------- |
| `pnpm install`         | Install everything (pnpm workspaces)                                         |
| `pnpm dev`             | Start the web app at http://localhost:3000                                   |
| `pnpm dev:api`         | Start the accounts API at http://localhost:8787 (local SQLite, no setup)     |
| `pnpm dev:full`        | Web app + API together, already wired (`NEXT_PUBLIC_API_URL`)                |
| `pnpm verify`          | **Definition of done**: format check + typecheck + lint + unit/content tests |
| `pnpm test`            | Unit + content-integrity tests (Vitest)                                      |
| `pnpm e2e`             | Playwright E2E across mobile / tablet / desktop (+ axe a11y)                 |
| `pnpm build`           | Production build                                                             |
| `pnpm build:static`    | Static export, what Vercel serves (`apps/web/out`)                           |
| `pnpm screenshots`     | Regenerate README screenshots in `docs/assets` (needs `pnpm dev` running)    |
| `pnpm storybook`       | Storybook for every component at http://localhost:6006                       |
| `pnpm test:storybook`  | Run every story in Chromium: render + `play` + zero axe violations           |
| `pnpm build-storybook` | Static Storybook (deployed from `main` to its own Vercel project)            |
| `pnpm lighthouse`      | Static build + Lighthouse CI with the thresholds in `lighthouserc.cjs`       |

Always run `pnpm verify` before you say a task is done. Run `pnpm e2e` and
`pnpm test:storybook` when you touch UI, and `pnpm lighthouse` before merging a feature.
Pushing to `main` deploys the site and Storybook to Vercel (Git integration, ADR 0012); every
pull request gets a preview of the site. The API deploys by hand (see "Game data and the roster").
After a merge, check that the commit's Vercel statuses are deployments, not "Canceled".

## Repository map

```
apps/web            Next.js (App Router) — routes, screens, i18n. No domain logic here.
apps/api            Accounts API: Hono + Better Auth + Drizzle on Turso/libSQL (ADR 0011).
packages/core       Pure TypeScript domain: Zod schemas, timeline, spoiler gating. No React, no I/O.
packages/story      Story content (chapters, characters, glossary) validated against core schemas.
packages/game       Game data (Agents, traits, W-Engines, Drive Discs, stats, builds, teams): not story, not gated.
packages/ui         Design system: shadcn-style components + ZZZ tokens + motion primitives.
apps/web/.storybook Storybook config (stories live next to each component as *.stories.tsx).
deploy/storybook    Vercel project for Storybook (its vercel.json builds from the repo root).
.claude/agents      Reviewer agents (ux-reviewer), usable as the prompt of any AI tool's agent.
docs/adr            Architecture Decision Records — read before changing architecture.
docs/features       Feature specs.
docs/research       Research notes (teams, rotations, pulls) for the owner's account, in pt-BR and en.
                    Not app data. Read docs/research/AGENTS.md before writing or updating one.
```

Dependency direction is one-way: `web → ui, story, game, core` · `api → core` ·
`story → core` · `game → core` · `core → (zod only)`. Never import React or Next into `core`,
`story` or `game`, and never import the API from the web app (they only talk over HTTP).

## Hard rules

1. **Spoiler gating lives in `@zzz/core`** (`getRecap`, `partitionUnlocked`, `isUnlocked`).
   UI code must never compare story orders itself.
2. **Every gated item has `unlockedAt`** pointing at the segment where the player learns it.
   Blurbs describe a character _as known at that point_ — never later facts. When the story
   changes what we know, add a `revisions` entry instead of editing the base text (see
   "Entries change as the story goes on" below).
3. **Story content must be researched, never written from memory.** Read the primary source
   (the episode transcripts on the community wiki) before writing or editing a summary, cite it
   in the chapter's `sources`, and mark thin coverage with `confidence: 'partial'`.
4. **Write summaries in your own words.** Do not paste game dialogue or wiki prose.
5. **Both locales, always.** Every user-facing string exists in `en` and `pt-BR`.
   Portuguese uses the game's official pt-BR terms (Esfera Negra, Etéreo, Interlaço, Caroteno…).
   UI strings live in `apps/web/messages/*.json`; content strings live next to the content.
6. **Never commit HoYoverse asset files.** Character art is referenced by URL only (see README).
   One approved exception: the game's "ZZ" logo mark (`apps/web/public/brand/zzz-mark.png`, also
   embedded in `docs/assets/banner.svg`), used non-commercially with HoYoverse's legal statement in
   the footer and the trademark notice in the README — keep both whenever the mark is shown. Screenshots of the app's UI in `docs/assets` are fine.
7. **Motion must respect the user.** Every animation works with `data-motion="off" | "reduced"`.
   Looping/ambient CSS animations get the `motion-ambient` class. Use the presets in
   `packages/ui/src/lib/motion.ts` instead of ad-hoc timings. Above-the-fold content (titles,
   ledes, hero art) must never _start_ at `opacity: 0`: animate position/scale instead, so it
   paints with the HTML (Lighthouse LCP). Page transitions only run on client navigation.
8. **Mobile first.** No horizontal overflow at 360px; tap targets ≥ 40px; test at the
   Playwright projects' breakpoints.
9. **Static-host friendly.** The site ships as a static export (served by Vercel): no middleware,
   route handlers, server actions or runtime server data. Links go through `@/i18n/navigation`
   so the base path is applied. Accounts are a separate API (`apps/api`, ADR 0011) that the
   browser calls with a bearer token; every screen must also work when it isn't configured or
   reachable (`useAccount().enabled`), and the roster always works on the device without one.
10. **Per-entity pages render a generic shell** (character files, ADR 0010). Static params cover
    every id, so the HTML exists for locked entities too: pass **only the id** to the client view,
    keep metadata generic and `noindex`, and render names, texts and art only after hydration,
    when `@zzz/core` says the reader has met them. `e2e/character-file.spec.ts` checks the raw
    HTML of every page in both locales. Never display `aliases`: they are not spoiler-gated.

## Docs that must stay in sync (non-negotiable)

These are part of the definition of done — a change is not finished until they are updated.

1. **README.md is the project's storefront and must always be current.** Any change that affects
   what the app does, how to install/run/test/deploy it, its scripts, architecture, roadmap or
   licensing **updates README.md in the same change**. Keep its quality bar: banner, badges,
   screenshots, feature table, quick start, architecture. Regenerate screenshots
   (`pnpm screenshots`) when the UI they show changes noticeably.
2. **The landing page always reflects the most important features.** Every notable feature —
   shipped or planned — has an entry in `apps/web/src/lib/features.ts` (both locales). That
   registry renders the landing page (each entry once, in the act its `act` names; ADR 0013), so
   add/update/re-status the entry in the same change that ships the feature.
3. **README and the registry agree.** `apps/web/src/lib/features.test.ts` fails if README.md
   doesn't mention every registry entry by its English title — fix the README, never the test.
4. ADRs: a new architectural decision gets a new file in `docs/adr/`; a feature's behavior lives
   in `docs/features/`.

## Quality gates before merging to `main` (non-negotiable)

Work happens on a branch and lands through a pull request. Gates 1–3 are CI jobs
(`.github/workflows/ci.yml`) that `main`'s branch protection requires (`verify`, `e2e`,
`storybook (stories + a11y)`, `lighthouse`), so a PR can't merge until they pass; run them locally
first. Gate 4 is a review you run before the PR is merged.

1. **Storybook is always current.** Every component in `packages/ui/src/components` and
   `apps/web/src/components` (except the non-visual `providers.tsx`) has a sibling
   `*.stories.tsx` covering its main states (and interactions as `play` functions). A new or
   changed component updates its stories in the same change. `component-stories.test.ts` fails
   when a component has no stories. Published at https://zzz-companion-storybook.vercel.app from `main`.
2. **Every story passes its tests.** `pnpm test:storybook` runs each story in Chromium: it must
   render, pass its `play` function and have **zero axe violations** (`a11y.test = 'error'`,
   including colour contrast). Fix the component, never disable a rule to make it pass.
3. **Lighthouse runs before every merge of a feature into `main`.** `pnpm lighthouse` builds the
   static site and audits home, recap, characters, glossary, My Agents, builds and teams (mobile emulation, 3 runs per
   page; Performance is the median of the three scores). Thresholds (`lighthouserc.cjs`):
   Performance ≥ 90, Accessibility = 100, Best Practices ≥ 95, SEO ≥ 95. Never lower a threshold
   (or loosen how runs are aggregated) to merge; fix the regression.
4. **One UI/UX expert reviews every new feature.** Once a feature (or a noticeable change to a
   screen) is built, start **a single** reviewer agent with the instructions in
   `.claude/agents/ux-reviewer.md` (Claude Code: the `ux-reviewer` subagent; other tools: a fresh
   agent with that file's body as its prompt). Tell it which feature and route, what changed and
   which files, and give it screenshots at 390 / 768 / 1440 in both locales covering the feature's
   states (or let it take them). Fix every **Blocker** and **High** before merging, fix the
   **Medium**s or say in the PR why not, and re-run the review if the fixes changed the UI
   noticeably. The PR description records the verdict (`READY TO SHIP` / `NOT READY`) and what
   was fixed. Merge only on `READY TO SHIP`.

## Recap intel cards (clickable names)

Names in recap text become tappable automatically (`@zzz/core` → `tokenizeRich`). To make a new
character, faction or term clickable, give it `aliases` (plurals, short names, pt-BR variants).
Only entities known at that point are linked, and only the first mention per block.
`content.test.ts` checks every glossary term is reachable from the recap text in both locales.

## Entries change as the story goes on (non-negotiable)

What a character, faction or term _is_ changes over the story: a client turns out to have a past,
a suspect is cleared, a company is exposed. Glossary and character texts are therefore
**time-aware**, and every place that shows them must use the right moment:

1. **Base text = what the reader knows at `unlockedAt`.** Later facts never go in it.
2. **Later knowledge goes in `revisions: [{ at, text }]`** (both locales), in story order, each
   `at` strictly after the previous one. Revisions are spoiler-gated like everything else and are
   researched and sourced like recap text (rules 3–4).
3. **Show the text for the right moment** with `knownTextAt` from `@zzz/core` — never read
   `blurb` / `definition` / `description` directly in UI:
   - inside the recap, a name tapped in part _N_ is explained **as of part _N_**
     (`RichBlock at={segment.id}`), even if the reader is further ahead — the card says
     "As of …";
   - the Characters page and Glossary use the reader's progress.
4. **No text may name anything the reader hasn't met by the time it's shown** — base texts at
   `unlockedAt`, revisions at `at`. `content.test.ts` enforces this with the same matcher the
   recap uses, plus the ordering rules above.

## Game data and the roster (ADR 0011)

1. **Agents are researched like story content**, from each agent's wiki page: name (pt-BR from
   its "Other Languages" table), rank, attribute, specialty, faction, release. A patch's new
   agents are new lines in `packages/game/src/agents.ts`; then run `pnpm --filter @zzz/game test`.
2. **Agent ids = story character ids** whenever the agent is in `@zzz/story` (a test checks it).
3. **Traits are data**: attributes (`base` for variants: Frost → Ice), specialties and factions
   use the pt-BR client's terms ("Éter", "Atacante", "Anômalo"…). Factions shared with
   `@zzz/story` keep its names.
4. **No story text on game screens.** An agent whose name or art reveals story the recap doesn't
   cover yet gets `spoiler: true` (hidden until the reader reveals it or owns the agent).
5. **Roster rules live in `@zzz/core`** (`RosterSchema`, `mergeRosters`), shared with the API.
   Change the database only in `apps/api/src/db/schema.ts`, then
   `pnpm --filter @zzz/api db:generate` and commit the generated migration.
6. **Accounts never block the app.** Signed out, offline or with no API configured, the roster
   keeps working on the device, and the sync state is shown — never a dead end.
7. **Deploying the API** (Vercel project `zzz-companion-api`, see README): apply migrations to
   Turso first, then `vercel deploy --prod` from the repo root. Production code reaches the
   database only through the HTTP client (`apps/api/src/db/remote.ts`): no native modules in the
   bundle (`pnpm --filter @zzz/api build:vercel` builds it locally).

## Builds (ADR 0015)

1. **Builds are researched, never written from memory.** Each Agent's picks come from their build
   guide (cited in the build's `sources`), checked against the items' effects on the wiki. Keep the
   picks only: never copy a guide's write-ups, percentages or calculations.
2. **W-Engines and Drive Disc sets are wiki data** (`packages/game/src/w-engines.ts`,
   `disc-sets.ts`): names in both locales from each page's "Other Languages" table, icons hotlinked
   from the wiki CDN. What each item does lives in `gear-notes.ts`, **in our own words**, both
   locales; every item a build recommends needs one (`builds.test.ts`).
3. **Stats and slots are data** (`stats.ts`): main stats must be ones their slot can roll, substats
   ones a disc can roll. Flat stats say "(flat)" in lists; never show a bare "ATK" next to "ATK%".
4. **Dates:** `updated` = the version a build's picks last changed in; `BUILDS_REVIEWED_FOR` = the
   version all builds were last re-checked for. Bump it only after re-checking every build; when
   it falls behind `GAME_VERSION`, every build page warns that picks may have changed.
5. **A new Agent needs a build** in the same change (`builds.test.ts` fails otherwise), with stat
   `targets` from its guide's endgame stats (in our words; skip the HP/DEF floors every Agent has).
   Variants (`variants`) are only for builds the sources clearly split; each gets a name.
6. **Spoiler Agents stay classified** on build pages and in other Agents' W-Engine lists (their
   signature W-Engine) until the reader shows or owns them, as in My Agents.

## Teams (ADR 0016)

1. **The app ranks, it never quantifies.** Every lineup, alternative, Bangboo and W-Engine pick has
   a standing (`best` / `alternative` / `free` / `skip`) and a one-line reason in our words
   (≤ `WHY_MAX` characters). Never copy a guide's percentages or damage math into the data: they
   stay in `docs/research/`. Only `targets` (suggested stat targets) may contain "%".
2. **Researched and cited like builds**: Prydwen first, Game8 and Mobalytics as cross-checks, the
   wiki for game facts; every item cites source ids. Mark our own deductions `inferred` (with
   `confirmInGame` when the game can confirm them).
3. **Team pages show the team; builds own the gear** ([ADR 0018](docs/adr/0018-team-pages-show-the-team.md)).
   What holds for an Agent in any team goes in their build: reasons, stat targets, Core Skill
   first. Where to get a W-Engine goes in `w-engines.ts` (`obtain`), and decides if it's Free. A
   team guide keeps only what the team changes: W-Engine notes with a `why` (one that does more
   here, or `skip`), role targets and maintainers' `disagreement` notes (never shown). Bangboo
   (`bangboo.ts`) are wiki data: names from "Other Languages", icons hotlinked, bonus conditions
   structured.
4. **Sources stay backstage** ([ADR 0017](docs/adr/0017-sources-backstage.md)): build and team
   pages never show sources, source counts or where the guides disagree. When guides split, decide
   with what you know of the game and give one ranked answer with a one-line reason. The footer
   credits every site in `GUIDE_SITES` (`packages/game/src/credits.ts`); add a new site there.
5. **A spoiler Agent may only be an anchor** (their whole page stays classified), never a teammate
   or alternative in another guide (`teams.test.ts`).
6. **Rotations** ([ADR 0019](docs/adr/0019-rotations.md)) belong to a lineup and are researched
   and cited like the rest of the guide, in our words: no "%", each line ≤ `ROTATION_LINE_MAX`,
   steps played by the lineup's own Agents (`teams.test.ts`). Inputs are `COMBO_KEYS`, drawn as
   the game's skill icons hotlinked from the wiki (`INPUT_ICONS`, `InputGlyph`, named
   in `InputLegend`), never committed. Generic moves use the pt-BR client's
   words (Básico, Ataque em Cadeia, Assistência Rápida); kit names (Wishfire, Passion State) stay as
   the guides write them until their pt-BR names are checked on the wiki.
7. **Potential** ([ADR 0020](docs/adr/0020-potential.md)): `Agent.potential` marks the 13 Agents
   the Potential Archive sells levels for (`content.test.ts` pins the list; update it when the
   Archive adds one). A slot gets `potential: 1` only when the guide's play assumes the reworked
   kit (Ju Fufu with Sunbringer); `fieldable` then needs that level. Levels are stored per device
   (`zzz-potential`) and synced with the account (`potential_entry`, `/api/potential`), the way
   the roster is: a guest copy merges in at sign-in, higher level winning.

## Conventions

- TypeScript strict; ids are kebab-case; prefer data over enums for game concepts (the game keeps
  adding factions, specialties, etc.).
- The web app imports game data by subpath (`@zzz/game/agents`, `/gear`, `/teams`, `/credits`,
  `/input-icons`), never the `@zzz/game` index (lint rule): what a page imports ships in its first
  load, and the index builds every catalogue. A page that needs a catalogue only after
  interaction can load it with `next/dynamic` (the Potential plan on My Agents does).
- Components: shadcn conventions (`cva` variants, `cn()`, Radix primitives via `radix-ui`).
- Styling: Tailwind v4 tokens from `packages/ui/src/styles.css` (`bg-surface`, `text-primary`,
  `chamfer`, `halftone`, `scanlines`, `display`…). No raw hex colors in components except content
  accents that come from data.
- Focus: a focusable element with a `chamfer*` clip-path adds `focus-inset` (the clip would cut an
  outer focus ring); on a lime fill also `focus-visible:outline-primary-foreground`. A selected
  highlight drawn by a child layer (e.g. a sliding `motion.span`) gets `-z-10` and the control
  gets `isolate`, so the highlight sits under the ring instead of covering it. `e2e/focus.spec.ts`
  checks this with pixels, with motion on.
- Landing page motion lives in `apps/web/src/app/landing.css` (ADR 0013): CSS gated by
  `data-motion`, the HTML is the final frame, and arrival animations only play on `[data-arm]`
  blocks. Product-shot mocks are `inert` and never show story text.
- Scroll reveals wrap one card each, never a whole long list (`Reveal` fires when any part is on
  screen; a list taller than a phone would stay hidden). Reading text uses `riseInSolid`.
- Commits: Conventional Commits (`feat:`, `fix:`, `content:`, `docs:`…).

## Adding story content (checklist)

1. Research the episodes (transcripts) and list sources.
2. Add segments to a chapter file in `packages/story/src/chapters/` (or a new chapter appended in
   story order in `packages/story/src/index.ts`).
   Episode names go in both locales, as each game client shows them (the wiki's "Other
   Languages" table on the episode page).
3. Add new characters/glossary terms/factions with the correct `unlockedAt` and `aliases`.
   A character unlocks where the recap text first _names_ them, not where they first appear.
   If the new part changes what we know about an existing entry, add a `revisions` entry at the
   new segment (don't rewrite the base text).
4. `pnpm --filter @zzz/story test` — the content tests catch spoiler leaks, missing locales and
   broken references.
5. Update the coverage line on the landing page/README if the recap now covers more chapters.
