'use client'

import { useLocale, useTranslations } from 'next-intl'
import { GUIDE_SITES } from '@zzz/game'
import { Marquee } from '@zzz/ui'

const siteByName = new Map<string, (typeof GUIDE_SITES)[number]>(
  GUIDE_SITES.map((s) => [s.name, s]),
)

const linkClass =
  'text-foreground underline decoration-primary underline-offset-4 hover:text-primary'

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
      <div className="max-w-6xl space-y-2 px-4 py-8 text-xs leading-relaxed sm:px-6 mx-auto text-muted">
        <p>{t('disclaimer')}</p>
        <p>{t('legal')}</p>
        <p>
          {t('sources')}{' '}
          <a
            className={linkClass}
            href="https://zenless-zone-zero.fandom.com/wiki/Phaethon%27s_Story"
            target="_blank"
            rel="noreferrer"
          >
            zenless-zone-zero.fandom.com
          </a>
        </p>
        <p data-testid="guide-credits">
          {t('guides')}{' '}
          {parts.map((part, i) => {
            if (part.type === 'literal') return <span key={i}>{part.value}</span>
            const s = siteByName.get(part.value)
            if (!s) return <span key={i}>{part.value}</span>
            return (
              <a key={s.host} className={linkClass} href={s.url} target="_blank" rel="noreferrer">
                {s.name}
              </a>
            )
          })}
          .
        </p>
      </div>
    </footer>
  )
}
