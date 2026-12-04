'use client'

import type { ReactNode } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
// The subpath, not '@zzz/game': the footer is on every page, and the package's index builds all
// the game data (it would ship to every page's first load).
import { GUIDE_SITES } from '@zzz/game/credits'
import { Marquee } from '@zzz/ui'

const siteByName = new Map<string, (typeof GUIDE_SITES)[number]>(
  GUIDE_SITES.map((s) => [s.name, s]),
)

/** An outside link that says it opens a new tab. The padding makes it a 40px tap target in the line. */
function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  const t = useTranslations('footer')
  return (
    <a
      className="py-3 text-foreground underline decoration-primary underline-offset-4 hover:text-primary"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <ArrowUpRight className="ml-0.5 size-3 inline align-[-0.1em]" aria-hidden />
      <span className="sr-only">{` (${t('newTab')})`}</span>
    </a>
  )
}

/**
 * Every page's footer. It is also where the community guides behind builds and teams are
 * credited, once for the whole site: the pages themselves show only our picks (ADR 0017).
 */
export function SiteFooter() {
  const t = useTranslations('footer')
  const locale = useLocale()
  // "Prydwen, Game8 and Mobalytics", in the reader's language, with each name a link.
  const parts = new Intl.ListFormat(locale, { type: 'conjunction' }).formatToParts(
    GUIDE_SITES.map((s) => s.name),
  )
  return (
    <footer className="mt-24 pb-24 lg:pb-0">
      <Marquee items={['Zenless Zone Zero', 'Companion', 'Fan made']} tone="dark" duration={40} />
      <div className="max-w-6xl space-y-3 px-4 py-8 text-xs leading-relaxed sm:px-6 mx-auto text-muted">
        <p>{t('disclaimer')}</p>
        <p>{t('legal')}</p>
        <p>
          {t('sources')}{' '}
          <ExternalLink href="https://zenless-zone-zero.fandom.com/wiki/Phaethon%27s_Story">
            zenless-zone-zero.fandom.com
          </ExternalLink>
        </p>
        <p data-testid="guide-credits">
          {t('guides')}{' '}
          {parts.map((part, i) => {
            if (part.type === 'literal') return <span key={i}>{part.value}</span>
            const s = siteByName.get(part.value)
            if (!s) return <span key={i}>{part.value}</span>
            return (
              <ExternalLink key={s.host} href={s.url}>
                {s.name}
              </ExternalLink>
            )
          })}
          .
        </p>
      </div>
    </footer>
  )
}
