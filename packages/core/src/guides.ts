import { z } from 'zod'
import type { Agent, Attribute } from './game'
import { SkillKindSchema } from './game'
import type { RosterMap } from './roster'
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

/** How to get an Agent, W-Engine or Bangboo. Deadlines are dates (YYYY-MM-DD). */
export const ObtainSchema = z.discriminatedUnion('kind', [
  /** A limited banner running now, with its last day. */
  z.object({ kind: z.literal('limited-banner'), until: z.iso.date() }),
  /** Its limited banner isn't running: wait for a rerun. */
  z.object({ kind: z.literal('limited-rerun') }),
  z.object({ kind: z.literal('standard-banner') }),
  /** A regular A-Rank: drops on any banner. */
  z.object({ kind: z.literal('any-banner') }),
  z.object({ kind: z.literal('bangboo-banner') }),
  z.object({
    kind: z.literal('shop'),
    shop: z.enum(['box-galaxy', 'residual-signal', 'logistics-shop']),
  }),
  z.object({ kind: z.literal('collectible-exchange') }),
  z.object({ kind: z.literal('battle-pass'), tier: z.enum(['free', 'paid']) }),
  z.object({ kind: z.literal('free'), how: LocalizedTextSchema }),
])
export type Obtain = z.infer<typeof ObtainSchema>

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
  ...backed,
})
export type Slot = z.infer<typeof SlotSchema>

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
   * Team-specific W-Engine rankings. An Agent without one shows their build's list (the first
   * pick as best).
   */
  wEngines: z
    .array(
      z.object({
        agent: IdSchema,
        picks: z
          .array(
            z.object({
              id: IdSchema,
              phase: z.number().int().min(1).max(5).default(1),
              standing: StandingSchema,
              why: LocalizedTextSchema.optional(),
              obtain: z.array(ObtainSchema).default([]),
              ...backed,
            }),
          )
          .min(1),
      }),
    )
    .default([]),
  /** Drive Discs come from each Agent's build; this adds kit facts and suggested targets. */
  discs: z
    .array(
      z.object({
        agent: IdSchema,
        /** Suggested stat targets (game values or the guides' targets, labelled as suggestions). */
        targets: z.array(LocalizedTextSchema).default([]),
        /** When the sources disagree, in one line. */
        disagreement: LocalizedTextSchema.optional(),
      }),
    )
    .default([]),
  /** Skill order comes from each Agent's build; `coreFirst` puts the Core Skill ahead of it. */
  skills: z
    .array(
      z.object({
        agent: IdSchema,
        coreFirst: z.boolean().default(false),
        order: z.array(SkillKindSchema).length(5).optional(),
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
  /** Who the reader would play in each slot: the slot Agent, else their best owned alternative. */
  picks: (string | null)[]
}

/** Can the reader field this lineup? A slot counts if they own its Agent or an alternative. */
export function fieldable(lineup: Pick<Lineup, 'slots'>, owned: RosterMap): Fieldability {
  const picks = lineup.slots.map((slot) => {
    if (slot.agent in owned) return slot.agent
    const alt = slot.alternatives.find((a) => a.standing !== 'skip' && a.agent in owned)
    return alt?.agent ?? null
  })
  const missing = lineup.slots.filter((_, i) => picks[i] === null).map((s) => s.agent)
  const status: FieldStatus =
    missing.length === 0 ? 'ready' : missing.length === 1 ? 'one-away' : 'far'
  return { status, missing, picks }
}

/** The guide's best lineup, whatever the reader owns. */
export const bestOverallLineup = (guide: Pick<TeamGuide, 'lineups'>): Lineup =>
  guide.lineups.find((l) => l.standing === 'best') ?? guide.lineups[0]!

/** The highest-ranked lineup the reader can field today, if any. */
export const bestFieldableLineup = (
  guide: Pick<TeamGuide, 'lineups'>,
  owned: RosterMap,
): Lineup | null => guide.lineups.find((l) => fieldable(l, owned).status === 'ready') ?? null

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
