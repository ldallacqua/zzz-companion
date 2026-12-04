import type { CSSProperties } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { teamGuidesByAnchor } from '@zzz/game'
import { InferenceNote, TeamLineup } from './team-lineup'

const sunbringer = teamGuidesByAnchor.get('sunbringer')!

const meta = {
  title: 'Teams/TeamLineup',
  component: TeamLineup,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="max-w-5xl" style={{ '--agent': '#ffa94d' } as CSSProperties}>
        <Story />
      </div>
    ),
  ],
  args: { lineup: sunbringer.lineups[0]!, roster: { owned: {}, revealed: [], potential: {} } },
} satisfies Meta<typeof TeamLineup>

export default meta
type Story = StoryObj<typeof meta>

/** No roster: three slots in game order, each with a one-line reason (Bangboo sit lower on the page). */
export const Guest: Story = {
  play: async ({ canvas, userEvent }) => {
    const slots = within(canvas.getByTestId('lineup-slots'))
    for (const id of ['robin', 'sunbringer', 'roxy'])
      await expect(slots.getByTestId(`slot-${id}`)).toBeVisible()
    await expect(canvas.getByText('Starts on field')).toBeVisible()
    await expect(canvas.queryByTestId('lineup-bangboo')).toBeNull()
    await expect(canvas.queryByTestId('why-not')).toBeNull()
    // Alternatives fold away.
    await userEvent.click(canvas.getByText('3 alternatives'))
    await expect(canvas.getByTestId('alt-norma')).toBeVisible()
  },
}

/** With a roster: Mindscapes, who'd take a missing slot, and why owned Agents don't fit. */
export const WithRoster: Story = {
  args: {
    roster: {
      owned: { robin: 0, sunbringer: 1, norma: 0, yuzuha: 2 },
      revealed: [],
      potential: {},
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('slot-sunbringer')).toHaveTextContent('M1')
    await expect(canvas.getByTestId('slot-roxy')).toHaveTextContent('Not owned')
    await expect(canvas.getByTestId('playing')).toHaveTextContent('You’d play Norma')
    await expect(canvas.getByTestId('why-not')).toHaveTextContent('Yuzuha')
  },
}

const juFufu = sunbringer.lineups.find((l) => l.id === 'ju-fufu')!

/** A slot that needs Potential (ADR 0020): the requirement, the reader's level, and where to set it. */
export const NeedsPotential: Story = {
  args: {
    lineup: juFufu,
    roster: { owned: { robin: 0, sunbringer: 0, 'ju-fufu': 0 }, revealed: [], potential: {} },
  },
  play: async ({ canvas }) => {
    const need = within(canvas.getByTestId('slot-ju-fufu')).getByTestId('slot-potential')
    await expect(need).toHaveTextContent('Needs Potential 1 · you have 0')
    await expect(need).toHaveAttribute('data-met', 'false')
    await expect(within(need).getByRole('link', { name: 'Set it in My Agents' })).toBeVisible()
  },
}

/** Met: the same line, ticked, with no link. */
export const PotentialMet: Story = {
  args: {
    lineup: juFufu,
    roster: {
      owned: { robin: 0, sunbringer: 0, 'ju-fufu': 0 },
      revealed: [],
      potential: { 'ju-fufu': 2 },
    },
  },
  play: async ({ canvas }) => {
    const need = canvas.getByTestId('slot-potential')
    await expect(need).toHaveTextContent('You have Potential 2 (this team needs 1)')
    await expect(need).toHaveAttribute('data-met', 'true')
    await expect(within(need).queryByRole('link')).toBeNull()
  },
}

/** Our own deduction, and what to check in the game. */
export const Inference: Story = {
  render: () => (
    <InferenceNote
      inferred
      confirmInGame={{ en: 'The Quick Assist prompt shows her.', 'pt-BR': 'O aviso mostra ela.' }}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Our call, from the guides’ rules')).toBeVisible()
    await expect(canvas.getByText(/Check in game:/)).toBeVisible()
  },
}
