import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'
import { COMBO_KEYS } from '@zzz/core'
import { ComboLine, InputGlyph, InputLegend } from './input-glyph'

const meta = {
  title: 'Teams/InputGlyph',
  component: InputGlyph,
  tags: ['autodocs'],
  args: { input: { key: 'ex' } },
} satisfies Meta<typeof InputGlyph>

export default meta
type Story = StoryObj<typeof meta>

/** One input as a keycap with the game's own skill icon (hotlinked); the name is its text. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const key = canvasElement.querySelector('kbd')!
    await expect(key).toHaveTextContent('EX')
    await expect(key).toHaveAttribute('title', 'EX')
    // The game's icon, or ours in its place if the wiki can't be reached.
    await expect(key.querySelector('img, svg')).toBeInTheDocument()
  },
}

/** A hold keeps the move's icon and adds a charge bar. */
export const Hold: Story = {
  args: { input: { key: 'basic-hold' } },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('kbd')).toHaveTextContent('Hold Basic')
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
 * holds add a charge bar, a mash three taps; Wait and Skip Chain are dashed, since you don't press
 * them.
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
    // Every input has an icon (the game's, or ours for switch and wait).
    for (const key of canvasElement.querySelectorAll('[data-key]'))
      await expect(key.querySelector('img, svg')).toBeInTheDocument()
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

/** The legend names each icon a rotation uses, folded until opened. */
export const Legend: Story = {
  render: () => <InputLegend keys={['ultimate', 'basic', 'ex', 'basic', 'dodge-counter']} />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByText('What the icons mean'))
    const items = canvasElement.querySelectorAll('li')
    // Each once, in a fixed order (not the order they were met).
    await expect([...items].map((li) => li.textContent)).toEqual([
      'Basic',
      'EX',
      'Ultimate',
      'Dodge Counter',
    ])
    await expect(canvas.getByText('Dodge Counter')).toBeVisible()
  },
}

export const LegendPortuguese: Story = {
  globals: { locale: 'pt-BR' },
  render: () => <InputLegend keys={['basic-hold', 'assist', 'chain-skip']} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('O que significam os ícones'))
    await expect(canvas.getByText('Segurar Básico')).toBeVisible()
  },
}
