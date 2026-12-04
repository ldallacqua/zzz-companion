import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'
import { SiteFooter } from './site-footer'

const meta = {
  title: 'App/SiteFooter',
  component: SiteFooter,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SiteFooter>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Unofficial-project disclaimer, HoYoverse's required legal statement, and the one place the
 * guides behind builds and teams are credited (ADR 0017).
 */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/All rights reserved by HoYoverse/)).toBeInTheDocument()
    const credits = within(canvas.getByTestId('guide-credits'))
    for (const name of ['Prydwen', 'Game8', 'Mobalytics'])
      await expect(
        credits.getByRole('link', { name: `${name} (opens in a new tab)` }),
      ).toHaveAttribute('target', '_blank')
  },
}

/** The list reads naturally in Portuguese ("Prydwen, Game8 e Mobalytics"). */
export const Portuguese: Story = {
  globals: { locale: 'pt-BR' },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('guide-credits')).toHaveTextContent(/Game8.* e Mobalytics/)
  },
}
