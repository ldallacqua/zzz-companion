import type { BuildInput } from '@zzz/core'

const t = (en: string, pt: string) => ({ en, 'pt-BR': pt })

/**
 * Recommended builds (ADR 0015), one per Agent, compiled from each Agent's community build guide
 * (linked in `sources`; `updated` = the game version the guide's picks last changed in) and
 * cross-checked against the item effects on the wiki. Every build was reviewed for
 * `BUILDS_REVIEWED_FOR`; bump it after re-checking them all for a new version.
 *
 * Lists are in priority order. Priorities are groups: [['crit-rate', 'crit-dmg'], ['atk-pct']]
 * reads "CRIT Rate = CRIT DMG > ATK%".
 *
 * Updating a build: edit its entry, set `updated` to the current version, and run
 * `pnpm --filter @zzz/game test`.
 */
export const BUILDS_REVIEWED_FOR = '3.4'

const guide = (slug: string) => ({
  label: 'Prydwen.gg',
  url: `https://www.prydwen.gg/zenless/characters/${slug}`,
})

export const builds: BuildInput[] = [
  {
    agent: 'alice',
    updated: '2.1',
    sources: [guide('alice')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'practiced-perfection', phase: 1 },
          { id: 'sharpened-stinger', phase: 1 },
          { id: 'fusion-compiler', phase: 1 },
          { id: 'weeping-gemini', phase: 5 },
          { id: 'electro-lip-gloss', phase: 5 },
        ],
        discs: [
          {
            four: 'fanged-metal',
            two: [['phaethons-melody'], ['puffer-electro'], ['freedom-blues', 'chaos-jazz']],
          },
          {
            four: 'hormone-punk',
            two: [['phaethons-melody'], ['puffer-electro'], ['freedom-blues', 'chaos-jazz']],
          },
        ],
        main: {
          '4': [['anomaly-proficiency'], ['atk-pct']],
          '5': [['pen-ratio'], ['physical-dmg'], ['atk-pct']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['basic', 'chain', 'special', 'dodge', 'assist'],
        targets: [
          t(
            '2,600–2,900+ ATK, 330–420+ Anomaly Proficiency, 184+ Anomaly Mastery.',
            '2.600–2.900+ de ATQ, 330–420+ de Proficiência de Anomalia, 184+ de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'anby',
    updated: '2.0',
    sources: [guide('anby-demara')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'hellfire-gears', phase: 1 },
          { id: 'steam-oven', phase: 5 },
          { id: 'precious-fossilized-core', phase: 5 },
          { id: 'the-restrained', phase: 1 },
          { id: 'demara-battery-mark-ii', phase: 5 },
        ],
        discs: [
          { four: 'king-of-the-summit', two: [['shockstar-disco'], ['swing-jazz']] },
          {
            four: 'astral-voice',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
          {
            four: 'proto-punk',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['electric-dmg'], ['atk-pct']],
          '6': [['impact']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['special', 'basic', 'chain', 'dodge', 'assist'],
        targets: [
          t(
            '169–190+ Impact and 50%+ CRIT Rate for King of the Summit.',
            '169–190+ de Impacto e 50%+ de Taxa CRIT para o Rei do Monte.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'anton',
    updated: '1.5',
    sources: [guide('anton')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'zanshin-herb-case', phase: 1 },
          { id: 'the-brimstone', phase: 1 },
          { id: 'street-superstar', phase: 5 },
          { id: 'starlight-engine', phase: 5 },
          { id: 'marcato-desire', phase: 5 },
          { id: 'cannon-rotor', phase: 5 },
          { id: 'gilded-blossom', phase: 5 },
          { id: 'drill-rig-red-axis', phase: 5 },
        ],
        discs: [
          {
            four: 'thunder-metal',
            two: [['woodpecker-electro'], ['hormone-punk'], ['puffer-electro']],
          },
          {
            four: 'puffer-electro',
            two: [['woodpecker-electro'], ['hormone-punk'], ['thunder-metal']],
          },
          {
            four: 'woodpecker-electro',
            two: [['puffer-electro'], ['hormone-punk'], ['thunder-metal']],
          },
        ],
        main: { '4': [['crit-rate', 'crit-dmg']], '5': [['electric-dmg']], '6': [['atk-pct']] },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['chain', 'basic', 'special', 'assist', 'dodge'],
        targets: [
          t(
            '2,300–2,800+ ATK, 70–100% CRIT Rate, 120–160%+ CRIT DMG.',
            '2.300–2.800+ de ATQ, 70–100% de Taxa CRIT, 120–160%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'aria',
    updated: '2.6',
    sources: [guide('aria')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'angel-in-the-shell', phase: 1 },
          { id: 'flight-of-fancy', phase: 1 },
          { id: 'electro-lip-gloss', phase: 5 },
          { id: 'weeping-gemini', phase: 5 },
          { id: 'fusion-compiler', phase: 1 },
        ],
        discs: [
          {
            four: 'phaethons-melody',
            two: [
              ['freedom-blues', 'chaos-jazz'],
              ['shining-aria', 'chaotic-metal'],
            ],
          },
          { four: 'shining-aria', two: [['phaethons-melody'], ['freedom-blues', 'chaos-jazz']] },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['ether-dmg', 'atk-pct'], ['pen-ratio']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['basic', 'assist', 'special', 'chain', 'dodge'],
        targets: [
          t(
            '2,600–2,900+ ATK, 330–420+ Anomaly Proficiency, 184–244 Anomaly Mastery.',
            '2.600–2.900+ de ATQ, 330–420+ de Proficiência de Anomalia, 184–244 de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'astra',
    updated: '2.2',
    sources: [guide('astra-yao')],
    variants: [
      {
        id: 'standard',
        name: { en: 'Standard', 'pt-BR': 'Padrão' },
        wEngines: [
          { id: 'elegant-vanity', phase: 1 },
          { id: 'bashful-demon', phase: 5 },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'the-vault', phase: 5 },
        ],
        discs: [
          { four: 'astral-voice', two: [['swing-jazz', 'moonlight-lullaby'], ['hormone-punk']] },
          { four: 'moonlight-lullaby', two: [['swing-jazz'], ['hormone-punk', 'astral-voice']] },
        ],
        main: { '4': [['atk-pct']], '5': [['atk-pct']], '6': [['energy-regen', 'atk-pct']] },
        substats: [['atk-pct'], ['atk'], ['anomaly-proficiency'], ['pen']],
        skills: ['special', 'chain', 'assist', 'dodge', 'basic'],
        targets: [
          t(
            '3,430+ ATK before anything else: her Core Skill’s team buff peaks there. Energy Regen up to 130%, depending on the 2-piece set and W-Engine.',
            '3.430+ de ATQ antes de tudo: o buff de equipe da Habilidade Principal dela chega ao máximo aí. Recuperação de Energia até 130%, conforme o conjunto de 2 peças e o Motor-W.',
          ),
        ],
      },
      {
        id: 'crit',
        name: { en: 'CRIT', 'pt-BR': 'CRIT' },
        wEngines: [
          { id: 'elegant-vanity', phase: 1 },
          { id: 'bashful-demon', phase: 5 },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'the-vault', phase: 5 },
        ],
        discs: [
          { four: 'astral-voice', two: [['swing-jazz', 'moonlight-lullaby'], ['hormone-punk']] },
          { four: 'moonlight-lullaby', two: [['swing-jazz'], ['hormone-punk', 'astral-voice']] },
        ],
        main: { '4': [['atk-pct']], '5': [['atk-pct']], '6': [['energy-regen', 'atk-pct']] },
        substats: [['atk-pct'], ['atk'], ['crit-rate', 'crit-dmg'], ['pen']],
        skills: ['special', 'chain', 'assist', 'dodge', 'basic'],
        targets: [
          t(
            '3,430+ ATK before anything else: her Core Skill’s team buff peaks there. Energy Regen up to 130%, depending on the 2-piece set and W-Engine.',
            '3.430+ de ATQ antes de tudo: o buff de equipe da Habilidade Principal dela chega ao máximo aí. Recuperação de Energia até 130%, conforme o conjunto de 2 peças e o Motor-W.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'banyue',
    updated: '2.4',
    sources: [guide('banyue')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'wrathful-vajra', phase: 1 },
          { id: 'qingming-birdcage', phase: 1 },
          { id: 'cauldron-of-clarity', phase: 5 },
          { id: 'grill-owisp', phase: 5 },
          { id: 'puzzle-sphere', phase: 5 },
          { id: 'radiowave-journey', phase: 5 },
        ],
        discs: [{ four: 'yunkui-tales', two: [['woodpecker-electro'], ['branch-and-blade-song']] }],
        main: {
          '4': [['crit-dmg'], ['crit-rate']],
          '5': [['fire-dmg'], ['hp-pct']],
          '6': [['hp-pct']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['hp-pct'], ['atk-pct'], ['hp']],
        skills: ['chain', 'special', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,200+ Sheer Force, 18,000+ HP, 90–100% CRIT Rate in combat (with the 4-piece set and signature W-Engine), 120–150%+ CRIT DMG.',
            '2.200+ de Força Bruta, 18.000+ de PV, 90–100% de Taxa CRIT em combate (com o conjunto de 4 peças e o Motor-W exclusivo), 120–150%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'ben',
    updated: '2.6',
    sources: [guide('ben')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'tremor-trigram-vessel', phase: 5 },
          { id: 'cloudcleave-radiance', phase: 1 },
          { id: 'hailstorm-shrine', phase: 1 },
          { id: 'severed-innocence', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
        ],
        discs: [
          {
            four: 'inferno-metal',
            two: [
              ['woodpecker-electro'],
              ['branch-and-blade-song'],
              ['astral-voice', 'hormone-punk'],
            ],
          },
          {
            four: 'woodpecker-electro',
            two: [['branch-and-blade-song'], ['inferno-metal'], ['astral-voice', 'hormone-punk']],
          },
          {
            four: 'puffer-electro',
            two: [['woodpecker-electro'], ['branch-and-blade-song'], ['inferno-metal']],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['fire-dmg', 'pen-ratio']],
          '6': [['atk-pct']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['chain', 'special', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '2,700–3,600+ ATK, 1,400–2,600+ DEF, 50–60%+ CRIT Rate, 100–120%+ CRIT DMG.',
            '2.700–3.600+ de ATQ, 1.400–2.600+ de DEF, 50–60%+ de Taxa CRIT, 100–120%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'billy',
    updated: '2.8',
    sources: [guide('billy-kid')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'the-brimstone', phase: 5 },
          { id: 'cloudcleave-radiance', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'steel-cushion', phase: 1 },
          { id: 'starlight-engine-replica', phase: 5 },
          { id: 'starlight-engine', phase: 5 },
          { id: 'street-superstar', phase: 5 },
          { id: 'cannon-rotor', phase: 5 },
          { id: 'gilded-blossom', phase: 5 },
        ],
        discs: [
          {
            four: 'woodpecker-electro',
            two: [['branch-and-blade-song'], ['hormone-punk', 'astral-voice'], ['puffer-electro']],
          },
          {
            four: 'shadow-harmony',
            two: [['woodpecker-electro'], ['branch-and-blade-song'], ['puffer-electro']],
          },
          {
            four: 'puffer-electro',
            two: [
              ['woodpecker-electro'],
              ['branch-and-blade-song'],
              ['hormone-punk', 'astral-voice'],
            ],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['pen-ratio', 'atk-pct'], ['physical-dmg']],
          '6': [['atk-pct']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['chain', 'special', 'dodge', 'basic', 'assist'],
        targets: [
          t(
            '2,400–2,800+ ATK, 70–80% CRIT Rate, 140–160%+ CRIT DMG.',
            '2.400–2.800+ de ATQ, 70–80% de Taxa CRIT, 140–160%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'burnice',
    updated: '2.5',
    sources: [guide('burnice')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'flamemaker-shaker', phase: 1 },
          { id: 'practiced-perfection', phase: 1 },
          { id: 'electro-lip-gloss', phase: 5 },
          { id: 'weeping-gemini', phase: 5 },
        ],
        discs: [
          { four: 'freedom-blues', two: [['swing-jazz', 'moonlight-lullaby']] },
          { four: 'chaos-jazz', two: [['swing-jazz', 'moonlight-lullaby']] },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['pen-ratio', 'fire-dmg']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,500–3,200+ ATK (depends on the W-Engine and main stats), 350–400+ Anomaly Proficiency, 153+ Anomaly Mastery.',
            '2.500–3.200+ de ATQ (depende do Motor-W e dos status principais), 350–400+ de Proficiência de Anomalia, 153+ de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'caesar',
    updated: '2.0',
    sources: [guide('caesar')],
    variants: [
      {
        id: 'crit',
        name: { en: 'CRIT', 'pt-BR': 'CRIT' },
        wEngines: [
          { id: 'tusks-of-fury', phase: 1 },
          { id: 'original-transmorpher', phase: 5 },
          { id: 'spring-embrace', phase: 5 },
          { id: 'peacekeeper-specialized', phase: 5 },
        ],
        discs: [
          {
            four: 'astral-voice',
            two: [['shockstar-disco'], ['king-of-the-summit'], ['proto-punk']],
          },
          { four: 'proto-punk', two: [['shockstar-disco'], ['king-of-the-summit']] },
          {
            four: 'freedom-blues',
            two: [['shockstar-disco'], ['king-of-the-summit'], ['proto-punk']],
          },
        ],
        main: {
          '4': [['crit-rate']],
          '5': [['physical-dmg'], ['atk-pct', 'pen-ratio']],
          '6': [['impact']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['assist', 'special', 'basic', 'dodge', 'chain'],
        targets: [
          t(
            '145–170+ Impact first; then 50–60% CRIT Rate and 100–120%+ CRIT DMG.',
            '145–170+ de Impacto antes de tudo; depois 50–60% de Taxa CRIT e 100–120%+ de Dano CRIT.',
          ),
        ],
      },
      {
        id: 'anomaly',
        name: { en: 'Anomaly', 'pt-BR': 'Anomalia' },
        wEngines: [
          { id: 'tusks-of-fury', phase: 1 },
          { id: 'original-transmorpher', phase: 5 },
          { id: 'spring-embrace', phase: 5 },
          { id: 'peacekeeper-specialized', phase: 5 },
        ],
        discs: [
          {
            four: 'astral-voice',
            two: [['shockstar-disco'], ['king-of-the-summit'], ['proto-punk']],
          },
          { four: 'proto-punk', two: [['shockstar-disco'], ['king-of-the-summit']] },
          {
            four: 'freedom-blues',
            two: [['shockstar-disco'], ['king-of-the-summit'], ['proto-punk']],
          },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['physical-dmg'], ['atk-pct', 'pen-ratio']],
          '6': [['impact']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['assist', 'special', 'basic', 'dodge', 'chain'],
        targets: [
          t(
            '145–170+ Impact first; then 250–330+ Anomaly Proficiency and 87+ Anomaly Mastery.',
            '145–170+ de Impacto antes de tudo; depois 250–330+ de Proficiência de Anomalia e 87+ de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'cissia',
    updated: '2.7',
    sources: [guide('cissia')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'serpentine-seeker', phase: 1 },
          { id: 'bellicose-blaze', phase: 1 },
          { id: 'drill-rig-red-axis', phase: 5 },
          { id: 'cordis-germina', phase: 1 },
          { id: 'severed-innocence', phase: 1 },
        ],
        discs: [
          {
            four: 'astral-voice',
            two: [
              ['swing-jazz', 'moonlight-lullaby'],
              ['branch-and-blade-song'],
              ['thunder-metal'],
            ],
          },
          {
            four: 'dawns-bloom',
            two: [
              ['swing-jazz', 'moonlight-lullaby'],
              ['branch-and-blade-song'],
              ['astral-voice', 'hormone-punk'],
            ],
          },
          {
            four: 'thunder-metal',
            two: [['swing-jazz', 'moonlight-lullaby'], ['branch-and-blade-song']],
          },
        ],
        main: {
          '4': [['crit-rate'], ['crit-dmg']],
          '5': [['electric-dmg'], ['atk-pct']],
          '6': [['energy-regen']],
        },
        substats: [['crit-rate', 'crit-dmg', 'atk-pct'], ['pen'], ['atk']],
        skills: ['basic', 'special', 'chain', 'assist', 'dodge'],
        targets: [
          t(
            '2,500–2,700+ ATK, 50–57% CRIT Rate before combat (with the signature W-Engine), 110%+ CRIT DMG.',
            '2.500–2.700+ de ATQ, 50–57% de Taxa CRIT antes do combate (com o Motor-W exclusivo), 110%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'claret',
    updated: '3.4',
    sources: [guide('claret')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'crimson-thirst', phase: 1 },
          { id: 'bloodmarrow-coffer', phase: 5 },
          { id: 'catty-luck', phase: 1 },
          { id: 'candlelit-scheme', phase: 5 },
        ],
        discs: [
          {
            four: 'thorned-rose',
            two: [['puffer-electro'], ['woodpecker-electro'], ['soul-rock']],
          },
        ],
        main: { '4': [['crit-rate']], '5': [['pen-ratio']], '6': [['def-pct']] },
        substats: [['crit-rate'], ['def-pct'], ['crit-dmg'], ['pen'], ['def']],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,300–2,600+ DEF and about 129% CRIT Rate on the stats screen with the signature W-Engine; her kit turns CRIT DMG into CRIT Rate, so aim close to 200% with team buffs.',
            '2.300–2.600+ de DEF e cerca de 129% de Taxa CRIT na tela de status com o Motor-W exclusivo; o kit dela transforma Dano CRIT em Taxa CRIT, então mire perto de 200% com os buffs da equipe.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'corin',
    updated: '2.4',
    sources: [guide('corin')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'cordis-germina', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'steel-cushion', phase: 1 },
          { id: 'myriad-eclipse', phase: 1 },
          { id: 'housekeeper', phase: 5 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          {
            four: 'puffer-electro',
            two: [['woodpecker-electro'], ['branch-and-blade-song'], ['fanged-metal']],
          },
          {
            four: 'hormone-punk',
            two: [['woodpecker-electro'], ['branch-and-blade-song'], ['fanged-metal']],
          },
        ],
        main: {
          '4': [['crit-rate']],
          '5': [['pen-ratio'], ['atk-pct', 'physical-dmg']],
          '6': [['atk-pct']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['chain', 'special', 'assist', 'dodge', 'basic'],
        targets: [
          t(
            '2,400–3,000+ ATK, 70–80%+ CRIT Rate, 140–160%+ CRIT DMG.',
            '2.400–3.000+ de ATQ, 70–80%+ de Taxa CRIT, 140–160%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'dialyn',
    updated: '2.4',
    sources: [guide('dialyn')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'yesterday-calls', phase: 1 },
          { id: 'hellfire-gears', phase: 1 },
          { id: 'steam-oven', phase: 5 },
          { id: 'precious-fossilized-core', phase: 5 },
        ],
        discs: [{ four: 'king-of-the-summit', two: [['woodpecker-electro'], ['swing-jazz']] }],
        main: {
          '4': [['crit-rate']],
          '5': [['atk-pct', 'physical-dmg', 'pen-ratio']],
          '6': [['energy-regen']],
        },
        substats: [['crit-rate'], ['crit-dmg', 'atk-pct'], ['pen'], ['atk']],
        skills: ['chain', 'special', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '2,400+ ATK, 80–100% CRIT Rate, 100%+ CRIT DMG.',
            '2.400+ de ATQ, 80–100% de Taxa CRIT, 100%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'ellen',
    updated: '2.5',
    sources: [guide('ellen')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'deep-sea-visitor', phase: 1 },
          { id: 'myriad-eclipse', phase: 1 },
          { id: 'cordis-germina', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'steel-cushion', phase: 1 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          {
            four: 'puffer-electro',
            two: [['woodpecker-electro'], ['polar-metal'], ['branch-and-blade-song']],
          },
          {
            four: 'woodpecker-electro',
            two: [['puffer-electro'], ['polar-metal'], ['branch-and-blade-song']],
          },
          {
            four: 'shadow-harmony',
            two: [['puffer-electro'], ['woodpecker-electro'], ['branch-and-blade-song']],
          },
        ],
        main: { '4': [['crit-dmg']], '5': [['pen-ratio'], ['ice-dmg']], '6': [['atk-pct']] },
        substats: [['crit-dmg', 'crit-rate'], ['atk-pct'], ['pen', 'atk']],
        skills: ['chain', 'special', 'basic', 'dodge', 'assist'],
        targets: [
          t(
            '2,600–3,000+ ATK, 90–100% CRIT Rate, 120–180%+ CRIT DMG.',
            '2.600–3.000+ de ATQ, 90–100% de Taxa CRIT, 120–180%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'evelyn',
    updated: '2.4',
    sources: [guide('evelyn')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'severed-innocence', phase: 1 },
          { id: 'cordis-germina', phase: 1 },
          { id: 'starlight-engine', phase: 5 },
          { id: 'steel-cushion', phase: 1 },
        ],
        discs: [
          { four: 'hormone-punk', two: [] },
          { four: 'puffer-electro', two: [] },
          { four: 'astral-voice', two: [] },
        ],
        main: {
          '4': [['atk-pct'], ['crit-dmg']],
          '5': [['pen-ratio'], ['fire-dmg'], ['atk-pct']],
          '6': [['atk-pct']],
        },
        substats: [['crit-rate'], ['crit-dmg', 'atk-pct'], ['pen'], ['atk']],
        skills: ['chain', 'basic', 'special', 'assist', 'dodge'],
        targets: [
          t(
            '2,600–3,400+ ATK, 80–100% CRIT Rate with her Core Skill (her Additional Ability needs 80%, so at least 55% from gear), 160–200%+ CRIT DMG.',
            '2.600–3.400+ de ATQ, 80–100% de Taxa CRIT com a Habilidade Principal (a Habilidade Adicional dela pede 80%, então pelo menos 55% do equipamento), 160–200%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'grace',
    updated: '2.5',
    sources: [guide('grace-howard')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'timeweaver', phase: 1 },
          { id: 'practiced-perfection', phase: 1 },
          { id: 'fusion-compiler', phase: 1 },
          { id: 'electro-lip-gloss', phase: 5 },
          { id: 'weeping-gemini', phase: 5 },
        ],
        discs: [
          {
            four: 'thunder-metal',
            two: [['puffer-electro'], ['phaethons-melody'], ['freedom-blues']],
          },
          {
            four: 'chaos-jazz',
            two: [['puffer-electro'], ['phaethons-melody'], ['freedom-blues']],
          },
        ],
        main: {
          '4': [['anomaly-proficiency'], ['atk-pct']],
          '5': [['pen-ratio'], ['electric-dmg', 'atk-pct']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['special', 'chain', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '2,300–3,000+ ATK, 350–450+ Anomaly Proficiency, 150–190+ Anomaly Mastery.',
            '2.300–3.000+ de ATQ, 350–450+ de Proficiência de Anomalia, 150–190+ de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'harumasa',
    updated: '2.6',
    sources: [guide('harumasa')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'cordis-germina', phase: 1 },
          { id: 'zanshin-herb-case', phase: 1 },
          { id: 'the-brimstone', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'severed-innocence', phase: 1 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          {
            four: 'thunder-metal',
            two: [['hormone-punk', 'astral-voice'], ['branch-and-blade-song'], ['shadow-harmony']],
          },
          {
            four: 'shadow-harmony',
            two: [
              ['branch-and-blade-song'],
              ['woodpecker-electro'],
              ['astral-voice', 'hormone-punk'],
            ],
          },
        ],
        main: {
          '4': [['atk-pct'], ['crit-dmg', 'crit-rate']],
          '5': [['atk-pct'], ['electric-dmg']],
          '6': [['atk-pct']],
        },
        substats: [['crit-rate'], ['atk-pct'], ['crit-dmg'], ['pen'], ['atk']],
        skills: ['dodge', 'chain', 'special', 'basic', 'assist'],
        targets: [
          t(
            '2,600–3,400+ ATK, 75% CRIT Rate (no more), 150–190% CRIT DMG.',
            '2.600–3.400+ de ATQ, 75% de Taxa CRIT (não mais), 150–190% de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'hugo',
    updated: '2.4',
    sources: [guide('hugo')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'myriad-eclipse', phase: 1 },
          { id: 'cordis-germina', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'steel-cushion', phase: 1 },
          { id: 'marcato-desire', phase: 5 },
        ],
        discs: [
          {
            four: 'hormone-punk',
            two: [['polar-metal'], ['woodpecker-electro'], ['puffer-electro']],
          },
          {
            four: 'puffer-electro',
            two: [['polar-metal'], ['woodpecker-electro'], ['hormone-punk', 'astral-voice']],
          },
        ],
        main: {
          '4': [['crit-dmg'], ['crit-rate']],
          '5': [['ice-dmg'], ['atk-pct', 'pen-ratio']],
          '6': [['atk-pct']],
        },
        substats: [['crit-rate'], ['crit-dmg'], ['atk-pct'], ['atk'], ['pen']],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,600–3,000+ ATK, 70–88% CRIT Rate, 160–200%+ CRIT DMG.',
            '2.600–3.000+ de ATQ, 70–88% de Taxa CRIT, 160–200%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'jane',
    updated: '3.1',
    sources: [guide('jane-doe')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'sharpened-stinger', phase: 5 },
          {
            id: 'practiced-perfection',
            phase: 1,
            why: t(
              'About as good as Jane’s own W-Engine: not worth buying if you have hers.',
              'Quase igual ao Motor-W da própria Jane: não vale comprar se você já tem o dela.',
            ),
          },
          { id: 'fusion-compiler', phase: 1 },
          { id: 'weeping-gemini', phase: 5 },
        ],
        discs: [
          {
            four: 'fanged-metal',
            two: [['puffer-electro'], ['phaethons-melody'], ['freedom-blues', 'chaos-jazz']],
          },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['pen-ratio'], ['physical-dmg'], ['atk-pct']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency', 'atk-pct'], ['pen'], ['atk']],
        skills: ['chain', 'special', 'basic', 'dodge', 'assist'],
        coreFirst: true,
        targets: [
          t(
            '375–420+ Anomaly Proficiency in combat (in-combat buffs such as shields count), 2,300–2,800+ ATK.',
            '375–420+ de Proficiência de Anomalia em combate (buffs de combate, como escudos, contam), 2.300–2.800+ de ATQ.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'ju-fufu',
    updated: '3.4',
    sources: [guide('ju-fufu')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'roaring-fur-nace', phase: 1 },
          { id: 'chief-sidekick', phase: 1 },
          { id: 'blazing-laurel', phase: 1 },
          { id: 'hellfire-gears', phase: 1 },
          { id: 'steam-oven', phase: 5 },
        ],
        discs: [
          {
            four: 'king-of-the-summit',
            two: [
              ['shockstar-disco'],
              ['woodpecker-electro'],
              ['astral-voice', 'hormone-punk'],
              ['swing-jazz'],
            ],
          },
          {
            four: 'swing-jazz',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['astral-voice', 'hormone-punk']],
          },
          {
            four: 'bloodwing-nocturne',
            two: [['shockstar-disco'], ['astral-voice', 'hormone-punk'], ['swing-jazz']],
          },
        ],
        main: {
          '4': [['crit-rate', 'atk-pct']],
          '5': [['atk-pct']],
          '6': [['impact', 'energy-regen']],
        },
        substats: [['crit-rate'], ['atk-pct', 'atk'], ['crit-dmg'], ['pen']],
        skills: ['chain', 'special', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '139–160+ Impact, 3,100–3,400 ATK (her team buff grows with ATK up to there) and 50%+ CRIT Rate for King of the Summit.',
            '139–160+ de Impacto, 3.100–3.400 de ATQ (o buff de equipe dela cresce com o ATQ até aí) e 50%+ de Taxa CRIT para o Rei do Monte.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'koleda',
    updated: '3.2',
    sources: [guide('koleda')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'hellfire-gears', phase: 5 },
          { id: 'precious-fossilized-core', phase: 5 },
          { id: 'blazing-laurel', phase: 1 },
          { id: 'steam-oven', phase: 5 },
          { id: 'chief-sidekick', phase: 1 },
        ],
        discs: [
          {
            four: 'king-of-the-summit',
            two: [['shockstar-disco'], ['swing-jazz', 'moonlight-lullaby']],
          },
          {
            four: 'astral-voice',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz', 'moonlight-lullaby']],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['fire-dmg'], ['atk-pct']],
          '6': [['impact']],
        },
        substats: [['crit-rate'], ['crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['special', 'chain', 'assist', 'dodge', 'basic'],
        targets: [
          t(
            '166–190+ Impact and 50%+ CRIT Rate for King of the Summit.',
            '166–190+ de Impacto e 50%+ de Taxa CRIT para o Rei do Monte.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'lighter',
    updated: '2.0',
    sources: [guide('lighter')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'blazing-laurel', phase: 1 },
          { id: 'ice-jade-teapot', phase: 1 },
          { id: 'hellfire-gears', phase: 1 },
          { id: 'precious-fossilized-core', phase: 5 },
          { id: 'the-restrained', phase: 1 },
        ],
        discs: [
          { four: 'king-of-the-summit', two: [['shockstar-disco'], ['swing-jazz']] },
          {
            four: 'astral-voice',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
          {
            four: 'proto-punk',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['atk-pct', 'fire-dmg', 'pen-ratio']],
          '6': [['impact']],
        },
        substats: [['crit-rate'], ['crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['basic', 'special', 'chain', 'assist', 'dodge'],
        targets: [
          t(
            '170–195+ Impact and 50%+ CRIT Rate for King of the Summit.',
            '170–195+ de Impacto e 50%+ de Taxa CRIT para o Rei do Monte.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'lucia',
    updated: '2.3',
    sources: [guide('lucia')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'dreamlit-hearth', phase: 1 },
          { id: 'weeping-cradle', phase: 1 },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'unfettered-game-ball', phase: 5 },
        ],
        discs: [{ four: 'moonlight-lullaby', two: [['yunkui-tales']] }],
        main: { '4': [['hp-pct']], '5': [['hp-pct']], '6': [['hp-pct']] },
        substats: [['hp-pct'], ['hp'], ['crit-rate', 'crit-dmg']],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t('22,000–24,000+ HP: aim for 24,000.', '22.000–24.000+ de PV: mire nos 24.000.'),
        ],
      },
    ],
  },
  {
    agent: 'lucy',
    updated: '2.2',
    sources: [guide('lucy')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'weeping-cradle', phase: 1 },
          { id: 'slice-of-time', phase: 5 },
          { id: 'reverb-mark-ii', phase: 5 },
          { id: 'unfettered-game-ball', phase: 5 },
        ],
        discs: [
          {
            four: 'moonlight-lullaby',
            two: [['puffer-electro'], ['astral-voice', 'hormone-punk'], ['phaethons-melody']],
          },
          {
            four: 'astral-voice',
            two: [['puffer-electro'], ['hormone-punk'], ['phaethons-melody']],
          },
          {
            four: 'swing-jazz',
            two: [['puffer-electro'], ['astral-voice', 'hormone-punk'], ['phaethons-melody']],
          },
        ],
        main: {
          '4': [['atk-pct'], ['crit-rate']],
          '5': [['atk-pct']],
          '6': [['energy-regen', 'atk-pct']],
        },
        substats: [
          ['atk-pct', 'crit-rate', 'crit-dmg'],
          ['pen', 'atk'],
        ],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            'ATK that maxes her buff, by Special Attack level: 2,700 at 8, 2,475 at 10, 2,000 at 15, 1,923 at 16.',
            'ATQ que leva o buff dela ao máximo, pelo nível do Ataque Especial: 2.700 no 8, 2.475 no 10, 2.000 no 15, 1.923 no 16.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'lycaon',
    updated: '2.6',
    sources: [guide('lycaon')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'blazing-laurel', phase: 1 },
          { id: 'precious-fossilized-core', phase: 5 },
          { id: 'steam-oven', phase: 5 },
          { id: 'hellfire-gears', phase: 1 },
          { id: 'the-restrained', phase: 1 },
        ],
        discs: [
          {
            four: 'king-of-the-summit',
            two: [['shockstar-disco'], ['swing-jazz', 'moonlight-lullaby']],
          },
          {
            four: 'astral-voice',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz', 'moonlight-lullaby']],
          },
          {
            four: 'proto-punk',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz', 'moonlight-lullaby']],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['ice-dmg'], ['atk-pct']],
          '6': [['impact']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['special', 'assist', 'chain', 'basic', 'dodge'],
        targets: [
          t(
            '169–190+ Impact and 50%+ CRIT Rate for King of the Summit.',
            '169–190+ de Impacto e 50%+ de Taxa CRIT para o Rei do Monte.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'manato',
    updated: '2.4',
    sources: [guide('manato')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'grill-owisp', phase: 5 },
          { id: 'wrathful-vajra', phase: 1 },
          { id: 'qingming-birdcage', phase: 1 },
          { id: 'radiowave-journey', phase: 5 },
          { id: 'puzzle-sphere', phase: 5 },
        ],
        discs: [
          {
            four: 'yunkui-tales',
            two: [
              ['woodpecker-electro'],
              ['branch-and-blade-song'],
              ['astral-voice', 'hormone-punk'],
            ],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['fire-dmg'], ['hp-pct']],
          '6': [['hp-pct']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['hp-pct'], ['hp'], ['atk-pct'], ['atk']],
        skills: ['chain', 'assist', 'basic', 'special', 'dodge'],
        targets: [
          t(
            '2,100–2,400+ Sheer Force, 18,000+ HP, 44–66%+ CRIT Rate before combat (90–100% in combat), 120–150%+ CRIT DMG.',
            '2.100–2.400+ de Força Bruta, 18.000+ de PV, 44–66%+ de Taxa CRIT antes do combate (90–100% em combate), 120–150%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'miyabi',
    updated: '2.1',
    sources: [guide('miyabi')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'hailstorm-shrine', phase: 1 },
          { id: 'fusion-compiler', phase: 1 },
          { id: 'electro-lip-gloss', phase: 5 },
          { id: 'rainforest-gourmet', phase: 5 },
          { id: 'weeping-gemini', phase: 5 },
        ],
        discs: [
          {
            four: 'branch-and-blade-song',
            two: [['polar-metal'], ['astral-voice', 'hormone-punk'], ['puffer-electro']],
          },
          {
            four: 'woodpecker-electro',
            two: [['polar-metal'], ['astral-voice', 'hormone-punk'], ['puffer-electro']],
          },
          {
            four: 'polar-metal',
            two: [
              ['woodpecker-electro'],
              ['astral-voice', 'hormone-punk'],
              ['branch-and-blade-song'],
            ],
          },
        ],
        main: {
          '4': [['crit-rate', 'atk-pct']],
          '5': [['ice-dmg', 'atk-pct']],
          '6': [['atk-pct']],
        },
        substats: [
          ['crit-rate', 'crit-dmg', 'atk-pct'],
          ['anomaly-proficiency', 'atk', 'pen'],
        ],
        skills: ['basic', 'chain', 'special', 'assist', 'dodge'],
        targets: [
          t(
            '2,500–3,600+ ATK (depends on main stats), 75–95% CRIT Rate, 150–190% CRIT DMG, 240+ Anomaly Proficiency, 116+ Anomaly Mastery.',
            '2.500–3.600+ de ATQ (depende dos status principais), 75–95% de Taxa CRIT, 150–190% de Dano CRIT, 240+ de Proficiência de Anomalia, 116+ de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'nangong-yu',
    updated: '2.7',
    sources: [guide('nangong-yu')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'neon-fantasies', phase: 1 },
          { id: 'hellfire-gears', phase: 1 },
          { id: 'the-simmering-pot', phase: 5 },
          { id: 'precious-fossilized-core', phase: 5 },
          { id: 'roaring-fur-nace', phase: 1 },
        ],
        discs: [
          {
            four: 'phaethons-melody',
            two: [
              ['freedom-blues', 'chaos-jazz'],
              ['shining-aria', 'chaotic-metal'],
              ['astral-voice', 'hormone-punk'],
            ],
          },
          { four: 'freedom-blues', two: [['phaethons-melody']] },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['ether-dmg', 'atk-pct'], ['pen-ratio']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,200–2,500+ ATK, 280–350+ Anomaly Proficiency, 173–211 Anomaly Mastery.',
            '2.200–2.500+ de ATQ, 280–350+ de Proficiência de Anomalia, 173–211 de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'nekomata',
    updated: '3.1',
    sources: [guide('nekomata')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'steel-cushion', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'cordis-germina', phase: 1 },
          { id: 'severed-innocence', phase: 1 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          {
            four: 'woodpecker-electro',
            two: [['puffer-electro'], ['branch-and-blade-song'], ['fanged-metal']],
          },
          {
            four: 'puffer-electro',
            two: [['woodpecker-electro'], ['branch-and-blade-song'], ['fanged-metal']],
          },
        ],
        main: {
          '4': [['crit-rate'], ['crit-dmg', 'atk-pct']],
          '5': [['pen-ratio'], ['atk-pct'], ['physical-dmg']],
          '6': [['atk-pct']],
        },
        substats: [
          ['crit-rate', 'crit-dmg', 'atk-pct'],
          ['pen', 'atk'],
        ],
        skills: ['dodge', 'chain', 'special', 'basic', 'assist'],
        targets: [
          t(
            '2,500–3,100+ ATK, 70–80%+ CRIT Rate, 140–160%+ CRIT DMG.',
            '2.500–3.100+ de ATQ, 70–80%+ de Taxa CRIT, 140–160%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'nicole',
    updated: '2.2',
    sources: [guide('nicole-demara')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          {
            id: 'the-vault',
            phase: 5,
            why: t(
              'Squad DMG and Energy Regen when Nicole uses her EX Special.',
              'Dano da equipe e Recuperação de Energia quando a Nicole usa o Especial EX.',
            ),
          },
          { id: 'weeping-cradle', phase: 1 },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'slice-of-time', phase: 5 },
          { id: 'reverb-mark-ii', phase: 5 },
          { id: 'unfettered-game-ball', phase: 5 },
        ],
        discs: [
          {
            four: 'moonlight-lullaby',
            two: [
              ['phaethons-melody'],
              ['astral-voice', 'hormone-punk'],
              ['chaos-jazz', 'freedom-blues'],
            ],
          },
          {
            four: 'astral-voice',
            two: [['phaethons-melody'], ['hormone-punk'], ['chaos-jazz', 'freedom-blues']],
          },
          {
            four: 'swing-jazz',
            two: [
              ['phaethons-melody'],
              ['astral-voice', 'hormone-punk'],
              ['chaos-jazz', 'freedom-blues'],
            ],
          },
        ],
        main: {
          '4': [['atk-pct', 'anomaly-proficiency']],
          '5': [['ether-dmg'], ['atk-pct']],
          '6': [['energy-regen', 'atk-pct']],
        },
        substats: [
          ['anomaly-proficiency', 'atk-pct'],
          ['pen', 'atk'],
        ],
        skills: ['chain', 'special', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            'Nothing required: 2,000–2,400+ ATK and 200–320+ Anomaly Proficiency help.',
            'Nada obrigatório: 2.000–2.400+ de ATQ e 200–320+ de Proficiência de Anomalia ajudam.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'norma',
    updated: '3.0',
    sources: [guide('norma')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'chief-sidekick', phase: 1 },
          { id: 'hellfire-gears', phase: 5 },
          { id: 'steam-oven', phase: 5 },
          { id: 'blazing-laurel', phase: 1 },
          { id: 'the-simmering-pot', phase: 5 },
        ],
        discs: [
          {
            four: 'king-of-the-summit',
            two: [['swing-jazz', 'moonlight-lullaby'], ['woodpecker-electro']],
          },
          {
            four: 'astral-voice',
            two: [['swing-jazz', 'moonlight-lullaby'], ['woodpecker-electro']],
          },
        ],
        main: {
          '4': [['crit-rate']],
          '5': [['fire-dmg'], ['pen-ratio'], ['atk-pct']],
          '6': [['energy-regen', 'impact']],
        },
        substats: [['crit-rate'], ['crit-dmg', 'atk-pct'], ['pen'], ['atk']],
        skills: ['special', 'chain', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '2,400+ ATK, 80–100% CRIT Rate, 100%+ CRIT DMG.',
            '2.400+ de ATQ, 80–100% de Taxa CRIT, 100%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'orphie',
    updated: '2.2',
    sources: [guide('orphie-and-magus')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'bellicose-blaze', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'severed-innocence', phase: 1 },
          { id: 'myriad-eclipse', phase: 1 },
          { id: 'cordis-germina', phase: 1 },
          { id: 'gilded-blossom', phase: 5 },
          { id: 'marcato-desire', phase: 5 },
        ],
        discs: [
          { four: 'shadow-harmony', two: [['swing-jazz'], ['moonlight-lullaby']] },
          { four: 'astral-voice', two: [['swing-jazz'], ['moonlight-lullaby']] },
        ],
        main: {
          '4': [['crit-dmg', 'crit-rate']],
          '5': [['fire-dmg', 'atk-pct']],
          '6': [['energy-regen', 'atk-pct']],
        },
        substats: [['crit-dmg', 'crit-rate'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['special', 'chain', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '2,500–2,700+ ATK, 90–100% CRIT Rate with her passive and the 4-piece set, 120%+ CRIT DMG, 80%+ Energy Regen.',
            '2.500–2.700+ de ATQ, 90–100% de Taxa CRIT com a passiva dela e o conjunto de 4 peças, 120%+ de Dano CRIT, 80%+ de Recuperação de Energia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'pan-yinhu',
    updated: '2.0',
    sources: [guide('pan-yinhu')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'tusks-of-fury', phase: 1 },
          { id: 'tremor-trigram-vessel', phase: 5 },
          { id: 'spring-embrace', phase: 5 },
          { id: 'peacekeeper-specialized', phase: 5 },
        ],
        discs: [
          { four: 'astral-voice', two: [['hormone-punk'], ['swing-jazz'], ['fanged-metal']] },
          { four: 'proto-punk', two: [['hormone-punk'], ['swing-jazz'], ['fanged-metal']] },
          { four: 'swing-jazz', two: [['hormone-punk'], ['fanged-metal']] },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg'], ['atk-pct']],
          '5': [['physical-dmg'], ['atk-pct']],
          '6': [['atk-pct']],
        },
        substats: [['atk-pct', 'atk'], ['crit-rate', 'crit-dmg'], ['pen']],
        skills: ['chain', 'assist', 'special', 'basic', 'dodge'],
        targets: [
          t(
            '3,000+ ATK is all he needs; CRIT is optional.',
            '3.000+ de ATQ é tudo de que ele precisa; CRIT é opcional.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'phoenix',
    updated: '3.3',
    sources: [guide('phoenix')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'plume-of-rebirth', phase: 1 },
          { id: 'angel-in-the-shell', phase: 1 },
          { id: 'electro-lip-gloss', phase: 5 },
          { id: 'flight-of-fancy', phase: 1 },
          { id: 'weeping-gemini', phase: 5 },
        ],
        discs: [
          { four: 'freedom-blues', two: [['phaethons-melody']] },
          { four: 'chaos-jazz', two: [['phaethons-melody']] },
          { four: 'feathered-fate', two: [['phaethons-melody']] },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['fire-dmg'], ['pen-ratio'], ['atk-pct']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['basic', 'chain', 'assist', 'special', 'dodge'],
        targets: [
          t(
            '2,400–2,600+ ATK, 330–420+ Anomaly Proficiency, 255 Anomaly Mastery.',
            '2.400–2.600+ de ATQ, 330–420+ de Proficiência de Anomalia, 255 de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'piper',
    updated: '2.4',
    sources: [guide('piper')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'practiced-perfection', phase: 1 },
          { id: 'sharpened-stinger', phase: 1 },
          { id: 'weeping-gemini', phase: 5 },
          { id: 'roaring-ride', phase: 5 },
          { id: 'electro-lip-gloss', phase: 5 },
        ],
        discs: [
          {
            four: 'fanged-metal',
            two: [['phaethons-melody'], ['puffer-electro'], ['chaos-jazz', 'freedom-blues']],
          },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['pen-ratio', 'atk-pct', 'physical-dmg']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen', 'atk']],
        skills: ['special', 'assist', 'chain', 'basic', 'dodge'],
        targets: [
          t(
            '2,500–2,800+ ATK, 350–450+ Anomaly Proficiency, 150+ Anomaly Mastery.',
            '2.500–2.800+ de ATQ, 350–450+ de Proficiência de Anomalia, 150+ de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'promeia',
    updated: '2.8',
    sources: [guide('promeia')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'frostfall-sickle', phase: 1 },
          { id: 'fusion-compiler', phase: 5 },
          { id: 'angel-in-the-shell', phase: 1 },
          { id: 'electro-lip-gloss', phase: 5 },
          { id: 'weeping-gemini', phase: 5 },
        ],
        discs: [
          {
            four: 'notes-from-the-chained',
            two: [
              ['phaethons-melody'],
              ['freedom-blues', 'chaos-jazz'],
              ['astral-voice', 'hormone-punk'],
            ],
          },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['ice-dmg', 'atk-pct'], ['pen-ratio']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,600–2,900+ ATK, 287–350+ Anomaly Proficiency (90 more with an Anomaly Proficiency W-Engine), 184–248 Anomaly Mastery.',
            '2.600–2.900+ de ATQ, 287–350+ de Proficiência de Anomalia (90 a mais com um Motor-W de Proficiência de Anomalia), 184–248 de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'pulchra',
    updated: '1.6',
    sources: [guide('pulchra')],
    variants: [
      {
        id: 'anomaly',
        name: { en: 'Anomaly', 'pt-BR': 'Anomalia' },
        wEngines: [
          { id: 'blazing-laurel', phase: 1 },
          { id: 'box-cutter', phase: 5 },
          { id: 'steam-oven', phase: 5 },
          { id: 'hellfire-gears', phase: 1 },
          { id: 'precious-fossilized-core', phase: 5 },
          { id: 'vortex-arrow', phase: 5 },
          { id: 'six-shooter', phase: 5 },
        ],
        discs: [
          { four: 'king-of-the-summit', two: [['shockstar-disco'], ['swing-jazz']] },
          {
            four: 'astral-voice',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
          {
            four: 'proto-punk',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['atk-pct', 'physical-dmg']],
          '6': [['impact']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['special', 'chain', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '169–189+ Impact first; then 250–300+ Anomaly Proficiency and 92+ Anomaly Mastery.',
            '169–189+ de Impacto antes de tudo; depois 250–300+ de Proficiência de Anomalia e 92+ de Maestria de Anomalia.',
          ),
        ],
      },
      {
        id: 'crit',
        name: { en: 'CRIT', 'pt-BR': 'CRIT' },
        wEngines: [
          { id: 'blazing-laurel', phase: 1 },
          { id: 'box-cutter', phase: 5 },
          { id: 'steam-oven', phase: 5 },
          { id: 'hellfire-gears', phase: 1 },
          { id: 'precious-fossilized-core', phase: 5 },
          { id: 'vortex-arrow', phase: 5 },
          { id: 'six-shooter', phase: 5 },
        ],
        discs: [
          { four: 'king-of-the-summit', two: [['shockstar-disco'], ['swing-jazz']] },
          {
            four: 'astral-voice',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
          {
            four: 'proto-punk',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['atk-pct', 'physical-dmg']],
          '6': [['impact']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['special', 'chain', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '169–189+ Impact first; then 50–60%+ CRIT Rate for King of the Summit.',
            '169–189+ de Impacto antes de tudo; depois 50–60%+ de Taxa CRIT para o Rei do Monte.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'pyrois',
    updated: '3.0',
    sources: [guide('pyrois')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'sol-exuvia', phase: 1 },
          { id: 'cordis-germina', phase: 1 },
        ],
        discs: [
          {
            four: 'the-sky-ablaze',
            two: [['puffer-electro'], ['branch-and-blade-song'], ['chaotic-metal', 'shining-aria']],
          },
          {
            four: 'puffer-electro',
            two: [['branch-and-blade-song'], ['astral-voice', 'hormone-punk']],
          },
        ],
        main: {
          '4': [['crit-rate'], ['crit-dmg']],
          '5': [['pen-ratio'], ['ether-dmg'], ['atk-pct']],
          '6': [['atk-pct']],
        },
        substats: [['crit-rate'], ['crit-dmg', 'atk-pct'], ['pen'], ['atk']],
        skills: ['chain', 'basic', 'special', 'assist', 'dodge'],
        targets: [
          t(
            '2,800–3,200+ ATK, 57–72% CRIT Rate before Sol Exuvia and M1, 140–180%+ CRIT DMG.',
            '2.800–3.200+ de ATQ, 57–72% de Taxa CRIT antes de Sol Exuvia e da M1, 140–180%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'qingyi',
    updated: '1.5',
    sources: [guide('qingyi')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'ice-jade-teapot', phase: 1 },
          { id: 'the-restrained', phase: 1 },
          { id: 'steam-oven', phase: 5 },
          { id: 'precious-fossilized-core', phase: 5 },
        ],
        discs: [
          { four: 'king-of-the-summit', two: [['shockstar-disco'], ['swing-jazz']] },
          {
            four: 'astral-voice',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
          {
            four: 'proto-punk',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['electric-dmg'], ['atk-pct']],
          '6': [['impact']],
        },
        substats: [['crit-rate'], ['crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['basic', 'special', 'chain', 'dodge', 'assist'],
        targets: [
          t(
            '169–193+ Impact and 50%+ CRIT Rate for King of the Summit.',
            '169–193+ de Impacto e 50%+ de Taxa CRIT para o Rei do Monte.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'remielle',
    updated: '3.1',
    sources: [guide('remielle')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'ode-of-resurrected-wings', phase: 1 },
          { id: 'weeping-gemini', phase: 5 },
        ],
        discs: [
          {
            four: 'feathered-fate',
            two: [
              ['freedom-blues', 'chaos-jazz'],
              ['astral-voice', 'hormone-punk'],
            ],
          },
        ],
        main: { '4': [['anomaly-proficiency']], '5': [['atk-pct']], '6': [['atk-pct']] },
        substats: [['atk-pct'], ['anomaly-proficiency'], ['pen']],
        skills: ['chain', 'basic', 'assist', 'special', 'dodge'],
        targets: [
          t(
            '4,000 ATK (more adds little), 370–460+ Anomaly Proficiency.',
            '4.000 de ATQ (mais que isso rende pouco), 370–460+ de Proficiência de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'rina',
    updated: '3.1',
    sources: [guide('rina')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'weeping-cradle', phase: 1 },
          { id: 'kaboom-the-cannon', phase: 5 },
        ],
        discs: [{ four: 'moonlight-lullaby', two: [['puffer-electro']] }],
        main: {
          '4': [['atk-pct', 'anomaly-proficiency', 'crit-rate']],
          '5': [['pen-ratio']],
          '6': [['energy-regen']],
        },
        substats: [['anomaly-proficiency', 'crit-rate', 'atk-pct'], ['crit-dmg'], ['pen'], ['atk']],
        skills: ['chain', 'special', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '38–72% PEN Ratio: 72% gives the full team buff with her Core Skill at level 6.',
            '38–72% de Taxa de Perfuração: 72% dá o buff de equipe completo com a Habilidade Principal no nível 6.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'robin',
    updated: '3.4',
    sources: [guide('robin')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'iridescent-starsong', phase: 1 },
          { id: 'tusks-of-fury', phase: 1 },
          {
            id: 'half-sugar-bunny',
            phase: 1,
            why: t(
              'Zhao’s signature, nearly tied with the free pick.',
              'Assinatura da Zhao, quase empatada com a opção grátis.',
            ),
          },
          {
            id: 'original-transmorpher',
            phase: 5,
            why: t(
              'Extra copies only add HP: get them only if she’s short of 26,000 HP.',
              'Cópias extras só somam PV: só valem se ela não chegar a 26.000 de PV.',
            ),
          },
        ],
        discs: [{ four: 'bunny-in-wonderland', two: [['yunkui-tales']] }],
        main: {
          '4': [['hp-pct']],
          '5': [['hp-pct']],
          '6': [['impact'], ['hp-pct']],
        },
        substats: [['hp-pct'], ['hp'], ['crit-rate', 'crit-dmg']],
        skills: ['special', 'assist', 'chain', 'basic', 'dodge'],
        targets: [
          t(
            '26,000 HP: her DEF buff peaks there.',
            '26.000 de PV: o buff de DEF dela chega ao máximo aí.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'roxy',
    updated: '3.2',
    sources: [guide('roxy')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'crimson-moon-casket', phase: 1 },
          { id: 'steam-oven', phase: 5 },
          { id: 'hellfire-gears', phase: 1 },
        ],
        discs: [
          { four: 'king-of-the-summit', two: [['moonlight-lullaby', 'swing-jazz']] },
          { four: 'astral-voice', two: [['moonlight-lullaby', 'swing-jazz']] },
        ],
        main: {
          '4': [['crit-rate']],
          '5': [['pen-ratio'], ['wind-dmg', 'atk-pct']],
          '6': [['energy-regen']],
        },
        substats: [['crit-rate'], ['crit-dmg'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['special', 'chain', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '2,200–2,500+ ATK, 74.6–100% CRIT Rate (76% maxes it with the signature W-Engine), 70–100%+ CRIT DMG, 2.88+ Energy Regen.',
            '2.200–2.500+ de ATQ, 74,6–100% de Taxa CRIT (76% leva ao máximo com o Motor-W exclusivo), 70–100%+ de Dano CRIT, 2,88+ de Recuperação de Energia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'seed',
    updated: '2.2',
    sources: [guide('seed')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'cordis-germina', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'myriad-eclipse', phase: 1 },
          { id: 'zanshin-herb-case', phase: 1 },
          { id: 'riot-suppressor-mark-vi', phase: 1 },
          { id: 'the-brimstone', phase: 1 },
          { id: 'marcato-desire', phase: 5 },
        ],
        discs: [
          {
            four: 'dawns-bloom',
            two: [['woodpecker-electro'], ['branch-and-blade-song'], ['puffer-electro']],
          },
          {
            four: 'woodpecker-electro',
            two: [['branch-and-blade-song'], ['puffer-electro'], ['dawns-bloom']],
          },
          {
            four: 'hormone-punk',
            two: [['woodpecker-electro'], ['branch-and-blade-song'], ['dawns-bloom']],
          },
        ],
        main: {
          '4': [['crit-dmg'], ['crit-rate']],
          '5': [['pen-ratio', 'atk-pct', 'electric-dmg']],
          '6': [['atk-pct']],
        },
        substats: [['crit-dmg', 'crit-rate'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['basic', 'chain', 'special', 'assist', 'dodge'],
        targets: [
          t(
            '2,700–3,000+ ATK, 75–90%+ CRIT Rate, 110–140%+ CRIT DMG.',
            '2.700–3.000+ de ATQ, 75–90%+ de Taxa CRIT, 110–140%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'seth',
    updated: '1.5',
    sources: [guide('seth')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'peacekeeper-specialized', phase: 5 },
          { id: 'spring-embrace', phase: 5 },
          { id: 'bunny-band', phase: 5 },
          { id: 'original-transmorpher', phase: 5 },
        ],
        discs: [
          { four: 'astral-voice', two: [['swing-jazz'], ['freedom-blues', 'chaos-jazz']] },
          { four: 'swing-jazz', two: [['hormone-punk', 'proto-punk'], ['shockstar-disco']] },
          { four: 'proto-punk', two: [['swing-jazz'], ['hormone-punk'], ['shockstar-disco']] },
        ],
        main: {
          '4': [['atk-pct', 'anomaly-proficiency']],
          '5': [['atk-pct', 'electric-dmg']],
          '6': [['energy-regen', 'anomaly-mastery']],
        },
        substats: [['atk-pct'], ['anomaly-proficiency'], ['atk'], ['pen']],
        skills: ['chain', 'special', 'assist', 'basic', 'dodge'],
        coreFirst: true,
        targets: [
          t(
            '2,600–3,200+ ATK on the Agent screen: his shield uses it, not in-combat buffs.',
            '2.600–3.200+ de ATQ na tela do Agente: o escudo usa esse valor, não os buffs de combate.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'severian',
    updated: '3.3',
    sources: [guide('severian')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'incarcerating-grip', phase: 1 },
          { id: 'cordis-germina', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'sol-exuvia', phase: 1 },
          { id: 'the-brimstone', phase: 1 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          {
            four: 'dawns-bloom',
            two: [['puffer-electro'], ['branch-and-blade-song'], ['wuthering-salon']],
          },
          { four: 'woodpecker-electro', two: [['puffer-electro']] },
          { four: 'hormone-punk', two: [['puffer-electro']] },
        ],
        main: { '4': [['crit-rate']], '5': [['pen-ratio']], '6': [['atk-pct']] },
        substats: [['crit-rate'], ['crit-dmg'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['basic', 'chain', 'assist', 'special', 'dodge'],
        targets: [
          t(
            '2,800–3,200+ ATK, 79.4% CRIT Rate with the signature W-Engine (100% in combat), 150–210%+ CRIT DMG.',
            '2.800–3.200+ de ATQ, 79,4% de Taxa CRIT com o Motor-W exclusivo (100% em combate), 150–210%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'sigrid',
    updated: '3.1',
    sources: [guide('sigrid')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'knights-extolment', phase: 1 },
          { id: 'the-brimstone', phase: 5 },
          { id: 'severed-innocence', phase: 1 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          { four: 'hormone-punk', two: [['puffer-electro']] },
          {
            four: 'puffer-electro',
            two: [['branch-and-blade-song'], ['astral-voice', 'hormone-punk'], ['polar-metal']],
          },
          { four: 'dawns-bloom', two: [['puffer-electro']] },
        ],
        main: { '4': [['crit-dmg'], ['atk-pct']], '5': [['pen-ratio']], '6': [['atk-pct']] },
        substats: [['crit-rate'], ['crit-dmg', 'atk-pct'], ['pen'], ['atk']],
        skills: ['basic', 'chain', 'special', 'assist', 'dodge'],
        targets: [
          t(
            '3,000–3,400+ ATK, 33.8% CRIT Rate and no more (her Core Skill adds 66%), 150–210%+ CRIT DMG.',
            '3.000–3.400+ de ATQ, 33,8% de Taxa CRIT e não mais (a Habilidade Principal dela soma 66%), 150–210%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'soldier-0-anby',
    updated: '2.5',
    sources: [guide('anby-demara-soldier-0')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'severed-innocence', phase: 1 },
          { id: 'cordis-germina', phase: 1 },
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'marcato-desire', phase: 5 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          {
            four: 'shadow-harmony',
            two: [['woodpecker-electro'], ['hormone-punk', 'astral-voice'], ['thunder-metal']],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['electric-dmg'], ['atk-pct']],
          '6': [['atk-pct']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['special', 'chain', 'basic', 'dodge', 'assist'],
        targets: [
          t(
            '2,800–3,200+ ATK, 58–78% CRIT Rate and 160–200%+ CRIT DMG before her kit’s buffs: CRIT is worth more on her than on most Agents.',
            '2.800–3.200+ de ATQ, 58–78% de Taxa CRIT e 160–200%+ de Dano CRIT antes dos buffs do kit: CRIT vale mais nela que na maioria dos Agentes.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'soldier-11',
    updated: '2.5',
    sources: [guide('soldier-11')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'heartstring-nocturne', phase: 1 },
          { id: 'cordis-germina', phase: 1 },
          { id: 'myriad-eclipse', phase: 1 },
          { id: 'severed-innocence', phase: 1 },
          { id: 'the-brimstone', phase: 1 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          {
            four: 'puffer-electro',
            two: [
              ['woodpecker-electro'],
              ['astral-voice', 'hormone-punk'],
              ['branch-and-blade-song'],
            ],
          },
          {
            four: 'woodpecker-electro',
            two: [['puffer-electro'], ['inferno-metal'], ['branch-and-blade-song']],
          },
          {
            four: 'dawns-bloom',
            two: [
              ['woodpecker-electro'],
              ['astral-voice', 'hormone-punk'],
              ['branch-and-blade-song'],
            ],
          },
        ],
        main: {
          '4': [['crit-rate', 'atk-pct', 'crit-dmg']],
          '5': [['pen-ratio', 'atk-pct'], ['fire-dmg']],
          '6': [['atk-pct']],
        },
        substats: [
          ['crit-rate', 'crit-dmg'],
          ['atk-pct'],
          ['anomaly-proficiency'],
          ['pen'],
          ['atk'],
        ],
        skills: ['basic', 'chain', 'special', 'dodge', 'assist'],
        targets: [
          t(
            '2,800–3,000+ ATK, 80%+ CRIT Rate, 140%+ CRIT DMG.',
            '2.800–3.000+ de ATQ, 80%+ de Taxa CRIT, 140%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'soukaku',
    updated: '2.2',
    sources: [guide('soukaku')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'bashful-demon', phase: 5 },
          { id: 'weeping-cradle', phase: 1 },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'slice-of-time', phase: 5 },
          { id: 'reverb-mark-ii', phase: 5 },
          { id: 'unfettered-game-ball', phase: 5 },
        ],
        discs: [
          {
            four: 'freedom-blues',
            two: [['phaethons-melody'], ['astral-voice', 'hormone-punk'], ['chaos-jazz']],
          },
          {
            four: 'moonlight-lullaby',
            two: [
              ['phaethons-melody'],
              ['astral-voice', 'hormone-punk'],
              ['chaos-jazz', 'freedom-blues'],
            ],
          },
          {
            four: 'astral-voice',
            two: [['phaethons-melody'], ['hormone-punk'], ['chaos-jazz', 'freedom-blues']],
          },
        ],
        main: {
          '4': [['atk-pct'], ['crit-rate']],
          '5': [['atk-pct'], ['ice-dmg']],
          '6': [['energy-regen', 'atk-pct']],
        },
        substats: [
          ['atk-pct', 'crit-rate', 'crit-dmg'],
          ['pen', 'atk'],
        ],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            'ATK that maxes her buff: 2,777 with her Core Skill at level 4, 2,500 at level 6. CRIT is optional.',
            'ATQ que leva o buff dela ao máximo: 2.777 com a Habilidade Principal no nível 4, 2.500 no nível 6. CRIT é opcional.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'starlight-billy',
    updated: '2.8',
    sources: [guide('billy-starlight')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'starlight-rider-faceplate', phase: 1 },
          { id: 'qingming-birdcage', phase: 1 },
          { id: 'cauldron-of-clarity', phase: 5 },
          { id: 'steel-cushion', phase: 1 },
          { id: 'grill-owisp', phase: 5 },
          { id: 'puzzle-sphere', phase: 5 },
          { id: 'radiowave-journey', phase: 5 },
        ],
        discs: [
          {
            four: 'yunkui-tales',
            two: [
              ['woodpecker-electro'],
              ['branch-and-blade-song'],
              ['fanged-metal', 'white-water-ballad'],
            ],
          },
        ],
        main: {
          '4': [['crit-rate', 'crit-dmg', 'hp-pct']],
          '5': [['physical-dmg'], ['hp-pct']],
          '6': [['hp-pct']],
        },
        substats: [['crit-rate'], ['crit-dmg', 'hp-pct'], ['hp'], ['atk']],
        skills: ['chain', 'special', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,200+ Sheer Force, 18,000+ HP, 90–100% CRIT Rate in combat (with the 4-piece set and signature W-Engine), 120–150%+ CRIT DMG.',
            '2.200+ de Força Bruta, 18.000+ de PV, 90–100% de Taxa CRIT em combate (com o conjunto de 4 peças e o Motor-W exclusivo), 120–150%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'sunbringer',
    updated: '3.4',
    sources: [guide('sunbringer')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'dragonfire-mirage', phase: 1 },
          { id: 'crimson-thirst', phase: 1 },
          { id: 'bloodmarrow-coffer', phase: 5 },
          { id: 'catty-luck', phase: 5 },
        ],
        discs: [
          {
            four: 'monument-of-the-star',
            two: [['woodpecker-electro'], ['inferno-metal'], ['thorned-rose'], ['puffer-electro']],
          },
          { four: 'thorned-rose', two: [['inferno-metal']] },
        ],
        main: {
          '4': [['crit-rate']],
          '5': [['fire-dmg']],
          '6': [['def-pct']],
        },
        substats: [['crit-rate'], ['def-pct'], ['crit-dmg'], ['pen'], ['def']],
        skills: ['chain', 'special', 'basic', 'assist', 'dodge'],
        coreFirst: true,
        targets: [
          t(
            '2,300–2,600+ DEF and 128% CRIT Rate on the stats screen, close to 200% with team buffs.',
            '2.300–2.600+ de DEF e 128% de Taxa CRIT na tela de status, perto de 200% com os buffs da equipe.',
          ),
          t(
            'CRIT Rate first; CRIT DMG still counts, since her kit turns it into CRIT Rate.',
            'Taxa CRIT primeiro; Dano CRIT ainda conta, porque o kit dela converte em Taxa CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'sunna',
    updated: '2.6',
    sources: [guide('sunna')],
    variants: [
      {
        id: 'standard',
        name: { en: 'Standard', 'pt-BR': 'Padrão' },
        wEngines: [
          { id: 'thoughtbop', phase: 1 },
          { id: 'weeping-cradle', phase: 1 },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'unfettered-game-ball', phase: 5 },
        ],
        discs: [
          { four: 'moonlight-lullaby', two: [['swing-jazz'], ['astral-voice', 'hormone-punk']] },
        ],
        main: { '4': [['atk-pct']], '5': [['atk-pct']], '6': [['energy-regen']] },
        substats: [['atk-pct'], ['atk'], ['anomaly-proficiency'], ['pen']],
        skills: ['special', 'chain', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '3,500+ ATK; other stats matter little, since most of her damage scales with her teammates’ stats.',
            '3.500+ de ATQ; os outros status pouco importam, porque a maior parte do dano dela cresce com os status dos colegas de equipe.',
          ),
        ],
      },
      {
        id: 'crit',
        name: { en: 'CRIT', 'pt-BR': 'CRIT' },
        wEngines: [
          { id: 'thoughtbop', phase: 1 },
          { id: 'weeping-cradle', phase: 1 },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'unfettered-game-ball', phase: 5 },
        ],
        discs: [
          { four: 'moonlight-lullaby', two: [['swing-jazz'], ['astral-voice', 'hormone-punk']] },
        ],
        main: { '4': [['atk-pct']], '5': [['atk-pct']], '6': [['energy-regen']] },
        substats: [['atk-pct'], ['atk'], ['crit-rate', 'crit-dmg'], ['pen']],
        skills: ['special', 'chain', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '3,500+ ATK; other stats matter little, since most of her damage scales with her teammates’ stats.',
            '3.500+ de ATQ; os outros status pouco importam, porque a maior parte do dano dela cresce com os status dos colegas de equipe.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'trigger',
    updated: '2.0',
    sources: [guide('trigger')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'spectral-gaze', phase: 1 },
          { id: 'blazing-laurel', phase: 1 },
          { id: 'ice-jade-teapot', phase: 1 },
          { id: 'the-restrained', phase: 1 },
          { id: 'precious-fossilized-core', phase: 5 },
          { id: 'steam-oven', phase: 5 },
          { id: 'hellfire-gears', phase: 1 },
        ],
        discs: [
          { four: 'king-of-the-summit', two: [['shockstar-disco'], ['swing-jazz']] },
          {
            four: 'astral-voice',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
          {
            four: 'proto-punk',
            two: [['king-of-the-summit'], ['shockstar-disco'], ['swing-jazz']],
          },
        ],
        main: { '4': [['crit-rate']], '5': [['electric-dmg'], ['atk-pct']], '6': [['impact']] },
        substats: [['crit-rate', 'crit-dmg'], ['atk-pct'], ['pen', 'atk']],
        skills: ['basic', 'special', 'chain', 'assist', 'dodge'],
        targets: [
          t(
            '162–186+ Impact first; then CRIT Rate up to 90%, which raises her Daze.',
            '162–186+ de Impacto antes de tudo; depois Taxa CRIT até 90%, que aumenta o Atordoamento dela.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'velina',
    updated: '3.0',
    sources: [guide('velina')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'joyau-dore', phase: 1 },
          { id: 'flamemaker-shaker', phase: 1 },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'weeping-gemini', phase: 5 },
          { id: 'boisterous-echoes', phase: 5 },
        ],
        discs: [{ four: 'wuthering-salon', two: [['moonlight-lullaby', 'swing-jazz']] }],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['pen-ratio'], ['wind-dmg'], ['atk-pct']],
          '6': [['energy-regen']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['special', 'chain', 'assist', 'basic', 'dodge'],
        targets: [
          t(
            '2,400–2,600+ ATK, 330–420+ Anomaly Proficiency, 2.88 Energy Regen.',
            '2.400–2.600+ de ATQ, 330–420+ de Proficiência de Anomalia, 2,88 de Recuperação de Energia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'vivian',
    updated: '3.4',
    sources: [guide('vivian')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'flight-of-fancy', phase: 1 },
          { id: 'angel-in-the-shell', phase: 1 },
          { id: 'weeping-gemini', phase: 5 },
        ],
        discs: [
          {
            four: 'phaethons-melody',
            two: [
              ['chaos-jazz', 'freedom-blues', 'feathered-fate'],
              ['chaotic-metal', 'shining-aria'],
              ['astral-voice', 'hormone-punk'],
              ['puffer-electro'],
            ],
          },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['pen-ratio'], ['ether-dmg'], ['atk-pct']],
          '6': [['anomaly-mastery']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['atk', 'pen']],
        skills: ['assist', 'basic', 'special', 'chain', 'dodge'],
        targets: [
          t(
            '380–450+ Anomaly Proficiency before combat (worth more than ATK% on her), 198+ Anomaly Mastery, 2,000–2,400+ ATK.',
            '380–450+ de Proficiência de Anomalia antes do combate (vale mais que ATQ% nela), 198+ de Maestria de Anomalia, 2.000–2.400+ de ATQ.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'yanagi',
    updated: '2.3',
    sources: [guide('yanagi')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'timeweaver', phase: 1 },
          { id: 'weeping-gemini', phase: 5 },
          { id: 'electro-lip-gloss', phase: 5 },
        ],
        discs: [
          {
            four: 'chaos-jazz',
            two: [['freedom-blues', 'feathered-fate'], ['puffer-electro'], ['thunder-metal']],
          },
          {
            four: 'feathered-fate',
            two: [['freedom-blues', 'chaos-jazz'], ['puffer-electro'], ['thunder-metal']],
          },
          {
            four: 'freedom-blues',
            two: [['chaos-jazz', 'feathered-fate'], ['puffer-electro'], ['thunder-metal']],
          },
        ],
        main: {
          '4': [['anomaly-proficiency']],
          '5': [['pen-ratio', 'electric-dmg'], ['atk-pct']],
          '6': [['anomaly-mastery'], ['atk-pct']],
        },
        substats: [['anomaly-proficiency'], ['atk-pct'], ['pen', 'atk']],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,600–3,400+ ATK (depends on the W-Engine), 350–450+ Anomaly Proficiency, 148–190+ Anomaly Mastery.',
            '2.600–3.400+ de ATQ (depende do Motor-W), 350–450+ de Proficiência de Anomalia, 148–190+ de Maestria de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'ye-shunguang',
    updated: '2.5',
    sources: [guide('ye-shunguang')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'cloudcleave-radiance', phase: 1 },
          { id: 'the-brimstone', phase: 5 },
          { id: 'severed-innocence', phase: 1 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          {
            four: 'white-water-ballad',
            two: [['branch-and-blade-song'], ['puffer-electro'], ['astral-voice', 'hormone-punk']],
          },
        ],
        main: {
          '4': [['atk-pct'], ['crit-dmg']],
          '5': [['pen-ratio', 'atk-pct']],
          '6': [['atk-pct']],
        },
        substats: [['crit-dmg', 'crit-rate'], ['atk-pct'], ['pen'], ['atk']],
        skills: ['basic', 'chain', 'special', 'dodge', 'assist'],
        targets: [
          t(
            '3,000+ ATK, 180–200%+ CRIT DMG, and CRIT Rate at most 50% on the stats screen.',
            '3.000+ de ATQ, 180–200%+ de Dano CRIT e no máximo 50% de Taxa CRIT na tela de status.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'yidhari',
    updated: '2.5',
    sources: [guide('yidhari')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'krakens-cradle', phase: 1 },
          { id: 'grill-owisp', phase: 5 },
          { id: 'cauldron-of-clarity', phase: 5 },
          { id: 'qingming-birdcage', phase: 1 },
          { id: 'radiowave-journey', phase: 5 },
          { id: 'puzzle-sphere', phase: 5 },
        ],
        discs: [{ four: 'yunkui-tales', two: [['woodpecker-electro'], ['branch-and-blade-song']] }],
        main: {
          '4': [['crit-rate', 'crit-dmg']],
          '5': [['ice-dmg'], ['hp-pct']],
          '6': [['hp-pct']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['hp-pct'], ['atk-pct', 'hp']],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,400–2,600 Sheer Force, 18,000–20,000+ HP, 58.6–65.8% CRIT Rate before combat (90.6–97.2% in combat, with the 4-piece set and signature W-Engine), 120–150% CRIT DMG.',
            '2.400–2.600 de Força Bruta, 18.000–20.000+ de PV, 58,6–65,8% de Taxa CRIT antes do combate (90,6–97,2% em combate, com o conjunto de 4 peças e o Motor-W exclusivo), 120–150% de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'yixuan',
    updated: '2.5',
    sources: [guide('yixuan')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'qingming-birdcage', phase: 1 },
          { id: 'cauldron-of-clarity', phase: 5 },
          { id: 'radiowave-journey', phase: 5 },
          { id: 'puzzle-sphere', phase: 5 },
          { id: 'krakens-cradle', phase: 1 },
          { id: 'grill-owisp', phase: 5 },
        ],
        discs: [{ four: 'yunkui-tales', two: [['woodpecker-electro'], ['branch-and-blade-song']] }],
        main: {
          '4': [['crit-dmg', 'crit-rate']],
          '5': [['ether-dmg'], ['hp-pct']],
          '6': [['hp-pct']],
        },
        substats: [['crit-rate', 'crit-dmg'], ['hp-pct'], ['atk-pct'], ['hp']],
        skills: ['chain', 'special', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '2,100–2,400 Sheer Force, 16,000–18,000+ HP, 80–90% CRIT Rate with the 4-piece set, 140–160% CRIT DMG.',
            '2.100–2.400 de Força Bruta, 16.000–18.000+ de PV, 80–90% de Taxa CRIT com o conjunto de 4 peças, 140–160% de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'yuzuha',
    updated: '2.6',
    sources: [guide('ukinami-yuzuha')],
    variants: [
      {
        id: 'standard',
        name: { en: 'Standard', 'pt-BR': 'Padrão' },
        wEngines: [
          { id: 'weeping-cradle', phase: 5 },
          { id: 'thoughtbop', phase: 1 },
          {
            id: 'metanukimorphosis',
            phase: 1,
            why: t(
              'Her own W-Engine: one copy does about what five of Weeping Cradle do.',
              'O Motor-W dela: uma cópia rende quase o mesmo que cinco do Berço Choroso.',
            ),
          },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'unfettered-game-ball', phase: 5 },
        ],
        discs: [
          {
            four: 'moonlight-lullaby',
            two: [
              ['phaethons-melody'],
              ['astral-voice', 'hormone-punk'],
              ['chaos-jazz', 'freedom-blues'],
            ],
          },
          {
            four: 'astral-voice',
            two: [['phaethons-melody'], ['hormone-punk'], ['chaos-jazz', 'freedom-blues']],
          },
        ],
        main: {
          '4': [['atk-pct', 'anomaly-proficiency']],
          '5': [['atk-pct', 'pen-ratio']],
          '6': [['anomaly-mastery', 'atk-pct']],
        },
        substats: [['atk-pct'], ['atk'], ['anomaly-proficiency'], ['pen']],
        skills: ['basic', 'chain', 'special', 'assist', 'dodge'],
        targets: [
          t(
            '3,000+ ATK, then Anomaly Proficiency.',
            '3.000+ de ATQ, depois Proficiência de Anomalia.',
          ),
        ],
      },
      {
        id: 'physical',
        name: { en: 'Physical teams', 'pt-BR': 'Equipes de Físico' },
        wEngines: [
          { id: 'weeping-cradle', phase: 5 },
          { id: 'thoughtbop', phase: 1 },
          {
            id: 'metanukimorphosis',
            phase: 1,
            why: t(
              'Her own W-Engine: one copy does about what five of Weeping Cradle do.',
              'O Motor-W dela: uma cópia rende quase o mesmo que cinco do Berço Choroso.',
            ),
          },
          { id: 'kaboom-the-cannon', phase: 5 },
          { id: 'unfettered-game-ball', phase: 5 },
        ],
        discs: [
          {
            four: 'moonlight-lullaby',
            two: [
              ['phaethons-melody'],
              ['astral-voice', 'hormone-punk'],
              ['chaos-jazz', 'freedom-blues'],
            ],
          },
          {
            four: 'astral-voice',
            two: [['phaethons-melody'], ['hormone-punk'], ['chaos-jazz', 'freedom-blues']],
          },
        ],
        main: {
          '4': [['atk-pct', 'anomaly-proficiency']],
          '5': [['atk-pct', 'pen-ratio']],
          '6': [['anomaly-mastery', 'atk-pct']],
        },
        substats: [
          ['atk-pct'],
          ['atk'],
          ['anomaly-proficiency'],
          ['crit-rate', 'crit-dmg'],
          ['pen'],
        ],
        skills: ['basic', 'chain', 'special', 'assist', 'dodge'],
        targets: [
          t(
            '3,000+ ATK, then Anomaly Proficiency.',
            '3.000+ de ATQ, depois Proficiência de Anomalia.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'zhao',
    updated: '2.5',
    sources: [guide('zhao')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'half-sugar-bunny', phase: 1 },
          { id: 'tusks-of-fury', phase: 1 },
          { id: 'original-transmorpher', phase: 5 },
        ],
        discs: [
          {
            four: 'bunny-in-wonderland',
            two: [['yunkui-tales'], ['moonlight-lullaby', 'swing-jazz']],
          },
          { four: 'astral-voice', two: [['moonlight-lullaby', 'swing-jazz'], ['yunkui-tales']] },
        ],
        main: { '4': [['hp-pct']], '5': [['hp-pct']], '6': [['energy-regen']] },
        substats: [['hp-pct'], ['hp'], ['crit-rate', 'crit-dmg']],
        skills: ['special', 'chain', 'basic', 'assist', 'dodge'],
        targets: [
          t(
            '25,000+ HP, 30%+ CRIT Rate, 50%+ CRIT DMG.',
            '25.000+ de PV, 30%+ de Taxa CRIT, 50%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
  {
    agent: 'zhu-yuan',
    updated: '2.4',
    sources: [guide('zhu-yuan')],
    variants: [
      {
        id: 'standard',
        wEngines: [
          { id: 'cordis-germina', phase: 1 },
          { id: 'the-brimstone', phase: 1 },
          { id: 'riot-suppressor-mark-vi', phase: 1 },
          { id: 'marcato-desire', phase: 5 },
          { id: 'starlight-engine', phase: 5 },
        ],
        discs: [
          {
            four: 'chaotic-metal',
            two: [
              ['woodpecker-electro'],
              ['astral-voice', 'hormone-punk'],
              ['branch-and-blade-song'],
            ],
          },
          {
            four: 'puffer-electro',
            two: [
              ['woodpecker-electro'],
              ['branch-and-blade-song'],
              ['astral-voice', 'hormone-punk'],
            ],
          },
          {
            four: 'woodpecker-electro',
            two: [['branch-and-blade-song'], ['chaotic-metal'], ['astral-voice', 'hormone-punk']],
          },
        ],
        main: {
          '4': [['crit-dmg', 'crit-rate']],
          '5': [['atk-pct'], ['ether-dmg', 'pen-ratio']],
          '6': [['atk-pct']],
        },
        substats: [['crit-rate', 'crit-dmg', 'atk-pct'], ['pen'], ['atk']],
        skills: ['basic', 'chain', 'special', 'dodge', 'assist'],
        targets: [
          t(
            '3,000+ ATK, 60–70% CRIT Rate (90–100% with her Additional Ability), 160–180%+ CRIT DMG.',
            '3.000+ de ATQ, 60–70% de Taxa CRIT (90–100% com a Habilidade Adicional dela), 160–180%+ de Dano CRIT.',
          ),
        ],
      },
    ],
  },
]
