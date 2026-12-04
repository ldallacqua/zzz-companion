/**
 * The sites builds and team guides draw on, credited once in the site footer rather than on each
 * page (ADR 0017). Pages show our own picks; which guide said what stays in the data and in
 * docs/research. `credits.test.ts` fails if a build or team guide cites a site missing here.
 */
export const GUIDE_SITES = [
  { name: 'Prydwen', host: 'www.prydwen.gg', url: 'https://www.prydwen.gg/zenless/' },
  { name: 'Game8', host: 'game8.co', url: 'https://game8.co/games/Zenless-Zone-Zero' },
  { name: 'Mobalytics', host: 'mobalytics.gg', url: 'https://mobalytics.gg/zzz/teams' },
] as const

/** The game facts (names, effects, icons): credited in the footer with the recaps. */
export const WIKI_HOST = 'zenless-zone-zero.fandom.com'
