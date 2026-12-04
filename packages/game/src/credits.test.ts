import { describe, expect, it } from 'vitest'
import { builds, GUIDE_SITES, teamGuides, WIKI_HOST } from './index'

const credited = new Set<string>([...GUIDE_SITES.map((s) => s.host), WIKI_HOST])

describe('credits', () => {
  it('credits every site a build or team guide cites', () => {
    const cited = [
      ...builds.flatMap((b) => b.sources.map((s) => s.url)),
      ...teamGuides.flatMap((g) => g.sources.map((s) => s.url)),
    ]
    expect(cited.length).toBeGreaterThan(0)
    for (const url of cited) expect(credited, url).toContain(new URL(url).host)
  })

  it('links each credited site over https', () => {
    for (const site of GUIDE_SITES) expect(new URL(site.url).protocol).toBe('https:')
  })
})
