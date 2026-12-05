import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'
import { agentsById, buildsByAgent } from '@zzz/game'
import { LoadoutBoard } from './loadout-board'

const meta = {
  title: 'Builds/LoadoutBoard',
  component: LoadoutBoard,
  tags: ['autodocs'],
  args: {
    agent: agentsById.get('ellen')!,
    variant: buildsByAgent.get('ellen')!.variants[0]!,
  },
} satisfies Meta<typeof LoadoutBoard>

export default meta
type Story = StoryObj<typeof meta>

/** Slots 1–3 recede (fixed main stats); 4–6 show the stat to aim for, then the fallbacks. */
export const Default: Story = {
  play: async ({ canvas }) => {
    const slots = canvas.getByRole('list', { name: 'Drive Disc main stats, slots 1 to 6' })
    await expect(slots.querySelectorAll('li')).toHaveLength(6)
    await expect(canvas.getByText('Slot 5: PEN Ratio, then Ice DMG Bonus')).toBeInTheDocument()
    await expect(canvas.getByText('Slot 1: HP (Fixed)')).toBeInTheDocument()
    await expect(canvas.getByTestId('set-placement')).toHaveTextContent(
      'Sets have no fixed slot: put the 4-piece set in any 4 slots and the 2-piece set in the other 2.',
    )
  },
}

/**
 * Where the game puts the slots: 1–3 down the left, 6–4 down the right, the middle two (2 and 5)
 * further out, so the six read as the game's hexagon.
 */
export const GameLayout: Story = {
  play: async ({ canvas }) => {
    const [s1, s2, s3, s4, s5, s6] = [1, 2, 3, 4, 5, 6].map((n) =>
      canvas.getByTestId(`slot-${n}`).getBoundingClientRect(),
    ) as [DOMRect, DOMRect, DOMRect, DOMRect, DOMRect, DOMRect]
    // Rows: 1 and 6 on top, 2 and 5 in the middle, 3 and 4 at the bottom.
    await expect(Math.abs(s1.top - s6.top)).toBeLessThan(1)
    await expect(Math.abs(s2.top - s5.top)).toBeLessThan(1)
    await expect(Math.abs(s3.top - s4.top)).toBeLessThan(1)
    await expect(s1.bottom).toBeLessThanOrEqual(s2.top)
    await expect(s2.bottom).toBeLessThanOrEqual(s3.top)
    // Sides: 1–3 on the left, 4–6 on the right.
    for (const left of [s1, s2, s3]) {
      for (const right of [s4, s5, s6]) await expect(left.right).toBeLessThan(right.left)
    }
    // The middle two stand further out than the corners.
    await expect(s2.left).toBeLessThan(Math.min(s1.left, s3.left))
    await expect(s5.right).toBeGreaterThan(Math.max(s4.right, s6.right))
  },
}

/** Owning a lower pick adds the "Best you have" line under the top W-Engine. */
export const BestYouHave: Story = {
  args: { best: { id: 'starlight-engine', rank: 6 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('best-you-have')).toHaveTextContent(
      'Best you have: Starlight Engine · #6',
    )
  },
}

/** Ties in a slot ("ATK% / Anomaly Prof. / CRIT Rate"). */
export const Ties: Story = {
  args: { agent: agentsById.get('rina')!, variant: buildsByAgent.get('rina')!.variants[0]! },
}

/** Another variant of the same Agent (Caesar's Anomaly build changes slot 4). */
export const OtherVariant: Story = {
  args: { agent: agentsById.get('caesar')!, variant: buildsByAgent.get('caesar')!.variants[1]! },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Slot 4: Anomaly Proficiency/)).toBeInTheDocument()
  },
}

/** No specific 2-piece set in the sources: the other two slots can be any set. */
export const AnyTwoPiece: Story = {
  args: { agent: agentsById.get('evelyn')!, variant: buildsByAgent.get('evelyn')!.variants[0]! },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('any-two-piece')).toHaveTextContent('Any set')
  },
}

/** Portuguese in a phone-width column: long stat names wrap inside their slot. */
export const Portuguese: Story = {
  globals: { locale: 'pt-BR' },
  decorators: [
    (Story) => (
      <div className="w-[328px]">
        <Story />
      </div>
    ),
  ],
  args: { agent: agentsById.get('yanagi')!, variant: buildsByAgent.get('yanagi')!.variants[0]! },
}
