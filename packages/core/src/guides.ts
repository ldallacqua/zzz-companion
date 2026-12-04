import { z } from 'zod'
import type { Agent, Attribute } from './game'
import { ObtainSchema } from './game'
import { POTENTIAL_MAX, type PotentialMap, type RosterMap } from './roster'
import { IdSchema, LocalizedTextSchema, sameOrLocalized, SourceSchema } from './schema'

/**
 * Team guides (ADR 0016): researched game data, like builds. The app ranks, it doesn't quantify:
 * every comparison carries a standing (best / alternative / free / skip) and a short reason in our
 * words, never a guide's percentages or damage math (those stay in `docs/research/`).
 */

const nonEmpty = z.string().trim().min(1)
const version = z.string().regex(/^\d+\.\d+$/)

/** Where an item stands against the other picks for the same slot. */
export const STANDINGS = ['best', 'alternative', 'free', 'skip'] as const
export const StandingSchema = z.enum(STANDINGS)
export type Standing = z.infer<typeof StandingSchema>

/** A source with when we read it and how current the guide itself was. */
export const GuideSourceSchema = SourceSchema.extend({
  id: IdSchema,
  kind: z.enum(['primary', 'cross-check', 'game-facts']),
  /** The day we read it (YYYY-MM-DD). */
  checkedOn: z.iso.date(),
  /** The game version the guide was last reviewed for, when it says so ("2.2"). */
  guideVersion: version.optional(),
  /** What we took from it, in a few words. */
  took: LocalizedTextSchema.optional(),
})
export type GuideSource = z.infer<typeof GuideSourceSchema>

/** Mixed into any researched item: which sources back it, and whether it is our own call. */
const backed = {
  sources: z.array(IdSchema).default([]),
  /** Our deduction from the sources' rules, shown as such. */
  inferred: z.boolean().default(false),
  /** What to look for in the game to confirm an inference. */
  confirmInGame: LocalizedTextSchema.optional(),
}

/** A Bangboo's bonus condition, structured so a lineup can be checked against it. */
export const BangbooConditionSchema = z.object({
  kind: z.enum(['attribute', 'faction', 'specialty', 'agent']),
  id: IdSchema,
  count: z.number().int().min(1).default(1),
})
export type BangbooCondition = z.infer<typeof BangbooConditionSchema>

export const BangbooSchema = z.object({
  id: IdSchema,
  name: sameOrLocalized(nonEmpty),
  rank: z.enum(['S', 'A']),
  /** Hotlinked from the community wiki; missing until the wiki uploads it (a glyph stands in). */
  icon: z.url().optional(),
  condition: BangbooConditionSchema,
  /** What its bonus does, in our words. */
  summary: LocalizedTextSchema,
  obtain: z.array(ObtainSchema).min(1),
})
export type Bangboo = z.infer<typeof BangbooSchema>
export type BangbooInput = z.input<typeof BangbooSchema>

/** A role in a team (data: the game keeps inventing new kinds of support). */
export const RoleSchema = z.object({ id: IdSchema, name: LocalizedTextSchema })
export type Role = z.infer<typeof RoleSchema>

/** One line, at most this long in any locale, so a card stays glanceable. */
export const WHY_MAX = 120

export const SlotSchema = z.object({
  agent: IdSchema,
  role: IdSchema,
  /** Why this Agent is here, in our words. */
  why: LocalizedTextSchema,
  /** Who can take the slot instead, ranked. */
  alternatives: z
    .array(
      z.object({ agent: IdSchema, standing: StandingSchema, why: LocalizedTextSchema, ...backed }),
    )
    .default([]),
  /**
   * The Potential the slot Agent needs for this lineup (ADR 0020), when the play assumes their
   * reworked kit. Below it, the slot counts as open, like an Agent the reader doesn't have.
   */
  potential: z.number().int().min(1).max(POTENTIAL_MAX).optional(),
  ...backed,
})
export type Slot = z.infer<typeof SlotSchema>

// --- rotations (ADR 0019) ------------------------------------------------------

/**
 * The inputs a rotation step names, drawn as our own keycaps (never the game's button art).
 * `assist` is the switch button pressed as the enemy attacks (a parry); `chain-skip` lets a Chain
 * Attack prompt pass; `wait` is a short pause inside a combo.
 */
export const COMBO_KEYS = [
  'basic',
  'basic-hold',
  'basic-mash',
  'special',
  'ex',
  'ex-hold',
  'ultimate',
  'dodge',
  'dodge-counter',
  'assist',
  'switch',
  'chain',
  'chain-skip',
  'wait',
] as const
export const ComboKeySchema = z.object({
  key: z.enum(COMBO_KEYS),
  /** Press it this many times in a row ("Basic ×4"). */
  times: z.number().int().min(2).max(5).optional(),
})
export type ComboKey = z.infer<typeof ComboKeySchema>

/** A rotation line (a step, a tip, a mistake) stays this short in any locale. */
export const ROTATION_LINE_MAX = 140
/** A term's explanation in the rotation's term sheet. */
export const TERM_MAX = 180

export const RotationStepSchema = z.object({
  /** Who is on the field doing it (an Agent of the lineup). */
  agent: IdSchema,
  /** The inputs, in order; empty when the step is a goal rather than a combo. */
  combo: z.array(ComboKeySchema).max(8).default([]),
  /** What to do, in our words: one line, no percentages. */
  text: LocalizedTextSchema,
  ...backed,
})
export type RotationStep = z.infer<typeof RotationStepSchema>
export type RotationStepInput = z.input<typeof RotationStepSchema>

export const PHASE_KINDS = ['opener', 'neutral', 'stun'] as const

export const RotationPhaseSchema = z.object({
  id: IdSchema,
  /** Start of the fight, outside the Stun, or the burst on Stun. */
  kind: z.enum(PHASE_KINDS),
  /** When the phase starts, in one line ("When the enemy is Stunned"). */
  when: LocalizedTextSchema.optional(),
  steps: z.array(RotationStepSchema).min(1).max(8),
  /** Another way the phase can go ("Already at 120 Wishfire?"), each a short path. */
  branches: z
    .array(
      z.object({
        when: LocalizedTextSchema,
        steps: z.array(RotationStepSchema).min(1).max(4),
      }),
    )
    .max(3)
    .default([]),
  /** What holds for the whole phase. */
  tips: z.array(LocalizedTextSchema).max(4).default([]),
})
export type RotationPhase = z.infer<typeof RotationPhaseSchema>

/**
 * How a lineup plays (docs/features/research-in-app.md §3): what to set up once, the loop at a
 * glance, each phase step by step, the usual mistakes and the kit's terms. Researched and cited like
 * the rest of the guide; a lineup without one shows "coming soon".
 */
export const RotationSchema = z.object({
  /** Set up once before playing (a game setting the rotation needs). */
  before: z.array(LocalizedTextSchema).max(2).default([]),
  /** The loop at a glance, in order. */
  summary: z
    .array(
      z.object({
        agent: IdSchema,
        combo: z.array(ComboKeySchema).max(8).default([]),
        text: LocalizedTextSchema,
      }),
    )
    .min(3)
    .max(5),
  phases: z.array(RotationPhaseSchema).min(1).max(3),
  mistakes: z.array(LocalizedTextSchema).max(6).default([]),
  /** The kit's words the steps use (kit names may be the same in every locale). */
  terms: z
    .array(z.object({ term: sameOrLocalized(nonEmpty), means: LocalizedTextSchema }))
    .max(12)
    .default([]),
  ...backed,
})
export type Rotation = z.infer<typeof RotationSchema>
export type RotationInput = z.input<typeof RotationSchema>

/** Every step of a rotation (phases and their branches), for checks and counts. */
export const rotationSteps = (rotation: Rotation): RotationStep[] =>
  rotation.phases.flatMap((p) => [...p.steps, ...p.branches.flatMap((b) => b.steps)])

export const LineupSchema = z.object({
  /** Also the URL hash (`/teams/jane/#seth`). */
  id: IdSchema,
  name: LocalizedTextSchema,
  /** Against the guide's other lineups. */
  standing: StandingSchema,
  /** In game order: the first Agent starts on the field. */
  slots: z.array(SlotSchema).length(3),
  order: z.object({
    /** Who calls whom (Quick Assist calls the next Agent; some Agents call the previous one). */
    edges: z
      .array(
        z.object({
          from: IdSchema,
          to: IdSchema,
          kind: z.enum(['quick-assist', 'held-basic', 'switch']),
        }),
      )
      .default([]),
    notes: z.array(LocalizedTextSchema).min(1).max(3),
    ...backed,
  }),
  bangboo: z
    .array(
      z.object({ id: IdSchema, standing: StandingSchema, why: LocalizedTextSchema, ...backed }),
    )
    .min(1),
  /** Agents players often try here and why they don't fit (shown for the ones the reader owns). */
  whyNot: z
    .array(z.object({ agents: z.array(IdSchema).min(1), reason: LocalizedTextSchema }))
    .default([]),
  /** How this lineup plays (ADR 0019); missing until researched. */
  rotation: RotationSchema.optional(),
  ...backed,
})
export type Lineup = z.infer<typeof LineupSchema>

export const TeamGuideSchema = z.object({
  /** The main DPS the guide is built around: route `/teams/[anchor]`. */
  anchor: IdSchema,
  /** The game version the picks were researched for. */
  gameVersion: version,
  checkedOn: z.iso.date(),
  /** Ranked: the first `best` lineup is "best overall". */
  lineups: z.array(LineupSchema).min(1),
  /**
   * Only what this team changes in an Agent's build (ADR 0018): W-Engines that rank differently
   * here, each with why. Everything else (the ranking, where to get each, the free pick) is the
   * build's.
   */
  wEngines: z
    .array(
      z.object({
        agent: IdSchema,
        picks: z
          .array(
            z.object({
              id: IdSchema,
              standing: StandingSchema,
              why: LocalizedTextSchema,
              ...backed,
            }),
          )
          .min(1),
      }),
    )
    .default([]),
  /** Drive Discs and stat targets are the build's; this adds what changes in this team. */
  discs: z
    .array(
      z.object({
        agent: IdSchema,
        /** What to build differently here (labelled as suggestions; may contain "%"). */
        targets: z.array(LocalizedTextSchema).default([]),
        /** Maintainers' note when the sources disagree; never shown (ADR 0017). */
        disagreement: LocalizedTextSchema.optional(),
      }),
    )
    .default([]),
  sources: z.array(GuideSourceSchema).min(1),
})
export type TeamGuide = z.infer<typeof TeamGuideSchema>
export type TeamGuideInput = z.input<typeof TeamGuideSchema>

// --- roster rules ------------------------------------------------------------

export type FieldStatus = 'ready' | 'one-away' | 'far'

export interface Fieldability {
  status: FieldStatus
  /** Slot Agents the reader has no one for (neither the Agent nor an alternative). */
  missing: string[]
  /**
   * Slot Agents the reader has, but below the Potential this lineup needs, with no alternative to
   * play instead (ADR 0020).
   */
  potential: { agent: string; level: number }[]
  /** Who the reader would play in each slot: the slot Agent, else their best owned alternative. */
  picks: (string | null)[]
}

/** How many slots the reader can't fill yet: Agents they lack plus Potential they lack. */
export const fieldGaps = (field: Fieldability) => field.missing.length + field.potential.length

/**
 * Can the reader field this lineup? A slot counts if they own its Agent (at the Potential the
 * lineup needs, if any) or an alternative.
 */
export function fieldable(
  lineup: Pick<Lineup, 'slots'>,
  owned: RosterMap,
  potential: PotentialMap = {},
): Fieldability {
  const ready = (slot: Slot) =>
    slot.agent in owned && (potential[slot.agent] ?? 0) >= (slot.potential ?? 0)
  const picks = lineup.slots.map((slot) => {
    if (ready(slot)) return slot.agent
    const alt = slot.alternatives.find((a) => a.standing !== 'skip' && a.agent in owned)
    return alt?.agent ?? null
  })
  const open = lineup.slots.filter((_, i) => picks[i] === null)
  const missing = open.filter((s) => !(s.agent in owned)).map((s) => s.agent)
  const short = open
    .filter((s) => s.agent in owned)
    .map((s) => ({ agent: s.agent, level: s.potential ?? 0 }))
  const status: FieldStatus = open.length === 0 ? 'ready' : open.length === 1 ? 'one-away' : 'far'
  return { status, missing, potential: short, picks }
}

/** The guide's best lineup, whatever the reader owns. */
export const bestOverallLineup = (guide: Pick<TeamGuide, 'lineups'>): Lineup =>
  guide.lineups.find((l) => l.standing === 'best') ?? guide.lineups[0]!

/** The highest-ranked lineup the reader can field today, if any. */
export const bestFieldableLineup = (
  guide: Pick<TeamGuide, 'lineups'>,
  owned: RosterMap,
  potential: PotentialMap = {},
): Lineup | null =>
  guide.lineups.find((l) => fieldable(l, owned, potential).status === 'ready') ?? null

// --- Potential plan (ADR 0020) --------------------------------------------------

/**
 * Why a Potential step ranks where it does: it lets the reader field a lineup they can't yet, it
 * reaches level 1 (the reworked kit), or it only adds stats (levels 2–6).
 */
export type PotentialReason = 'team' | 'kit' | 'stats'

export interface PotentialStep {
  agent: string
  /** The Agent's Potential now, and the level this step reaches. */
  from: number
  to: number
  reason: PotentialReason
  /** For `team`: the lineups (better than any they field now) the reader can field after it. */
  unlocks: { guide: TeamGuide; lineup: Lineup }[]
  /** The reader already plays this Agent in a lineup they can field. */
  plays: boolean
}

const REASON_RANK: Record<PotentialReason, number> = { team: 0, kit: 1, stats: 2 }

/**
 * Where to spend Potential next, best first: one step for each Agent the reader has whose
 * Potential can still go up. A level that lets them field a lineup better than any they can field
 * now comes first, then level 1 (the
 * reworked kit), then stats-only levels; within each, Agents they already play in a lineup they
 * can field come first, then the given order. Ranks, never quantifies (ADR 0016).
 */
export function potentialPlan(
  agents: readonly Pick<Agent, 'id' | 'potential'>[],
  guides: readonly TeamGuide[],
  owned: RosterMap,
  potential: PotentialMap,
): PotentialStep[] {
  // A lineup counts as unlocked only if it ranks above the best one the reader fields today.
  const lineups = guides.flatMap((guide) => {
    const best = guide.lineups.findIndex((l) => fieldable(l, owned, potential).status === 'ready')
    const above = best === -1 ? guide.lineups : guide.lineups.slice(0, best)
    return above.map((lineup) => ({ guide, lineup }))
  })
  const now = guides.flatMap((guide) =>
    guide.lineups.map((lineup) => fieldable(lineup, owned, potential)),
  )
  const steps = agents.flatMap((agent): PotentialStep[] => {
    if (!agent.potential || !(agent.id in owned)) return []
    const from = potential[agent.id] ?? 0
    if (from >= POTENTIAL_MAX) return []
    const plays = now.some((f) => f.status === 'ready' && f.picks.includes(agent.id))
    // Better lineups that need more of this Agent's Potential and would be ready with it.
    const wanted = lineups.flatMap((entry) => {
      const need = entry.lineup.slots.find((s) => s.agent === agent.id)?.potential ?? 0
      if (need <= from) return []
      const after = fieldable(entry.lineup, owned, { ...potential, [agent.id]: need })
      return after.status === 'ready' ? [{ ...entry, need }] : []
    })
    if (wanted.length > 0) {
      const to = Math.min(...wanted.map((w) => w.need))
      const unlocks = wanted
        .filter((w) => w.need === to)
        .map(({ guide, lineup }) => ({ guide, lineup }))
      return [{ agent: agent.id, from, to, reason: 'team' as const, unlocks, plays }]
    }
    const reason: PotentialReason = from === 0 ? 'kit' : 'stats'
    return [{ agent: agent.id, from, to: from + 1, reason, unlocks: [], plays }]
  })
  // A stable sort: ties keep the given order.
  return steps.sort(
    (a, b) => REASON_RANK[a.reason] - REASON_RANK[b.reason] || Number(b.plays) - Number(a.plays),
  )
}

export interface AgentTeam {
  guide: TeamGuide
  lineup: Lineup
  /** True when the Agent is the guide's anchor. */
  asAnchor: boolean
}

/** Every lineup an Agent plays in (as a slot, not an alternative), anchor guides first. */
export function teamsForAgent(guides: readonly TeamGuide[], agentId: string): AgentTeam[] {
  const found = guides.flatMap((guide) =>
    guide.lineups
      .filter((lineup) => lineup.slots.some((s) => s.agent === agentId))
      .map((lineup) => ({ guide, lineup, asAnchor: guide.anchor === agentId })),
  )
  return [...found.filter((t) => t.asAnchor), ...found.filter((t) => !t.asAnchor)]
}

/**
 * Does a lineup meet a Bangboo's condition? Attribute variants count as their base attribute
 * (Honed Edge is Physical), as in the game.
 */
export function bangbooConditionMet(
  condition: BangbooCondition,
  agentIds: readonly string[],
  agentsById: ReadonlyMap<string, Pick<Agent, 'id' | 'attribute' | 'specialty' | 'faction'>>,
  attributesById: ReadonlyMap<string, Pick<Attribute, 'id' | 'base'>>,
): boolean {
  const matches = agentIds.filter((id) => {
    const agent = agentsById.get(id)
    if (!agent) return false
    switch (condition.kind) {
      case 'agent':
        return agent.id === condition.id
      case 'specialty':
        return agent.specialty === condition.id
      case 'faction':
        return agent.faction === condition.id
      case 'attribute':
        return (
          agent.attribute === condition.id ||
          attributesById.get(agent.attribute)?.base === condition.id
        )
    }
  })
  return matches.length >= condition.count
}
