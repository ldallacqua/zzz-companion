'use client'

import { useTranslations } from 'next-intl'
import { ChevronRight } from 'lucide-react'
import { cn } from '@zzz/ui'
import type { ComboKey } from '@zzz/core'

/**
 * The keys that spend a resource stand out, so a combo's payoff is easy to spot: EX (energy) in
 * lime, the Ultimate (Decibels) in orange. Both pass AA on the keycap.
 */
const tone = (key: ComboKey['key']) =>
  key === 'ultimate'
    ? 'border-accent/60 text-accent'
    : key === 'ex' || key === 'ex-hold'
      ? 'border-primary/60 text-primary'
      : 'border-border-strong text-foreground'

/** Not a button press (wait a beat, let a Chain prompt pass): dashed, so it never reads as a key. */
const NOT_A_PRESS = new Set<ComboKey['key']>(['wait', 'chain-skip'])

/**
 * One input of a rotation step as a keycap of our own drawing (ADR 0019): the action's name, never
 * the game's button art, so it reads the same on any device and in any key layout.
 */
export function InputGlyph({ input, className }: { input: ComboKey; className?: string }) {
  const t = useTranslations('teams.key')
  const press = !NOT_A_PRESS.has(input.key)
  // Sized as the step's main content (the reader looks for it first), not as metadata.
  const Tag = press ? 'kbd' : 'span'
  return (
    <Tag
      className={cn(
        'min-h-7 gap-1 px-2 text-xs font-semibold sm:min-h-8 inline-flex items-center border bg-surface-2 font-mono tracking-[0.06em] whitespace-nowrap uppercase',
        press ? cn('border-b-2', tone(input.key)) : 'border-dashed border-border-strong text-muted',
        className,
      )}
      data-key={input.key}
    >
      {t(input.key)}
      {input.times && (
        <>
          <span aria-hidden className="text-muted">
            ×{input.times}
          </span>
          <span className="sr-only">{t('times', { count: input.times })}</span>
        </>
      )}
    </Tag>
  )
}

/** A step's inputs in order, as a list of keycaps (a screen reader hears each one). */
export function ComboLine({ combo, className }: { combo: ComboKey[]; className?: string }) {
  const t = useTranslations('teams')
  if (combo.length === 0) return null
  return (
    <ol
      aria-label={t('comboLabel')}
      className={cn('gap-x-1.5 gap-y-2 flex flex-wrap items-center', className)}
      data-testid="combo"
    >
      {combo.map((input, i) => (
        <li key={`${input.key}-${i}`} className="gap-x-1.5 flex items-center">
          <InputGlyph input={input} />
          {i < combo.length - 1 && <ChevronRight aria-hidden className="size-3.5 text-subtle" />}
        </li>
      ))}
    </ol>
  )
}
