import {
  BuildSchema,
  DiscSetSchema,
  WEngineSchema,
  type Build,
  type DiscSet,
  type WEngine,
} from '@zzz/core'
import { builds as buildInput, BUILDS_REVIEWED_FOR } from './builds'
import { agentsById } from './catalog-agents'
import { discSets as discSetInput } from './disc-sets'
import { discSetNotes, wEngineNotes } from './gear-notes'
import { stats } from './stats'
import { wEngines as wEngineInput } from './w-engines'

/** Gear and builds (ADR 0015; `@zzz/game/gear`). */

/** Newest first, like the game's own W-Engine list. Summaries come from `gear-notes.ts`. */
export const wEngines: WEngine[] = wEngineInput
  .map((w) => WEngineSchema.parse({ ...w, summary: wEngineNotes[w.id] }))
  .sort((a, b) => b.released.localeCompare(a.released) || a.name.en.localeCompare(b.name.en))
export const discSets: DiscSet[] = discSetInput.map((d) =>
  DiscSetSchema.parse({ ...d, ...discSetNotes[d.id] }),
)
export const builds: Build[] = buildInput.map((b) => BuildSchema.parse(b))

export const wEnginesById = new Map(wEngines.map((w) => [w.id, w]))
export const discSetsById = new Map(discSets.map((d) => [d.id, d]))
export const statsById = new Map(stats.map((s) => [s.id, s]))
export const buildsByAgent = new Map(builds.map((b) => [b.agent, b]))

/** A W-Engine whose name or art would give away a spoiler Agent (their signature). */
export const isSpoilerWEngine = (w: WEngine) =>
  w.signature !== undefined && agentsById.get(w.signature)?.spoiler === true

export { BUILDS_REVIEWED_FOR }
export { fixedSlotStats, slotStats, stats, substatPool } from './stats'
