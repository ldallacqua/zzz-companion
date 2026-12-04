import type { Locale } from '@zzz/core'
import type { Metadata } from 'next'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { RouteMessages } from '@/components/route-messages'
import { TeamsView } from '@/components/teams-view'
import { localizedAlternates } from '@/lib/seo'

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/teams'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'teams' })
  return {
    title: t('title'),
    description: t('metaDescription'),
    alternates: localizedAlternates(locale, '/teams'),
  }
}

export default async function Page({ params }: PageProps<'/[locale]/teams'>) {
  const { locale } = await params
  setRequestLocale(locale as Locale)
  // The hub switch and the classified tiles use `builds` strings.
  const { builds, teams } = await getMessages()
  return (
    <RouteMessages messages={{ builds, teams }}>
      <TeamsView />
    </RouteMessages>
  )
}
