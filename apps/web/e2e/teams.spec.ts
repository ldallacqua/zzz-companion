import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { agents, teamGuides } from '@zzz/game'
import { seedProgress } from './helpers'

/** A guest roster on this device, as My Agents would have saved it. */
async function seedRoster(page: Page, owned: Record<string, number>) {
  await page.addInitScript((o) => {
    if (localStorage.getItem('zzz-roster') === null) {
      const state = { owned: o, owner: null, dirty: false, revealed: [], nudgeDismissed: true }
      localStorage.setItem('zzz-roster', JSON.stringify({ state, version: 1 }))
    }
  }, owned)
}

/** Opens the page and waits for the roster to hydrate (nothing is aria-busy any more). */
async function open(page: Page, path: string) {
  await page.goto(path)
  await expect(page.locator('[aria-busy]')).toHaveCount(0)
}

async function expectNoSeriousA11yIssues(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''))
  expect(serious).toEqual([])
}

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

const SECTIONS = {
  en: ['The team', 'Team order', 'Rotation', 'Builds for this team', 'Bangboo', 'How to improve'],
  'pt-BR': [
    'A equipe',
    'Ordem da equipe',
    'Rotação',
    'Builds nesta equipe',
    'Bangboo',
    'Como melhorar',
  ],
}

test.describe('Teams', () => {
  test.beforeEach(async ({ page }) => {
    await seedProgress(page, null)
  })

  test('the index shows every guide, with a nudge to mark Agents', async ({ page }) => {
    await open(page, '/en/teams/')
    await expect(page.getByRole('heading', { level: 1, name: 'Teams' })).toBeVisible()
    await expect(page.getByTestId('teams-hint')).toBeVisible()
    await expect(page.getByTestId('teams-ready')).toHaveCount(0)
    for (const g of teamGuides)
      await expect(page.getByTestId(`team-card-${g.anchor}-${g.lineups[0]!.id}`)).toBeVisible()
  })

  test('with a roster, what the reader can field comes first', async ({ page }) => {
    await seedRoster(page, { jane: 0, anby: 0, nicole: 1 })
    await open(page, '/en/teams/')
    await expect(page.getByTestId('teams-hint')).toHaveCount(0)
    const card = page.getByTestId('teams-ready').getByTestId('team-card-jane-free')
    await expect(card).toContainText('Ready')
    await card.click()
    await expect(page).toHaveURL(/\/en\/teams\/jane\/#free$/)
    await expect(page.getByRole('radio', { name: 'With Anby and Nicole (free)' })).toBeChecked()
  })

  for (const locale of ['en', 'pt-BR'] as const) {
    test(`a team page has its sections in order, Bangboo near the end (${locale})`, async ({
      page,
    }) => {
      await open(page, `/${locale}/teams/sunbringer/`)
      const headings = await page.getByRole('heading', { level: 2 }).allTextContents()
      expect(headings.map((h) => h.trim()).filter((h) => SECTIONS[locale].includes(h))).toEqual(
        SECTIONS[locale],
      )
      // Sources are credited once, in the footer (ADR 0017), not on the page.
      await expect(page.getByTestId('trust')).not.toContainText(
        locale === 'en' ? 'source' : 'fonte',
      )
      await expect(page.getByTestId('guide-credits')).toContainText('Prydwen')
    })
  }

  test('“Your best” is the best lineup the reader can field; switching keeps a link', async ({
    page,
  }) => {
    await seedRoster(page, { robin: 0, sunbringer: 0, nicole: 6 })
    await open(page, '/en/teams/sunbringer/')
    await expect(page.getByTestId('answer-best')).toContainText('With Roxy')
    await expect(page.getByTestId('answer-yours')).toContainText('With Nicole')
    await page.getByRole('radio', { name: 'With Nicole' }).click()
    await expect(page).toHaveURL(/#nicole$/)
    await expect(page.getByTestId('slot-nicole')).toContainText('M6')
    await page.reload()
    await expect(page.getByRole('radio', { name: 'With Nicole' })).toBeChecked()
  })

  test('Potential decides a lineup: set it in My Agents and the team page follows (ADR 0020)', async ({
    page,
  }) => {
    await seedRoster(page, { robin: 0, sunbringer: 0, nicole: 6, 'ju-fufu': 0, jane: 0 })
    await open(page, '/en/teams/sunbringer/#ju-fufu')
    await expect(page.getByTestId('answer-yours')).toContainText('With Nicole')
    const need = page.getByTestId('slot-ju-fufu').getByTestId('slot-potential')
    await expect(need).toContainText('Needs Potential 1 · you have 0')
    // The lineup on show says what's missing, even when the answer cards name other lineups.
    await expect(page.getByTestId('team').getByTestId('lineup-label')).toContainText(
      'Ju Fufu needs Potential 1',
    )
    await need.getByRole('link', { name: 'Set it in My Agents' }).click()
    await expect(page).toHaveURL(/\/en\/agents\/?$/) // the ?agent= parameter is dropped
    await expect(page.locator('[aria-busy]')).toHaveCount(0)
    await expect(page.getByRole('searchbox', { name: 'Search Agents' })).toHaveValue('Ju Fufu')

    // The plan names the next buy: the level that unlocks a better team.
    await expect(page.getByTestId('potential-next')).toHaveText('Next: Ju Fufu, Potential 1')
    await page.getByRole('button', { name: 'Ju Fufu: Potential P0. Change' }).click()
    await page
      .getByRole('dialog', { name: 'Potential · Ju Fufu' })
      .getByRole('radio', { name: 'P1' })
      .click()
    await expect(page.getByRole('button', { name: 'Ju Fufu: Potential P1. Change' })).toBeVisible()
    await expect(page.getByTestId('potential-next')).toHaveText('Next: Jane, Potential 1')

    await open(page, '/en/teams/sunbringer/')
    await expect(page.getByTestId('answer-yours')).toContainText('With Ju Fufu')
    await page.reload() // kept on this device
    await expect(page.getByTestId('answer-yours')).toContainText('With Ju Fufu')
  })

  test('the section index scrolls without losing the lineup', async ({ page }) => {
    await open(page, '/en/teams/jane/#seth')
    await page
      .getByRole('navigation', { name: 'Sections' })
      .getByRole('link', { name: 'Bangboo' })
      .click()
    await expect(page.getByRole('heading', { level: 2, name: 'Bangboo' })).toBeInViewport()
    await expect(page).toHaveURL(/#seth$/)
  })

  test('the rotation follows the lineup switch, step by step with keycaps', async ({ page }) => {
    await open(page, '/en/teams/sunbringer/#nicole')
    const rotation = page.getByTestId('team-rotation')
    await expect(rotation.getByTestId('rotation-before')).toContainText('Chain Attack to manual')
    await expect(rotation.getByTestId('rotation-phase-stun')).toContainText('Nicole')
    await expect(rotation.locator('kbd[title="Ultimate"]').first()).toBeVisible()
    await page.getByRole('radio', { name: 'With Anby (free)' }).click()
    await expect(rotation.getByTestId('rotation-phase-neutral')).toContainText('Anby')
    await expect(rotation.getByTestId('rotation-phase-stun')).not.toContainText('Nicole')
    // Ranks, never quantifies (ADR 0016): no guide percentages in the steps.
    await expect(rotation).not.toContainText('%')
  })

  test('the rotation reads in pt-BR, keys included', async ({ page }) => {
    await open(page, '/pt-BR/teams/jane/#seth')
    const rotation = page.getByTestId('team-rotation')
    await expect(rotation.getByRole('heading', { name: 'O ciclo em resumo' })).toBeVisible()
    // Icons, named in the legend (and as each keycap's text for screen readers).
    await expect(rotation.locator('kbd', { hasText: 'Segurar Básico' }).first()).toBeVisible()
    const legend = rotation.getByTestId('input-legend').first()
    await legend.getByText('O que significam os ícones').click()
    await expect(legend.getByText('Segurar Básico', { exact: true })).toBeVisible()
    // Each phase card repeats its own icons, where the reader is mid-fight.
    await expect(
      rotation.getByTestId('rotation-phase-stun').getByTestId('input-legend'),
    ).toHaveCount(1)
    await rotation.getByText('O que significam os termos').click()
    await expect(rotation.getByText('Salchow Jump', { exact: true })).toBeVisible()
  })

  test('Builds and Teams share a tab, with a switch between them', async ({ page }) => {
    await open(page, '/en/builds/')
    const hub = page.getByRole('navigation', { name: 'Builds and teams' })
    await expect(hub.getByRole('link', { name: 'Builds' })).toHaveAttribute('aria-current', 'page')
    await hub.getByRole('link', { name: 'Teams' }).click()
    await expect(page).toHaveURL(/\/en\/teams\/$/)
    await expect(
      page
        .getByRole('navigation', { name: 'Builds and teams' })
        .getByRole('link', { name: 'Teams' }),
    ).toHaveAttribute('aria-current', 'page')
  })

  test('a build page lists the teams the Agent plays in, each opening its rotation', async ({
    page,
  }) => {
    await open(page, '/en/builds/robin/')
    const panel = page.getByTestId('best-teams')
    await expect(panel.getByTestId('team-card-sunbringer-stun')).toContainText('See the rotation')
    await expect(page.getByText('Soon', { exact: true })).toHaveCount(0)

    // The first lineup: the page lands on the rotation, and the address keeps no hash.
    await panel.getByTestId('team-card-sunbringer-stun').click()
    await expect(page).toHaveURL(/\/en\/teams\/sunbringer\/$/)
    await expect(page.getByRole('heading', { name: 'Rotation', level: 2 })).toBeFocused()
    await expect(page.getByTestId('team-rotation')).toBeInViewport()

    // Another lineup: it is selected, and the address keeps only the lineup.
    await open(page, '/en/builds/robin/')
    await page.getByTestId('best-teams').getByTestId('team-card-sunbringer-nicole').click()
    await expect(page).toHaveURL(/\/en\/teams\/sunbringer\/#nicole$/)
    await expect(page.getByRole('heading', { name: 'Rotation', level: 2 })).toBeFocused()
    await expect(page.getByTestId('team-rotation').getByTestId('lineup-label')).toHaveText(
      /With Nicole/,
    )

    await open(page, '/en/builds/billy/')
    await expect(page.getByTestId('best-teams')).toContainText(
      'No team guide for Billy yet, so no rotation either.',
    )
  })

  test('no spoiler Agent is in the HTML of the team pages', async ({ request }) => {
    const spoilers = agents.filter((a) => a.spoiler)
    const needles = spoilers.flatMap((a) => [a.name.en, a.icon.split('/revision')[0]!])
    for (const locale of ['en', 'pt-BR']) {
      for (const path of ['teams/', ...teamGuides.map((g) => `teams/${g.anchor}/`)]) {
        const html = await (await request.get(`/${locale}/${path}`)).text()
        expect(
          needles.filter((n) => html.includes(n)),
          `${locale}/${path}`,
        ).toEqual([])
      }
    }
  })

  test('fits a 360px screen in pt-BR, with no axe violations', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'one phone viewport is enough')
    await page.setViewportSize({ width: 360, height: 780 })
    await seedRoster(page, { jane: 1, seth: 0 })
    for (const path of ['/pt-BR/teams/', '/pt-BR/teams/jane/', '/pt-BR/teams/sunbringer/#nicole']) {
      await open(page, path)
      await page.waitForLoadState('networkidle')
      expect(await overflow(page), path).toBeLessThanOrEqual(0)
      await expectNoSeriousA11yIssues(page)
    }
  })

  test('has no horizontal overflow and no axe violations', async ({ page }) => {
    await seedRoster(page, { robin: 0, sunbringer: 2 })
    for (const path of ['/en/teams/', '/en/teams/sunbringer/']) {
      await open(page, path)
      await page.waitForLoadState('networkidle')
      expect(await overflow(page), path).toBeLessThanOrEqual(0)
      await expectNoSeriousA11yIssues(page)
    }
  })
})
