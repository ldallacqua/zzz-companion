'use client'

import { motion } from 'motion/react'
import { useTranslations } from 'next-intl'
import { cn, spring } from '@zzz/ui'
import { Link } from '@/i18n/navigation'

/**
 * Builds · Teams: two pages behind one tab (docs/features/research-in-app.md §1.3). It looks like
 * `Segmented`, but it is navigation: links with `aria-current`, not a toggle.
 */
export function HubSwitch({
  current,
  className,
}: {
  current: 'builds' | 'teams'
  className?: string
}) {
  const t = useTranslations('builds')
  const items = [
    { id: 'builds', href: '/builds', label: t('hubBuilds') },
    { id: 'teams', href: '/teams', label: t('hubTeams') },
  ] as const
  return (
    <nav aria-label={t('hubLabel')} className={className}>
      <ul className="p-1 sm:w-auto inline-flex w-full bg-surface-2 chamfer-sm">
        {items.map((item) => {
          const active = item.id === current
          return (
            <li key={item.id} className="sm:flex-none flex-1">
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'min-h-10 px-4 py-2 text-xs font-semibold relative isolate flex items-center justify-center font-mono tracking-[0.14em] uppercase focus-inset transition-colors',
                  'in-data-[motion=off]:transition-none in-data-[motion=reduced]:transition-none',
                  active
                    ? 'text-primary-foreground focus-visible:outline-primary-foreground in-data-[motion=off]:bg-primary in-data-[motion=off]:chamfer-sm in-data-[motion=reduced]:bg-primary in-data-[motion=reduced]:chamfer-sm'
                    : 'text-muted hover:text-foreground',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="hub-builds"
                    className="inset-0 absolute -z-10 bg-primary chamfer-sm in-data-[motion=off]:hidden in-data-[motion=reduced]:hidden"
                    transition={spring.snappy}
                  />
                )}
                <span className="relative">{item.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
