import { describe, expect, it } from 'vitest'
import {
  bangbooConditionMet,
  bestFieldableLineup,
  bestOverallLineup,
  fieldable,
  LineupSchema,
  potentialPlan,
  TeamGuideSchema,
  teamsForAgent,
  type TeamGuideInput,
} from './guides'

const t = (en: string) => ({ en, 'pt-BR': en })
const slot = (
  agent: string,
  alternatives: { agent: string; standing: 'alternative' | 'skip' }[] = [],
  potential?: number,
) => ({
  agent,
  role: 'support',
  why: t('why'),
  alternatives: alternatives.map((a) => ({ ...a, why: t('why') })),
  ...(potential === undefined ? {} : { potential }),
})
const lineup = (
  id: string,
  standing: 'best' | 'alternative' | 'free',
  agents: string[],
  alts: Record<string, { agent: string; standing: 'alternative' | 'skip' }[]> = {},
) => ({
  id,
  name: t(id),
  standing,
  slots: agents.map((a) => slot(a, alts[a])),
  order: { notes: [t('note')] },
  bangboo: [{ id: 'bb', standing: 'best' as const, why: t('why') }],
})
const guideInput = (anchor: string, lineups: ReturnType<typeof lineup>[]): TeamGuideInput => ({
  anchor,
  gameVersion: '3.4',
  checkedOn: '2026-12-03',
  lineups,
  sources: [
    {
      id: 'src',
      kind: 'primary',
      label: 'Guide',
      url: 'https://example.com',
      checkedOn: '2026-12-03',
    },
  ],
})

describe('team guides', () => {
  const guide = TeamGuideSchema.parse(
    guideInput('sun', [
      lineup('stun', 'best', ['robin', 'sun', 'roxy'], {
        roxy: [
          { agent: 'koleda', standing: 'alternative' },
          { agent: 'lucy', standing: 'skip' },
        ],
      }),
      lineup('nicole', 'alternative', ['robin', 'sun', 'nicole']),
    ]),
  )

  it('a lineup has exactly three slots', () => {
    expect(LineupSchema.safeParse(lineup('x', 'best', ['a', 'b'])).success).toBe(false)
  })

  it('fieldable counts owned Agents and owned alternatives, never skipped ones', () => {
    const [stun] = guide.lineups
    expect(fieldable(stun!, { robin: 0, sun: 0, roxy: 0 })).toEqual({
      status: 'ready',
      missing: [],
      potential: [],
      picks: ['robin', 'sun', 'roxy'],
    })
    expect(fieldable(stun!, { robin: 0, sun: 0, koleda: 2 }).picks).toEqual([
      'robin',
      'sun',
      'koleda',
    ])
    expect(fieldable(stun!, { robin: 0, sun: 0, lucy: 6 })).toMatchObject({
      status: 'one-away',
      missing: ['roxy'],
    })
    expect(fieldable(stun!, { sun: 0 }).status).toBe('far')
  })

  it('fieldable treats a slot Agent below the Potential the lineup needs as an open slot', () => {
    const needs = LineupSchema.parse({
      ...lineup('fufu', 'best', ['robin', 'sun', 'fufu']),
      slots: [slot('robin'), slot('sun'), slot('fufu', [], 1)],
    })
    const owned = { robin: 0, sun: 0, fufu: 0 }
    expect(fieldable(needs, owned)).toEqual({
      status: 'one-away',
      missing: [],
      potential: [{ agent: 'fufu', level: 1 }],
      picks: ['robin', 'sun', null],
    })
    expect(fieldable(needs, owned, { fufu: 1 }).status).toBe('ready')
    expect(fieldable(needs, owned, { fufu: 6 }).status).toBe('ready')
    // Not owned at all: missing, whatever the Potential says.
    expect(fieldable(needs, { robin: 0, sun: 0 }, { fufu: 1 })).toMatchObject({
      missing: ['fufu'],
      potential: [],
    })
    // An alternative still fills the slot.
    const withAlt = LineupSchema.parse({
      ...lineup('fufu', 'best', ['robin', 'sun', 'fufu']),
      slots: [
        slot('robin'),
        slot('sun'),
        slot('fufu', [{ agent: 'nicole', standing: 'alternative' }], 1),
      ],
    })
    expect(fieldable(withAlt, { ...owned, nicole: 0 }).picks[2]).toBe('nicole')
  })

  it('best overall is the first best lineup; best fieldable is the first one the reader can field', () => {
    expect(bestOverallLineup(guide).id).toBe('stun')
    expect(bestFieldableLineup(guide, { robin: 0, sun: 0, nicole: 6 })?.id).toBe('nicole')
    expect(bestFieldableLineup(guide, { robin: 0 })).toBeNull()
  })

  it('teamsForAgent lists anchor guides first and ignores alternatives', () => {
    const other = TeamGuideSchema.parse(
      guideInput('jane', [lineup('a', 'best', ['jane', 'robin', 'seth'])]),
    )
    const teams = teamsForAgent([other, guide], 'robin')
    expect(teams.map((x) => `${x.guide.anchor}#${x.lineup.id}`)).toEqual([
      'jane#a',
      'sun#stun',
      'sun#nicole',
    ])
    expect(teamsForAgent([guide], 'sun').every((x) => x.asAnchor)).toBe(true)
    expect(teamsForAgent([guide], 'koleda')).toEqual([])
  })

  it('Bangboo conditions count attribute variants as their base attribute', () => {
    const agents = new Map([
      ['jane', { id: 'jane', attribute: 'physical', specialty: 'anomaly', faction: 'cisrt' }],
      ['yidhari', { id: 'yidhari', attribute: 'honed-edge', specialty: 'rupture', faction: 'x' }],
      ['seth', { id: 'seth', attribute: 'electric', specialty: 'defense', faction: 'cisrt' }],
    ])
    const attributes = new Map([
      ['physical', { id: 'physical' }],
      ['electric', { id: 'electric' }],
      ['honed-edge', { id: 'honed-edge', base: 'physical' }],
    ])
    const met = (
      kind: 'attribute' | 'faction' | 'specialty' | 'agent',
      id: string,
      count: number,
      ids: string[],
    ) => bangbooConditionMet({ kind, id, count }, ids, agents, attributes)
    expect(met('attribute', 'physical', 2, ['jane', 'yidhari'])).toBe(true)
    expect(met('attribute', 'physical', 2, ['jane', 'seth'])).toBe(false)
    expect(met('faction', 'cisrt', 2, ['jane', 'seth'])).toBe(true)
    expect(met('specialty', 'anomaly', 1, ['seth'])).toBe(false)
    expect(met('agent', 'seth', 1, ['jane', 'seth'])).toBe(true)
  })

  it('potentialPlan: a level that unlocks a lineup, then level 1 (new kit), then stats only', () => {
    const plan = TeamGuideSchema.parse(
      guideInput('sun', [
        {
          ...lineup('fufu', 'best', ['robin', 'sun', 'fufu']),
          slots: [slot('robin'), slot('sun'), slot('fufu', [], 1)],
        },
        lineup('jane', 'alternative', ['jane', 'seth', 'sun']),
      ]),
    )
    const agents = [
      { id: 'koleda', potential: true },
      { id: 'jane', potential: true },
      { id: 'fufu', potential: true },
      { id: 'seth', potential: false },
    ]
    const owned = { robin: 0, sun: 0, fufu: 0, jane: 0, seth: 0, koleda: 0 }
    const steps = potentialPlan(agents, [plan], owned, {})
    expect(steps.map((s) => [s.agent, s.from, s.to, s.reason])).toEqual([
      ['fufu', 0, 1, 'team'],
      // Jane plays in a lineup the reader can field, so her kit comes before Koleda's.
      ['jane', 0, 1, 'kit'],
      ['koleda', 0, 1, 'kit'],
    ])
    expect(steps[0]!.unlocks.map((u) => u.lineup.id)).toEqual(['fufu'])

    const later = potentialPlan(agents, [plan], owned, { fufu: 1, jane: 1, koleda: 6 })
    expect(later.map((s) => [s.agent, s.to, s.reason])).toEqual([
      ['jane', 2, 'stats'],
      ['fufu', 2, 'stats'],
    ])
    // Agents the reader doesn't have get no step.
    expect(potentialPlan(agents, [plan], { robin: 0 }, {})).toEqual([])

    // A lineup below one the reader already fields isn't an unlock: Ju Fufu's level is a kit step.
    const worse = TeamGuideSchema.parse(
      guideInput('sun', [
        lineup('jane', 'best', ['jane', 'seth', 'sun']),
        {
          ...lineup('fufu', 'alternative', ['robin', 'sun', 'fufu']),
          slots: [slot('robin'), slot('sun'), slot('fufu', [], 1)],
        },
      ]),
    )
    expect(potentialPlan(agents, [worse], owned, {})[0]).toMatchObject({
      agent: 'jane',
      reason: 'kit',
    })
    expect(potentialPlan(agents, [worse], owned, {}).find((s) => s.agent === 'fufu')?.reason).toBe(
      'kit',
    )
  })
})
