import type { TeamGuideInput } from '@zzz/core'

/**
 * Sunbringer's teams (research: docs/research/sunbringer-team-3.4.*.md). Picks and standings
 * only, in our words; the guides' percentages stay in the research notes (ADR 0015, ADR 0016).
 */
const t = (en: string, pt: string) => ({ en, 'pt-BR': pt })
const ON = '2026-12-03'

const robin = {
  agent: 'robin',
  role: 'support',
  why: t(
    'Shield and a DEF buff for the squad; her bonus turns on with Sunbringer.',
    'Escudo e buff de DEF para a equipe; o bônus dela ativa com a Alvorada.',
  ),
  sources: ['prydwen-sunbringer', 'prydwen-robin'],
}
const sunbringer = {
  agent: 'sunbringer',
  role: 'main-dps',
  why: t(
    'Stays on the field; her bonus needs a Defense Agent like Robin.',
    'Fica em campo; o bônus dela precisa de um Agente Defensor, como a Robin.',
  ),
  sources: ['prydwen-sunbringer'],
}
const robinFirst = t(
  'Robin starts on the field, so she can use her Ultimate right away.',
  'A Robin começa em campo, para usar a Ultimate logo de cara.',
)
const quickAssist = t(
  'Quick Assist calls the next Agent: Sunbringer comes in when Robin leaves.',
  'O Quick Assist chama o próximo Agente: a Alvorada entra quando a Robin sai.',
)
const checkOrder = t(
  'After Robin’s Ultimate, the Quick Assist prompt should show Sunbringer.',
  'Depois da Ultimate da Robin, o aviso de Quick Assist deve mostrar a Alvorada.',
)
const sleepwalkerboo = {
  id: 'sleepwalkerboo',
  standing: 'best' as const,
  why: t(
    'Made for Sunbringer: its bonus is always on.',
    'Feito para a Alvorada: o bônus sempre ativa.',
  ),
  sources: ['game8-sleepwalkerboo'],
}
const pomPom = {
  id: 'pom-pom',
  standing: 'free' as const,
  why: t(
    'Free from the 3.4 event; a small bonus for Robin.',
    'Grátis no evento da 3.4; um bônus pequeno para a Robin.',
  ),
  sources: ['game8-pom-pom'],
}
const sumoboo = {
  id: 'sumoboo',
  standing: 'alternative' as const,
  why: t(
    'Game8’s pick when the team has a Stun Agent.',
    'A escolha do Game8 quando a equipe tem um Atordoador.',
  ),
  sources: ['game8-sumoboo'],
}
const whyNot = [
  {
    agents: ['yuzuha'],
    reason: t(
      'Her buff is mostly ATK, which Sunbringer doesn’t use, and her bonus doesn’t turn on here.',
      'O buff dela é quase todo de ATQ, que a Alvorada não usa, e o bônus dela não ativa aqui.',
    ),
  },
  {
    agents: ['lucy', 'soukaku'],
    reason: t(
      'They only give ATK, which Sunbringer doesn’t use.',
      'Só dão ATQ, que a Alvorada não usa.',
    ),
  },
  {
    agents: ['zhao', 'seth', 'ben'],
    reason: t('Same job as Robin (Defense).', 'Mesmo papel da Robin (Defensor).'),
  },
  {
    agents: [
      'ellen',
      'harumasa',
      'jane',
      'nekomata',
      'remielle',
      'anton',
      'billy',
      'corin',
      'piper',
    ],
    reason: t(
      'DPS who would fight Sunbringer for field time.',
      'DPS que disputariam o tempo em campo com a Alvorada.',
    ),
  },
]

export const sunbringerTeams: TeamGuideInput = {
  anchor: 'sunbringer',
  gameVersion: '3.4',
  checkedOn: ON,
  lineups: [
    {
      id: 'stun',
      name: t('With Roxy', 'Com a Roxy'),
      standing: 'best',
      sources: ['prydwen-sunbringer', 'game8-sunbringer', 'mobalytics-sunbringer'],
      slots: [
        robin,
        sunbringer,
        {
          agent: 'roxy',
          role: 'stun',
          why: t(
            'Builds Daze fast and opens the burst window for Sunbringer.',
            'Acumula Atordoamento rápido e abre a janela de burst para a Alvorada.',
          ),
          sources: ['prydwen-sunbringer'],
          alternatives: ['norma', 'trigger', 'koleda'].map((agent) => ({
            agent,
            standing: 'alternative' as const,
            why: t(
              'Same job: Prydwen lists her for this slot.',
              'Mesmo papel: o Prydwen a lista para esta vaga.',
            ),
            sources: ['prydwen-sunbringer'],
          })),
        },
      ],
      order: {
        edges: [{ from: 'robin', to: 'sunbringer', kind: 'quick-assist' }],
        notes: [
          robinFirst,
          quickAssist,
          t(
            'The Stun Agent goes last: switch to them to build Daze.',
            'O Atordoador vai por último: troque para ele para acumular Atordoamento.',
          ),
        ],
        inferred: true,
        confirmInGame: checkOrder,
        sources: ['prydwen-sunbringer'],
      },
      bangboo: [sleepwalkerboo, sumoboo, pomPom],
      whyNot,
    },
    {
      id: 'nicole',
      name: t('With Nicole', 'Com a Nicole'),
      standing: 'alternative',
      sources: ['prydwen-sunbringer'],
      slots: [
        robin,
        sunbringer,
        {
          agent: 'nicole',
          role: 'debuffer',
          why: t(
            'Cuts enemy DEF, which matters most for Sunbringer’s damage.',
            'Reduz a DEF do inimigo, o que mais pesa no dano da Alvorada.',
          ),
          sources: ['prydwen-sunbringer', 'prydwen-nicole'],
          alternatives: [
            {
              agent: 'rina',
              standing: 'alternative',
              why: t(
                'Prydwen’s pick too; Mobalytics says her PEN buff clashes with Sunbringer.',
                'Também é escolha do Prydwen; o Mobalytics diz que o buff de PEN dela atrapalha.',
              ),
              sources: ['prydwen-sunbringer', 'mobalytics-sunbringer'],
            },
            {
              agent: 'claret',
              standing: 'alternative',
              why: t(
                'Prydwen’s third team puts Claret here.',
                'A terceira equipe do Prydwen põe a Claret aqui.',
              ),
              sources: ['prydwen-sunbringer'],
            },
          ],
        },
      ],
      order: {
        edges: [{ from: 'robin', to: 'sunbringer', kind: 'quick-assist' }],
        notes: [
          robinFirst,
          quickAssist,
          t(
            'Nicole goes last: switch to her before the Stun to cut DEF.',
            'A Nicole vai por último: troque para ela antes do Atordoamento para reduzir a DEF.',
          ),
        ],
        inferred: true,
        confirmInGame: checkOrder,
        sources: ['prydwen-sunbringer'],
      },
      bangboo: [
        sleepwalkerboo,
        {
          id: 'booressure',
          standing: 'free',
          why: t(
            'Free; with Nicole, its bubbles give energy for more EX Specials.',
            'Grátis; com a Nicole, as bolhas dão energia para mais Especiais EX.',
          ),
          sources: ['game8-booressure'],
        },
        pomPom,
      ],
      whyNot,
    },
    {
      id: 'anby',
      name: t('With Anby (free)', 'Com a Anby (grátis)'),
      standing: 'free',
      sources: ['game8-sunbringer'],
      slots: [
        robin,
        sunbringer,
        {
          agent: 'anby',
          role: 'stun',
          why: t(
            'A free Stun Agent, in Game8’s free team; Robin buffs Stun Agents too.',
            'Atordoadora grátis, da equipe grátis do Game8; a Robin também fortalece Atordoadores.',
          ),
          sources: ['game8-sunbringer', 'prydwen-robin'],
        },
      ],
      order: {
        edges: [{ from: 'robin', to: 'sunbringer', kind: 'quick-assist' }],
        notes: [
          robinFirst,
          quickAssist,
          t(
            'Anby goes last: switch to her to build Daze.',
            'A Anby vai por último: troque para ela para acumular Atordoamento.',
          ),
        ],
        inferred: true,
        confirmInGame: checkOrder,
        sources: ['prydwen-sunbringer'],
      },
      bangboo: [sleepwalkerboo, sumoboo, pomPom],
      whyNot,
    },
  ],
  wEngines: [
    {
      agent: 'robin',
      picks: [
        {
          id: 'iridescent-starsong',
          standing: 'best',
          why: t(
            'Also gives the squad Laceration DMG, Sunbringer’s damage type.',
            'Também dá dano de Laceration à equipe, o tipo de dano da Alvorada.',
          ),
          obtain: [{ kind: 'limited-banner', until: '2027-01-12' }],
          sources: ['prydwen-robin'],
        },
        {
          id: 'tusks-of-fury',
          standing: 'alternative',
          obtain: [{ kind: 'limited-rerun' }],
          sources: ['prydwen-robin', 'game8-robin'],
        },
        {
          id: 'half-sugar-bunny',
          standing: 'alternative',
          why: t(
            'Zhao’s signature, nearly tied with the free pick; only from her banner.',
            'Assinatura da Zhao, quase empatada com a opção grátis; só no banner dela.',
          ),
          obtain: [{ kind: 'limited-rerun' }],
          sources: ['prydwen-robin'],
        },
        {
          id: 'original-transmorpher',
          phase: 5,
          standing: 'free',
          why: t('Extra copies only add HP.', 'Cópias extras só somam PV.'),
          obtain: [{ kind: 'shop', shop: 'box-galaxy' }, { kind: 'any-banner' }],
          sources: ['prydwen-robin', 'fandom'],
        },
      ],
    },
    {
      agent: 'nicole',
      picks: [
        {
          id: 'the-vault',
          standing: 'best',
          why: t(
            'Squad DMG and Energy Regen when Nicole uses her EX Special.',
            'Dano da equipe e Recuperação de Energia quando a Nicole usa o Especial EX.',
          ),
          obtain: [{ kind: 'any-banner' }],
          sources: ['prydwen-nicole', 'game8-nicole'],
        },
        {
          id: 'weeping-cradle',
          standing: 'alternative',
          obtain: [{ kind: 'standard-banner' }],
          sources: ['prydwen-nicole'],
        },
        {
          id: 'slice-of-time',
          standing: 'free',
          obtain: [{ kind: 'shop', shop: 'box-galaxy' }, { kind: 'any-banner' }],
          sources: ['prydwen-nicole', 'fandom'],
        },
        {
          id: 'kaboom-the-cannon',
          standing: 'skip',
          why: t(
            'Raises ATK, which Sunbringer doesn’t use.',
            'Aumenta o ATQ, que a Alvorada não usa.',
          ),
          sources: ['prydwen-nicole'],
          inferred: true,
        },
      ],
    },
    {
      agent: 'sunbringer',
      picks: [
        { id: 'dragonfire-mirage', standing: 'best', sources: ['prydwen-sunbringer'] },
        {
          id: 'crimson-thirst',
          standing: 'alternative',
          obtain: [{ kind: 'limited-rerun' }],
          sources: ['prydwen-sunbringer'],
        },
        {
          id: 'bloodmarrow-coffer',
          phase: 5,
          standing: 'alternative',
          obtain: [{ kind: 'battle-pass', tier: 'paid' }],
          sources: ['prydwen-sunbringer'],
        },
        {
          id: 'catty-luck',
          phase: 5,
          standing: 'free',
          obtain: [{ kind: 'shop', shop: 'box-galaxy' }, { kind: 'any-banner' }],
          sources: ['prydwen-sunbringer', 'fandom'],
        },
      ],
    },
    {
      agent: 'anby',
      picks: [
        {
          id: 'hellfire-gears',
          standing: 'best',
          obtain: [{ kind: 'standard-banner' }],
          sources: ['prydwen-anby'],
        },
        {
          id: 'steam-oven',
          phase: 5,
          standing: 'free',
          obtain: [{ kind: 'shop', shop: 'box-galaxy' }, { kind: 'any-banner' }],
          sources: ['prydwen-anby'],
        },
        {
          id: 'precious-fossilized-core',
          phase: 5,
          standing: 'free',
          obtain: [{ kind: 'shop', shop: 'box-galaxy' }],
          sources: ['prydwen-anby'],
        },
        {
          id: 'demara-battery-mark-ii',
          standing: 'skip',
          why: t(
            'More of her own damage, less Daze: the opposite of her job here.',
            'Mais dano próprio e menos Atordoamento: o contrário do papel dela aqui.',
          ),
          sources: ['prydwen-anby'],
        },
      ],
    },
  ],
  discs: [
    {
      agent: 'sunbringer',
      targets: [
        t(
          '2,300–2,600+ DEF and 128% CRIT Rate on the stats screen, close to 200% with team buffs',
          '2.300–2.600+ de DEF e 128% de Taxa CRIT na tela de status, perto de 200% com os buffs da equipe',
        ),
        t(
          'Build CRIT Rate, not CRIT DMG: her kit turns CRIT DMG into CRIT Rate.',
          'Monte Taxa CRIT, não Dano CRIT: o kit dela converte Dano CRIT em Taxa CRIT.',
        ),
      ],
    },
    {
      agent: 'robin',
      targets: [
        t(
          '26,000 HP: her DEF buff peaks there.',
          '26.000 de PV: o buff de DEF dela chega ao máximo aí.',
        ),
      ],
    },
    {
      agent: 'nicole',
      targets: [
        t(
          'Energy Regen first: her own damage barely matters here.',
          'Recuperação de Energia primeiro: o dano dela quase não importa aqui.',
        ),
      ],
      disagreement: t(
        'Game8 picks Swing Jazz 4 + Chaotic Metal 2; both put Energy Regen on disc 6.',
        'O Game8 usa Swing Jazz 4 + Chaotic Metal 2; os dois põem Recuperação de Energia no disco 6.',
      ),
    },
  ],
  skills: [{ agent: 'sunbringer', coreFirst: true }],
  sources: [
    {
      id: 'prydwen-sunbringer',
      kind: 'primary',
      label: 'Prydwen: Sunbringer',
      url: 'https://www.prydwen.gg/zenless/characters/sunbringer',
      checkedOn: ON,
      guideVersion: '3.4',
      took: t('teams, order, W-Engines', 'equipes, ordem, Motores-W'),
    },
    {
      id: 'prydwen-robin',
      kind: 'primary',
      label: 'Prydwen: Robin',
      url: 'https://www.prydwen.gg/zenless/characters/robin',
      checkedOn: ON,
      guideVersion: '3.4',
      took: t('W-Engines, HP target', 'Motores-W, meta de PV'),
    },
    {
      id: 'prydwen-nicole',
      kind: 'primary',
      label: 'Prydwen: Nicole',
      url: 'https://www.prydwen.gg/zenless/characters/nicole-demara',
      checkedOn: ON,
      guideVersion: '2.2',
      took: t('W-Engines, Drive Discs', 'Motores-W, Discos'),
    },
    {
      id: 'prydwen-anby',
      kind: 'primary',
      label: 'Prydwen: Anby',
      url: 'https://www.prydwen.gg/zenless/characters/anby-demara',
      checkedOn: ON,
      guideVersion: '2.0',
      took: t('W-Engines', 'Motores-W'),
    },
    {
      id: 'game8-sunbringer',
      kind: 'cross-check',
      label: 'Game8: Sunbringer',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/597616',
      checkedOn: ON,
      took: t('teams, Bangboo', 'equipes, Bangboo'),
    },
    {
      id: 'game8-robin',
      kind: 'cross-check',
      label: 'Game8: Robin',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/630801',
      checkedOn: ON,
    },
    {
      id: 'game8-nicole',
      kind: 'cross-check',
      label: 'Game8: Nicole',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/436888',
      checkedOn: ON,
    },
    {
      id: 'mobalytics-sunbringer',
      kind: 'cross-check',
      label: 'Mobalytics: Sunbringer',
      url: 'https://mobalytics.gg/zzz/builds/sunbringer-build',
      checkedOn: ON,
      took: t('teams', 'equipes'),
    },
    {
      id: 'game8-sleepwalkerboo',
      kind: 'cross-check',
      label: 'Game8: Sleepwalkerboo',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/639108',
      checkedOn: ON,
    },
    {
      id: 'game8-booressure',
      kind: 'cross-check',
      label: 'Game8: Booressure',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/451820',
      checkedOn: ON,
    },
    {
      id: 'game8-sumoboo',
      kind: 'cross-check',
      label: 'Game8: Sumoboo',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/451816',
      checkedOn: ON,
    },
    {
      id: 'game8-pom-pom',
      kind: 'cross-check',
      label: 'Game8: Pom-Pom',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/639131',
      checkedOn: ON,
    },
    {
      id: 'fandom',
      kind: 'game-facts',
      label: 'Zenless Zone Zero Wiki',
      url: 'https://zenless-zone-zero.fandom.com/wiki/Box_Galaxy',
      checkedOn: ON,
      took: t('where to get items', 'onde conseguir os itens'),
    },
  ],
}
