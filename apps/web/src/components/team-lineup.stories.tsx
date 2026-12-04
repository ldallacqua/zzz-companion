import type { CSSProperties } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { teamGuidesByAnchor } from '@zzz/game'
import { InferenceNote, TeamLineup } from './team-lineup'

const sunbringer = teamGuidesByAnchor.get('sunbringer')!
const jane = teamGuidesByAnchor.get('jane')!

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
  args: { lineup: sunbringer.lineups[0]!, roster: { owned: {}, revealed: [] } },
} satisfies Meta<typeof TeamLineup>

export default meta
type Story = StoryObj<typeof meta>

/** No roster: three slots in game order, the Bangboo ranked, each with a one-line reason. */
export const Guest: Story = {
  play: async ({ canvas, userEvent }) => {
    const slots = within(canvas.getByTestId('lineup-slots'))
    for (const id of ['robin', 'sunbringer', 'roxy'])
      await expect(slots.getByTestId(`slot-${id}`)).toBeVisible()
    await expect(canvas.getByText('Starts on field')).toBeVisible()
    await expect(canvas.getByTestId('bangboo-sleepwalkerboo')).toHaveTextContent('Bonus on')
    await expect(canvas.queryByTestId('why-not')).toBeNull()
    // Alternatives fold away.
    await userEvent.click(canvas.getByText('3 alternatives'))
    await expect(canvas.getByTestId('alt-norma')).toBeVisible()
  },
}

/** With a roster: Mindscapes, who'd take a missing slot, and why owned Agents don't fit. */
export const WithRoster: Story = {
  args: { roster: { owned: { robin: 0, sunbringer: 1, norma: 0, yuzuha: 2 }, revealed: [] } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('slot-sunbringer')).toHaveTextContent('M1')
    await expect(canvas.getByTestId('slot-roxy')).toHaveTextContent('Not owned')
    await expect(canvas.getByTestId('playing')).toHaveTextContent('You’d play Norma')
    await expect(canvas.getByTestId('why-not')).toHaveTextContent('Yuzuha')
  },
}

/** A Bangboo whose bonus doesn't turn on (Bangvolver needs 2 Physical Agents; this has 1). */
export const BonusOff: Story = {
  args: {
    lineup: {
      ...jane.lineups[2]!,
      bangboo: [
        {
          id: 'bangvolver',
          standing: 'alternative',
          why: { en: 'Example only.', 'pt-BR': 'Só um exemplo.' },
          sources: [],
          inferred: false,
        },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('bangboo-bangvolver')).toHaveTextContent('Bonus off')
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
