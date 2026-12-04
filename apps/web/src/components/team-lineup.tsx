'use client'

import { useLocale, useTranslations } from 'next-intl'
import { ArrowRight, Check, ChevronDown, Lightbulb, ScanSearch, TriangleAlert } from 'lucide-react'
import { Badge, cn } from '@zzz/ui'
import { fieldable, type LocalizedText, type Lineup, type Locale, type Slot } from '@zzz/core'
import { rolesById } from '@zzz/game/teams'
import { Link } from '@/i18n/navigation'
import { StandingBadge } from './standing-badge'
import { isClassifiedAgent, LineupIcon, useAgentName, type RosterView } from './team-card'

/** Marks our own deduction (and what to check in the game), so it never reads as a guide's pick. */
export function InferenceNote({
  inferred,
  confirmInGame,
  className,
}: {
  inferred: boolean
  confirmInGame?: LocalizedText
  className?: string
}) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  if (!inferred && !confirmInGame) return null
  return (
    <div className={cn('space-y-1 text-xs', className)} data-testid="inference">
      {inferred && (
        <p className="gap-1.5 flex items-start text-warning">
          <Lightbulb className="size-3.5 mt-px shrink-0" aria-hidden />
          {t('inferred')}
        </p>
      )}
      {confirmInGame && (
        <p className="gap-1.5 flex items-start text-muted">
          <ScanSearch className="size-3.5 mt-px shrink-0" aria-hidden />
          {t('checkInGame', { text: confirmInGame[locale] })}
        </p>
      )}
    </div>
  )
}

/**
 * A lineup's three slots in game order and, for Agents the reader owns, why they don't fit.
 * Standings rank every choice; the reasons are one line each (ADR 0016).
 */
export function TeamLineup({ lineup, roster }: { lineup: Lineup; roster: RosterView | null }) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  const nameOf = useAgentName(roster)
  const hasRoster = roster !== null && Object.keys(roster.owned).length > 0
  const field = hasRoster ? fieldable(lineup, roster.owned, roster.potential) : null
  const whyNot = hasRoster
    ? lineup.whyNot
        .map((w) => ({ ...w, agents: w.agents.filter((a) => a in roster.owned) }))
        .filter((w) => w.agents.length > 0)
    : []

  return (
    <div>
      <ol className="gap-3 md:grid-cols-3 grid" data-testid="lineup-slots">
        {lineup.slots.map((slot, i) => (
          <SlotCard
            key={slot.agent}
            slot={slot}
            index={i}
            roster={roster}
            pick={field ? (field.picks[i] ?? null) : undefined}
          />
        ))}
      </ol>
      <InferenceNote
        inferred={lineup.inferred}
        confirmInGame={lineup.confirmInGame}
        className="mt-3"
      />

      {whyNot.length > 0 && (
        <>
          <h3 className="mt-8 text-xl display">{t('whyNot')}</h3>
          <ul className="mt-3 space-y-2 text-sm" data-testid="why-not">
            {whyNot.map((w) => (
              <li key={w.agents.join()} className="flex flex-col">
                <span className="font-semibold">
                  {new Intl.ListFormat(locale, { type: 'conjunction' }).format(
                    w.agents.map(nameOf),
                  )}
                </span>
                <span className="text-muted">{w.reason[locale]}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

function SlotCard({
  slot,
  index,
  roster,
  pick,
}: {
  slot: Slot
  index: number
  roster: RosterView | null
  /** Who the reader would play here: undefined before the roster loads, null when nobody. */
  pick: string | null | undefined
}) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  const nameOf = useAgentName(roster)
  const classified = isClassifiedAgent(slot.agent, roster)
  const role = rolesById.get(slot.role)?.name[locale] ?? slot.role
  const owned = roster && slot.agent in roster.owned ? roster.owned[slot.agent] : undefined
  const status = pick === undefined ? null : owned !== undefined ? `M${owned}` : t('notOwned')

  return (
    <li
      className={cn('p-px chamfer-sm', index === 0 ? 'bg-(--agent)' : 'bg-border')}
      data-testid={`slot-${slot.agent}`}
    >
      <div className="gap-3 p-3 sm:p-4 flex h-full flex-col bg-surface chamfer-sm">
        <div className="gap-2 flex flex-wrap items-center justify-between">
          <span className="font-mono text-[0.64rem] tracking-[0.18em] text-muted uppercase">
            {t('slot', { n: index + 1 })}
          </span>
          {index === 0 && (
            <Badge variant="outline" className="px-1.5 text-[0.62rem]">
              {t('onField')}
            </Badge>
          )}
        </div>
        <div className="gap-3 flex items-center">
          <LineupIcon
            agentId={slot.agent}
            roster={roster}
            dim={pick !== undefined && owned === undefined}
          />
          <div className="min-w-0">
            <h3 className="text-2xl display leading-none">{nameOf(slot.agent)}</h3>
            <p className="mt-1 font-mono text-[0.64rem] tracking-[0.12em] text-muted uppercase">
              {role}
              {status && (
                <>
                  {' · '}
                  <span className={cn('whitespace-nowrap', owned !== undefined && 'text-primary')}>
                    {status}
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
        {!classified && <p className="text-sm text-muted">{slot.why[locale]}</p>}
        {slot.potential !== undefined && !classified && (
          <SlotPotential
            agent={slot.agent}
            need={slot.potential}
            have={owned !== undefined ? (roster?.potential[slot.agent] ?? 0) : undefined}
          />
        )}
        {pick && pick !== slot.agent && (
          <p className="text-sm font-semibold text-primary" data-testid="playing">
            {t('playing', { name: nameOf(pick) })}
          </p>
        )}
        <InferenceNote inferred={slot.inferred} confirmInGame={slot.confirmInGame} />
        {slot.alternatives.length > 0 && !classified && (
          <details className="group mt-auto">
            <summary className="min-h-10 gap-2 text-xs font-semibold flex cursor-pointer list-none items-center font-mono tracking-[0.14em] text-muted uppercase focus-inset hover:text-foreground [&::-webkit-details-marker]:hidden">
              <ChevronDown
                className="size-4 transition-transform group-open:rotate-180"
                aria-hidden
              />
              {t('alternatives', { count: slot.alternatives.length })}
            </summary>
            <ul className="mt-1 space-y-2.5">
              {slot.alternatives.map((alt) => {
                const altOwned = roster ? alt.agent in roster.owned : false
                return (
                  <li
                    key={alt.agent}
                    className="gap-2.5 flex items-start"
                    data-testid={`alt-${alt.agent}`}
                  >
                    <LineupIcon
                      agentId={alt.agent}
                      roster={roster}
                      size="sm"
                      dim={roster !== null && !altOwned}
                    />
                    <div className="min-w-0">
                      <div className="gap-1.5 flex flex-wrap items-center">
                        <span className="font-semibold">{nameOf(alt.agent)}</span>
                        <StandingBadge standing={alt.standing} />
                        {altOwned && (
                          <span className="font-mono text-[0.64rem] text-primary">
                            M{roster!.owned[alt.agent]}
                          </span>
                        )}
                      </div>
                      {!isClassifiedAgent(alt.agent, roster) && (
                        <p className="text-xs text-muted">{alt.why[locale]}</p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </details>
        )}
      </div>
    </li>
  )
}

/**
 * The Potential a slot needs (ADR 0020) and, for an Agent the reader has, whether theirs is
 * enough. Short of it, a link to set it in My Agents.
 */
function SlotPotential({
  agent,
  need,
  have,
}: {
  agent: string
  need: number
  have: number | undefined
}) {
  const t = useTranslations('teams')
  const met = have !== undefined && have >= need
  const short = have !== undefined && have < need
  return (
    <div
      className={cn('text-sm', met ? 'text-primary' : short ? 'text-warning' : 'text-muted')}
      data-testid="slot-potential"
      data-met={have === undefined ? undefined : met}
    >
      <p className="gap-1.5 font-semibold flex items-start">
        {met ? (
          <Check className="size-4 mt-0.5 shrink-0" aria-hidden />
        ) : (
          <TriangleAlert className="size-4 mt-0.5 shrink-0" aria-hidden />
        )}
        <span>
          {met
            ? t('slotPotentialMet', { level: need, have })
            : have !== undefined
              ? `${t('slotPotential', { level: need })} · ${t('slotPotentialYours', { level: have })}`
              : t('slotPotential', { level: need })}
        </span>
      </p>
      {short && (
        <Link
          href={`/agents?agent=${agent}`}
          className="min-h-10 gap-1.5 text-xs font-semibold inline-flex items-center font-mono tracking-[0.14em] text-primary uppercase focus-inset hover:text-foreground"
        >
          {t('slotPotentialSet')}
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      )}
    </div>
  )
}
