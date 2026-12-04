import type { TeamGuideInput } from '@zzz/core'
import { anbyDaze, anbyNoEnergy, anbyTips, k, nicoleDefCut, nicoleRefresh } from './rotation-parts'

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

// --- rotations (ADR 0019; research: docs/research/jane-team-3.4.*.md) ----------------------------

/** Jane's own loop, the same in every lineup: she stays on the field. */
const janeOpen = {
  agent: 'jane',
  combo: [k('dodge-counter')],
  text: t(
    'Start with Jane: Perfect Dodge and counter until her gauge fills and she enters the Passion State.',
    'Comece com a Jane: Esquiva Perfeita e contra-ataque até a barra encher e ela entrar no Passion State.',
  ),
}
const janePassion = {
  agent: 'jane',
  combo: [k('basic-hold'), k('ex')],
  text: t(
    'In the Passion State, hold Basic (Salchow Jump) and use her EX.',
    'No Passion State, segure o Básico (Salchow Jump) e use o EX dela.',
  ),
}
const janeBuild = {
  agent: 'jane',
  combo: [k('basic'), k('dodge-counter')],
  text: t(
    'Outside the Passion State, Basic and dodges: each Perfect Dodge and Dodge Counter fills her gauge.',
    'Fora do Passion State, Básico e esquivas: cada Esquiva Perfeita com Contra-ataque enche a barra dela.',
  ),
}
const janeSpend = {
  agent: 'jane',
  combo: [k('basic-hold'), k('ex')],
  text: t(
    'In the Passion State, hold Basic for the Salchow Jump, release for the finisher, and spend her EX here.',
    'No Passion State, segure o Básico para o Salchow Jump, solte para o golpe final e gaste o EX aqui.',
  ),
}
const janeFinish = {
  agent: 'jane',
  combo: [k('ex'), k('ultimate')],
  text: t(
    'Finish on Jane: her EX and, if it’s ready, her Ultimate.',
    'Termine na Jane: o EX e, se estiver pronta, a Ultimate.',
  ),
}
const noPlainSpecial = t(
  'Skip Jane’s plain Special: it’s weak.',
  'Não use o Especial comum da Jane: é fraco.',
)
const lowGaugeOk = t(
  'Jane’s Chain Attack and Ultimate refill the Passion State, so a low gauge at the Stun is fine.',
  'O Ataque em Cadeia e a Ultimate da Jane recarregam o Passion State, então tudo bem chegar ao Atordoamento com a barra baixa.',
)
const stunWhen = t('When the enemy is Stunned', 'Quando o inimigo fica atordoado')
const janeMistakes = {
  exOutside: t(
    'Spending Jane’s EX outside the Passion State.',
    'Gastar o EX da Jane fora do Passion State.',
  ),
  special: t('Using Jane’s plain Special.', 'Usar o Especial comum da Jane.'),
  proficiency: t(
    'Too little Anomaly Proficiency on Jane: below 375 in combat, Assault doesn’t always crit.',
    'Pouca Proficiência de Anomalia na Jane: abaixo de 375 em combate, o Assault nem sempre dá crítico.',
  ),
}
const janeTerms = [
  {
    term: { en: 'Passion State', 'pt-BR': 'Passion State' },
    means: t(
      'When the gauge under Jane’s portrait fills, she hits harder and builds Anomaly faster. Attacks drain it; Perfect Dodges refill it.',
      'Quando a barra sob o retrato da Jane enche, ela bate mais forte e acumula Anomalia mais rápido. Ataques gastam; Esquivas Perfeitas recarregam.',
    ),
  },
  {
    term: 'Salchow Jump',
    means: t(
      'Holding Basic in the Passion State: Jane spins, builds Anomaly, takes less damage and refills the gauge. Release for the finisher.',
      'Segurar o Básico no Passion State: a Jane gira, acumula Anomalia, leva menos dano e recarrega a barra. Solte para o golpe final.',
    ),
  },
  {
    term: 'Assault, Gnawed',
    means: t(
      'Assault is the Physical Anomaly, Jane’s main damage. Gnawed is her mark: while it lasts, any teammate’s Assault can crit.',
      'Assault é a Anomalia Física, o principal dano da Jane. Gnawed é a marca dela: enquanto dura, o Assault de qualquer Agente pode dar crítico.',
    ),
  },
]

const sethRotation = {
  summary: [
    janeOpen,
    {
      agent: 'seth',
      combo: [k('switch'), k('ex'), k('basic-hold')],
      text: t(
        'When Seth has 80 energy, switch to him: EX, then hold Basic. The finisher brings Jane back shielded.',
        'Quando o Seth tiver 80 de energia, troque para ele: EX e segure o Básico. O golpe final traz a Jane com escudo.',
      ),
    },
    {
      agent: 'yuzuha',
      combo: [k('switch'), k('ex'), k('switch')],
      text: t(
        'Every 40 s, bring Yuzuha in: EX (or Ultimate), then back to Jane.',
        'A cada 40 s, traga a Yuzuha: EX (ou Ultimate) e volte para a Jane.',
      ),
    },
    janePassion,
    {
      agent: 'jane',
      combo: [k('chain')],
      text: t(
        'On Stun, take the Chain Attacks and finish with Jane on the field.',
        'No Atordoamento, faça os Ataques em Cadeia e termine com a Jane em campo.',
      ),
    },
  ],
  phases: [
    {
      id: 'neutral',
      kind: 'neutral' as const,
      when: t('Most of the fight', 'Quase toda a luta'),
      steps: [
        janeBuild,
        janeSpend,
        {
          agent: 'seth',
          combo: [k('switch'), k('ex'), k('basic-hold')],
          text: t(
            'Whenever Seth has 80 energy: EX, then hold Basic. Jane comes back with a shield and Anomaly Proficiency.',
            'Sempre que o Seth tiver 80 de energia: EX e segure o Básico. A Jane volta com escudo e Proficiência de Anomalia.',
          ),
        },
        {
          agent: 'yuzuha',
          combo: [k('assist'), k('ex'), k('switch')],
          text: t(
            'Every 40 s, as the enemy attacks, switch to Yuzuha to parry, use her EX or Ultimate, and Quick Assist back.',
            'A cada 40 s, quando o inimigo atacar, troque para a Yuzuha para aparar, use o EX ou a Ultimate e volte pela Assistência Rápida.',
          ),
        },
      ],
      tips: [
        noPlainSpecial,
        t(
          'After Seth’s Chain Attack or Ultimate, switch to him and hold Basic.',
          'Depois do Ataque em Cadeia ou da Ultimate do Seth, troque para ele e segure o Básico.',
        ),
        t(
          'This team stuns late, and that’s fine: Anomaly teams deal much of their damage outside the Stun.',
          'Esta equipe atordoa tarde, e tudo bem: equipes de Anomalia causam boa parte do dano fora do Atordoamento.',
        ),
      ],
    },
    {
      id: 'stun',
      kind: 'stun' as const,
      when: stunWhen,
      steps: [
        {
          agent: 'jane',
          combo: [k('chain')],
          text: t(
            'Take the Chain Attacks: Yuzuha’s gives Sugar Points, Seth’s fills Resolve, Jane’s refills Passion.',
            'Faça os Ataques em Cadeia: o da Yuzuha dá Sugar Points, o do Seth enche o Resolve e o da Jane recarrega o Passion.',
          ),
        },
        janeFinish,
      ],
      tips: [lowGaugeOk],
    },
  ],
  mistakes: [
    t(
      'Wrong team order: if Jane isn’t right before Seth, his shield goes to someone else.',
      'Ordem errada: se a Jane não estiver logo antes do Seth, o escudo vai para outro Agente.',
    ),
    janeMistakes.exOutside,
    t('Leaving Yuzuha out for more than 40 s.', 'Deixar a Yuzuha mais de 40 s sem entrar.'),
    t(
      'Staying on Seth: he only needs the EX and the held Basic.',
      'Ficar no Seth: ele só precisa do EX e do Básico segurado.',
    ),
    janeMistakes.special,
    janeMistakes.proficiency,
  ],
  terms: [
    ...janeTerms,
    {
      term: 'Resolve',
      means: t(
        'Seth’s gauge. His EX, Chain Attack and Ultimate fill most of it; then holding Basic unleashes his finisher.',
        'A barra do Seth. O EX, o Ataque em Cadeia e a Ultimate dele enchem quase tudo; aí segurar o Básico solta o golpe final.',
      ),
    },
    {
      term: 'Sweet Scare, Sugar Points',
      means: t(
        'Yuzuha’s mark on the enemy for 40 s, from her EX and Ultimate. With it, her off-field shots (Sugar Points) build Anomaly.',
        'A marca da Yuzuha no inimigo por 40 s, do EX e da Ultimate dela. Com ela, os tiros fora de campo (Sugar Points) acumulam Anomalia.',
      ),
    },
  ],
  sources: ['prydwen-jane', 'prydwen-seth', 'prydwen-yuzuha', 'game8-jane'],
}

const premiumRotation = {
  summary: [
    janeOpen,
    {
      agent: 'remielle',
      combo: [k('switch'), k('ex-hold'), k('switch')],
      text: t(
        'Remielle’s gauge full: switch to her, hold EX and switch out. She keeps fighting on her own.',
        'Barra da Remielle cheia: troque para ela, segure o EX e troque de novo. Ela segue lutando sozinha.',
      ),
    },
    {
      agent: 'velina',
      combo: [k('switch'), k('ex')],
      text: t(
        'Swap Velina in for her EX; at 90 Windbloom, Eye of the Storm hands back to Jane.',
        'Troque para a Velina para o EX; com 90 de Windbloom, o Eye of the Storm devolve para a Jane.',
      ),
    },
    {
      agent: 'remielle',
      combo: [k('switch'), k('ultimate'), k('basic-hold')],
      text: t(
        'Remielle’s 3 pips lit: switch to her for her Assist, Ultimate if ready, then hold Basic.',
        'Com os 3 marcadores da Remielle acesos: troque para ela, Ultimate se estiver pronta e segure o Básico.',
      ),
    },
    {
      agent: 'jane',
      combo: [k('chain')],
      text: t(
        'On Stun, take Jane’s Chain Attacks and finish with her EX.',
        'No Atordoamento, faça os Ataques em Cadeia da Jane e termine com o EX dela.',
      ),
    },
  ],
  phases: [
    {
      id: 'neutral',
      kind: 'neutral' as const,
      when: t('Most of the fight', 'Quase toda a luta'),
      steps: [
        janeBuild,
        janeSpend,
        {
          agent: 'velina',
          combo: [k('switch'), k('ex')],
          text: t(
            'Swap Velina in for an EX: it builds Windbloom, Daze and Wind Anomaly.',
            'Troque para a Velina para um EX: junta Windbloom, Atordoamento e Anomalia de Vento.',
          ),
        },
        {
          agent: 'velina',
          combo: [k('ex')],
          text: t(
            'At 90 Windbloom, use Eye of the Storm. You can’t switch out of it; it ends with a Quick Assist to Jane.',
            'Com 90 de Windbloom, use o Eye of the Storm. Não dá para trocar no meio; ele termina com uma Assistência Rápida para a Jane.',
          ),
        },
        {
          agent: 'remielle',
          combo: [k('switch'), k('ex-hold'), k('switch')],
          text: t(
            'Remielle’s gauge full: switch to her, hold EX or Special, then switch out at the Quick Assist.',
            'Barra da Remielle cheia: troque para ela, segure o EX ou o Especial e saia na Assistência Rápida.',
          ),
        },
        {
          agent: 'remielle',
          combo: [k('switch'), k('ultimate'), k('basic-hold')],
          text: t(
            'Her 3 pips lit: switch to her. She Assists on her own; Ultimate if ready, then hold Basic.',
            'Com os 3 marcadores acesos: troque para ela. Ela faz a Assistência sozinha; Ultimate se estiver pronta e segure o Básico.',
          ),
        },
      ],
      tips: [
        t(
          'Switch to Remielle below 90 of her gauge: her held Basic is much stronger then.',
          'Troque para a Remielle com a barra abaixo de 90: o Básico segurado dela fica bem mais forte.',
        ),
        t(
          'Her animations are long: don’t send her in just as a buff or Anomaly is about to run out.',
          'As animações dela são longas: não a chame quando um buff ou uma Anomalia está para acabar.',
        ),
        noPlainSpecial,
      ],
    },
    {
      id: 'stun',
      kind: 'stun' as const,
      when: stunWhen,
      steps: [
        {
          agent: 'jane',
          combo: [k('chain')],
          text: t(
            'Pick Jane in the Chain Attacks: Velina’s does little, and Remielle’s skips her Assist.',
            'Escolha a Jane nos Ataques em Cadeia: o da Velina faz pouco, e o da Remielle pula a Assistência dela.',
          ),
        },
        {
          agent: 'remielle',
          combo: [k('ultimate'), k('basic-hold')],
          text: t(
            'If Remielle’s Ultimate came up just before the Stun, save it for now, then hold Basic.',
            'Se a Ultimate da Remielle ficou pronta pouco antes do Atordoamento, guarde para agora e segure o Básico.',
          ),
        },
        janeFinish,
      ],
      tips: [lowGaugeOk],
    },
  ],
  mistakes: [
    janeMistakes.exOutside,
    t(
      'Picking Remielle in a Chain Attack: she comes in without her Assist.',
      'Escolher a Remielle num Ataque em Cadeia: ela entra sem a Assistência.',
    ),
    t(
      'Switching to Remielle above 90 of her gauge: you get the weaker held Basic.',
      'Trocar para a Remielle com a barra acima de 90: sai o Básico segurado mais fraco.',
    ),
    janeMistakes.special,
    janeMistakes.proficiency,
  ],
  terms: [
    ...janeTerms,
    {
      term: 'Windbloom, Eye of the Storm',
      means: t(
        'Velina’s gauge, filled by her EX. At 90, Eye of the Storm spends it on a big cyclone that builds Daze and Wind Anomaly.',
        'A barra da Velina, que o EX dela enche. Com 90, o Eye of the Storm gasta tudo num ciclone que acumula Atordoamento e Anomalia de Vento.',
      ),
    },
    {
      term: { en: 'Floating Radiance, pips', 'pt-BR': 'Floating Radiance, marcadores' },
      means: t(
        'Remielle’s gauge, and the 3 pips under her portrait. Full pips unlock her return: an Assist that triggers her damage.',
        'A barra da Remielle e os 3 marcadores sob o retrato dela. Com os 3 cheios, ela volta com uma Assistência que causa o dano dela.',
      ),
    },
  ],
  inferred: true,
  confirmInGame: t(
    'After Eye of the Storm, Jane should come back on the field.',
    'Depois do Eye of the Storm, a Jane deve voltar a campo.',
  ),
  sources: ['prydwen-jane', 'prydwen-velina', 'prydwen-remielle', 'game8-jane'],
}

const freeRotation = {
  summary: [
    janeOpen,
    {
      agent: 'anby',
      combo: [k('switch'), k('basic', 3), k('ex'), k('basic')],
      text: t(
        'Switch to Anby to fill the Daze bar: Basic 3 times, EX, Basic.',
        'Troque para a Anby para encher o Atordoamento: Básico 3 vezes, EX, Básico.',
      ),
    },
    janePassion,
    {
      agent: 'nicole',
      combo: [k('switch'), k('ex'), k('switch')],
      text: t(
        'Daze bar almost full: switch to Nicole for her EX, then back to Jane.',
        'Barra de Atordoamento quase cheia: troque para a Nicole, use o EX e volte para a Jane.',
      ),
    },
    {
      agent: 'jane',
      combo: [k('chain')],
      text: t(
        'On Stun, take the Chain Attacks and finish with Jane on the field.',
        'No Atordoamento, faça os Ataques em Cadeia e termine com a Jane em campo.',
      ),
    },
  ],
  phases: [
    {
      id: 'neutral',
      kind: 'neutral' as const,
      when: t(
        'Until the enemy’s Daze bar is almost full',
        'Até a barra de Atordoamento do inimigo quase encher',
      ),
      steps: [janeBuild, janeSpend, anbyDaze, anbyNoEnergy],
      tips: [...anbyTips, noPlainSpecial],
    },
    {
      id: 'stun',
      kind: 'stun' as const,
      when: stunWhen,
      steps: [
        nicoleDefCut('Jane', 'a Jane'),
        {
          agent: 'jane',
          combo: [k('chain')],
          text: t(
            'Take the Chain Attacks and finish with Jane on the field.',
            'Faça os Ataques em Cadeia e termine com a Jane em campo.',
          ),
        },
        janeFinish,
      ],
      tips: [nicoleRefresh, lowGaugeOk],
    },
  ],
  mistakes: [janeMistakes.exOutside, janeMistakes.special, janeMistakes.proficiency],
  terms: janeTerms,
  inferred: true,
  confirmInGame: t(
    'Nicole’s field should still be on the ground when Jane’s Chain Attack lands.',
    'O campo da Nicole ainda deve estar no chão quando o Ataque em Cadeia da Jane acertar.',
  ),
  sources: ['prydwen-jane', 'prydwen-anby', 'prydwen-nicole', 'game8-jane'],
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
      rotation: premiumRotation,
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
      rotation: sethRotation,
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
      rotation: freeRotation,
    },
  ],
  // Nothing in Jane's teams changes a build (ADR 0018): each Agent's build page has their gear.
  discs: [
    {
      agent: 'jane',
      disagreement: t(
        'Prydwen pairs Fanged Metal with Puffer Electro; Game8 with Freedom Blues.',
        'O Prydwen combina Fanged Metal com Puffer Electro; o Game8, com Freedom Blues.',
      ),
    },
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
      id: 'prydwen-velina',
      kind: 'cross-check',
      label: 'Prydwen: Velina',
      url: 'https://www.prydwen.gg/zenless/characters/velina',
      checkedOn: '2026-12-04',
      took: t('how to play her in a rotation', 'como jogar com ela na rotação'),
    },
    {
      id: 'prydwen-anby',
      kind: 'cross-check',
      label: 'Prydwen: Anby',
      url: 'https://www.prydwen.gg/zenless/characters/anby-demara',
      checkedOn: ON,
    },
    {
      id: 'prydwen-nicole',
      kind: 'cross-check',
      label: 'Prydwen: Nicole',
      url: 'https://www.prydwen.gg/zenless/characters/nicole-demara',
      checkedOn: ON,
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
