import type { TeamGuideInput } from '@zzz/core'

/**
 * Jane Doe's teams (research: docs/research/jane-team-3.4.*.md, and Game8's three Jane teams).
 * Picks and standings only, in our words (ADR 0015, ADR 0016).
 */
const t = (en: string, pt: string) => ({ en, 'pt-BR': pt })
const ON = '2026-12-03'

const jane = {
  agent: 'jane',
  role: 'main-dps',
  why: t(
    'On the field almost all the time; her Assaults can crit on Gnawed enemies.',
    'Fica quase o tempo todo em campo; os Assaults dela podem dar crítico em inimigos Gnawed.',
  ),
  sources: ['prydwen-jane'],
}
const janeFirst = t('Jane starts on the field.', 'A Jane começa em campo.')
const suggestedOrder = t(
  'A suggested order; swap the other two if your rotation flows better.',
  'Uma ordem sugerida; troque as outras duas se a rotação fluir melhor.',
)
const magnetiboo = {
  id: 'magnetiboo',
  standing: 'alternative' as const,
  why: t('Its bonus turns on with Jane alone.', 'O bônus ativa só com a Jane.'),
  sources: ['game8-jane'],
}

export const janeTeams: TeamGuideInput = {
  anchor: 'jane',
  gameVersion: '3.4',
  checkedOn: ON,
  lineups: [
    {
      id: 'premium',
      name: t('With Velina and Remielle', 'Com Velina e Remielle'),
      standing: 'best',
      sources: ['game8-jane', 'prydwen-jane'],
      slots: [
        jane,
        {
          agent: 'velina',
          role: 'sub-dps',
          why: t(
            'Her Vortexes count as Assaults, so Jane lets them crit too.',
            'Os Vortex dela contam como Assault, então também podem dar crítico graças à Jane.',
          ),
          sources: ['prydwen-jane', 'game8-jane'],
          alternatives: [
            {
              agent: 'vivian',
              standing: 'alternative',
              why: t(
                'A Sub-DPS that needs little field time, which Jane wants.',
                'DPS secundária que pede pouco tempo em campo, o que a Jane quer.',
              ),
              sources: ['prydwen-jane'],
            },
            {
              agent: 'burnice',
              standing: 'alternative',
              why: t(
                'A Sub-DPS that triggers Burn off the field.',
                'DPS secundária que aplica Burn fora de campo.',
              ),
              sources: ['prydwen-jane', 'game8-jane'],
            },
          ],
        },
        {
          agent: 'remielle',
          role: 'support',
          why: t(
            'Big buffs plus her own damage; her long animations need some care.',
            'Buffs fortes e dano próprio; as animações longas dela pedem cuidado.',
          ),
          sources: ['prydwen-jane', 'game8-jane'],
        },
      ],
      order: {
        notes: [janeFirst, suggestedOrder],
        inferred: true,
        sources: ['game8-jane'],
      },
      bangboo: [
        {
          id: 'ariel',
          standing: 'best',
          why: t(
            'Remielle’s own Bangboo: with her here, its buffs always land.',
            'O Bangboo da Remielle: com ela aqui, os buffs sempre funcionam.',
          ),
          sources: ['game8-jane'],
        },
        magnetiboo,
      ],
    },
    {
      id: 'seth',
      name: t('With Seth and Yuzuha', 'Com Seth e Yuzuha'),
      standing: 'alternative',
      sources: ['game8-jane', 'prydwen-jane', 'prydwen-seth'],
      slots: [
        jane,
        {
          agent: 'seth',
          role: 'support',
          why: t(
            'Shield and Anomaly Proficiency for Jane; same faction, so both bonuses turn on.',
            'Escudo e Proficiência de Anomalia para a Jane; mesma facção, então os dois bônus ativam.',
          ),
          sources: ['prydwen-seth', 'prydwen-jane'],
          alternatives: [
            {
              agent: 'piper',
              standing: 'alternative',
              why: t(
                'Fine while Seth isn’t built, but she does the same job as Jane.',
                'Serve enquanto o Seth não está pronto, mas ela faz o mesmo papel da Jane.',
              ),
              inferred: true,
              sources: ['prydwen-piper'],
            },
            {
              agent: 'remielle',
              standing: 'alternative',
              why: t(
                'Strong buffs, but she pairs best with Jane from M2.',
                'Buffs fortes, mas ela combina melhor com a Jane a partir do M2.',
              ),
              sources: ['prydwen-remielle'],
            },
          ],
        },
        {
          agent: 'yuzuha',
          role: 'support',
          why: t(
            'Jane’s best Support; she only needs to come in every 40 s.',
            'A melhor Suporte da Jane; só precisa entrar a cada 40 s.',
          ),
          sources: ['prydwen-jane', 'prydwen-yuzuha'],
          alternatives: [
            {
              agent: 'lucy',
              standing: 'alternative',
              why: t(
                'Gives ATK, but other Supports do much more for Jane.',
                'Dá ATQ, mas outros Suportes fazem bem mais pela Jane.',
              ),
              sources: ['prydwen-jane', 'mobalytics-jane'],
            },
          ],
        },
      ],
      order: {
        edges: [
          { from: 'seth', to: 'jane', kind: 'held-basic' },
          { from: 'yuzuha', to: 'jane', kind: 'quick-assist' },
        ],
        notes: [
          janeFirst,
          t(
            'Seth’s held Basic calls back the Agent before him, so Jane gets the shield.',
            'O Básico segurado do Seth chama de volta o Agente antes dele, então a Jane ganha o escudo.',
          ),
          t(
            'Yuzuha’s Quick Assist calls the next Agent, which wraps around to Jane.',
            'O Quick Assist da Yuzuha chama o próximo Agente, que volta para a Jane.',
          ),
        ],
        inferred: true,
        confirmInGame: t(
          'After Seth’s held Basic, Jane should come back with a shield.',
          'Depois do Básico segurado do Seth, a Jane deve voltar com escudo.',
        ),
        sources: ['prydwen-seth', 'game8-jane'],
      },
      bangboo: [
        {
          id: 'bangvolver',
          standing: 'best',
          why: t(
            'Jane and Yuzuha are both Physical, so its bonus turns on.',
            'Jane e Yuzuha são Físicas, então o bônus ativa.',
          ),
          sources: ['game8-jane', 'game8-bangvolver'],
        },
        {
          id: 'officer-cui',
          standing: 'alternative',
          why: t('Jane and Seth share its faction.', 'Jane e Seth são da facção dele.'),
          sources: ['game8-jane'],
        },
        magnetiboo,
        {
          id: 'luckyboo',
          standing: 'free',
          why: t(
            'Free, and two Physical Agents turn it on.',
            'Grátis, e dois Agentes Físicos ativam o bônus.',
          ),
          sources: ['game8-jane', 'game8-luckyboo'],
        },
      ],
    },
    {
      id: 'free',
      name: t('With Anby and Nicole (free)', 'Com Anby e Nicole (grátis)'),
      standing: 'free',
      sources: ['game8-jane'],
      slots: [
        jane,
        {
          agent: 'anby',
          role: 'stun',
          why: t('A free Stun Agent.', 'Uma Atordoadora grátis.'),
          sources: ['game8-jane'],
        },
        {
          agent: 'nicole',
          role: 'debuffer',
          why: t(
            'Free; cuts enemy DEF. No free Agent turns on Jane’s bonus.',
            'Grátis; reduz a DEF do inimigo. Nenhum Agente grátis ativa o bônus da Jane.',
          ),
          sources: ['game8-jane'],
        },
      ],
      order: {
        notes: [janeFirst, suggestedOrder],
        inferred: true,
        sources: ['game8-jane'],
      },
      bangboo: [
        {
          id: 'magnetiboo',
          standing: 'best',
          why: t(
            'Jane is an Anomaly Agent, so its skill covers more and hits harder.',
            'A Jane é Anômala, então a habilidade cobre mais e bate mais forte.',
          ),
          sources: ['game8-jane'],
        },
        {
          id: 'booressure',
          standing: 'free',
          why: t('Free; Nicole turns it on.', 'Grátis; a Nicole ativa o bônus.'),
          sources: ['game8-jane'],
        },
      ],
    },
  ],
  wEngines: [
    {
      agent: 'jane',
      picks: [
        {
          id: 'sharpened-stinger',
          standing: 'best',
          obtain: [{ kind: 'limited-rerun' }, { kind: 'collectible-exchange' }],
          sources: ['prydwen-jane', 'fandom'],
        },
        {
          id: 'practiced-perfection',
          standing: 'alternative',
          why: t(
            'About as good as her own; not worth buying if you have hers. On Alice’s banner from Jan 1, 2027.',
            'Quase igual ao dela; não vale comprar se já tem o dela. No banner da Alice a partir de 1/1/2027.',
          ),
          obtain: [{ kind: 'limited-rerun' }],
          sources: ['prydwen-jane'],
        },
        {
          id: 'fusion-compiler',
          standing: 'alternative',
          obtain: [{ kind: 'standard-banner' }, { kind: 'shop', shop: 'residual-signal' }],
          sources: ['prydwen-jane'],
        },
        {
          id: 'weeping-gemini',
          phase: 5,
          standing: 'free',
          obtain: [{ kind: 'shop', shop: 'box-galaxy' }, { kind: 'any-banner' }],
          sources: ['prydwen-jane', 'fandom'],
        },
      ],
    },
    {
      agent: 'yuzuha',
      picks: [
        {
          id: 'metanukimorphosis',
          standing: 'best',
          obtain: [{ kind: 'limited-rerun' }],
          sources: ['prydwen-yuzuha'],
        },
        {
          id: 'thoughtbop',
          standing: 'alternative',
          obtain: [{ kind: 'limited-rerun' }],
          sources: ['prydwen-yuzuha'],
        },
        {
          id: 'weeping-cradle',
          standing: 'alternative',
          obtain: [{ kind: 'standard-banner' }, { kind: 'shop', shop: 'residual-signal' }],
          sources: ['prydwen-yuzuha'],
        },
        {
          id: 'kaboom-the-cannon',
          phase: 5,
          standing: 'alternative',
          obtain: [{ kind: 'any-banner' }],
          sources: ['prydwen-yuzuha'],
        },
      ],
    },
    {
      agent: 'seth',
      picks: [
        {
          id: 'peacekeeper-specialized',
          standing: 'best',
          obtain: [{ kind: 'any-banner' }],
          sources: ['prydwen-seth'],
        },
        {
          id: 'spring-embrace',
          standing: 'alternative',
          obtain: [{ kind: 'battle-pass', tier: 'paid' }],
          sources: ['prydwen-seth'],
        },
        {
          id: 'original-transmorpher',
          standing: 'free',
          obtain: [{ kind: 'shop', shop: 'box-galaxy' }, { kind: 'any-banner' }],
          sources: ['prydwen-seth', 'fandom'],
        },
      ],
    },
  ],
  discs: [
    {
      agent: 'jane',
      targets: [
        t(
          '375–420+ Anomaly Proficiency in combat (Seth’s shield bonus counts), 2,300–2,800+ ATK',
          '375–420+ de Proficiência de Anomalia em combate (o bônus do escudo do Seth conta), 2.300–2.800+ de ATQ',
        ),
      ],
      disagreement: t(
        'Prydwen pairs Fanged Metal with Puffer Electro; Game8 with Freedom Blues.',
        'O Prydwen combina Fanged Metal com Puffer Electro; o Game8, com Freedom Blues.',
      ),
    },
    {
      agent: 'yuzuha',
      targets: [
        t('3,000+ ATK, then Anomaly Proficiency', '3.000+ de ATQ, depois Proficiência de Anomalia'),
      ],
    },
    {
      agent: 'seth',
      targets: [
        t(
          '2,600–3,200+ ATK on the Agent screen: his shield uses it, not in-combat buffs',
          '2.600–3.200+ de ATQ na tela do Agente: o escudo usa esse valor, não os buffs de combate',
        ),
      ],
    },
  ],
  skills: [
    { agent: 'jane', coreFirst: true },
    { agent: 'seth', coreFirst: true },
  ],
  sources: [
    {
      id: 'prydwen-jane',
      kind: 'primary',
      label: 'Prydwen: Jane Doe',
      url: 'https://www.prydwen.gg/zenless/characters/jane-doe',
      checkedOn: ON,
      guideVersion: '3.4',
      took: t('partners, W-Engines', 'parceiros, Motores-W'),
    },
    {
      id: 'prydwen-seth',
      kind: 'primary',
      label: 'Prydwen: Seth',
      url: 'https://www.prydwen.gg/zenless/characters/seth',
      checkedOn: ON,
      guideVersion: '1.5',
      took: t('kit, W-Engines', 'kit, Motores-W'),
    },
    {
      id: 'prydwen-yuzuha',
      kind: 'primary',
      label: 'Prydwen: Yuzuha',
      url: 'https://www.prydwen.gg/zenless/characters/ukinami-yuzuha',
      checkedOn: ON,
      guideVersion: '2.1',
      took: t('W-Engines', 'Motores-W'),
    },
    {
      id: 'prydwen-piper',
      kind: 'cross-check',
      label: 'Prydwen: Piper',
      url: 'https://www.prydwen.gg/zenless/characters/piper',
      checkedOn: ON,
      guideVersion: '2.3',
    },
    {
      id: 'prydwen-remielle',
      kind: 'cross-check',
      label: 'Prydwen: Remielle',
      url: 'https://www.prydwen.gg/zenless/characters/remielle',
      checkedOn: ON,
      guideVersion: '3.1',
    },
    {
      id: 'game8-jane',
      kind: 'primary',
      label: 'Game8: Jane Doe',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/461990',
      checkedOn: ON,
      took: t('teams, order, Bangboo', 'equipes, ordem, Bangboo'),
    },
    {
      id: 'mobalytics-jane',
      kind: 'cross-check',
      label: 'Mobalytics: Jane Doe',
      url: 'https://mobalytics.gg/blog/zenless-zone-zero/jane-doe-guide/',
      checkedOn: ON,
    },
    {
      id: 'game8-bangvolver',
      kind: 'cross-check',
      label: 'Game8: Bangvolver',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/460432',
      checkedOn: ON,
    },
    {
      id: 'game8-luckyboo',
      kind: 'cross-check',
      label: 'Game8: Luckyboo',
      url: 'https://game8.co/games/Zenless-Zone-Zero/archives/451814',
      checkedOn: ON,
    },
    {
      id: 'fandom',
      kind: 'game-facts',
      label: 'Zenless Zone Zero Wiki',
      url: 'https://zenless-zone-zero.fandom.com/wiki/Collectible_Exchange',
      checkedOn: ON,
      took: t('where to get items', 'onde conseguir os itens'),
    },
  ],
}
