import { describe, expect, it } from 'vitest'
import { cleanPotential } from './potential-store'

describe('cleanPotential', () => {
  it('keeps valid levels of Agents that have Potential, and drops level 0', () => {
    expect(cleanPotential({ 'ju-fufu': 1, jane: 6, ellen: 0 })).toEqual({ 'ju-fufu': 1, jane: 6 })
  })

  it('drops Agents without Potential, unknown ids and bad levels', () => {
    expect(
      cleanPotential({ miyabi: 2, nobody: 1, jane: 7, ellen: -1, lycaon: 1.5, grace: '2' }),
    ).toEqual({})
  })

  it('a corrupt copy becomes empty', () => {
    expect(cleanPotential(null)).toEqual({})
    expect(cleanPotential('jane')).toEqual({})
  })
})
