import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'
import { TeamsView } from './teams-view'

const meta = {
  title: 'Screens/Teams',
  component: TeamsView,
  tags: ['autodocs'],
  parameters: { nextjs: { navigation: { pathname: '/en/teams' } } },
  decorators: [
    (Story) => (
      <main className="max-w-6xl mx-auto">
        <Story />
      </main>
    ),
  ],
} satisfies Meta<typeof TeamsView>

export default meta
type Story = StoryObj<typeof meta>

/** No roster: every team guide's best lineup, and a nudge to mark Agents. */
export const Guest: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Teams' })).toBeVisible()
    await expect(canvas.getByRole('link', { name: 'Teams' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(canvas.getByTestId('teams-hint')).toBeVisible()
    await expect(canvas.getByTestId('team-card-sunbringer-stun')).toBeVisible()
    await expect(canvas.getByTestId('team-card-jane-premium')).toBeVisible()
    await expect(canvas.queryByTestId('teams-ready')).toBeNull()
  },
}

/** With a roster: what the reader can field now, then what's one Agent away. */
export const WithRoster: Story = {
  parameters: { roster: { owned: { jane: 0, anby: 0, nicole: 0, robin: 0, sunbringer: 0 } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('teams-ready')).toBeVisible()
    await expect(canvas.getByTestId('team-card-jane-free')).toBeVisible()
    await expect(canvas.queryByTestId('teams-hint')).toBeNull()
  },
}
