import { z } from 'zod'
import { IdSchema } from './schema'

/**
 * The player's roster: which Agents they own and at what Mindscape Cinema level (M0–M6).
 * Shared by the web app (local copy + sync) and the API (validation), so both agree on the shape.
 */

export const MINDSCAPE_MAX = 6
/** Generous cap: the game has ~60 agents; this only stops abuse of the API. */
export const ROSTER_MAX_ENTRIES = 300

export const MindscapeSchema = z.number().int().min(0).max(MINDSCAPE_MAX)

export const RosterEntrySchema = z.object({
  agentId: IdSchema.max(64),
  mindscape: MindscapeSchema,
})
export type RosterEntry = z.infer<typeof RosterEntrySchema>

export const RosterSchema = z
  .array(RosterEntrySchema)
  .max(ROSTER_MAX_ENTRIES)
  .refine((entries) => new Set(entries.map((e) => e.agentId)).size === entries.length, {
    message: 'Each agent can appear only once',
  })
export type Roster = z.infer<typeof RosterSchema>

/** Map form used by the UI: agent id → Mindscape level. Absent = not owned. */
export type RosterMap = Record<string, number>

export const rosterToMap = (roster: Roster): RosterMap =>
  Object.fromEntries(roster.map((e) => [e.agentId, e.mindscape]))

/** Sorted by agent id, so equal rosters serialize the same way. */
export const rosterFromMap = (map: RosterMap): Roster =>
  Object.entries(map)
    .map(([agentId, mindscape]) => ({ agentId, mindscape }))
    .sort((a, b) => a.agentId.localeCompare(b.agentId))

/**
 * Union of two rosters (e.g. what a guest picked on this device + what their account already
 * has). Owning an agent is never undone by a merge, and the higher Mindscape wins: a merge can't
 * know which side is newer, and losing a pick is worse than keeping one.
 */
export function mergeRosters(a: RosterMap, b: RosterMap): RosterMap {
  const out: RosterMap = { ...a }
  for (const [id, level] of Object.entries(b)) out[id] = Math.max(out[id] ?? 0, level)
  return out
}

export const sameRoster = (a: RosterMap, b: RosterMap) =>
  JSON.stringify(rosterFromMap(a)) === JSON.stringify(rosterFromMap(b))

// --- Potential (ADR 0020) ------------------------------------------------------

/**
 * Some older Agents can be raised with Potential (Logistics Shop › Potential Archive): level 1
 * reworks their kit, levels 2–6 only add stats. Kept apart from the roster: an Agent's Potential
 * doesn't depend on owning them, and a level is permanent in the game.
 */
export const POTENTIAL_MAX = 6
/** What one level costs in the Potential Archive. */
export const POTENTIAL_COST = 1000

export const PotentialSchema = z.number().int().min(0).max(POTENTIAL_MAX)

/** Agent id → Potential level. Absent = 0 (never raised). */
export type PotentialMap = Record<string, number>

/** Generous cap (13 Agents have Potential today); only stops abuse of the API. */
export const POTENTIAL_MAX_ENTRIES = 100

/** The levels as the API takes them: ids → 1–6 (an Agent at 0 is simply absent). */
export const PotentialLevelsSchema = z
  .record(IdSchema.max(64), PotentialSchema.min(1))
  .refine((levels) => Object.keys(levels).length <= POTENTIAL_MAX_ENTRIES, {
    message: `At most ${POTENTIAL_MAX_ENTRIES} Agents`,
  })

/**
 * Levels from an untrusted copy (this device's storage, an API answer): keeps each well-formed
 * entry (a kebab-case id at 1–6), so one bad entry can't take the rest down.
 */
export function potentialFrom(input: unknown): PotentialMap {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return {}
  const out: PotentialMap = {}
  for (const [id, level] of Object.entries(input).slice(0, POTENTIAL_MAX_ENTRIES)) {
    if (!IdSchema.safeParse(id).success || id.length > 64) continue
    const parsed = PotentialSchema.safeParse(level)
    if (parsed.success && parsed.data > 0) out[id] = parsed.data
  }
  return out
}

/** Sorted by id, without zeros, so equal levels serialize the same way. */
const potentialEntries = (map: PotentialMap) =>
  Object.entries(map)
    .filter(([, level]) => level > 0)
    .sort(([a], [b]) => a.localeCompare(b))

export const samePotential = (a: PotentialMap, b: PotentialMap) =>
  JSON.stringify(potentialEntries(a)) === JSON.stringify(potentialEntries(b))

/**
 * Union of two copies (this device's guest levels + the account's). The higher level wins: a
 * Potential level is permanent in the game, so the higher copy is the newer one.
 */
export function mergePotential(a: PotentialMap, b: PotentialMap): PotentialMap {
  const out: PotentialMap = Object.fromEntries(potentialEntries(a))
  for (const [id, level] of potentialEntries(b)) out[id] = Math.max(out[id] ?? 0, level)
  return out
}
