import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'
import { ObtainLine, StandingBadge } from './standing-badge'

const meta = {
  title: 'Teams/StandingBadge',
  component: StandingBadge,
  tags: ['autodocs'],
  args: { standing: 'best' },
} satisfies Meta<typeof StandingBadge>

export default meta
type Story = StoryObj<typeof meta>

/** All four standings side by side. */
export const All: Story = {
  render: () => (
    <div className="gap-2 flex">
      <StandingBadge standing="best" />
      <StandingBadge standing="alternative" />
      <StandingBadge standing="free" />
      <StandingBadge standing="skip" />
    </div>
  ),
  play: async ({ canvas }) => {
    for (const name of ['Best', 'Alternative', 'Free', 'Not worth it'])
      await expect(canvas.getByText(name)).toBeVisible()
  },
}

export const Best: Story = {}
export const Skip: Story = { args: { standing: 'skip' } }

/** Where to get an item: banners with their last day, shops, events. */
export const Obtain: Story = {
  render: () => (
    <div className="space-y-2">
      <ObtainLine obtain={[{ kind: 'limited-banner', until: '2026-12-23' }]} />
      <ObtainLine obtain={[{ kind: 'shop', shop: 'box-galaxy' }, { kind: 'any-banner' }]} />
      <ObtainLine obtain={[{ kind: 'battle-pass', tier: 'free' }]} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Limited banner · until Dec 23/)).toBeVisible()
    await expect(canvas.getByText('Box Galaxy shop · Any banner (A-Rank)')).toBeVisible()
  },
}
