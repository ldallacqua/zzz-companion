'use client'

import * as React from 'react'
import { AlertDialog as AlertPrimitive } from 'radix-ui'
import { cn } from '../lib/cn'
import { buttonVariants } from './button'

export interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  heading: React.ReactNode
  description: React.ReactNode
  confirmLabel: string
  cancelLabel: string
  onConfirm: () => void
  /** `danger` for removing something; `primary` otherwise. */
  tone?: 'danger' | 'primary'
  /**
   * Where focus goes on close, tried first: the thing the answer was about (an Agent's tile), when
   * what opened the dialog may be gone by then (a popover's button) or never took focus (Safari).
   */
  returnFocus?: () => HTMLElement | null
}

/**
 * A short "are you sure?" before an action the reader may not mean (removing an Agent from their
 * list). Centred on every screen, with the safe choice focused first, so Enter or Escape never
 * removes anything by accident. Opened from app state: on close, focus goes to `returnFocus()`,
 * else back to what opened it, else to `<main tabindex="-1">`.
 *
 * Use it for one yes/no question about one item, answered in place. A decision that needs more
 * than two sentences, a form or several choices (signing out with unsaved changes, deleting the
 * account) belongs in a `Sheet`.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  heading,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  tone = 'danger',
  returnFocus,
}: ConfirmDialogProps) {
  const opener = React.useRef<HTMLElement | null>(null)
  return (
    <AlertPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AlertPrimitive.Portal>
        <AlertPrimitive.Overlay className="data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 inset-0 bg-black/70 backdrop-blur-sm fixed z-50" />
        <AlertPrimitive.Content
          className={cn(
            'max-w-sm fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 bg-surface shadow-[0_0_0_1px_var(--color-border)] chamfer outline-none',
            'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 duration-200',
          )}
          onOpenAutoFocus={() => {
            // Still the opener here; Radix moves focus to Cancel right after.
            const active = document.activeElement
            opener.current =
              active instanceof HTMLElement && active !== document.body ? active : null
          }}
          onCloseAutoFocus={(event) => {
            const preferred = returnFocus?.()
            const target = preferred?.isConnected
              ? preferred
              : opener.current?.isConnected
                ? opener.current
                : document.querySelector<HTMLElement>('main[tabindex]')
            if (target) {
              event.preventDefault()
              target.focus({ preventScroll: true })
            }
          }}
        >
          <div
            className={cn(
              'h-1.5 hazard',
              tone === 'danger' && '[--hazard-color:var(--color-danger)]',
            )}
            aria-hidden
          />
          <div className="p-5">
            <AlertPrimitive.Title className="text-2xl display">{heading}</AlertPrimitive.Title>
            <AlertPrimitive.Description className="mt-2 text-sm text-muted">
              {description}
            </AlertPrimitive.Description>
            <div className="mt-5 gap-2 sm:flex-row-reverse sm:justify-start flex flex-col">
              <AlertPrimitive.Action
                className={buttonVariants({ variant: tone })}
                onClick={onConfirm}
                data-testid="confirm-action"
              >
                {confirmLabel}
              </AlertPrimitive.Action>
              <AlertPrimitive.Cancel className={buttonVariants({ variant: 'secondary' })}>
                {cancelLabel}
              </AlertPrimitive.Cancel>
            </div>
          </div>
        </AlertPrimitive.Content>
      </AlertPrimitive.Portal>
    </AlertPrimitive.Root>
  )
}
