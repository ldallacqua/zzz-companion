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
  BookMarked,
  Check,
  Disc3,
  Route,
  Sparkles,
  Swords,
  TriangleAlert,
  Users,
} from 'lucide-react'
import { Badge, cn, ease, GlitchText, Reveal, riseInSolid, Segmented } from '@zzz/ui'
import {
  agentShortName,
  bestFieldableLineup,
  bestOverallLineup,
  bestOwnedWEngine,
  compareVersions,
  fieldable,
  type Agent,
  type Lineup,
  type Locale,
  type TeamGuide,
  type WEngine,
} from '@zzz/core'
import {
  agentsById,
  buildsByAgent,
  discSetsById,
  GAME_VERSION,
  teamGuidesByAnchor,
} from '@zzz/game'
import { Link } from '@/i18n/navigation'
import { isHidden } from '@/lib/agent-filters'
import { useArsenal } from '@/lib/arsenal-store'
import { isClassifiedWEngine, priorityLabels, statShort } from '@/lib/build-labels'
import { useDocumentTitle } from '@/lib/use-document-title'
import { useRoster } from '@/lib/roster-store'
import { agentColor, HiddenAgentTile } from './agent-tile'
import { BackLink, Kicker, NewTab, Section } from './build-view'
import { ComingSoonPanel } from './coming-soon-panel'
import { GameIcon } from './game-icon'
import { PriorityChain } from './priority-chain'
import { StandingBadge } from './standing-badge'
import {
  FieldBadge,
  isClassifiedAgent,
  LineupIcon,
  useAgentName,
  type RosterView,
} from './team-card'
import { InferenceNote, TeamLineup } from './team-lineup'
import { WEngineLadder, type LadderPick } from './w-engine-ladder'

/** The page's sections, in order (their ids are in-page anchors). */
type SectionKey =
  | 'team'
  | 'order'
  | 'rotation'
  | 'wEngines'
  | 'discs'
  | 'skills'
  | 'improve'
  | 'agreement'
  | 'sources'
/** The section index lists only sections with content, not the "coming soon" ones. */
const INDEXED: SectionKey[] = ['team', 'order', 'wEngines', 'discs', 'skills', 'sources']
const sectionId = (key: SectionKey) => `s-${key}`

/** The URL hash, as a store: the lineup lives there so each lineup has a shareable link. */
const subscribeHash = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}
const readHash = () => decodeURIComponent(window.location.hash.slice(1))

/** A day (YYYY-MM-DD) in the reader's calendar ("Dec 3, 2026"). */
const formatDay = (date: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(`${date}T12:00:00`))

/**
 * A main DPS's team page (docs/features/teams.md): the answer first (best lineup, and the best one
 * the reader can field), then the team, order, gear and sources for the chosen lineup. Game data,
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

  const rosterReady = useRoster((s) => s.hydrated)
  const owned = useRoster((s) => s.owned)
  const revealed = useRoster((s) => s.revealed)
  const roster: RosterView | null = rosterReady ? { owned, revealed } : null

  useEffect(() => {
    if (focusTitle) titleRef.current?.focus()
  }, [focusTitle])
  useDocumentTitle(`${t('docTitle', { name: short })} · ZZZ Companion`)

  const hash = useSyncExternalStore(subscribeHash, readHash, () => '')
  const lineup = guide.lineups.find((l) => l.id === hash) ?? guide.lineups[0]!
  const selectLineup = (id: string) => {
    const url = id === guide.lineups[0]!.id ? window.location.pathname : `#${id}`
    window.history.replaceState(window.history.state, '', url)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }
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
            count: guide.sources.length,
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
          <p className="mb-4 gap-2 flex flex-wrap items-center">
            <StandingBadge standing={lineup.standing} />
            <span className="font-semibold">{lineup.name[locale]}</span>
          </p>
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

        <Reveal variants={riseInSolid}>
          <ComingSoonPanel id={sectionId('rotation')} title={t('rotation')} badge={tf('soonBadge')}>
            {t('rotationBody')}
          </ComingSoonPanel>
        </Reveal>

        <Section
          id={sectionId('wEngines')}
          title={t('wEngines')}
          icon={Swords}
          lede={t('wEnginesLede')}
          testId="team-w-engines"
        >
          <TeamWEngines guide={guide} lineup={lineup} roster={roster} />
        </Section>

        <Section
          id={sectionId('discs')}
          title={t('discs')}
          icon={Disc3}
          lede={t('discsLede')}
          testId="team-discs"
        >
          <TeamDiscs guide={guide} lineup={lineup} roster={roster} />
        </Section>

        <Section
          id={sectionId('skills')}
          title={t('skills')}
          icon={Sparkles}
          lede={t('skillsLede')}
          testId="team-skills"
        >
          <TeamSkills guide={guide} lineup={lineup} roster={roster} />
        </Section>

        <Reveal variants={riseInSolid}>
          <ComingSoonPanel id={sectionId('improve')} title={t('improve')} badge={tf('soonBadge')}>
            {t('improveBody')}
          </ComingSoonPanel>
        </Reveal>
        <Reveal variants={riseInSolid}>
          <ComingSoonPanel
            id={sectionId('agreement')}
            title={t('agreement')}
            badge={tf('soonBadge')}
          >
            {t('agreementBody')}
          </ComingSoonPanel>
        </Reveal>

        <Section
          id={sectionId('sources')}
          title={t('sources')}
          icon={BookMarked}
          testId="team-sources"
        >
          <TeamSources guide={guide} />
        </Section>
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
  const yours = hasRoster ? bestFieldableLineup(guide, roster.owned) : null
  // Nobody fieldable: the lineup that needs the fewest Agents (ties keep the guide's order).
  const nearest =
    hasRoster && !yours
      ? guide.lineups.reduce((a, b) =>
          fieldable(b, roster.owned).missing.length < fieldable(a, roster.owned).missing.length
            ? b
            : a,
        )
      : null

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
  const field = hasRoster ? fieldable(lineup, roster.owned) : null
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
        {field && field.missing.length > 0 && (
          <p className="font-mono text-[0.64rem] tracking-[0.12em] text-muted uppercase">
            {t('missing', {
              count: field.missing.length,
              names: new Intl.ListFormat(locale, { type: 'conjunction' }).format(
                field.missing.map(nameOf),
              ),
            })}
          </p>
        )}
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

function TeamWEngines({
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
  const nameOf = useAgentName(roster)
  const arsenalReady = useArsenal((s) => s.hydrated)
  const ownedEngines = useArsenal((s) => s.wEngines)
  const toggleWEngine = useArsenal((s) => s.toggleWEngine)
  const isClassified = (w: WEngine) => isClassifiedWEngine(w, roster)
  return (
    <div className="space-y-8">
      {openSlots(lineup, roster).map(({ agent: id }) => {
        const fromGuide = guide.wEngines.find((w) => w.agent === id)?.picks
        const build = buildsByAgent.get(id)?.variants[0]
        // No team-specific ranking: the build's list, its first pick as the best.
        const picks: LadderPick[] =
          fromGuide ??
          (build?.wEngines ?? []).map((w, i) => ({
            ...w,
            standing: i === 0 ? ('best' as const) : ('alternative' as const),
          }))
        if (picks.length === 0) return null
        const ranked = picks
          .filter((p) => p.standing !== 'skip')
          .map(({ id: pid, phase }) => ({ id: pid, phase }))
        const best = arsenalReady ? bestOwnedWEngine({ wEngines: ranked }, ownedEngines) : null
        return (
          <div key={id} data-testid={`team-w-engines-${id}`}>
            <AgentHeading agentId={id} roster={roster} />
            {!fromGuide && (
              <p className="mt-1 text-xs text-muted">{t('fromBuild', { name: nameOf(id) })}</p>
            )}
            <div className="mt-3">
              <WEngineLadder
                agentId={id}
                variant={{ wEngines: picks }}
                owned={arsenalReady ? ownedEngines : []}
                hydrated={arsenalReady}
                onToggle={toggleWEngine}
                best={best}
                isClassified={isClassified}
                headingLevel={4}
              />
            </div>
          </div>
        )
      })}
      <p className="font-mono text-[0.64rem] tracking-[0.12em] text-subtle uppercase">
        {tb('deviceNote')}
      </p>
    </div>
  )
}

function TeamDiscs({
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
  return (
    <div className="gap-3 lg:grid-cols-3 md:grid-cols-2 grid">
      {openSlots(lineup, roster).map(({ agent: id }) => {
        const variant = buildsByAgent.get(id)?.variants[0]
        const first = variant?.discs[0]
        if (!variant || !first) return null
        const extra = guide.discs.find((d) => d.agent === id)
        const four = discSetsById.get(first.four)
        // The first 2-piece group is a choice: one set or the other, never both.
        const two = (first.two[0] ?? []).flatMap((s) => discSetsById.get(s) ?? [])
        return (
          <div key={id} className="bg-border p-px chamfer-sm" data-testid={`team-discs-${id}`}>
            <div className="gap-3 p-4 flex h-full flex-col bg-surface chamfer-sm">
              <AgentHeading agentId={id} roster={roster} />
              <ul className="space-y-2">
                {four && (
                  <li className="gap-2.5 flex items-center">
                    <GameIcon src={four.icon} kind="disc" size={36} />
                    <span className="text-sm">
                      <span className="text-xs font-mono text-muted">4× </span>
                      <span className="font-semibold">{four.name[locale]}</span>
                    </span>
                  </li>
                )}
                {two.length > 0 && (
                  <li className="gap-2.5 flex items-center">
                    <span className="flex shrink-0">
                      {two.map((set, i) => (
                        <GameIcon
                          key={set.id}
                          src={set.icon}
                          kind="disc"
                          size={36}
                          className={i > 0 ? '-ml-3' : undefined}
                        />
                      ))}
                    </span>
                    <span className="text-sm">
                      <span className="text-xs font-mono text-muted">2× </span>
                      <span className="font-semibold">
                        {two.map((set) => set.name[locale]).join(` ${tb('or')} `)}
                      </span>
                    </span>
                  </li>
                )}
              </ul>
              <dl className="gap-x-3 gap-y-1 text-sm grid grid-cols-[auto_1fr]">
                {(['4', '5', '6'] as const).map((slot) => (
                  <div key={slot} className="contents">
                    <dt className="font-mono text-[0.64rem] tracking-[0.12em] text-muted uppercase">
                      {tb('diffSlot', { slot })}
                    </dt>
                    <dd>
                      {priorityLabels(variant.main[slot], locale, statShort)
                        .map((g) => g.join(' / '))
                        .join(' › ')}
                    </dd>
                  </div>
                ))}
              </dl>
              {extra && extra.targets.length > 0 && (
                <div>
                  <p className="font-mono text-[0.64rem] tracking-[0.14em] text-muted uppercase">
                    {t('targets')}
                  </p>
                  <ul className="mt-1 space-y-1 text-sm pl-5 list-disc">
                    {extra.targets.map((target) => (
                      <li key={target.en}>{target[locale]}</li>
                    ))}
                  </ul>
                </div>
              )}
              {extra?.disagreement && (
                <div className="space-y-1">
                  <Badge variant="warning" className="px-1.5 text-[0.62rem]">
                    {t('disagree')}
                  </Badge>
                  <p className="text-sm text-muted">{extra.disagreement[locale]}</p>
                </div>
              )}
              <Link
                href={`/builds/${id}`}
                className="min-h-10 gap-1.5 text-xs font-semibold mt-auto inline-flex items-center self-start font-mono tracking-[0.14em] text-primary uppercase focus-inset hover:text-foreground"
              >
                {t('fullBuild', { name: nameOf(id) })}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function TeamSkills({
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
  const nameOf = useAgentName(roster)
  return (
    <div className="space-y-6">
      {openSlots(lineup, roster).map(({ agent: id }) => {
        const variant = buildsByAgent.get(id)?.variants[0]
        if (!variant) return null
        const extra = guide.skills.find((s) => s.agent === id)
        const order = extra?.order ?? variant.skills
        const groups = [
          ...(extra?.coreFirst ? [[t('coreSkill')]] : []),
          ...order.map((k) => [tb(`skill.${k}`)]),
        ]
        return (
          <div key={id} data-testid={`team-skills-${id}`}>
            <AgentHeading agentId={id} roster={roster} />
            <div className="mt-3">
              <PriorityChain groups={groups} label={`${t('skills')}: ${nameOf(id)}`} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

function TeamSources({ guide }: { guide: TeamGuide }) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  return (
    <>
      <p className="text-sm max-w-[60ch] text-muted">{t('sourcesBody')}</p>
      <ul className="mt-4 space-y-3 text-sm">
        {guide.sources.map((s) => (
          <li key={s.id} data-testid={`source-${s.id}`}>
            <div className="gap-2 flex flex-wrap items-center">
              <Badge
                variant={s.kind === 'primary' ? 'primary' : 'outline'}
                className="px-1.5 text-[0.62rem]"
              >
                {t(`sourceKind.${s.kind}`)}
              </Badge>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="min-h-10 gap-1 inline-flex items-center text-primary underline underline-offset-4 focus-inset hover:text-foreground"
              >
                {s.label}
                <NewTab />
              </a>
              {s.guideVersion && (
                <span className="text-xs font-mono text-muted">
                  {t('guideVersion', { version: s.guideVersion })}
                </span>
              )}
            </div>
            {s.took && <p className="text-muted">{s.took[locale]}</p>}
          </li>
        ))}
      </ul>
    </>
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
