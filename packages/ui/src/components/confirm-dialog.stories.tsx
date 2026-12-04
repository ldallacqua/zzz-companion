import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, screen, waitFor } from 'storybook/test'
import { Button } from './button'
import { ConfirmDialog, type ConfirmDialogProps } from './confirm-dialog'

/** Opened from app state, like My Agents does: a button stands in for the Agent's tile. */
function Harness(args: Omit<ConfirmDialogProps, 'open' | 'onOpenChange'>) {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Ellen
      </Button>
      <ConfirmDialog {...args} open={open} onOpenChange={setOpen} />
    </>
  )
}

const meta = {
  title: 'Design system/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  // Portalled to <body>: check accessibility there, not just in the story root.
  parameters: { a11y: { context: 'body' } },
  args: {
    open: false,
    onOpenChange: fn(),
    heading: 'Remove Ellen?',
    description:
      'Ellen leaves My Agents, with Mindscape M2. Builds and teams stop treating this Agent as yours.',
    confirmLabel: 'Remove',
    cancelLabel: 'Keep',
    onConfirm: fn(),
  },
  render: ({ open: _open, onOpenChange: _change, ...args }) => <Harness {...args} />,
} satisfies Meta<typeof ConfirmDialog>

export default meta
type Story = StoryObj<typeof meta>

/** The safe choice is focused first; Keep closes and gives focus back to what opened it. */
export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const opener = canvas.getByRole('button', { name: 'Ellen' })
    await userEvent.click(opener)
    const dialog = await screen.findByRole('alertdialog', { name: 'Remove Ellen?' })
    await expect(dialog).toHaveAccessibleDescription(/leaves My Agents/)
    await waitFor(() => expect(screen.getByRole('button', { name: 'Keep' })).toHaveFocus())
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
    await expect(args.onConfirm).not.toHaveBeenCalled()
    await expect(opener).toHaveFocus()
  },
}

/** Escape never confirms. */
export const EscapeKeeps: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Ellen' }))
    await screen.findByRole('alertdialog')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
    await expect(args.onConfirm).not.toHaveBeenCalled()
  },
}

/** Confirming runs the action once and closes. */
export const Confirm: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Ellen' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Remove' }))
    await expect(args.onConfirm).toHaveBeenCalledOnce()
    await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument())
  },
}

/** Left open, so the accessibility check covers the dialog itself (danger tone). */
export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Ellen' }))
    await expect(await screen.findByRole('alertdialog')).toBeVisible()
  },
}

/** A neutral question: lime action, plain tape. */
export const Primary: Story = {
  args: {
    tone: 'primary',
    heading: 'Mark all 12?',
    description: 'Every Agent in this list goes into My Agents.',
    confirmLabel: 'Mark all',
    cancelLabel: 'Cancel',
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Ellen' }))
    await expect(await screen.findByRole('alertdialog', { name: 'Mark all 12?' })).toBeVisible()
  },
}
