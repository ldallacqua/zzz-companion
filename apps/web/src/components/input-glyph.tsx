'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronRight,
  Flame,
  Hourglass,
  Link,
  Shield,
  Sparkle,
  Sparkles,
  Sword,
  Wind,
  type LucideIcon,
} from 'lucide-react'
import { COMBO_KEYS, type ComboKey } from '@zzz/core'
import { INPUT_ICONS } from '@zzz/game'
import { cn } from '@zzz/ui'
import { resized } from '@/lib/wiki-image'

type Key = ComboKey['key']

/**
 * Drawn by us where the game has no icon (switch, wait), and in place of the game's icon if it
 * can't load, so a keycap never ends up empty.
 */
const OWN: Record<Key, LucideIcon[]> = {
  basic: [Sword],
  'basic-hold': [Sword],
  'basic-mash': [Sword],
  special: [Sparkle],
  ex: [Sparkles],
  'ex-hold': [Sparkles],
  ultimate: [Flame],
  dodge: [Wind],
  'dodge-counter': [Wind, Sword],
  assist: [Shield],
  switch: [ArrowLeftRight],
  chain: [Link],
  'chain-skip': [Link],
  wait: [Hourglass],
}

/** One of the game's skill-type icons (hotlinked from the wiki), or ours if it fails to load. */
function SkillIcon({
  src,
  fallback: Own,
  small,
}: {
  src: string
  fallback: LucideIcon
  small?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const size = small ? 18 : 22
  if (failed) return <Own className={cn('shrink-0', small ? 'size-4' : 'size-5')} />
  return (
    // Plain <img>: the CDN serves pre-sized copies and rejects image proxies (see GameIcon).
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resized(src, size * 2)}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      draggable={false}
      ref={(el) => {
        // Errors that happen before hydration never reach onError.
        if (el?.complete && el.naturalWidth === 0) setFailed(true)
      }}
      onError={() => setFailed(true)}
      className="shrink-0 object-contain select-none"
      style={{ width: size, height: size }}
    />
  )
}

const HOLD = new Set<Key>(['basic-hold', 'ex-hold'])
const MASH = new Set<Key>(['basic-mash'])

/**
 * The keys that spend a resource stand out, so a combo's payoff is easy to spot: EX (energy) in
 * lime, the Ultimate (Decibels) in orange. Both pass AA on the keycap.
 */
const tone = (key: Key) =>
  key === 'ultimate'
    ? 'border-accent/60 bg-accent/15 text-accent'
    : key === 'ex' || key === 'ex-hold'
      ? 'border-primary/60 bg-primary/10 text-primary'
      : 'border-border-strong text-foreground'

/** Not a button press (wait a beat, let a Chain prompt pass): dashed, so it never reads as a key. */
const NOT_A_PRESS = new Set<Key>(['wait', 'chain-skip'])

/** Hold: a half-charged meter (not a minus sign). Mash: three quick taps. */
function Mark({ input }: { input: Key }) {
  if (HOLD.has(input))
    return (
      <span
        aria-hidden
        className="h-2 w-4 flex shrink-0 overflow-hidden rounded-full border border-current p-px"
      >
        <span className="w-1/2 rounded-full bg-current" />
      </span>
    )
  if (MASH.has(input))
    return (
      <span aria-hidden className="gap-0.5 flex items-center">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2.5 w-0.5 rounded-full bg-current" />
        ))}
      </span>
    )
  return null
}

/** The drawing alone (icon + hold/mash mark), for the keycap and the legend. */
function InputSymbol({ input }: { input: Key }) {
  const official = INPUT_ICONS[input]
  const own = OWN[input]
  return (
    <span aria-hidden className="gap-0.5 relative inline-flex items-center">
      {official
        ? official.map((src, i) => (
            <SkillIcon key={i} src={src} fallback={own[i] ?? own[0]!} small={i > 0} />
          ))
        : own.map((Icon, i) => (
            <Icon key={i} className={cn('shrink-0', i === 0 ? 'size-5' : 'size-4')} />
          ))}
      {/* Skipping a Chain: the Chain icon, struck through. */}
      {input === 'chain-skip' && (
        <span className="inset-0 absolute grid place-items-center">
          <span className="h-0.5 w-[130%] -rotate-45 bg-current" />
        </span>
      )}
      <Mark input={input} />
    </span>
  )
}

/**
 * One input of a rotation step as a keycap with the game's own skill icon (ADR 0019). The action's
 * name is the accessible text (and the tooltip on hover); `InputLegend` names every icon.
 */
export function InputGlyph({
  input,
  className,
  decorative = false,
}: {
  input: ComboKey
  className?: string
  /** Only the picture (hidden from assistive tech), when the name is written next to it. */
  decorative?: boolean
}) {
  const t = useTranslations('teams.key')
  const press = !NOT_A_PRESS.has(input.key)
  const Tag = press ? 'kbd' : 'span'
  const name = t(input.key)
  return (
    <Tag
      title={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      className={cn(
        'min-h-8 min-w-8 gap-1 px-1.5 text-xs font-semibold inline-flex items-center justify-center border bg-surface-2 font-mono whitespace-nowrap',
        press ? cn('border-b-2', tone(input.key)) : 'border-dashed border-border-strong text-muted',
        className,
      )}
      data-key={input.key}
    >
      <InputSymbol input={input.key} />
      {!decorative && <span className="sr-only">{name}</span>}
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

/**
 * What each icon means, for the inputs this rotation uses (in a fixed order). Folded, so it costs
 * one line once the icons are known.
 */
export function InputLegend({ keys, className }: { keys: Iterable<Key>; className?: string }) {
  const t = useTranslations('teams')
  const used = new Set(keys)
  const shown = COMBO_KEYS.filter((key) => used.has(key))
  if (shown.length === 0) return null
  return (
    <details className={cn('group bg-surface-2 chamfer-sm', className)} data-testid="input-legend">
      <summary className="min-h-11 gap-2 px-4 text-sm font-semibold flex cursor-pointer list-none items-center focus-inset chamfer-sm [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="gap-1 flex items-center">
          {shown.slice(0, 2).map((key) => (
            <InputSymbol key={key} input={key} />
          ))}
        </span>
        {t('rotationLegend')}
        <ChevronDown
          className="size-4 ml-auto text-muted transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <ul className="gap-x-6 gap-y-2 px-4 pt-1 pb-4 text-sm sm:grid-cols-2 lg:grid-cols-3 grid">
        {shown.map((key) => (
          <li key={key} className="gap-3 flex items-center">
            {/* A fixed column, so the names line up whatever the keycap's width. */}
            <span className="w-11 flex shrink-0">
              <InputGlyph input={{ key }} decorative />
            </span>
            <span>{t(`key.${key}`)}</span>
          </li>
        ))}
      </ul>
    </details>
  )
}
