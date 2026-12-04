'use client'

import type { CSSProperties } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Badge, cn } from '@zzz/ui'
import {
  agentShortName,
  fieldable,
  type Fieldability,
  type Lineup,
  type Locale,
  type RosterMap,
  type TeamGuide,
} from '@zzz/core'
import { agentsById } from '@zzz/game'
import { Link } from '@/i18n/navigation'
import { isHidden } from '@/lib/agent-filters'
import { agentColor, AgentIcon } from './agent-tile'
import { StandingBadge } from './standing-badge'

/** The reader's roster, once it has loaded (null before, so the HTML never guesses). */
export interface RosterView {
  owned: RosterMap
  revealed: readonly string[]
}

/** Ready / 1 Agent away / Needs 2, for a lineup and the reader's Agents. */
export function FieldBadge({ field, className }: { field: Fieldability; className?: string }) {
  const t = useTranslations('teams')
  const variant =
    field.status === 'ready' ? 'primary' : field.status === 'one-away' ? 'warning' : 'default'
  return (
    <Badge
      variant={variant}
      className={cn('px-1.5 text-[0.62rem]', className)}
      data-testid="field-badge"
    >
      {t(`status.${field.status}`, { count: field.missing.length })}
    </Badge>
  )
}

/** Fallback initials sized to the box (the tile's own are made for a large tile). */
const INITIALS = { sm: 'text-base', md: 'text-2xl', lg: 'text-4xl' } as const

/**
 * One Agent's square in a lineup. A spoiler Agent the reader hasn't revealed or owned shows as
 * classified (no name, art or colour), as in My Agents.
 */
export function LineupIcon({
  agentId,
  roster,
  size = 'md',
  dim,
}: {
  agentId: string
  roster: RosterView | null
  size?: 'sm' | 'md' | 'lg'
  /** Greyed out: the reader doesn't own them. */
  dim?: boolean
}) {
  const locale = useLocale() as Locale
  const tb = useTranslations('builds')
  const agent = agentsById.get(agentId)
  if (!agent) return null
  const box = size === 'sm' ? 'size-10' : size === 'lg' ? 'size-20 sm:size-24' : 'size-14'
  if (isClassifiedAgent(agentId, roster)) {
    return (
      <span
        className={cn(
          box,
          'relative grid shrink-0 place-items-center bg-surface-3 font-mono text-muted chamfer-sm',
        )}
        aria-label={tb('classifiedTitle')}
        role="img"
      >
        ?
      </span>
    )
  }
  const color = agentColor(agent)
  return (
    <span
      className={cn(
        box,
        'relative block shrink-0 overflow-hidden bg-surface-2 chamfer-sm',
        dim && 'opacity-60 grayscale',
      )}
      style={{ boxShadow: `inset 0 -3px 0 ${color}` } as CSSProperties}
    >
      <AgentIcon
        src={agent.icon}
        name={agentShortName(agent)[locale]}
        color={color}
        sizes={size === 'lg' ? '96px' : '56px'}
        initialsClassName={INITIALS[size]}
      />
    </span>
  )
}

/** True for a spoiler Agent the reader hasn't revealed or owned (or before the roster loads). */
export function isClassifiedAgent(agentId: string, roster: RosterView | null) {
  const agent = agentsById.get(agentId)
  return agent?.spoiler === true && (!roster || isHidden(agent, roster.owned, roster.revealed))
}

/** An Agent's short name, or "Classified" for a spoiler Agent the reader hasn't met. */
export function useAgentName(roster: RosterView | null) {
  const locale = useLocale() as Locale
  const tb = useTranslations('builds')
  return (agentId: string) => {
    const agent = agentsById.get(agentId)
    if (!agent) return agentId
    return isClassifiedAgent(agentId, roster)
      ? tb('classifiedTitle')
      : agentShortName(agent)[locale]
  }
}

/**
 * A lineup as a compact card: its three Agents in game order, its standing and, once the roster
 * loads, whether the reader can field it. Links to the lineup on its team page, or straight to its
 * rotation.
 */
export function TeamCard({
  guide,
  lineup,
  roster,
  titleBy = 'anchor',
  opens = 'team',
}: {
  guide: TeamGuide
  lineup: Lineup
  roster: RosterView | null
  /**
   * What the title names: the anchor (the index, one card per guide) or the lineup (a build page,
   * where several cards share an anchor and only the lineup tells them apart).
   */
  titleBy?: 'anchor' | 'lineup'
  /**
   * Where the card leads: the lineup on its team page, or its rotation (a build page, where the
   * reader wants to know how to play the Agent). A lineup with no rotation yet opens the team.
   */
  opens?: 'team' | 'rotation'
}) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  const anchor = agentsById.get(guide.anchor)
  const hasRoster = roster !== null && Object.keys(roster.owned).length > 0
  const field = hasRoster ? fieldable(lineup, roster.owned) : null
  const nameOf = useAgentName(roster)
  const names = lineup.slots.map((s, i) => nameOf(field?.picks[i] ?? s.agent)).join(' · ')
  const title = isClassifiedAgent(guide.anchor, roster)
    ? t('classifiedTitle')
    : anchor
      ? agentShortName(anchor)[locale]
      : guide.anchor
  const isFirst = guide.lineups[0]?.id === lineup.id
  const toRotation = opens === 'rotation' && lineup.rotation !== undefined
  const hash = toRotation ? `#${lineup.id}/rotation` : isFirst ? '' : `#${lineup.id}`
  return (
    <Link
      href={`/teams/${guide.anchor}${hash}`}
      data-testid={`team-card-${guide.anchor}-${lineup.id}`}
      className="group block bg-border p-px focus-inset transition-colors chamfer-sm hover:bg-primary"
    >
      <div className="gap-3 p-3 sm:p-4 flex h-full flex-col bg-surface chamfer-sm">
        <div className="gap-2 flex flex-wrap items-center">
          <StandingBadge standing={lineup.standing} />
          {field && <FieldBadge field={field} />}
        </div>
        {titleBy === 'anchor' ? (
          <div>
            <h3 className="text-2xl display leading-none">{title}</h3>
            <p className="mt-1 text-sm text-muted">{lineup.name[locale]}</p>
          </div>
        ) : (
          <div>
            <p className="font-mono text-[0.64rem] tracking-[0.18em] text-muted uppercase">
              {title}
            </p>
            <h3 className="mt-1 text-xl display leading-none">{lineup.name[locale]}</h3>
          </div>
        )}
        <div className="gap-2 flex" aria-label={names} role="group">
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
        <span className="gap-1.5 text-xs font-semibold mt-auto inline-flex items-center font-mono tracking-[0.14em] text-primary uppercase">
          {t(toRotation ? 'openRotation' : 'openTeam')}
          <ArrowRight
            className="size-3.5 group-hover:translate-x-0.5 transition-transform"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  )
}
