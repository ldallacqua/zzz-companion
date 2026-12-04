import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'
import { HubSwitch } from './hub-switch'

const meta = {
  title: 'Navigation/HubSwitch',
  component: HubSwitch,
  tags: ['autodocs'],
  args: { current: 'teams' },
} satisfies Meta<typeof HubSwitch>

export default meta
type Story = StoryObj<typeof meta>

/** On the Teams index: Teams is the current page, Builds a link. */
export const OnTeams: Story = {
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'Builds and teams' })
    await expect(nav).toBeVisible()
    await expect(canvas.getByRole('link', { name: 'Teams' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    await expect(canvas.getByRole('link', { name: 'Builds' })).not.toHaveAttribute('aria-current')
  },
}

export const OnBuilds: Story = { args: { current: 'builds' } }
