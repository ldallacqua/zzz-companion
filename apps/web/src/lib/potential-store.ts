'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import {
  mergePotential,
  POTENTIAL_MAX,
  potentialFrom,
  samePotential,
  type PotentialMap,
} from '@zzz/core'

export const POTENTIAL_STORAGE_KEY = 'zzz-potential'

interface PotentialState {
  /** Agent id → Potential level (ADR 0020). */
  levels: PotentialMap
  /** The account these levels belong to; null = a guest copy, on this device only. */
  owner: string | null
  /** Edits the account doesn't have yet. */
  dirty: boolean
  /** Bumped on every edit, so a save knows whether a newer edit is queued. */
  revision: number
  hydrated: boolean
  setPotential: (id: string, level: number) => void
  /** Takes the levels that now belong to `owner` (`dirty`: they still have to be saved). */
  adopt: (owner: string, levels: PotentialMap, dirty: boolean) => void
  /** A save that started at `revision` went through. */
  markSaved: (revision: number) => void
  /** Signed out: an account's levels leave the device. */
  reset: () => void
  /** The session ended with edits unsaved: keep them as guest levels for the next sign-in. */
  keepAsGuest: () => void
}

/**
 * The Potential level of each Agent that has it (ADR 0020). Apart from the roster: it doesn't
 * depend on owning the Agent (a level is permanent in the game), so removing an Agent from My
 * Agents keeps it. Synced with the signed-in account like the roster (`use-potential-sync.ts`).
 *
 * This store loads on every page: it must not import game data (Lighthouse). It keeps any
 * well-formed id; pages only read the levels of Agents that have Potential.
 */
export const usePotential = create<PotentialState>()(
  persist(
    (set) => ({
      levels: {},
      owner: null,
      dirty: false,
      revision: 0,
      hydrated: false,
      setPotential: (id, level) =>
        set((s) => {
          const next = { ...s.levels }
          if (level <= 0) delete next[id]
          else next[id] = Math.min(level, POTENTIAL_MAX)
          return { levels: potentialFrom(next), dirty: true, revision: s.revision + 1 }
        }),
      adopt: (owner, levels, dirty) => set({ owner, levels: potentialFrom(levels), dirty }),
      markSaved: (revision) => set((s) => (s.revision === revision ? { dirty: false } : s)),
      reset: () => set({ levels: {}, owner: null, dirty: false }),
      keepAsGuest: () => set({ owner: null }),
    }),
    {
      name: POTENTIAL_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ levels, owner, dirty }) => ({ levels, owner, dirty }),
      merge: (persisted, current) => {
        // Nothing stored yet: keep what's in memory. A corrupt copy keeps only valid levels.
        const stored = persisted as Partial<PotentialState> | undefined
        if (stored?.levels === undefined) return current
        return {
          ...current,
          levels: potentialFrom(stored.levels),
          owner: typeof stored.owner === 'string' ? stored.owner : null,
          dirty: stored.dirty === true,
        }
      },
      onRehydrateStorage: () => () => usePotential.setState({ hydrated: true }),
    },
  ),
)

/**
 * Signing in: which levels the account and this device should end up with.
 * - A guest copy is merged into the account's (higher level wins: levels never go down in game).
 * - This account's own copy with unsaved edits wins (edits made offline).
 * - Otherwise the account's copy wins (this device may be out of date).
 * `push`: the result differs from what the account has, so it has to be saved.
 */
export function reconcilePotential(
  device: { levels: PotentialMap; owner: string | null; dirty: boolean },
  account: PotentialMap,
  userId: string,
) {
  let next = account
  if (device.owner === null) next = mergePotential(device.levels, account)
  else if (device.owner === userId && device.dirty) next = device.levels
  return { next, push: !samePotential(next, account) }
}
