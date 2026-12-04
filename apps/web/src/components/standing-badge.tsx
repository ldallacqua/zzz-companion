import { useLocale, useTranslations } from 'next-intl'
import { Badge, cn } from '@zzz/ui'
import type { Locale, Obtain, Standing } from '@zzz/core'

const VARIANT = {
  best: 'primary',
  alternative: 'outline',
  // Free is about cost (no pulls), not rank: an outline like Alternative, in the accent colour, so
  // only Best is solid.
  free: 'outline',
  skip: 'default',
} as const

/**
 * Where a pick stands for this slot: Best, Alternative, Free or Not worth it. The app ranks, it
 * never quantifies (ADR 0016), so this badge is the comparison.
 */
export function StandingBadge({ standing, className }: { standing: Standing; className?: string }) {
  const t = useTranslations('teams')
  return (
    <Badge
      variant={VARIANT[standing]}
      data-standing={standing}
      className={cn(
        'px-1.5 text-[0.62rem]',
        standing === 'skip' && 'text-danger',
        standing === 'free' && 'text-accent',
        className,
      )}
    >
      {t(`standing.${standing}`)}
    </Badge>
  )
}

/** A deadline date (YYYY-MM-DD) as the reader's calendar shows it ("Dec 23"). */
const deadline = (date: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(
    new Date(`${date}T12:00:00`),
  )

/** Where to get an item, in one short line ("Limited banner · until Dec 23 · Box Galaxy shop"). */
export function ObtainLine({
  obtain,
  className,
}: {
  obtain: readonly Obtain[]
  className?: string
}) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  if (obtain.length === 0) return null
  const label = (o: Obtain) => {
    switch (o.kind) {
      case 'limited-banner':
        return t('obtain.limited-banner', { date: deadline(o.until, locale) })
      case 'shop':
        return t(`obtain.${o.shop}`)
      case 'battle-pass':
        return t(`obtain.battle-pass-${o.tier}`)
      case 'free':
        return o.how[locale]
      default:
        return t(`obtain.${o.kind}`)
    }
  }
  return (
    <p
      className={cn('font-mono text-[0.64rem] tracking-[0.12em] text-muted uppercase', className)}
      data-testid="obtain"
    >
      {obtain.map(label).join(' · ')}
    </p>
  )
}
