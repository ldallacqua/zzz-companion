/**
 * The whole game catalogue. Building it parses every Agent, build and team guide, so a page that
 * needs only part of it should import a subpath instead (`@zzz/game/agents`, `/gear`, `/teams`,
 * `/credits`, `/input-icons`): what a page imports ships in its first load.
 */
export * from './catalog-agents'
export * from './catalog-gear'
export * from './catalog-teams'
export { GUIDE_SITES, WIKI_HOST } from './credits'
export { INPUT_ICONS, SKILL_ICONS } from './input-icons'
