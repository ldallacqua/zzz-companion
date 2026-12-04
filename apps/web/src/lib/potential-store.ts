'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { IdSchema, POTENTIAL_MAX, PotentialSchema, type PotentialMap } from '@zzz/core'

export const POTENTIAL_STORAGE_KEY = 'zzz-potential'

interface PotentialState {
  /** Agent id → Potential level, on this device (not synced to accounts yet, ADR 0020). */
  levels: PotentialMap
  hydrated: boolean
  setPotential: (id: string, level: number) => void
}

/** Ids the store keeps at most (13 Agents have Potential); guards against a corrupt copy. */
const MAX_AGENTS = 100

/**
 * Keeps valid ids at a level above 0 (0 is the same as absent). It doesn't check which Agents
 * have Potential: this store loads on every page, and the game data must not (Lighthouse). Pages
 * only ever read the levels of Agents that have it.
 */
export function cleanPotential(input: unknown): PotentialMap {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return {}
  const out: PotentialMap = {}
  for (const [id, level] of Object.entries(input).slice(0, MAX_AGENTS)) {
    if (!IdSchema.safeParse(id).success) continue
    const parsed = PotentialSchema.safeParse(level)
    if (parsed.success && parsed.data > 0) out[id] = parsed.data
  }
  return out
}

/**
 * The Potential level of each Agent that has it (ADR 0020). Apart from the roster: it doesn't
 * depend on owning the Agent (a level is permanent in the game), so removing an Agent from My
 * Agents keeps it.
 */
export const usePotential = create<PotentialState>()(
  persist(
    (set) => ({
      levels: {},
      hydrated: false,
      setPotential: (id, level) =>
        set((s) => {
          const next = { ...s.levels }
          if (level <= 0) delete next[id]
          else next[id] = Math.min(level, POTENTIAL_MAX)
          return { levels: cleanPotential(next) }
        }),
    }),
    {
      name: POTENTIAL_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: ({ levels }) => ({ levels }),
      merge: (persisted, current) => {
        // Nothing stored yet: keep what's in memory. A corrupt copy keeps only valid levels.
        const levels = (persisted as Partial<PotentialState> | undefined)?.levels
        if (levels === undefined) return current
        return { ...current, levels: cleanPotential(levels) }
      },
      onRehydrateStorage: () => () => usePotential.setState({ hydrated: true }),
    },
  ),
)
