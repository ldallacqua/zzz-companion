import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { PotentialPlan } from './potential-plan'

/** A few Agents: three with Potential (Jane, Ju Fufu, Ellen) and Sunbringer's teams. */
const owned = { jane: 0, 'ju-fufu': 0, ellen: 0, robin: 0, sunbringer: 0, nicole: 6, seth: 0 }

const meta = {
  title: 'Agents/PotentialPlan',
  component: PotentialPlan,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
  args: { owned, potential: {} },
} satisfies Meta<typeof PotentialPlan>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Folded, it names the next buy; unfolded, the whole order. Ju Fufu's level 1 comes first: it
 * lets the reader field a better Sunbringer lineup than the one they have. Then level 1 for the
 * others (Jane first: she's already in a team they can field).
 */
export const FirstBuy: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByTestId('potential-next')).toHaveTextContent(
      'Next: Ju Fufu, Potential 1',
    )
    await userEvent.click(canvas.getByText('Potential: what to buy first'))
    const steps = within(canvas.getByTestId('potential-steps')).getAllByRole('listitem')
    await expect(steps[0]).toHaveTextContent('Ju Fufu → Potential 1')
    await expect(steps[0]).toHaveTextContent('Unlocks the lineup “With Ju Fufu” (Sunbringer)')
    await expect(steps[0]).toHaveTextContent('costs 1,000')
    await expect(steps[1]).toHaveTextContent('Jane → Potential 1')
    await expect(steps[1]).toHaveTextContent('Reworks the kit')
  },
}

/** Ju Fufu at level 1: her next level only adds stats, so it drops below everyone's level 1. */
export const AfterTheFirst: Story = {
  args: { potential: { 'ju-fufu': 1 } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByTestId('potential-next')).toHaveTextContent('Next: Jane, Potential 1')
    await userEvent.click(canvas.getByText('Potential: what to buy first'))
    const steps = within(canvas.getByTestId('potential-steps')).getAllByRole('listitem')
    await expect(steps.at(-1)).toHaveTextContent('Ju Fufu → Potential 2')
    await expect(steps.at(-1)).toHaveTextContent('Stats only')
  },
}

/** No Agent with Potential owned (or all maxed): nothing to show. */
export const Nothing: Story = {
  args: { owned: { robin: 0, nicole: 6 } },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid=potential-plan]')).toBeNull()
  },
}
