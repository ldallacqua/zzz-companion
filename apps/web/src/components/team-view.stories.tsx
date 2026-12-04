import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, waitFor } from 'storybook/test'
import { TeamView } from './team-view'

const meta = {
  title: 'Screens/Team',
  component: TeamView,
  tags: ['autodocs'],
  parameters: { nextjs: { navigation: { pathname: '/en/teams/sunbringer' } } },
  decorators: [
    (Story) => (
      <main className="max-w-6xl mx-auto">
        <Story />
      </main>
    ),
  ],
  args: { anchorId: 'sunbringer' },
} satisfies Meta<typeof TeamView>

export default meta
type Story = StoryObj<typeof meta>

const SECTIONS = [
  'The team',
  'Team order',
  'Rotation',
  'Builds for this team',
  'Bangboo',
  'How to improve',
]

/**
 * No roster: the best lineup first, a nudge to mark Agents, and every section in order. The gear
 * itself is on the build pages: here, only what this team changes (ADR 0018).
 */
export const Guest: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Sunbringer' })).toBeVisible()
    await expect(canvas.getByTestId('answer-best')).toHaveTextContent('With Roxy')
    await expect(canvas.getByTestId('answer-hint')).toBeVisible()
    const headings = canvas.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    await expect(headings.filter((h) => SECTIONS.includes(h ?? ''))).toEqual(SECTIONS)
    // No sources or "do the sites agree?" on the page: they're credited in the footer (ADR 0017).
    await expect(canvas.getByTestId('trust')).not.toHaveTextContent(/source/i)
    await expect(canvas.queryByRole('heading', { name: 'Sources' })).toBeNull()
    await expect(canvas.getByTestId('order-edges')).toHaveTextContent(
      'Robin → Sunbringer: Quick Assist',
    )
    // Robin's W-Engine does more in this team; Sunbringer's and Roxy's builds don't change here,
    // so they share one line instead of two empty cards.
    await expect(canvas.getByTestId('team-build-robin')).toHaveTextContent('Laceration')
    await expect(canvas.queryByTestId('team-build-roxy')).toBeNull()
    await expect(canvas.getByTestId('team-builds-unchanged')).toHaveTextContent(
      'Nothing changes for Sunbringer and Roxy in this team: use their full builds.',
    )
    await expect(canvas.getByRole('link', { name: /Full build: Roxy/ })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /I have it/ })).toBeNull()
  },
}

/** The reader can field the Nicole lineup but not the best one: "Your best" says so. */
export const YourBest: Story = {
  parameters: { roster: { owned: { robin: 0, sunbringer: 0, nicole: 6 } } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByTestId('answer-yours')).toHaveTextContent('With Nicole')
    await expect(canvas.getByTestId('answer-yours')).toHaveTextContent('You can field this today')
    await userEvent.click(canvas.getByRole('button', { name: 'Show this lineup: With Nicole' }))
    await waitFor(() => expect(window.location.hash).toBe('#nicole'))
    // The button is gone ("Shown below"): focus moves to the lineup it opened, not the page.
    await waitFor(() =>
      expect(canvas.getByRole('heading', { level: 2, name: 'The team' })).toHaveFocus(),
    )
    await expect(canvas.getByTestId('slot-nicole')).toHaveTextContent('M6')
  },
}

/** Nothing fieldable yet: the nearest lineup and who it still needs. */
export const NoneReady: Story = {
  parameters: { roster: { owned: { sunbringer: 0 } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('answer-yours')).toHaveTextContent('can’t field any')
  },
}

/** Switching lineups changes the whole page and the URL hash (a shareable link). */
export const SwitchLineup: Story = {
  args: { anchorId: 'jane' },
  parameters: { nextjs: { navigation: { pathname: '/en/teams/jane' } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'With Seth and Yuzuha' }))
    await waitFor(() => expect(window.location.hash).toBe('#seth'))
    await expect(canvas.getByTestId('slot-seth')).toBeVisible()
    await expect(canvas.getByTestId('order-edges')).toHaveTextContent('Seth → Jane: Held Basic')
    await userEvent.click(canvas.getByRole('radio', { name: 'With Velina and Remielle' }))
    await waitFor(() => expect(window.location.hash).toBe(''))
  },
}
