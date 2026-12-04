'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Button, cn, Reveal, riseInSolid } from '@zzz/ui'
import { bestOverallLineup, fieldable, type Lineup, type TeamGuide } from '@zzz/core'
import { agents, teamGuidesByAnchor, TEAMS_REVIEWED_FOR } from '@zzz/game'
import { Link } from '@/i18n/navigation'
import { useRoster } from '@/lib/roster-store'
import { HubSwitch } from './hub-switch'
import { PageHeading } from './page-heading'
import { TeamCard, type RosterView } from './team-card'

/** Guides in the game's agent order (newest anchor first). */
const guides: TeamGuide[] = agents.flatMap((a) => teamGuidesByAnchor.get(a.id) ?? [])

/**
 * The teams index (docs/features/teams.md): one card per main DPS. With a roster, the lineups the
 * reader can field come first, then the ones a single Agent away.
 */
export function TeamsView() {
  const t = useTranslations('teams')
  const hydrated = useRoster((s) => s.hydrated)
  const owned = useRoster((s) => s.owned)
  const revealed = useRoster((s) => s.revealed)
  const roster: RosterView | null = hydrated ? { owned, revealed } : null
  const hasRoster = hydrated && Object.keys(owned).length > 0

  const pick = (status: 'ready' | 'one-away') =>
    hasRoster
      ? guides.flatMap((guide) => {
          const lineup = guide.lineups.find((l) => fieldable(l, owned).status === status)
          return lineup ? [{ guide, lineup }] : []
        })
      : []
  const ready = pick('ready')
  const readyAnchors = new Set(ready.map((r) => r.guide.anchor))
  const oneAway = pick('one-away').filter((r) => !readyAnchors.has(r.guide.anchor))

  // "All teams" links back to /teams#team-{anchor}: bring that card into view once it exists.
  const restored = useRef(false)
  useEffect(() => {
    if (restored.current || !hydrated) return
    restored.current = true
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id.startsWith('team-')) return
    const card = document.getElementById(id)
    card?.scrollIntoView({ block: 'center' })
    card?.querySelector('a')?.focus({ preventScroll: true })
  }, [hydrated])

  return (
    <>
      <PageHeading kicker={t('kicker')} title={t('title')} lede={t('lede')}>
        <HubSwitch current="teams" className="mt-6" />
      </PageHeading>

      <div className="-mx-4 h-12 gap-3 px-4 sm:-mx-6 sm:px-6 flex items-center justify-between border-y border-border bg-background/90 font-mono text-[0.64rem] tracking-[0.16em] text-muted uppercase">
        <span data-testid="teams-coverage">{t('coverage', { count: guides.length })}</span>
        <span className="text-subtle">{t('gameVersion', { version: TEAMS_REVIEWED_FOR })}</span>
      </div>

      {(!hydrated || !hasRoster) && (
        <div
          className={cn(
            'mt-4 gap-3 p-4 text-sm sm:flex-row sm:items-center sm:justify-between flex flex-col border border-dashed border-border-strong text-muted',
            !hydrated && 'in-data-[roster=set]:hidden',
          )}
          data-testid="teams-hint"
        >
          <p>{t('hint')}</p>
          <Button asChild variant="outline" size="sm" className="sm:self-auto self-start">
            <Link href="/agents">
              {t('hintCta')}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      )}

      {ready.length > 0 && (
        <CardGroup title={t('ready')} testId="teams-ready">
          {ready.map(({ guide, lineup }) => (
            <Card key={guide.anchor} guide={guide} lineup={lineup} roster={roster} />
          ))}
        </CardGroup>
      )}
      {oneAway.length > 0 && (
        <CardGroup title={t('oneAway')} testId="teams-one-away">
          {oneAway.map(({ guide, lineup }) => (
            <Card key={guide.anchor} guide={guide} lineup={lineup} roster={roster} />
          ))}
        </CardGroup>
      )}
      <CardGroup title={t('all')} testId="teams-all" label={t('gridLabel')}>
        {guides.map((guide) => (
          <Card
            key={guide.anchor}
            guide={guide}
            lineup={bestOverallLineup(guide)}
            roster={roster}
            id={`team-${guide.anchor}`}
          />
        ))}
      </CardGroup>
    </>
  )
}

function CardGroup({
  title,
  label,
  testId,
  children,
}: {
  title: string
  label?: string
  testId: string
  children: ReactNode
}) {
  return (
    <section className="mt-10" data-testid={testId}>
      <h2 className="text-3xl display">{title}</h2>
      <ul className="mt-4 gap-3 sm:grid-cols-2 lg:grid-cols-3 grid" aria-label={label}>
        {children}
      </ul>
    </section>
  )
}

function Card({
  guide,
  lineup,
  roster,
  id,
}: {
  guide: TeamGuide
  lineup: Lineup
  roster: RosterView | null
  id?: string
}) {
  return (
    <li id={id} className="scroll-mt-28">
      <Reveal variants={riseInSolid} className="h-full">
        <TeamCard guide={guide} lineup={lineup} roster={roster} />
      </Reveal>
    </li>
  )
}
