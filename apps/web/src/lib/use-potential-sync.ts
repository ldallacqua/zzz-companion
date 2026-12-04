'use client'

import { useEffect, useRef, useState } from 'react'
import { api } from './api'
import { useAccount } from './account-store'
import { reconcilePotential, usePotential } from './potential-store'

const SAVE_DELAY_MS = 700

/**
 * Keeps the Potential levels on this device and the signed-in account in step (ADR 0020), the
 * way the roster sync does (ADR 0011):
 *
 * - Signed out: the levels are a guest copy, kept only in this browser.
 * - Signing in: the account's levels are fetched; a guest copy is merged into them (higher level
 *   wins) and saved. Edits made while signed in but offline are pushed on the next sign-in.
 * - Signed in: every edit is saved (debounced) with a whole-map PUT.
 * - Signed out: an account's levels leave the device; unsaved ones stay as a guest copy.
 *
 * Failures are silent, like the progress sync: the levels stay on this device and the next edit
 * or sign-in tries again. Session expiry is handled by the roster sync, which runs next to it.
 */
export function usePotentialSync() {
  const accountReady = useAccount((s) => s.hydrated)
  const potentialReady = usePotential((s) => s.hydrated)
  const ready = accountReady && potentialReady
  const enabled = useAccount((s) => s.enabled)
  const token = useAccount((s) => s.token)
  const userId = useAccount((s) => s.user?.id ?? null)
  const revision = usePotential((s) => s.revision)
  /** The account whose levels have been loaded (and merged) on this device. */
  const loadedFor = useRef<string | null>(null)
  /** Bumped when a load finishes, so an edit made while it ran is saved right after. */
  const [loads, setLoads] = useState(0)

  // Load + merge whenever the signed-in account changes.
  useEffect(() => {
    loadedFor.current = null
    if (!ready) return
    const store = usePotential.getState()
    if (!enabled || !token || !userId) {
      if (store.owner !== null) {
        if (store.dirty) store.keepAsGuest()
        else store.reset()
      }
      return
    }
    const controller = new AbortController()
    const { signal } = controller
    ;(async () => {
      try {
        const account = await api.getPotential(token, signal)
        const { next, push } = reconcilePotential(usePotential.getState(), account, userId)
        const startedAt = usePotential.getState().revision
        usePotential.getState().adopt(userId, next, push)
        if (push) await api.putPotential(token, next, signal)
        usePotential.getState().markSaved(startedAt)
        loadedFor.current = userId
        setLoads((n) => n + 1)
      } catch {
        // Offline, API unreachable or not updated yet: the levels stay on this device.
      }
    })()
    return () => controller.abort()
  }, [ready, enabled, token, userId])

  // Save edits made while signed in.
  useEffect(() => {
    if (!token || !userId || loadedFor.current !== userId || !usePotential.getState().dirty) return
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      const { levels, revision: startedAt } = usePotential.getState()
      try {
        await api.putPotential(token, levels, controller.signal)
        // A newer edit is already queued: its own save marks the levels as saved.
        usePotential.getState().markSaved(startedAt)
      } catch {
        // Kept on this device (still dirty); the next edit or sign-in sends it again.
      }
    }, SAVE_DELAY_MS)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [token, userId, revision, loads])
}
