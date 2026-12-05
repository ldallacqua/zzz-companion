import { describe, expect, it } from 'vitest'
import {
  COMBO_KEYS,
  compareVersions,
  LOCALES,
  PHASE_KINDS,
  ROTATION_LINE_MAX,
  rotationSteps,
  TERM_MAX,
  WHY_MAX,
  type LocalizedText,
  type Rotation,
  type TeamGuide,
} from '@zzz/core'
import {
  agentsById,
  attributesById,
  INPUT_ICONS,
  bangboo,
  bangbooById,
  buildsByAgent,
  GAME_VERSION,
  gameFactionsById,
  GUIDE_SITES,
  roles,
  rolesById,
  specialtiesById,
  teamGuides,
  TEAMS_REVIEWED_FOR,
  wEnginesById,
} from './index'

const unique = (ids: string[]) => new Set(ids).size === ids.length
const WIKI = /^https:\/\/static\.wikia\.nocookie\.net\//
const atMostOneBest = (items: { standing: string }[]) =>
  items.filter((i) => i.standing === 'best').length <= 1

/** Every Agent a guide's lineups field (slots and alternatives). */
const lineupAgents = (guide: TeamGuide) =>
  new Set(
    guide.lineups.flatMap((l) =>
      l.slots.flatMap((s) => [s.agent, ...s.alternatives.map((a) => a.agent)]),
    ),
  )

/** The one-line reasons, which must stay glanceable. */
const whys = (guide: TeamGuide): LocalizedText[] => [
  ...guide.lineups.flatMap((l) => [
    ...l.slots.flatMap((s) => [s.why, ...s.alternatives.map((a) => a.why)]),
    ...l.bangboo.map((b) => b.why),
    ...l.whyNot.map((w) => w.reason),
  ]),
  ...guide.wEngines.flatMap((w) => w.picks.flatMap((p) => (p.why ? [p.why] : []))),
]

/** Every localized string in a guide except suggested targets (game values may carry "%"). */
const texts = (value: unknown, key = ''): string[] => {
  if (key === 'targets') return []
  if (typeof value === 'string') return []
  if (Array.isArray(value)) return value.flatMap((v) => texts(v))
  if (value && typeof value === 'object') {
    const entries = Object.entries(value)
    if (LOCALES.every((l) => typeof (value as Record<string, unknown>)[l] === 'string'))
      return LOCALES.map((l) => (value as Record<string, string>)[l]!)
    return entries.flatMap(([k, v]) => texts(v, k))
  }
  return []
}

/**
 * The localized text a team page can show: everything but the maintainers' notes on sources and
 * where the guides disagree, which never render (ADR 0017).
 */
const shownTexts = (value: unknown, key = ''): string[] => {
  if (key === 'sources' || key === 'disagreement') return []
  if (typeof value === 'string') return []
  if (Array.isArray(value)) return value.flatMap((v) => shownTexts(v))
  if (value && typeof value === 'object') {
    if (LOCALES.every((l) => typeof (value as Record<string, unknown>)[l] === 'string'))
      return LOCALES.map((l) => (value as Record<string, string>)[l]!)
    return Object.entries(value).flatMap(([k, v]) => shownTexts(v, k))
  }
  return []
}

/** Source ids cited by the guide's items (every `sources` list of ids, at any depth). */
const cited = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.flatMap(cited)
  if (!value || typeof value !== 'object') return []
  return Object.entries(value).flatMap(([k, v]) =>
    k === 'sources' && Array.isArray(v) && v.every((x) => typeof x === 'string')
      ? (v as string[])
      : cited(v),
  )
}

describe('Bangboo and roles', () => {
  it('have unique ids and names in every locale', () => {
    expect(unique(bangboo.map((b) => b.id))).toBe(true)
    expect(unique(roles.map((r) => r.id))).toBe(true)
    for (const item of [...bangboo, ...roles])
      for (const locale of LOCALES) expect(item.name[locale].trim(), item.id).not.toBe('')
  })

  it('Bangboo icons come from the community wiki CDN (art is never committed)', () => {
    for (const b of bangboo) if (b.icon) expect(b.icon, b.id).toMatch(WIKI)
  })

  it('Bangboo conditions point at real traits or Agents', () => {
    const lookup = {
      agent: agentsById,
      attribute: attributesById,
      faction: gameFactionsById,
      specialty: specialtiesById,
    }
    for (const { id, condition } of bangboo)
      expect(lookup[condition.kind].has(condition.id), `${id}: ${condition.id}`).toBe(true)
  })

  it('every Bangboo is recommended by a guide (the catalogue holds only those)', () => {
    const used = new Set(
      teamGuides.flatMap((g) => g.lineups.flatMap((l) => l.bangboo.map((b) => b.id))),
    )
    for (const b of bangboo) expect(used.has(b.id), b.id).toBe(true)
  })
})

describe('team guides', () => {
  it('one guide per anchor; anchors are real Agents with a build', () => {
    expect(unique(teamGuides.map((g) => g.anchor))).toBe(true)
    for (const g of teamGuides) {
      expect(agentsById.has(g.anchor), g.anchor).toBe(true)
      expect(buildsByAgent.has(g.anchor), g.anchor).toBe(true)
    }
  })

  it('are dated to a released version, checked for TEAMS_REVIEWED_FOR at most', () => {
    expect(compareVersions(TEAMS_REVIEWED_FOR, GAME_VERSION)).toBeLessThanOrEqual(0)
    for (const g of teamGuides)
      expect(compareVersions(g.gameVersion, TEAMS_REVIEWED_FOR), g.anchor).toBeLessThanOrEqual(0)
  })

  it('lineups: unique ids, the anchor in every one, three different real Agents in real roles', () => {
    for (const g of teamGuides) {
      expect(unique(g.lineups.map((l) => l.id)), g.anchor).toBe(true)
      expect(
        g.lineups.some((l) => l.standing === 'best'),
        `${g.anchor} has a best lineup`,
      ).toBe(true)
      for (const l of g.lineups) {
        const ids = l.slots.map((s) => s.agent)
        const where = `${g.anchor}#${l.id}`
        expect(unique(ids), where).toBe(true)
        expect(ids, where).toContain(g.anchor)
        for (const s of l.slots) {
          expect(agentsById.has(s.agent), `${where}: ${s.agent}`).toBe(true)
          expect(rolesById.has(s.role), `${where}: ${s.role}`).toBe(true)
          for (const a of s.alternatives) {
            expect(agentsById.has(a.agent), `${where}: ${a.agent}`).toBe(true)
            expect(ids, `${where}: alternative ${a.agent} is already in the lineup`).not.toContain(
              a.agent,
            )
          }
        }
      }
    }
  })

  it('a spoiler Agent is only ever an anchor (their whole page stays classified), never a teammate', () => {
    for (const g of teamGuides)
      for (const a of lineupAgents(g))
        if (a !== g.anchor)
          expect(agentsById.get(a)?.spoiler ?? false, `${g.anchor}: ${a} is a spoiler Agent`).toBe(
            false,
          )
  })

  it('a Potential requirement is only on an Agent the Potential Archive sells levels for (ADR 0020)', () => {
    for (const g of teamGuides)
      for (const l of g.lineups)
        for (const s of l.slots)
          if (s.potential !== undefined)
            expect(agentsById.get(s.agent)?.potential, `${g.anchor}/${l.id}: ${s.agent}`).toBe(true)
  })

  it('order edges join Agents of the lineup; why-not never names one of them', () => {
    for (const g of teamGuides)
      for (const l of g.lineups) {
        const ids = l.slots.map((s) => s.agent)
        for (const e of l.order.edges) {
          expect(ids, `${g.anchor}#${l.id}`).toContain(e.from)
          expect(ids, `${g.anchor}#${l.id}`).toContain(e.to)
        }
        for (const w of l.whyNot)
          for (const a of w.agents) {
            expect(agentsById.has(a), `${g.anchor}#${l.id}: ${a}`).toBe(true)
            expect(ids, `${g.anchor}#${l.id}: why-not ${a}`).not.toContain(a)
          }
      }
  })

  it('Bangboo and the team’s gear notes refer to real items and to Agents the guide fields', () => {
    for (const g of teamGuides) {
      const fielded = lineupAgents(g)
      for (const l of g.lineups) {
        expect(unique(l.bangboo.map((b) => b.id)), `${g.anchor}#${l.id}`).toBe(true)
        for (const b of l.bangboo) expect(bangbooById.has(b.id), b.id).toBe(true)
      }
      for (const { agent, picks } of g.wEngines) {
        expect(fielded.has(agent), `${g.anchor}: W-Engines for ${agent}`).toBe(true)
        expect(unique(picks.map((p) => p.id)), `${g.anchor}: ${agent}`).toBe(true)
        for (const p of picks) {
          const engine = wEnginesById.get(p.id)
          expect(engine, p.id).toBeDefined()
          // Every recommended item has a summary in our words (gear-notes.ts).
          expect(engine?.summary, `${p.id} needs a gear note`).toBeDefined()
        }
      }
      for (const { agent } of g.discs)
        expect(fielded.has(agent), `${g.anchor}: ${agent}`).toBe(true)
      expect(unique(g.wEngines.map((w) => w.agent)), g.anchor).toBe(true)
    }
  })

  it('every standing list has at most one best', () => {
    for (const g of teamGuides) {
      expect(atMostOneBest(g.lineups), g.anchor).toBe(true)
      for (const l of g.lineups) {
        expect(atMostOneBest(l.bangboo), `${g.anchor}#${l.id} Bangboo`).toBe(true)
        for (const s of l.slots) expect(atMostOneBest(s.alternatives), s.agent).toBe(true)
      }
      for (const w of g.wEngines)
        expect(atMostOneBest(w.picks), `${g.anchor}: ${w.agent}`).toBe(true)
    }
  })

  it('cites only its own sources, each once', () => {
    for (const g of teamGuides) {
      const ids = g.sources.map((s) => s.id)
      expect(unique(ids), g.anchor).toBe(true)
      for (const id of cited(g)) expect(ids, `${g.anchor} cites ${id}`).toContain(id)
    }
  })

  it(`reasons stay one line (≤ ${WHY_MAX} characters in every locale)`, () => {
    for (const g of teamGuides)
      for (const why of whys(g))
        for (const locale of LOCALES)
          expect(why[locale].length, `${g.anchor}: ${why[locale]}`).toBeLessThanOrEqual(WHY_MAX)
  })

  it('ranks, never quantifies: no "%" outside suggested targets (ADR 0016)', () => {
    for (const g of teamGuides)
      for (const text of texts(g)) expect(text, g.anchor).not.toContain('%')
  })

  it('gives our own reasons: no guide site is named in what the page shows (ADR 0017)', () => {
    for (const g of teamGuides)
      for (const text of shownTexts(g))
        for (const site of GUIDE_SITES) expect(text, g.anchor).not.toContain(site.name)
  })

  it('a rotation is played by the lineup’s own Agents, its phases in fight order (ADR 0019)', () => {
    for (const g of teamGuides)
      for (const l of g.lineups) {
        if (!l.rotation) continue
        const here = new Set(l.slots.map((s) => s.agent))
        const who = [...l.rotation.summary, ...rotationSteps(l.rotation)].map((s) => s.agent)
        for (const agent of who) expect(here, `${g.anchor}#${l.id}: ${agent}`).toContain(agent)
        const kinds = l.rotation.phases.map((p) => PHASE_KINDS.indexOf(p.kind))
        expect(kinds, `${g.anchor}#${l.id}`).toEqual([...new Set(kinds)].sort((a, b) => a - b))
        expect(unique(l.rotation.phases.map((p) => p.id)), `${g.anchor}#${l.id}`).toBe(true)
      }
  })

  it(`rotation lines stay short (≤ ${ROTATION_LINE_MAX} characters; terms ≤ ${TERM_MAX})`, () => {
    const lines = (r: Rotation): LocalizedText[] => [
      ...r.before,
      ...r.summary.map((s) => s.text),
      ...r.phases.flatMap((p) => [
        ...(p.when ? [p.when] : []),
        ...p.tips,
        ...p.branches.map((b) => b.when),
      ]),
      ...rotationSteps(r).map((s) => s.text),
      ...r.mistakes,
    ]
    for (const g of teamGuides)
      for (const l of g.lineups) {
        if (!l.rotation) continue
        for (const line of lines(l.rotation))
          for (const locale of LOCALES)
            expect(line[locale].length, `${g.anchor}#${l.id}: ${line[locale]}`).toBeLessThanOrEqual(
              ROTATION_LINE_MAX,
            )
        for (const { means } of l.rotation.terms)
          for (const locale of LOCALES)
            expect(
              means[locale].length,
              `${g.anchor}#${l.id}: ${means[locale]}`,
            ).toBeLessThanOrEqual(TERM_MAX)
      }
  })

  it('rotation inputs use the game’s icons, hotlinked from the wiki (never committed)', () => {
    for (const [key, icons] of Object.entries(INPUT_ICONS)) {
      expect(COMBO_KEYS, key).toContain(key)
      for (const src of icons ?? []) expect(src, key).toMatch(WIKI)
    }
    // Every input the game has a button for gets its icon; the app draws only wait.
    const own = COMBO_KEYS.filter((key) => !INPUT_ICONS[key])
    expect(own).toEqual(['wait'])
    // Switch and Parry are the same button in the game (its Assist icon).
    expect(INPUT_ICONS.switch).toEqual(INPUT_ICONS.assist)
  })

  it('every researched lineup has a rotation', () => {
    for (const g of teamGuides)
      for (const l of g.lineups) expect(l.rotation, `${g.anchor}#${l.id}`).toBeDefined()
  })

  it('a team W-Engine note is about a W-Engine in that Agent’s build, or one to skip (ADR 0018)', () => {
    for (const g of teamGuides)
      for (const { agent, picks } of g.wEngines) {
        const inBuild = new Set(
          buildsByAgent.get(agent)?.variants.flatMap((v) => v.wEngines.map((w) => w.id)),
        )
        for (const p of picks)
          if (p.standing !== 'skip')
            expect(inBuild.has(p.id), `${g.anchor}: ${agent} ${p.id}`).toBe(true)
      }
  })
})
