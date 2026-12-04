'use client'

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type MouseEvent,
} from 'react'
import { motion } from 'motion/react'
import { useLocale, useTranslations } from 'next-intl'
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Check,
  Gamepad2,
  Route,
  Swords,
  TriangleAlert,
  Users,
} from 'lucide-react'
import { Badge, cn, ease, GlitchText, Reveal, riseInSolid, Segmented } from '@zzz/ui'
import {
  agentShortName,
  bestFieldableLineup,
  bestOverallLineup,
  compareVersions,
  fieldable,
  fieldGaps,
  type Agent,
  type Lineup,
  type Locale,
  type TeamGuide,
} from '@zzz/core'
import { agentsById, GAME_VERSION } from '@zzz/game/agents'
import { wEnginesById } from '@zzz/game/gear'
import { teamGuidesByAnchor } from '@zzz/game/teams'
import { Link } from '@/i18n/navigation'
import { isHidden } from '@/lib/agent-filters'
import { isClassifiedWEngine } from '@/lib/build-labels'
import { useDocumentTitle } from '@/lib/use-document-title'
import { useRoster } from '@/lib/roster-store'
import { agentColor, HiddenAgentTile } from './agent-tile'
import { BackLink, Kicker, Section } from './build-view'
import { ComingSoonPanel } from './coming-soon-panel'
import { GameIcon } from './game-icon'
import { StandingBadge } from './standing-badge'
import {
  FieldBadge,
  FieldGaps,
  isClassifiedAgent,
  LineupIcon,
  useAgentName,
  useRosterView,
  type RosterView,
} from './team-card'
import { TeamBangboo } from './team-bangboo'
import { TeamRotation } from './team-rotation'
import { InferenceNote, TeamLineup } from './team-lineup'

/** The page's sections, in order (their ids are in-page anchors). */
type SectionKey = 'team' | 'order' | 'rotation' | 'builds' | 'bangboo' | 'improve'
/** The section index lists only sections with content, not the "coming soon" ones. */
const INDEXED: SectionKey[] = ['team', 'order', 'rotation', 'builds', 'bangboo']
const sectionId = (key: SectionKey) => `s-${key}`

/**
 * The URL hash, as a store: the lineup lives there so each lineup has a shareable link. A link can
 * add a section after a slash (`#nicole/rotation`, from a build page): the page opens that lineup,
 * jumps to the section, then keeps only the lineup in the hash.
 */
const subscribeHash = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}
const readHash = () => decodeURIComponent(window.location.hash.slice(1))
/** Puts a lineup in the hash (none for the guide's first lineup) without adding a history entry. */
const writeLineup = (guide: TeamGuide, id: string) => {
  const url = id === guide.lineups[0]!.id ? window.location.pathname : `#${id}`
  window.history.replaceState(window.history.state, '', url)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

/** A day (YYYY-MM-DD) in the reader's calendar ("Dec 3, 2026"). */
const formatDay = (date: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(`${date}T12:00:00`))

/**
 * A main DPS's team page (docs/features/teams.md): the answer first (best lineup, and the best one
 * the reader can field), then the team, its order, how it plays (ADR 0019), what it changes in each build (the gear itself
 * is on the build pages, ADR 0018) and its Bangboo for the chosen lineup. Game data,
 * not story; a spoiler anchor stays "Classified" until the reader shows or owns them.
 */
export function TeamView({ anchorId }: { anchorId: string }) {
  const agent = agentsById.get(anchorId)
  const guide = teamGuidesByAnchor.get(anchorId)
  const rosterReady = useRoster((s) => s.hydrated)
  const owned = useRoster((s) => s.owned)
  const revealed = useRoster((s) => s.revealed)
  const reveal = useRoster((s) => s.reveal)
  const [revealedHere, setRevealedHere] = useState(false)
  if (!agent || !guide) return null

  const classified = agent.spoiler && (!rosterReady || isHidden(agent, owned, revealed))
  return (
    <div className="pt-6 pb-16">
      {classified ? (
        <ClassifiedTeam
          pending={!rosterReady}
          onReveal={() => {
            setRevealedHere(true)
            reveal(agent.id)
          }}
        />
      ) : (
        <OpenTeam agent={agent} guide={guide} focusTitle={revealedHere} />
      )}
    </div>
  )
}

function OpenTeam({
  agent,
  guide,
  focusTitle,
}: {
  agent: Agent
  guide: TeamGuide
  focusTitle?: boolean
}) {
  const t = useTranslations('teams')
  const tf = useTranslations('features')
  const locale = useLocale() as Locale
  const short = agentShortName(agent)[locale]
  const titleRef = useRef<HTMLHeadingElement>(null)

  const roster = useRosterView()

  useEffect(() => {
    if (focusTitle) titleRef.current?.focus()
  }, [focusTitle])
  useDocumentTitle(`${t('docTitle', { name: short })} · ZZZ Companion`)

  const hash = useSyncExternalStore(subscribeHash, readHash, () => '')
  const [lineupId, section] = hash.split('/')
  const lineup = guide.lineups.find((l) => l.id === lineupId) ?? guide.lineups[0]!
  const selectLineup = (id: string) => writeLineup(guide, id)
  // A section in the link: jump there once this lineup is on screen, then drop it from the hash,
  // so the address stays the lineup's own link.
  useEffect(() => {
    if (!section) return
    const key = INDEXED.find((k) => k === section)
    const frame = requestAnimationFrame(() => {
      if (key) jumpTo(sectionId(key))
      writeLineup(guide, lineup.id)
    })
    return () => cancelAnimationFrame(frame)
  }, [section, lineup.id, guide])
  const stale = compareVersions(guide.gameVersion, GAME_VERSION) < 0

  return (
    <div style={{ '--agent': agentColor(agent) } as CSSProperties}>
      <BackLink href={`/teams#team-${agent.id}`} label={t('back')} />
      <header className="mt-4">
        <Kicker>{t('pageKicker')}</Kicker>
        <motion.h1
          ref={titleRef}
          tabIndex={-1}
          initial={{ y: 30, skewX: -8 }}
          animate={{ y: 0, skewX: 0 }}
          transition={{ duration: 0.7, ease: ease.outExpo }}
          className="mt-2 display text-[clamp(2.75rem,10vw,5.5rem)] focus:outline-none"
        >
          <GlitchText text={agent.name[locale]} />
        </motion.h1>
        <p
          className="mt-2 font-mono text-[0.64rem] tracking-[0.12em] text-muted uppercase"
          data-testid="trust"
        >
          {t('checked', {
            date: formatDay(guide.checkedOn, locale),
            version: guide.gameVersion,
          })}
        </p>
        {stale && (
          <p className="mt-3 gap-2 text-sm flex items-start text-muted">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
            {t('stale', { version: guide.gameVersion, current: GAME_VERSION })}
          </p>
        )}
      </header>

      <AnswerCards guide={guide} roster={roster} current={lineup.id} onSelect={selectLineup} />

      {guide.lineups.length > 1 && (
        <Segmented<string>
          label={t('lineupLabel', { name: short })}
          layoutId={`team-lineup-${agent.id}`}
          className="mt-6 sm:w-auto sm:inline-flex flex w-full"
          value={lineup.id}
          onValueChange={selectLineup}
          options={guide.lineups.map((l) => ({ value: l.id, label: l.name[locale] }))}
        />
      )}

      <SectionIndex />

      <div className="mt-10">
        <Section
          first
          id={sectionId('team')}
          title={t('team')}
          icon={Users}
          lede={t('teamLede')}
          testId="team"
        >
          <LineupLabel lineup={lineup} roster={roster} />
          <TeamLineup lineup={lineup} roster={roster} />
        </Section>

        <Section
          id={sectionId('order')}
          title={t('order')}
          icon={Route}
          lede={t('orderLede')}
          testId="order"
        >
          <TeamOrder lineup={lineup} roster={roster} />
        </Section>

        <Section
          id={sectionId('rotation')}
          title={t('rotation')}
          icon={Gamepad2}
          lede={t('rotationLede')}
          testId="team-rotation"
          reveal={false}
        >
          <LineupLabel lineup={lineup} />
          <TeamRotation lineup={lineup} roster={roster} />
        </Section>

        <Section
          id={sectionId('builds')}
          title={t('builds')}
          icon={Swords}
          lede={t('buildsLede')}
          testId="team-builds"
        >
          <TeamBuilds guide={guide} lineup={lineup} roster={roster} />
        </Section>

        <Section
          id={sectionId('bangboo')}
          title={t('bangboo')}
          icon={Bot}
          lede={t('bangbooLede')}
          testId="team-bangboo"
        >
          <TeamBangboo lineup={lineup} />
        </Section>

        <Reveal variants={riseInSolid}>
          <ComingSoonPanel id={sectionId('improve')} title={t('improve')} badge={tf('soonBadge')}>
            {t('improveBody')}
          </ComingSoonPanel>
        </Reveal>
      </div>
    </div>
  )
}

/**
 * The answer first: the guide's best lineup, and the best one the reader can field today (or the
 * nearest one and who it still needs). Each card switches the page to its lineup.
 */
function AnswerCards({
  guide,
  roster,
  current,
  onSelect,
}: {
  guide: TeamGuide
  roster: RosterView | null
  current: string
  onSelect: (id: string) => void
}) {
  const t = useTranslations('teams')
  const best = bestOverallLineup(guide)
  const hasRoster = roster !== null && Object.keys(roster.owned).length > 0
  const yours = hasRoster ? bestFieldableLineup(guide, roster.owned, roster.potential) : null
  // Nobody fieldable: the lineup with the fewest gaps (Agents or Potential; ties keep the order).
  const gaps = (l: Lineup) => fieldGaps(fieldable(l, roster!.owned, roster!.potential))
  const nearest =
    hasRoster && !yours ? guide.lineups.reduce((a, b) => (gaps(b) < gaps(a) ? b : a)) : null

  return (
    <div className="mt-6 gap-3 md:grid-cols-2 grid" data-testid="answer">
      <AnswerCard
        title={t('bestOverall')}
        lineup={best}
        roster={roster}
        current={current === best.id}
        onSelect={onSelect}
        testId="answer-best"
      />
      {!hasRoster ? (
        // In the HTML from the start (it's often the largest text: LCP). Readers with a saved
        // roster never see it: it stays invisible until their own answer replaces it.
        <div
          className={cn(
            'gap-3 p-4 flex flex-col justify-center border border-dashed border-border-strong',
            !roster && 'in-data-[roster=set]:invisible',
          )}
          data-testid="answer-hint"
        >
          <p className="font-mono text-[0.64rem] tracking-[0.18em] text-muted uppercase">
            {t('yourBest')}
          </p>
          <p className="text-sm text-muted">{t('hint')}</p>
          <Link
            href="/agents"
            className="min-h-10 gap-1.5 text-xs font-semibold inline-flex items-center self-start font-mono tracking-[0.14em] text-primary uppercase focus-inset hover:text-foreground"
          >
            {t('hintCta')}
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      ) : yours ? (
        <AnswerCard
          title={t('yourBest')}
          lineup={yours}
          roster={roster}
          current={current === yours.id}
          onSelect={onSelect}
          note={t('readyLine')}
          testId="answer-yours"
        />
      ) : (
        <AnswerCard
          title={t('yourBest')}
          lineup={nearest!}
          roster={roster}
          current={current === nearest!.id}
          onSelect={onSelect}
          note={t('noneReady')}
          testId="answer-yours"
        />
      )}
    </div>
  )
}

function AnswerCard({
  title,
  lineup,
  roster,
  current,
  onSelect,
  note,
  testId,
}: {
  title: string
  lineup: Lineup
  roster: RosterView | null
  current: boolean
  onSelect: (id: string) => void
  note?: string
  testId: string
}) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  const nameOf = useAgentName(roster)
  const hasRoster = roster !== null && Object.keys(roster.owned).length > 0
  const field = hasRoster ? fieldable(lineup, roster.owned, roster.potential) : null
  return (
    <div
      className={cn('p-px chamfer-sm', current ? 'bg-(--agent)' : 'bg-border')}
      data-testid={testId}
    >
      <div className="gap-3 p-4 flex h-full flex-col bg-surface chamfer-sm">
        <div className="gap-2 flex flex-wrap items-center justify-between">
          <p className="font-mono text-[0.64rem] tracking-[0.18em] text-muted uppercase">{title}</p>
          <div className="gap-1.5 flex">
            <StandingBadge standing={lineup.standing} />
            {field && <FieldBadge field={field} />}
          </div>
        </div>
        <p className="text-2xl display leading-none">{lineup.name[locale]}</p>
        <div
          className="gap-2 flex"
          role="group"
          aria-label={lineup.slots.map((s, i) => nameOf(field?.picks[i] ?? s.agent)).join(' · ')}
        >
          {lineup.slots.map((s, i) => (
            <LineupIcon
              key={s.agent}
              agentId={field?.picks[i] ?? s.agent}
              roster={roster}
              dim={field !== null && field.picks[i] === null}
            />
          ))}
        </div>
        {field && <FieldGaps field={field} roster={roster} />}
        {note && <p className="text-sm text-muted">{note}</p>}
        {current ? (
          <p className="min-h-10 gap-1.5 text-xs font-semibold mt-auto flex items-center font-mono tracking-[0.14em] text-muted uppercase">
            <Check className="size-3.5" aria-hidden />
            {t('shownBelow')}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => {
              onSelect(lineup.id)
              // This button is replaced by "Shown below": move focus to the lineup it opened.
              requestAnimationFrame(() => jumpTo(sectionId('team')))
            }}
            aria-label={t('showLineupSr', { name: lineup.name[locale] })}
            className="min-h-10 gap-1.5 px-3 text-xs font-semibold mt-auto inline-flex cursor-pointer items-center self-start bg-surface-3 font-mono tracking-[0.14em] text-primary uppercase focus-inset transition-colors chamfer-sm hover:text-foreground"
          >
            <ArrowDown className="size-3.5" aria-hidden />
            {t('showLineup')}
          </button>
        )}
      </div>
    </div>
  )
}

/**
 * Scrolls to a section and moves focus to its heading, without touching the hash (it holds the
 * lineup). Smooth only when the reader's motion setting allows it.
 */
function jumpTo(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  const still =
    document.documentElement.dataset.motion === 'off' ||
    document.documentElement.dataset.motion === 'reduced' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' })
  const heading = target.querySelector<HTMLElement>('h2')
  if (heading) {
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
  }
}

/** Chips that jump to each section without touching the hash (it holds the lineup). */
function SectionIndex() {
  const t = useTranslations('teams')
  const jump = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!document.getElementById(id)) return
    event.preventDefault()
    jumpTo(id)
  }
  return (
    <nav aria-label={t('sectionsLabel')} className="mt-6">
      {/* One row that scrolls sideways on phones (it would wrap to five rows), wrapping above. */}
      <ul className="-mx-4 gap-2 px-4 pb-1 sm:mx-0 sm:px-0 sm:flex-wrap flex overflow-x-auto">
        {INDEXED.map((key) => (
          <li key={key} className="shrink-0">
            <a
              href={`#${sectionId(key)}`}
              onClick={(e) => jump(e, sectionId(key))}
              className="min-h-10 px-3 text-xs font-semibold inline-flex items-center bg-surface-2 font-mono tracking-[0.12em] whitespace-nowrap text-muted uppercase focus-inset transition-colors chamfer-sm hover:text-foreground"
            >
              {t(key)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** The Agents a gear section covers: the lineup's, minus any the reader hasn't met. */
const openSlots = (lineup: Lineup, roster: RosterView | null) =>
  lineup.slots.filter((s) => !isClassifiedAgent(s.agent, roster))

function AgentHeading({ agentId, roster }: { agentId: string; roster: RosterView | null }) {
  const nameOf = useAgentName(roster)
  return (
    <h3 className="gap-2.5 text-xl flex items-center display">
      <LineupIcon agentId={agentId} roster={roster} size="sm" />
      {nameOf(agentId)}
    </h3>
  )
}

/**
 * Which lineup a section is about ("Alternative · With Nicole"). The rotation repeats it: a reader
 * who lands there from a build page, or scrolls down after switching, is far from the switch.
 */
/**
 * The lineup on show, by name and standing. In The Team section it also says whether the reader
 * can field it and what's missing (Agents or Potential), since the answer cards may name others.
 */
function LineupLabel({ lineup, roster }: { lineup: Lineup; roster?: RosterView | null }) {
  const locale = useLocale() as Locale
  const field =
    roster && Object.keys(roster.owned).length > 0
      ? fieldable(lineup, roster.owned, roster.potential)
      : null
  return (
    <div className="mb-4 space-y-2" data-testid="lineup-label">
      <p className="gap-2 flex flex-wrap items-center">
        <StandingBadge standing={lineup.standing} />
        {field && <FieldBadge field={field} />}
        <span className="font-semibold">{lineup.name[locale]}</span>
      </p>
      {field && <FieldGaps field={field} roster={roster ?? null} />}
    </div>
  )
}

function TeamOrder({ lineup, roster }: { lineup: Lineup; roster: RosterView | null }) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  const nameOf = useAgentName(roster)
  return (
    <div>
      <ol className="gap-x-2 gap-y-3 flex flex-wrap items-center" data-testid="order-chain">
        {lineup.slots.map((s, i) => (
          <li key={s.agent} className="gap-2 flex items-center">
            <span
              aria-hidden
              className="w-6 text-3xl text-center display text-outline text-(--agent)"
            >
              {i + 1}
            </span>
            <LineupIcon agentId={s.agent} roster={roster} size="sm" />
            <span className="font-semibold">{nameOf(s.agent)}</span>
            {i === 0 && (
              <Badge variant="outline" className="px-1.5 text-[0.62rem]">
                {t('onField')}
              </Badge>
            )}
            {i < lineup.slots.length - 1 && (
              <ArrowRight className="mx-1 size-4 text-subtle" aria-hidden />
            )}
          </li>
        ))}
      </ol>
      {lineup.order.edges.length > 0 && (
        <ul className="mt-4 space-y-1 text-sm" data-testid="order-edges">
          {lineup.order.edges.map((e) => (
            <li key={`${e.from}-${e.to}-${e.kind}`} className="font-semibold">
              {t('edgeLine', { from: nameOf(e.from), to: nameOf(e.to), kind: t(`edge.${e.kind}`) })}
            </li>
          ))}
        </ul>
      )}
      <ul className="mt-3 space-y-1.5 text-sm pl-5 max-w-[65ch] list-disc text-muted">
        {lineup.order.notes.map((n) => (
          <li key={n.en}>{n[locale]}</li>
        ))}
      </ul>
      <InferenceNote
        inferred={lineup.order.inferred}
        confirmInGame={lineup.order.confirmInGame}
        className="mt-3"
      />
    </div>
  )
}

/**
 * Each Agent plays their own build (ADR 0018). A card for each Agent this team changes (a W-Engine
 * that does more here or isn't worth it here, role targets); one line for the rest. Every Agent
 * gets a link to the full build.
 */
function TeamBuilds({
  guide,
  lineup,
  roster,
}: {
  guide: TeamGuide
  lineup: Lineup
  roster: RosterView | null
}) {
  const t = useTranslations('teams')
  const tb = useTranslations('builds')
  const locale = useLocale() as Locale
  const nameOf = useAgentName(roster)
  const agents = openSlots(lineup, roster).map(({ agent: id }) => ({
    id,
    engines: (guide.wEngines.find((w) => w.agent === id)?.picks ?? []).flatMap((p) => {
      const engine = wEnginesById.get(p.id)
      return engine && !isClassifiedWEngine(engine, roster) ? [{ ...p, engine }] : []
    }),
    targets: guide.discs.find((d) => d.agent === id)?.targets ?? [],
  }))
  const changed = agents.filter((a) => a.engines.length > 0 || a.targets.length > 0)
  const unchanged = agents.filter((a) => a.engines.length === 0 && a.targets.length === 0)
  const fullBuild = (id: string) => (
    <Link
      key={id}
      href={`/builds/${id}`}
      className="min-h-10 gap-1.5 px-1 -mx-1 text-xs font-semibold inline-flex items-center self-start font-mono tracking-[0.14em] text-primary uppercase focus-inset hover:text-foreground"
    >
      {t('fullBuild', { name: nameOf(id) })}
      <ArrowRight className="size-3.5" aria-hidden />
    </Link>
  )
  return (
    <div className="space-y-3">
      {changed.length > 0 && (
        <ul className="gap-3 lg:grid-cols-3 md:grid-cols-2 grid">
          {changed.map(({ id, engines, targets }) => (
            <li key={id} className="bg-border p-px chamfer-sm" data-testid={`team-build-${id}`}>
              <div className="gap-3 p-4 flex h-full flex-col bg-surface chamfer-sm">
                <AgentHeading agentId={id} roster={roster} />
                {engines.length > 0 && (
                  <ul className="space-y-3">
                    {engines.map((p) => {
                      const skip = p.standing === 'skip'
                      return (
                        <li key={p.id} className="gap-3 flex items-start">
                          <GameIcon
                            src={p.engine.icon}
                            kind="w-engine"
                            size={40}
                            className={cn(skip && 'opacity-60 grayscale')}
                          />
                          <div className="min-w-0">
                            <p className="gap-1.5 flex flex-wrap items-center">
                              <StandingBadge standing={p.standing} />
                              <span
                                className={cn(
                                  'text-base display leading-none',
                                  skip && 'text-muted',
                                )}
                              >
                                {p.engine.name[locale]}
                              </span>
                            </p>
                            <p className="mt-1 text-sm text-muted">{p.why[locale]}</p>
                            <InferenceNote
                              inferred={p.inferred}
                              confirmInGame={p.confirmInGame}
                              className="mt-1"
                            />
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                )}
                {targets.length > 0 && (
                  <div>
                    <p className="font-mono text-[0.64rem] tracking-[0.14em] text-muted uppercase">
                      {tb('targets')}
                    </p>
                    <ul className="mt-1 space-y-1 text-sm pl-5 list-disc">
                      {targets.map((target) => (
                        <li key={target.en}>{target[locale]}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-auto">{fullBuild(id)}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {unchanged.length > 0 && (
        <div data-testid="team-builds-unchanged">
          <p className="text-sm text-muted">
            {t('buildsUnchanged', {
              count: unchanged.length,
              names: new Intl.ListFormat(locale, { type: 'conjunction' }).format(
                unchanged.map((a) => nameOf(a.id)),
              ),
            })}
          </p>
          <div className="gap-x-5 flex flex-wrap items-center">
            {unchanged.map((a) => fullBuild(a.id))}
          </div>
        </div>
      )}
    </div>
  )
}

/** A spoiler anchor's page until the reader shows them: no name, colour, art or lineups. */
function ClassifiedTeam({ pending, onReveal }: { pending: boolean; onReveal: () => void }) {
  const t = useTranslations('teams')
  useDocumentTitle(`${t('pageKicker')} · ZZZ Companion`)
  return (
    <div
      className={cn(pending && 'in-data-[roster=set]:invisible')}
      aria-busy={pending || undefined}
      data-testid="team-classified"
    >
      <BackLink href="/teams" label={t('back')} />
      <div className="mt-4 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] grid">
        <div className="min-w-0">
          <Kicker>{t('pageKicker')}</Kicker>
          <h1 className="mt-2 display text-[clamp(2.75rem,10vw,5.5rem)]">{t('classifiedTitle')}</h1>
          <p className="mt-3 text-lg max-w-[50ch] text-muted">{t('classifiedBody')}</p>
        </div>
        <div className="max-w-56 md:order-first">
          <HiddenAgentTile onReveal={onReveal} />
        </div>
      </div>
    </div>
  )
}
