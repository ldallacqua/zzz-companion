import { agentShortName, type Locale } from '@zzz/core'
import { agentsById } from '@zzz/game/agents'
import { teamGuides } from '@zzz/game/teams'
import type { Metadata } from 'next'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { RouteMessages } from '@/components/route-messages'
import { TeamView } from '@/components/team-view'
import { localizedAlternates } from '@/lib/seo'

/**
 * One static page per team guide's anchor (docs/features/teams.md). Like build pages, a spoiler
 * anchor's page and metadata are generic and `noindex` (ADR 0010), and its lineups appear only
 * after the reader shows or owns the Agent.
 */
export const dynamicParams = false

export function generateStaticParams() {
  return teamGuides.map((g) => ({ agent: g.anchor }))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/teams/[agent]'>): Promise<Metadata> {
  const { locale, agent: id } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: 'teams' })
  const agent = agentsById.get(id)
  const alternates = localizedAlternates(locale, `/teams/${id}`)
  if (!agent || agent.spoiler) {
    return {
      title: t('pageKicker'),
      description: t('metaDescription'),
      alternates,
      robots: { index: false, follow: true },
    }
  }
  return {
    title: t('docTitle', { name: agentShortName(agent)[locale as Locale] }),
    description: t('agentMetaDescription', { name: agent.name[locale as Locale] }),
    alternates,
  }
}

export default async function Page({ params }: PageProps<'/[locale]/teams/[agent]'>) {
  const { locale, agent } = await params
  setRequestLocale(locale as Locale)
  // Only the id crosses to the client component (a spoiler Agent's name must not be serialised).
  const { builds, teams } = await getMessages()
  return (
    <RouteMessages messages={{ builds, teams }}>
      <TeamView anchorId={agent} />
    </RouteMessages>
  )
}
