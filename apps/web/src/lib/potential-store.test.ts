import { beforeEach, describe, expect, it } from 'vitest'
import { reconcilePotential, usePotential } from './potential-store'

const guest = (levels: Record<string, number>) => ({ levels, owner: null, dirty: true })

describe('reconcilePotential', () => {
  it('merges a guest copy into the account, the higher level winning', () => {
    expect(reconcilePotential(guest({ jane: 1, 'ju-fufu': 2 }), { jane: 3 }, 'u1')).toEqual({
      next: { jane: 3, 'ju-fufu': 2 },
      push: true,
    })
  })

  it('takes the account as it is when the guest copy adds nothing', () => {
    expect(reconcilePotential(guest({ jane: 1 }), { jane: 2 }, 'u1')).toEqual({
      next: { jane: 2 },
      push: false,
    })
  })

  it("keeps this account's unsaved edits", () => {
    const device = { levels: { jane: 1 }, owner: 'u1', dirty: true }
    expect(reconcilePotential(device, { jane: 2, ellen: 1 }, 'u1')).toEqual({
      next: { jane: 1 },
      push: true,
    })
  })

  it("takes the account's copy over a saved or someone else's one", () => {
    const saved = { levels: { jane: 1 }, owner: 'u1', dirty: false }
    expect(reconcilePotential(saved, { jane: 2 }, 'u1')).toEqual({ next: { jane: 2 }, push: false })
    const other = { levels: { jane: 6 }, owner: 'u2', dirty: true }
    expect(reconcilePotential(other, {}, 'u1')).toEqual({ next: {}, push: false })
  })
})

describe('usePotential', () => {
  beforeEach(() =>
    usePotential.setState({ levels: {}, owner: null, dirty: false, revision: 0, hydrated: true }),
  )

  it('an edit is dirty until the save that started after it lands', () => {
    usePotential.getState().setPotential('jane', 2)
    usePotential.getState().setPotential('ju-fufu', 9)
    expect(usePotential.getState()).toMatchObject({
      levels: { jane: 2, 'ju-fufu': 6 },
      dirty: true,
      revision: 2,
    })
    usePotential.getState().markSaved(1)
    expect(usePotential.getState().dirty).toBe(true)
    usePotential.getState().markSaved(2)
    expect(usePotential.getState().dirty).toBe(false)
  })

  it('level 0 removes the entry', () => {
    usePotential.getState().setPotential('jane', 2)
    usePotential.getState().setPotential('jane', 0)
    expect(usePotential.getState().levels).toEqual({})
  })

  it('signing out drops an account copy, or keeps unsaved edits as a guest copy', () => {
    usePotential.getState().adopt('u1', { jane: 1 }, false)
    usePotential.getState().reset()
    expect(usePotential.getState()).toMatchObject({ levels: {}, owner: null })
    usePotential.getState().adopt('u1', { jane: 1 }, true)
    usePotential.getState().keepAsGuest()
    expect(usePotential.getState()).toMatchObject({ levels: { jane: 1 }, owner: null })
  })

  it('reads a corrupt stored copy entry by entry', async () => {
    localStorage.setItem(
      'zzz-potential',
      JSON.stringify({
        state: { levels: { jane: 2, 'Bad Id': 1, ellen: 9 }, owner: 5 },
        version: 1,
      }),
    )
    await usePotential.persist.rehydrate()
    expect(usePotential.getState()).toMatchObject({
      levels: { jane: 2 },
      owner: null,
      dirty: false,
    })
  })
})
