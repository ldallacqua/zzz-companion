'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Check } from 'lucide-react'
import { Badge, cn } from '@zzz/ui'
import { bangbooConditionMet, type Lineup, type Locale } from '@zzz/core'
import { agentsById, attributesById } from '@zzz/game/agents'
import { bangbooById } from '@zzz/game/teams'
import { GameIcon } from './game-icon'
import { ObtainLine, StandingBadge } from './standing-badge'

/**
 * The lineup's Bangboo, ranked, each with whether its bonus turns on for this team and where to
 * get it. The least important pick in a team, so the team page shows it last (ADR 0017).
 */
export function TeamBangboo({ lineup }: { lineup: Lineup }) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  const ids = lineup.slots.map((s) => s.agent)
  return (
    <ul className="gap-2 sm:grid-cols-2 xl:grid-cols-3 grid" data-testid="lineup-bangboo">
      {lineup.bangboo.map((pick) => {
        const b = bangbooById.get(pick.id)
        if (!b) return null
        const on = bangbooConditionMet(b.condition, ids, agentsById, attributesById)
        return (
          <li key={b.id} className="bg-border p-px chamfer-sm" data-testid={`bangboo-${b.id}`}>
            <div className="gap-3 p-3 flex h-full items-start bg-surface-2 chamfer-sm">
              <GameIcon
                src={b.icon ?? null}
                kind="bangboo"
                size={48}
                className="bg-background/40"
              />
              <div className="min-w-0 flex-1">
                <div className="gap-1.5 flex flex-wrap items-center">
                  <StandingBadge standing={pick.standing} />
                  <Badge
                    variant={on ? 'outline' : 'default'}
                    className={cn('px-1.5 text-[0.62rem]', on ? 'text-primary' : 'text-muted')}
                  >
                    {on && <Check className="size-3 stroke-[3]" aria-hidden />}
                    {t(on ? 'bonusOn' : 'bonusOff')}
                  </Badge>
                </div>
                <h3 className="mt-1 text-lg display leading-none">{b.name[locale]}</h3>
                <p className="mt-1 text-sm text-muted">{pick.why[locale]}</p>
                <ObtainLine obtain={b.obtain} className="mt-1.5" />
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
