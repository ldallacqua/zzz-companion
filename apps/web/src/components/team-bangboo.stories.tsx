import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'
import { teamGuidesByAnchor } from '@zzz/game'
import { TeamBangboo } from './team-bangboo'

const sunbringer = teamGuidesByAnchor.get('sunbringer')!
const jane = teamGuidesByAnchor.get('jane')!

const meta = {
  title: 'Teams/TeamBangboo',
  component: TeamBangboo,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="max-w-5xl">
        <Story />
      </div>
    ),
  ],
  args: { lineup: sunbringer.lineups[0]! },
} satisfies Meta<typeof TeamBangboo>

export default meta
type Story = StoryObj<typeof meta>

/** Ranked for the lineup, each with whether its bonus turns on and where to get it. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('bangboo-sleepwalkerboo')).toHaveTextContent('Bonus on')
    await expect(canvas.getAllByRole('heading', { level: 3 }).length).toBeGreaterThan(0)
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
