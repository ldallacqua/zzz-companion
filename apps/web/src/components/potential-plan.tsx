'use client'

import { useMemo } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ChevronDown } from 'lucide-react'
import { cn } from '@zzz/ui'
import {
  agentShortName,
  POTENTIAL_COST,
  potentialPlan,
  type Locale,
  type PotentialMap,
  type PotentialStep,
  type RosterMap,
} from '@zzz/core'
import { agents, agentsById } from '@zzz/game/agents'
import { teamGuides } from '@zzz/game/teams'
import { LineupIcon } from './team-card'

/**
 * Where to spend Potential next (ADR 0020), for the Agents the reader has: folded to one line
 * that names the next buy, unfolded to the whole order with a reason each. Ranks, no numbers
 * beyond the shop price.
 */
export function PotentialPlan({
  owned,
  potential,
  className,
}: {
  owned: RosterMap
  potential: PotentialMap
  className?: string
}) {
  const t = useTranslations('agents')
  const locale = useLocale() as Locale
  const steps = useMemo(
    () => potentialPlan(agents, teamGuides, owned, potential),
    [owned, potential],
  )
  if (steps.length === 0) return null
  const name = (id: string) => {
    const agent = agentsById.get(id)
    return agent ? agentShortName(agent)[locale] : id
  }
  const first = steps[0]!

  return (
    <details
      className={cn('group lg:max-w-3xl bg-surface-2 chamfer-sm', className)}
      data-testid="potential-plan"
    >
      <summary className="min-h-11 gap-3 px-4 py-2.5 flex cursor-pointer list-none items-center focus-inset chamfer-sm [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block font-mono text-[0.64rem] tracking-[0.18em] text-muted uppercase">
            {t('planTitle')}
          </span>
          <span className="mt-0.5 text-sm font-semibold block" data-testid="potential-next">
            {t('planNext', { name: name(first.agent), level: first.to })}
          </span>
          <span className="mt-0.5 text-xs block text-muted">{t('planWhere')}</span>
        </span>
        <ChevronDown
          className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="px-4 pb-4">
        <ol className="space-y-3" data-testid="potential-steps">
          {steps.map((step, i) => (
            <li key={step.agent} className="gap-3 flex items-center">
              <span aria-hidden className="w-4 text-xs shrink-0 font-mono text-subtle">
                {i + 1}
              </span>
              <LineupIcon agentId={step.agent} roster={null} size="sm" />
              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  {t('planStep', { name: name(step.agent), level: step.to })}
                </p>
                <p className="text-xs text-muted">
                  <StepReason step={step} name={name} />
                  {' · '}
                  <span className="whitespace-nowrap">
                    {t('planCost', {
                      cost: new Intl.NumberFormat(locale).format(
                        (step.to - step.from) * POTENTIAL_COST,
                      ),
                    })}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-muted">{t('planHint')}</p>
        <p className="mt-1 text-xs text-subtle">{t('potentialDevice')}</p>
      </div>
    </details>
  )
}

function StepReason({ step, name }: { step: PotentialStep; name: (id: string) => string }) {
  const t = useTranslations('agents')
  const locale = useLocale() as Locale
  if (step.reason === 'team') {
    const teams = step.unlocks.map((u) =>
      t('planTeamItem', { lineup: u.lineup.name[locale], anchor: name(u.guide.anchor) }),
    )
    return (
      <span className="font-semibold text-primary">
        {t('planTeam', {
          count: teams.length,
          teams: new Intl.ListFormat(locale, { type: 'conjunction' }).format(teams),
        })}
      </span>
    )
  }
  return (
    <>
      {t(step.reason === 'kit' ? 'planKit' : 'planStats')}
      {step.plays && <> · {t('planPlays')}</>}
    </>
  )
}
