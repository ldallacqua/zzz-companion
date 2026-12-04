import type { BangbooInput } from '@zzz/core'

/**
 * The Bangboo the team guides recommend (wiki pages: rank, Additional Ability condition, names
 * from "Other Languages"). Icons are hotlinked from the wiki CDN; a Bangboo the wiki has no icon
 * for yet (3.4's) shows a glyph instead. What each bonus does lives here, in our words.
 */
const icon = (path: string) => `https://static.wikia.nocookie.net/zenless-zone-zero/images/${path}`
const t = (en: string, pt: string) => ({ en, 'pt-BR': pt })

export const bangboo: BangbooInput[] = [
  {
    id: 'ariel',
    name: 'Ariel',
    rank: 'S',
    icon: icon('a/ae/Bangboo_Ariel_Icon.png/revision/latest?cb=20260730010323'),
    condition: { kind: 'agent', id: 'remielle' },
    summary: t(
      'With Remielle in the squad, its skill’s buffs always land and its Chain Attack hits harder.',
      'Com a Remielle na equipe, os buffs da habilidade sempre funcionam e o Ataque em Cadeia bate mais forte.',
    ),
    obtain: [{ kind: 'bangboo-banner' }],
  },
  {
    id: 'bangvolver',
    name: { en: 'Bangvolver', 'pt-BR': 'Bangvólver' },
    rank: 'S',
    icon: icon('0/0c/Bangboo_Bangvolver_Icon.png/revision/latest?cb=20240731173205'),
    condition: { kind: 'attribute', id: 'physical', count: 2 },
    summary: t(
      'With 2 Physical Agents, its Chain Attack builds up much more Anomaly.',
      'Com 2 Agentes Físicos, o Ataque em Cadeia acumula muito mais Anomalia.',
    ),
    obtain: [{ kind: 'bangboo-banner' }],
  },
  {
    id: 'booressure',
    name: { en: 'Booressure', 'pt-BR': 'Pressboo' },
    rank: 'A',
    icon: icon('7/79/Bangboo_Booressure_Icon.png/revision/latest?cb=20240731173236'),
    condition: { kind: 'specialty', id: 'support' },
    summary: t(
      'With a Support Agent, its bubbles also give energy to off-field Agents.',
      'Com um Agente de Assistência, as bolhas também dão energia aos Agentes fora de campo.',
    ),
    obtain: [
      {
        kind: 'free',
        how: t('Withered Domain level reward', 'Recompensa de nível do Withered Domain'),
      },
    ],
  },
  {
    id: 'luckyboo',
    name: { en: 'Luckyboo', 'pt-BR': 'Sortuboo' },
    rank: 'A',
    icon: icon('f/f6/Bangboo_Luckyboo_Icon.png/revision/latest?cb=20240731173419'),
    condition: { kind: 'attribute', id: 'physical', count: 2 },
    summary: t(
      'With 2 Physical Agents, its skill builds up more Anomaly.',
      'Com 2 Agentes Físicos, a habilidade acumula mais Anomalia.',
    ),
    obtain: [{ kind: 'shop', shop: 'logistics-shop' }],
  },
  {
    id: 'magnetiboo',
    name: 'Magnetiboo',
    rank: 'A',
    icon: icon('c/ca/Bangboo_Magnetiboo_Icon.png/revision/latest?cb=20240731173427'),
    condition: { kind: 'specialty', id: 'anomaly' },
    summary: t(
      'With an Anomaly Agent, its skill covers a bigger area and hits harder.',
      'Com um Agente Anômalo, a habilidade cobre uma área maior e bate mais forte.',
    ),
    obtain: [{ kind: 'bangboo-banner' }],
  },
  {
    id: 'officer-cui',
    name: { en: 'Officer Cui', 'pt-BR': 'Oficial Cui' },
    rank: 'S',
    icon: icon('f/ff/Bangboo_Officer_Cui_Icon.png/revision/latest?cb=20240814094026'),
    condition: { kind: 'faction', id: 'cisrt', count: 2 },
    summary: t(
      'With 2 Criminal Investigation Agents, it bites more often and its Chain Attack hits harder.',
      'Com 2 Agentes da Investigação Criminal, ele morde mais vezes e o Ataque em Cadeia bate mais forte.',
    ),
    obtain: [{ kind: 'bangboo-banner' }],
  },
  {
    id: 'pom-pom',
    name: 'Pom-Pom',
    rank: 'A',
    condition: { kind: 'agent', id: 'robin' },
    summary: t(
      'With Robin in the squad, she deals a little more damage.',
      'Com a Robin na equipe, ela causa um pouco mais de dano.',
    ),
    obtain: [
      {
        kind: 'free',
        how: t(
          '3.4 event “Lost in the Theatrical Dream”',
          'Evento da 3.4 “Lost in the Theatrical Dream”',
        ),
      },
    ],
  },
  {
    id: 'sleepwalkerboo',
    name: { en: 'Sleepwalkerboo', 'pt-BR': 'Sonamboola' },
    rank: 'S',
    condition: { kind: 'agent', id: 'sunbringer' },
    summary: t(
      'With Sunbringer in the squad, she deals more damage and its skill hits harder.',
      'Com a Alvorada na equipe, ela causa mais dano e a habilidade dele bate mais forte.',
    ),
    obtain: [{ kind: 'bangboo-banner' }],
  },
  {
    id: 'sumoboo',
    name: { en: 'Sumoboo', 'pt-BR': 'Sumôboo' },
    rank: 'A',
    icon: icon('3/30/Bangboo_Sumoboo_Icon.png/revision/latest?cb=20240731173610'),
    condition: { kind: 'specialty', id: 'stun' },
    summary: t(
      'With a Stun Agent, its skill deals more Daze to enemies past half their Daze bar.',
      'Com um Agente Atordoador, a habilidade causa mais Atordoamento em inimigos com mais da metade da barra.',
    ),
    obtain: [{ kind: 'bangboo-banner' }],
  },
]
