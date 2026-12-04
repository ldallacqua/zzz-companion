# Research notes: instructions for agents

How to research teams, rotations, W-Engines and pulls for this folder, and the quality bar every
note must meet. Read the repository's [AGENTS.md](../../AGENTS.md) first: its rules still apply.
This file adds the rules for research notes.

## What lives here

Research notes written for the repository owner's game account while the site is offline. They
answer questions such as "what's my best team?", "how do I play it?", "is anything on the banners
worth pulling?" and "what should I upgrade first?".

They are **notes, not app data**. Nothing in `apps/` or `packages/` reads them. They are also the
groundwork for [Teams](../features/teams.md), their rotations (ADR 0019) and the planned pull
advisor. When a feature uses them, take the picks from here and re-check them; don't copy the notes.

Each game version has one overview note, one note per team and one note for banners and events.
Every note exists in pt-BR and in English (`.pt-BR.md` and `.en.md`).

| File (both locales)        | What it is                                                                        |
| -------------------------- | --------------------------------------------------------------------------------- |
| `overview-3.4.*.md`        | Start here: the teams at a glance, what to do now, Shiyu/Deadly Assault, roster   |
| `sunbringer-team-3.4.*.md` | Sunbringer's team: Bangboo, order, rotation, W-Engines, Drive Discs, upgrades     |
| `jane-team-3.4.*.md`       | Jane Doe's team, with the same sections as the Sunbringer note                    |
| `banners-3.4.*.md`         | The top-up event (Filmgoer Thank-You Gift) and whether any banner is worth a pull |
| `AGENTS.md`                | This guide                                                                        |

Name new notes `<topic>-<game version>.<locale>.md`, for example `ellen-team-3.5.en.md`. Add every
new note to the navigation line at the top of the other notes of its version.

The owner also keeps a Claude Doc with one tab per note. When the doc changes, mirror it here in the
same change: one note per tab, cross-references to tabs become links to notes, and each note gets
its own "Sources" section.

## The research method

### 1. Start from the owner's roster

Every recommendation depends on which Agents the owner has and at what Mindscape. Use the "Your
Agents" table of the latest overview note, or ask the owner for an updated list. Never recommend a team
without checking that each member is owned; when one is missing, say so and say how to get them.

### 2. Read the primary source

[Prydwen](https://www.prydwen.gg/zenless) is the primary source. The owner trusts it most, and it
is the only source that publishes damage calculations. For each Agent, read every tab of the
character page (automated fetches get HTTP 403 there; a real browser reads it, one tab at a time):

| Tab             | What to take from it                                                            |
| --------------- | ------------------------------------------------------------------------------- |
| Kit             | Core Passive and Additional Ability (and the conditions that activate them)     |
| Review          | Mechanics explained, "How to play" (the rotation), pros and cons                |
| Build           | W-Engines, Drive Disc sets and main stats, endgame stat targets, skill priority |
| Teams & Synergy | Recommended teams (each slot can list alternatives) and synergy notes           |
| Calculations    | Mindscape and W-Engine values, and **which team** the calculation used          |
| SD/DA Analytics | What players actually field in Shiyu Defense and Deadly Assault                 |

Write down the date at the top of each page ("Last updated", "Last review update"). Some guides
are several versions old (in 3.4, Nicole's build was from 2.2 and Anby's from 2.0); say so in the
note, because the advice may have changed.

Practical tips from earlier research, with the built-in browser:

- Prydwen's tabs are `.tabs .single-tab` buttons; click one, wait about a second, then read
  `document.body.innerText`.
- Teams are `.team-showcase .team-row` elements. Each child of a row is one slot, and the slot's
  `img` `alt` texts are the Agents that can fill it (`"Jane Doe/Piper/Grace"` means any of them).
- Game8 writes combos with icons. Replace each `img` with its `alt` text to read them. In Game8's
  combos, the "Chain Attack" icon after a hold-Basic step stands for the Ultimate.
- HoYoLAB community posts are mostly images; use them only for leads, never as the source.
- If a site blocks automated access (Icy Veins answered 403 behind Cloudflare), don't try to get
  around it. Use another source and say so.
- Search-engine summaries can be stale or invented. Open the page and read it before citing it.

Prydwen covers no Bangboo. For Bangboo, use Game8's Bangboo pages (each lists the team condition
for its bonus and how to get it) and Fandom for the pt-BR names.

### 3. Cross-check every claim

Check each recommendation in at least one more source:

| Source                                              | Best for                                                          |
| --------------------------------------------------- | ----------------------------------------------------------------- |
| [Game8](https://game8.co/games/Zenless-Zone-Zero)   | Builds, combos, skill priority, banners, events, how to get items |
| [Mobalytics](https://mobalytics.gg/zzz)             | Builds, team shells, stat thresholds                              |
| [Fandom wiki](https://zenless-zone-zero.fandom.com) | Item sources and costs, pt-BR names ("Other Languages"), icons    |
| News sites (GachaFans, ONE Esports…)                | Banner dates, free rewards, deadlines                             |

Record the result in a "Comparison with other sites" table: point, Prydwen, other sites, match
(Yes, Almost, Partly, No). When sources disagree, keep both views here, say which one changes what
the owner should do, and suggest a test in the game when it can settle the question. The app gets
one answer: decide which site to lean on, or blend them, using what you know of the game, and rank
the result with a one-line reason. The comparison never goes on an app page
([ADR 0017](../adr/0017-sources-backstage.md)).

When a finding moves into the app, put it where it belongs
([ADR 0018](../adr/0018-team-pages-show-the-team.md)): what holds for an Agent in any team (reasons,
stat targets from their kit, Core Skill first) goes in their build, where to get a W-Engine goes on
the W-Engine (that also makes it Free), and the team guide keeps only what that team changes. The notes
themselves keep their full W-Engine, Drive Disc and skill sections: the owner reads them as one
page per team.

### 4. Numbers, costs and dates

- Every number has a source and its context. Say which team a calculation used (Prydwen ran
  Sunbringer's numbers with Robin and Roxy, not Nicole).
- Give costs in pulls, worst case: a limited Agent is at most 180 pulls (90-pull guarantee and a
  50/50), a limited W-Engine at most 160. Pity carries over between limited Agent banners. Check
  these rules again if the gacha changes.
- Write dates as the owner reads them (Brasília time for deadlines) and give the end date of every
  banner or event you mention.
- Write the day you opened the pages in the note ("All pages were opened on …").

### 5. Check every way to upgrade

Before writing "How to improve", go through every progression system, not only the gacha. In the
3.4 research the first answer missed the Potential Archive, and the owner had to point it out.

| System                | Where                                     | What it gives                                                     |
| --------------------- | ----------------------------------------- | ----------------------------------------------------------------- |
| Potential (Vision)    | Logistics Shop › Potential Archive        | Level I unlocks a reworked kit; II–VI add stats. Not a Mindscape. |
| Mindscapes            | Limited banners; Collectible Exchange     | Agent copies. The Exchange takes Special Invitation Letters.      |
| W-Engines             | Banners; Collectible Exchange; Box Galaxy | Signature W-Engines for Microcontroller Units; A-Ranks for chips  |
| Bangboo               | Bangboo banner; events; Withered Domain   | Team bonuses with conditions (attribute, faction, specialty)      |
| Skills, levels, discs | Materials, Drive Disc farming             | Usually the cheapest gains; list them first                       |

Check which of the owner's Agents each system covers (in 3.4, Potential Silhouettes were sold for
Jane, Ellen, Harumasa and Nekomata among the owned Agents) and give the currency and how fast it
comes in (Daily Performance: up to 1,000 a week from Ridu Weekly, per Fandom).

### 6. Say what you inferred

Anything not stated by a source is an inference: label it ("in my assessment", "this is my
deduction"). Examples from 3.4: putting Robin in the first team slot so she starts on the field,
and "a second team is worth more than a Mindscape". If you can't confirm something in the game
client (for example the pt-BR name of a button, or whether an option appears on the banner
screen), say so and ask the owner to check.

## Writing standard

The owner reads these notes to play better, and asked for explanations a beginner can follow.

- **Answer first.** Each section opens with the conclusion in one or two sentences.
- **Every team note has the same sections, in this order:** The team (with a Bangboo table), Team
  order, Step-by-step rotation, W-Engines: which to use and how to get them, Drive Discs, Skill
  priority, How to improve (a "Free" list, then a "With Polychromes" table), Comparison with other
  sites, Sources. The owner asked for this consistency: when a topic doesn't apply to a team, keep
  the item and say so (a team with no Agent with Potential still has that item, saying so).
- **Plain language.** Short sentences. Explain every game term the first time, or in a glossary
  table (the Sunbringer note has one).
- **Rotations step by step.** Numbered steps, what to press, when, and why. Add a list of common
  mistakes.
- **Tables for comparisons.** W-Engines (best, alternative, free, how to get), Drive Discs, pulls,
  upgrades.
- **Your own words.** Summarize guides; never paste their write-ups. Quote at most a few words.
- **Both locales, in sync.** pt-BR is what the owner reads; English is the mirror. Same sections,
  same tables, same numbers. Game terms stay in English in both, as the guides write them; add the
  pt-BR name of each W-Engine from the wiki's "Other Languages" table.
- **No personal data** beyond the game roster: no names, emails or account ids. The repository is
  public.

## Assets

The repository rule applies: **never commit HoYoverse asset files** (art, icons, screenshots of
the game). Hotlink W-Engine and Drive Disc icons from the wiki CDN, as `packages/game` does: reuse
the `icon` URLs in `packages/game/src/w-engines.ts`, or ask the wiki API for a new item's file
(`https://zenless-zone-zero.fandom.com/api.php?action=query&list=allimages&aiprefix=W-Engine_<Name>&format=json`).

## Keeping a note current

At each new game version, or when the owner asks:

1. Check the banner page (Prydwen and Game8) for current and next banners, dates and reruns.
2. Re-read the "Last updated" dates of every Prydwen page the note cites. If a page changed,
   re-check what the note takes from it.
3. Update the owner's roster if they send a new one.
4. Revisit the open questions below.
5. Update both locales in the same change, and the date line at the top of every note.

Open questions from the 3.4 research (December 3, 2026):

- Kafka: Prydwen had no kit or teams yet. Re-check after her banner opens on January 1, 2027.
- Custom Search: Game8 says limited banners let the player choose the S-Ranks that drop on a lost
  50/50. Not confirmed in the client.
- Box Galaxy: Game8 lists 10 Reinforced components on top of 18,000 Dennies and 6 W-Engine Chips;
  Fandom doesn't.
- Nicole's Drive Discs: Prydwen (Moonlight Lullaby) and Game8 (Swing Jazz) disagree.
- Potential levels: My Agents records them per device since ADR 0020 (not in the synced roster
  yet). Ask the owner for Jane's, Ellen's, Harumasa's and Nekomata's current level if a note
  depends on it.
- Ju Fufu's Potential: resolved on December 4, 2026. Fandom's Logistics Shop page now lists her
  Silhouette in the Potential Archive (1,000 Daily Performance, 6 levels).
- Ju Fufu for Ellen: her Additional Ability activates with Attack Agents. Research whether she
  works as Ellen's Stun Agent in the Deadly Assault team (Nicole would then go back to Sunbringer).
- Ju Fufu M1: not evaluated, in case the owner still picks an Agent in the top-up event.
- Mobalytics has no Ju Fufu build page (December 4, 2026); Game8 is the cross-check for her.
- Collectible Exchange: Fandom lists Jane, Lycaon, Koleda, Qingyi, Burnice, Nekomata, Soldier 11,
  Rina and Grace for Special Invitation Letters. Confirm the list in the client.

## Definition of done for a note

- [ ] Every recommendation is checked against the owner's roster.
- [ ] Every claim is sourced, cross-checked, and disagreements are in the comparison table.
- [ ] Inferences are labeled; dates and deadlines are written out.
- [ ] pt-BR and English versions match.
- [ ] No HoYoverse files committed; icons are hotlinked.
- [ ] `pnpm format` was run, and `pnpm verify` passes (it checks Markdown formatting).
- [ ] The change is on a branch, with a Conventional Commit such as `docs(research): …`, and lands
      through a pull request.
