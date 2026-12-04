# ADR 0017 — Sources stay backstage; the site credits them once

- Status: accepted · the team page's gear sections, which Bangboo followed, are gone
  ([ADR 0018](0018-team-pages-show-the-team.md)): Bangboo now follow "Builds for this team"
- Date: 2026-12-04
- Supersedes the per-page source sections of [ADR 0015](0015-builds-data.md) (builds) and
  [ADR 0016](0016-teams-data.md) (teams). The data model of both stays as it is.

## Context

Build pages ended with a "Sources" section (the community guide and the wiki), and team pages with
"Sources" (each guide, its kind, its version and what we took from it), a source count in the
header, "Sites disagree" notes under Drive Discs and a reserved "Do the sites agree?" section. The
owner's call: that adds clutter to a guide meant to be read at a glance. Which guide said what is
how we reach a decision, not part of the answer: the page shows our pick, ranked, with a one-line
reason. Separately, the Bangboo is one of the least important parts of a team, so it should not sit
inside "The team" at the top of the page.

## Decision

- **Pages show our picks, not where they came from.** Build and team pages have no sources section,
  no source count and no "the sites disagree" notes. The reserved "Do the sites agree?" section is
  dropped. When guides split, the research picks one answer (or ranks both) and says why in one
  line, like any other pick.
- **The site credits its sources once, in the footer.** `@zzz/game` lists the guide sites builds and
  teams draw on (`GUIDE_SITES`: Prydwen, Game8, Mobalytics); every page's footer credits them by
  name, with a link to each, next to the wiki credit (CC BY-SA) for recaps and game data.
  `credits.test.ts` fails if a build or team guide cites a site the footer doesn't credit.
- **Provenance stays in the data and the research.** Builds keep their source links, team guides
  keep their sources (kind, date, version, what we took) and per-item source ids, and
  `disagreement` notes stay as maintainer notes. None of it is rendered. The full reasoning lives in
  `docs/research/`.
- **Bangboo come last on team pages.** They have their own section after Skill priority (and before
  the reserved "How to improve"), not inside "The team".

## Consequences

- Build and team pages are shorter and end with what to do, not a bibliography.
- Story recaps keep their per-part sources: they summarise transcripts, and that credit is part of
  the summary (ADR 0003). This ADR covers builds and teams only.
- Adding a guide from a new site means adding it to `GUIDE_SITES`, or the test fails.
- A reader who wants a guide's numbers can still find the sites from the footer; a page no longer
  links a specific guide.
