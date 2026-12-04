import type { ComboKey, RotationStepInput } from '@zzz/core'

/**
 * Pieces several rotations share (ADR 0019): the keycap helper and the free Agents' steps, which
 * play the same in any team. In our words, no percentages (ADR 0016).
 */
export const t = (en: string, pt: string) => ({ en, 'pt-BR': pt })

/** A combo's keys: `k('basic', 4)` is "Basic ×4". */
export const k = (key: ComboKey['key'], times?: number): ComboKey =>
  times ? { key, times } : { key }

/** Anby fills the Daze bar: her Basic string ends in Thunderbolt, which her Core Passive boosts. */
export const anbyDaze: RotationStepInput = {
  agent: 'anby',
  combo: [k('basic', 3), k('ex'), k('basic')],
  text: t(
    'Switch to her to fill the Daze bar: Basic 3 times, EX, then Basic again for Thunderbolt.',
    'Troque para ela para encher o Atordoamento: Básico 3 vezes, EX e Básico de novo para o Thunderbolt.',
  ),
}
export const anbyNoEnergy: RotationStepInput = {
  agent: 'anby',
  combo: [k('basic', 3), k('wait'), k('basic')],
  text: t(
    'No energy? Basic 3 times, a short pause, then Basic for Thunderbolt.',
    'Sem energia? Básico 3 vezes, uma pausa curta e Básico para o Thunderbolt.',
  ),
}
export const anbyTips = [
  t(
    'Use Anby’s Ultimate outside the Stun: it brings the next one sooner.',
    'Use a Ultimate da Anby fora do Atordoamento: ela adianta o próximo.',
  ),
  t(
    'Anby’s Dodge Counter is strong: use it whenever you can, even mid-combo.',
    'O Contra-ataque de Esquiva da Anby é forte: use sempre que puder, mesmo no meio do combo.',
  ),
]

/** Nicole's field cuts the enemy's DEF; it has to be down before the damage lands. */
export const nicoleDefCut = (back: string, backPt: string): RotationStepInput => ({
  agent: 'nicole',
  combo: [k('switch'), k('ex'), k('switch')],
  text: t(
    `Daze almost full: switch to her, use her EX and go back to ${back}. Her field cuts DEF.`,
    `Atordoamento quase cheio: troque para ela, use o EX e volte para ${backPt}. O campo dela reduz a DEF.`,
  ),
})
/** With Nicole, the burst starts a moment before the Stun: her DEF cut must already be down. */
export const beforeStunWhen = t(
  'From just before the Stun until it ends',
  'De pouco antes do Atordoamento até o fim dele',
)
export const nicoleRefresh = t(
  'If Nicole’s DEF cut runs out mid-Stun, use her EX again or pick her in a Chain Attack.',
  'Se a redução de DEF da Nicole acabar no meio do Atordoamento, use o EX dela de novo ou escolha ela num Ataque em Cadeia.',
)
