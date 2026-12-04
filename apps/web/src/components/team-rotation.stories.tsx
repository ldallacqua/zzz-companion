import type { CSSProperties } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent } from 'storybook/test'
import { agentsById, teamGuidesByAnchor } from '@zzz/game'
import { agentColor } from './agent-tile'
import { TeamRotation } from './team-rotation'

const sunbringer = teamGuidesByAnchor.get('sunbringer')!
const jane = teamGuidesByAnchor.get('jane')!
const lineup = (guide: typeof jane, id: string) => guide.lineups.find((l) => l.id === id)!

const meta = {
  title: 'Teams/TeamRotation',
  component: TeamRotation,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div
        className="max-w-3xl"
        style={{ '--agent': agentColor(agentsById.get('sunbringer')!) } as CSSProperties}
      >
        <Story />
      </div>
    ),
  ],
  args: { lineup: lineup(sunbringer, 'nicole'), roster: null },
} satisfies Meta<typeof TeamRotation>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Sunbringer with Nicole: a setting to change first, the loop at a glance, three phases (the burst
 * has two other ways it can go), mistakes and the terms.
 */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('rotation-before')).toHaveTextContent('Chain Attack to manual')
    const summary = canvas.getByTestId('rotation-summary')
    // The run sheet's own lines (each line's inputs are a nested list).
    await expect(summary.querySelector('ol')!.children).toHaveLength(5)
    await expect(canvas.getByTestId('rotation-phase-stun')).toHaveTextContent('Nicole')
    await expect(canvas.getAllByTestId('rotation-branch').length).toBeGreaterThan(1)
    await expect(canvas.getByTestId('rotation-mistakes')).toBeVisible()
  },
}

/** The terms sheet is closed by default and opens on tap. */
export const Terms: Story = {
  play: async ({ canvas }) => {
    const terms = canvas.getByTestId('rotation-terms')
    await expect(terms).not.toHaveAttribute('open')
    await userEvent.click(canvas.getByText('What the terms mean'))
    await expect(terms).toHaveAttribute('open')
    await expect(canvas.getByText('Wishcore')).toBeVisible()
  },
}

/** Jane with Seth and Yuzuha: no setting to change, no opener; the loop runs most of the fight. */
export const JaneWithSeth: Story = {
  args: { lineup: lineup(jane, 'seth') },
  play: async ({ canvas }) => {
    await expect(canvas.queryByTestId('rotation-before')).toBeNull()
    await expect(canvas.queryByTestId('rotation-phase-opener')).toBeNull()
    await expect(canvas.getByTestId('rotation-phase-neutral')).toHaveTextContent('Yuzuha')
  },
}

/** Our own deduction (combining each Agent's guide) is labelled, with what to check in game. */
export const Inferred: Story = {
  args: { lineup: lineup(jane, 'premium') },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('inference')).toHaveTextContent('Eye of the Storm')
  },
}

/** A lineup not researched yet says so instead of an empty block. */
export const NotYet: Story = {
  args: { lineup: { ...lineup(jane, 'free'), rotation: undefined } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('rotation-soon')).toBeVisible()
  },
}
