import type { ComboKey } from '@zzz/core'

const wiki = (path: string, cb: string) =>
  `https://static.wikia.nocookie.net/zenless-zone-zero/images/${path}/revision/latest?cb=${cb}`

/**
 * The game's own skill-type icons (the ones on each Agent's Skills screen), hotlinked from the wiki
 * CDN like the rest of the art (hard rule 6: never committed). Each file is "Icon {name}.png" on
 * the wiki.
 */
export const SKILL_ICONS = {
  basic: wiki('b/bb/Icon_Basic_Attack.png', '20250610231506'),
  special: wiki('d/dd/Icon_Special_Attack.png', '20220807022009'),
  ex: wiki('d/df/Icon_EX_Special_Attack.png', '20220809114347'),
  ultimate: wiki('c/cd/Icon_Ultimate_Colored.png', '20220809115453'),
  chain: wiki('2/20/Icon_Chain_Attack.png', '20260424100140'),
  assist: wiki('5/56/Icon_Assist_Attack.png', '20250821165641'),
  dodge: wiki('b/bb/Icon_Dodge.png', '20250821165859'),
} as const

/**
 * Which official icons draw each rotation input, in order. A hold or a mash reuses the move's icon
 * (the keycap adds the mark). Switch and Parry share the Assist icon: in the game they are one
 * button (on mobile, that icon), which switches Agent and parries when pressed on an Assist
 * prompt. Wait has no button, so it is left out and the app draws its own.
 */
export const INPUT_ICONS: Partial<Record<ComboKey['key'], string[]>> = {
  basic: [SKILL_ICONS.basic],
  'basic-hold': [SKILL_ICONS.basic],
  'basic-mash': [SKILL_ICONS.basic],
  special: [SKILL_ICONS.special],
  ex: [SKILL_ICONS.ex],
  'ex-hold': [SKILL_ICONS.ex],
  ultimate: [SKILL_ICONS.ultimate],
  dodge: [SKILL_ICONS.dodge],
  'dodge-counter': [SKILL_ICONS.dodge, SKILL_ICONS.basic],
  assist: [SKILL_ICONS.assist],
  switch: [SKILL_ICONS.assist],
  chain: [SKILL_ICONS.chain],
  'chain-skip': [SKILL_ICONS.chain],
}
