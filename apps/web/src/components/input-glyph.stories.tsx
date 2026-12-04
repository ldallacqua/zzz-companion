import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'
import { COMBO_KEYS } from '@zzz/core'
import { ComboLine, InputGlyph } from './input-glyph'

const meta = {
  title: 'Teams/InputGlyph',
  component: InputGlyph,
  tags: ['autodocs'],
  args: { input: { key: 'ex' } },
} satisfies Meta<typeof InputGlyph>

export default meta
type Story = StoryObj<typeof meta>

/** One input as our own keycap: the action's name, never the game's button art. */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('EX')).toBeVisible()
  },
}

/** Pressed several times: the count shows as "×4" and is read as "4 times". */
export const Repeated: Story = {
  args: { input: { key: 'basic', times: 4 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('×4')).toBeVisible()
    await expect(canvas.getByText(', 4 times')).toBeInTheDocument()
  },
}

/**
 * Every input a rotation can name. EX and the Ultimate stand out (they spend energy and Decibels);
 * Wait and Skip Chain are dashed, since you don't press them.
 */
export const AllInputs: Story = {
  render: () => (
    <div className="gap-2 flex flex-wrap">
      {COMBO_KEYS.map((key) => (
        <InputGlyph key={key} input={{ key }} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-key]')).toHaveLength(COMBO_KEYS.length)
    await expect(canvasElement.querySelector('[data-key="wait"]')!.tagName).toBe('SPAN')
    await expect(canvasElement.querySelector('[data-key="basic"]')!.tagName).toBe('KBD')
  },
}

/** A step's inputs in order, as a list a screen reader walks through. */
export const Combo: Story = {
  render: () => (
    <ComboLine
      combo={[{ key: 'basic', times: 4 }, { key: 'ex' }, { key: 'basic', times: 2 }, { key: 'ex' }]}
    />
  ),
  play: async ({ canvas }) => {
    const list = canvas.getByRole('list', { name: 'Inputs, in order' })
    await expect(list.querySelectorAll('li')).toHaveLength(4)
  },
}
