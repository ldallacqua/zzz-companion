import { describe, expect, it } from 'vitest'
import {
  mergePotential,
  mergeRosters,
  PotentialLevelsSchema,
  potentialFrom,
  rosterFromMap,
  rosterToMap,
  RosterSchema,
  ROSTER_MAX_ENTRIES,
  samePotential,
  sameRoster,
} from './roster'

describe('roster', () => {
  it('round-trips between list and map, sorted by id', () => {
    const map = { yanagi: 2, anby: 0, ellen: 6 }
    expect(rosterFromMap(map).map((e) => e.agentId)).toEqual(['anby', 'ellen', 'yanagi'])
    expect(rosterToMap(rosterFromMap(map))).toEqual(map)
  })

  it('merges as a union and keeps the higher Mindscape', () => {
    expect(mergeRosters({ anby: 1, ellen: 0 }, { ellen: 2, miyabi: 0 })).toEqual({
      anby: 1,
      ellen: 2,
      miyabi: 0,
    })
    expect(mergeRosters({}, {})).toEqual({})
  })

  it('compares rosters regardless of key order', () => {
    expect(sameRoster({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true)
    expect(sameRoster({ a: 1 }, { a: 2 })).toBe(false)
  })

  it('validates entries', () => {
    expect(RosterSchema.safeParse([{ agentId: 'anby', mindscape: 6 }]).success).toBe(true)
    expect(RosterSchema.safeParse([{ agentId: 'anby', mindscape: 7 }]).success).toBe(false)
    expect(RosterSchema.safeParse([{ agentId: 'anby', mindscape: 1.5 }]).success).toBe(false)
    expect(RosterSchema.safeParse([{ agentId: 'Not An Id', mindscape: 0 }]).success).toBe(false)
    expect(
      RosterSchema.safeParse([
        { agentId: 'anby', mindscape: 0 },
        { agentId: 'anby', mindscape: 1 },
      ]).success,
    ).toBe(false)
    const tooMany = Array.from({ length: ROSTER_MAX_ENTRIES + 1 }, (_, i) => ({
      agentId: `a-${i}`,
      mindscape: 0,
    }))
    expect(RosterSchema.safeParse(tooMany).success).toBe(false)
  })
})

describe('Potential (ADR 0020)', () => {
  it('merges two copies: union, the higher level wins, zeros dropped', () => {
    expect(mergePotential({ jane: 1, ellen: 0 }, { jane: 2, 'ju-fufu': 1 })).toEqual({
      jane: 2,
      'ju-fufu': 1,
    })
  })

  it('compares levels whatever the key order, ignoring zeros', () => {
    expect(samePotential({ jane: 1, ellen: 0, lycaon: 2 }, { lycaon: 2, jane: 1 })).toBe(true)
    expect(samePotential({ jane: 1 }, { jane: 2 })).toBe(false)
  })

  it('reads an untrusted copy entry by entry', () => {
    expect(potentialFrom({ jane: 2, ellen: 0, 'Not An Id': 1, lycaon: 7, grace: '2' })).toEqual({
      jane: 2,
    })
    expect(potentialFrom(null)).toEqual({})
    expect(potentialFrom([1])).toEqual({})
  })

  it('validates what the API takes', () => {
    expect(PotentialLevelsSchema.safeParse({ jane: 1, 'ju-fufu': 6 }).success).toBe(true)
    expect(PotentialLevelsSchema.safeParse({ jane: 0 }).success).toBe(false)
    expect(PotentialLevelsSchema.safeParse({ jane: 7 }).success).toBe(false)
    expect(PotentialLevelsSchema.safeParse({ 'Not An Id': 1 }).success).toBe(false)
    const tooMany = Object.fromEntries(Array.from({ length: 101 }, (_, i) => [`a${i}`, 1]))
    expect(PotentialLevelsSchema.safeParse(tooMany).success).toBe(false)
  })
})
