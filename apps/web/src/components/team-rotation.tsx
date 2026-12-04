'use client'

import type { ReactNode } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { BookOpen, ChevronDown, CircleAlert, GitBranch, Settings2 } from 'lucide-react'
import { Reveal, riseInSolid } from '@zzz/ui'
import { rotationSteps } from '@zzz/core'
import type { Lineup, Locale, Rotation, RotationPhase, RotationStep } from '@zzz/core'
import { ComboLine, InputLegend } from './input-glyph'
import { LineupIcon, useAgentName, type RosterView } from './team-card'
import { InferenceNote } from './team-lineup'

/** The small uppercase label above a block (same look as "Targets" on build cards). */
function Label({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[0.64rem] tracking-[0.14em] text-muted uppercase">{children}</p>
  )
}

/**
 * How a lineup plays (ADR 0019): a setting to change first, the loop at a glance, then each phase
 * step by step (with the other ways it can go), the usual mistakes and the kit's terms. Steps name
 * the Agent on the field and the inputs, as keycaps with the game's skill icons (named in legends).
 * Texts are ours, without percentages.
 */
export function TeamRotation({ lineup, roster }: { lineup: Lineup; roster: RosterView | null }) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  const rotation = lineup.rotation
  if (!rotation)
    return (
      <p className="text-sm text-muted" data-testid="rotation-soon">
        {t('rotationSoon')}
      </p>
    )
  return (
    <div className="space-y-4" data-testid="rotation">
      {rotation.before.length > 0 && (
        <div
          className="gap-3 p-4 flex items-start border-l-2 border-warning bg-surface-2"
          data-testid="rotation-before"
        >
          <Settings2 className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
          <div>
            <h3 className="font-mono text-[0.64rem] tracking-[0.14em] text-warning uppercase">
              {t('rotationBefore')}
            </h3>
            {rotation.before.map((line) => (
              <p key={line.en} className="mt-1 text-sm text-foreground">
                {line[locale]}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Our own call is said before the loop, not after the reader has played it. */}
      <InferenceNote inferred={rotation.inferred} confirmInGame={rotation.confirmInGame} />

      {/* Before the first icon, so a first read can open it; each phase repeats its own below. */}
      <InputLegend
        keys={[...rotation.summary, ...rotationSteps(rotation)].flatMap((s) =>
          s.combo.map((c) => c.key),
        )}
      />

      <RunSheet rotation={rotation} roster={roster} />

      {rotation.phases.map((phase) => (
        <PhaseCard key={phase.id} phase={phase} roster={roster} />
      ))}

      {rotation.mistakes.length > 0 && (
        <Reveal variants={riseInSolid}>
          <div className="bg-border p-px chamfer-sm" data-testid="rotation-mistakes">
            <div className="p-4 bg-surface chamfer-sm">
              <h3 className="gap-2 text-xl flex items-center display">
                <CircleAlert className="size-5 shrink-0 text-danger" aria-hidden />
                {t('rotationMistakes')}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm pl-5 max-w-[70ch] list-disc marker:text-danger">
                {rotation.mistakes.map((m) => (
                  <li key={m.en}>{m[locale]}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      )}

      {rotation.terms.length > 0 && (
        <details className="group bg-surface-2 chamfer-sm" data-testid="rotation-terms">
          <summary className="min-h-11 gap-2 px-4 text-sm font-semibold flex cursor-pointer list-none items-center focus-inset chamfer-sm [&::-webkit-details-marker]:hidden">
            <BookOpen className="size-4 shrink-0 text-(--agent)" aria-hidden />
            {t('rotationTerms')}
            <ChevronDown
              className="size-4 ml-auto text-muted transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <dl className="gap-x-6 gap-y-3 px-4 pt-1 pb-4 text-sm sm:grid-cols-[minmax(9rem,auto)_1fr] grid">
            {rotation.terms.map((term) => (
              <div key={term.term.en} className="sm:col-span-2 sm:grid-cols-subgrid grid">
                <dt className="font-semibold">{term.term[locale]}</dt>
                <dd className="text-muted">{term.means[locale]}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </div>
  )
}

/** The loop at a glance: numbered lines, each with who is on the field and the inputs. */
function RunSheet({ rotation, roster }: { rotation: Rotation; roster: RosterView | null }) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  return (
    <Reveal variants={riseInSolid}>
      <div className="bg-border p-px chamfer-sm" data-testid="rotation-summary">
        <div className="p-4 bg-surface chamfer-sm">
          <h3 className="text-xl display">{t('rotationSummary')}</h3>
          <ol className="mt-3 space-y-3">
            {rotation.summary.map((line, i) => (
              <li key={line.text.en} className="gap-3 flex items-start">
                <span
                  aria-hidden
                  className="w-6 text-2xl shrink-0 text-center display leading-none text-outline text-(--agent)"
                >
                  {i + 1}
                </span>
                <LineupIcon agentId={line.agent} roster={roster} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm">{line.text[locale]}</p>
                  <ComboLine combo={line.combo} className="mt-1.5" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  )
}

function PhaseCard({ phase, roster }: { phase: RotationPhase; roster: RosterView | null }) {
  const t = useTranslations('teams')
  const locale = useLocale() as Locale
  return (
    <Reveal variants={riseInSolid}>
      <div className="bg-border p-px chamfer-sm" data-testid={`rotation-phase-${phase.kind}`}>
        <div className="bg-surface chamfer-sm">
          {/* The burst is the loop's payoff: hazard tape marks it, static (no motion). */}
          {phase.kind === 'stun' && (
            <div
              aria-hidden
              className="h-1.5 hazard [--hazard-color:var(--color-accent)] [--hazard-size:8px]"
            />
          )}
          <div className="p-4">
            <h3 className="text-xl display">{t(`phase.${phase.kind}`)}</h3>
            {phase.when && <p className="mt-0.5 text-sm text-muted">{phase.when[locale]}</p>}
            <Steps steps={phase.steps} roster={roster} className="mt-4" />
            {phase.branches.map((branch) => (
              <div
                key={branch.when.en}
                className="mt-4 p-3 border-l-2 border-info/70 bg-surface-2"
                data-testid="rotation-branch"
              >
                <p className="gap-2 text-sm font-semibold flex items-start">
                  <GitBranch className="mt-0.5 size-4 shrink-0 text-info" aria-hidden />
                  <span>
                    <span className="mr-1.5 font-mono text-[0.64rem] tracking-[0.14em] text-info uppercase">
                      {t('rotationIf')}
                    </span>
                    {branch.when[locale]}
                  </span>
                </p>
                <Steps steps={branch.steps} roster={roster} className="mt-3" />
              </div>
            ))}
            {phase.tips.length > 0 && (
              <div className="mt-4">
                <Label>{t('rotationTips')}</Label>
                <ul className="mt-1 space-y-1 text-sm pl-5 max-w-[70ch] list-disc text-muted">
                  {phase.tips.map((tip) => (
                    <li key={tip.en}>{tip[locale]}</li>
                  ))}
                </ul>
              </div>
            )}
            {/* Mid-fight the reader is here, screens below the top legend: this phase's icons. */}
            <InputLegend
              keys={[...phase.steps, ...phase.branches.flatMap((b) => b.steps)].flatMap((s) =>
                s.combo.map((c) => c.key),
              )}
              className="mt-4"
            />
          </div>
        </div>
      </div>
    </Reveal>
  )
}

/** A phase's steps in order: the Agent on the field, what to do, the inputs. */
function Steps({
  steps,
  roster,
  className,
}: {
  steps: RotationStep[]
  roster: RosterView | null
  className?: string
}) {
  const locale = useLocale() as Locale
  const nameOf = useAgentName(roster)
  return (
    <ol className={className}>
      {steps.map((step, i) => {
        // The icon marks who is on the field; it's drawn only when that changes.
        const same = steps[i - 1]?.agent === step.agent
        return (
          <li
            key={step.text.en}
            className="gap-3 py-3 first:pt-0 flex items-start border-t border-border first:border-t-0"
          >
            {same ? (
              <span aria-hidden className="size-10 shrink-0" />
            ) : (
              <LineupIcon agentId={step.agent} roster={roster} size="sm" />
            )}
            <div className="min-w-0">
              <p className="text-sm max-w-[70ch]">
                <span className={same ? 'sr-only' : 'font-semibold'}>{nameOf(step.agent)}</span>
                {!same && (
                  <span aria-hidden className="text-subtle">
                    {' · '}
                  </span>
                )}
                <span className="sr-only">: </span>
                {step.text[locale]}
              </p>
              <ComboLine combo={step.combo} className="mt-1.5" />
              <InferenceNote
                inferred={step.inferred}
                confirmInGame={step.confirmInGame}
                className="mt-1"
              />
            </div>
          </li>
        )
      })}
    </ol>
  )
}
