import { describe, expect, it } from 'vitest'
import {
  bangbooConditionMet,
  bestFieldableLineup,
  bestOverallLineup,
  fieldable,
  LineupSchema,
  TeamGuideSchema,
  teamsForAgent,
  type TeamGuideInput,
} from './guides'

const t = (en: string) => ({ en, 'pt-BR': en })
const slot = (
  agent: string,
  alternatives: { agent: string; standing: 'alternative' | 'skip' }[] = [],
) => ({
  agent,
  role: 'support',
  why: t('why'),
  alternatives: alternatives.map((a) => ({ ...a, why: t('why') })),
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
})
