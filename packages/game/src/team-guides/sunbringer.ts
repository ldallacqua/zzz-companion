import type { RotationStepInput, TeamGuideInput } from '@zzz/core'
import {
  anbyDaze,
  anbyNoEnergy,
  anbyTips,
  beforeStunWhen,
  k,
  nicoleDefCut,
  nicoleRefresh,
} from './rotation-parts'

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
    'Adds Daze when the team has a Stun Agent.',
    'Soma Atordoamento quando a equipe tem um Atordoador.',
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

// --- rotations (ADR 0019; research: docs/research/sunbringer-team-3.4.*.md) ---------------------

const manualChain = t(
  'In the game settings, set Chain Attack to manual: Sunbringer chains into herself, and auto may pick someone else.',
  'Nas configurações do jogo, deixe o Ataque em Cadeia no manual: a Alvorada encadeia nela mesma, e o automático pode escolher outra.',
)
const openWithRobin = {
  agent: 'robin',
  combo: [k('ultimate'), k('switch')],
  text: t(
    'Open with Robin’s Ultimate, then switch to Sunbringer.',
    'Abra com a Ultimate da Robin e troque para a Alvorada.',
  ),
}
const buildWishfire = {
  agent: 'sunbringer',
  combo: [k('basic', 4), k('ex')],
  text: t(
    'Stay on Sunbringer, mixing Basic and EX, to build Wishfire and Decibels.',
    'Fique na Alvorada, alternando Básico e EX, para juntar Wishfire e Decibéis.',
  ),
}
const burstAtAGlance = {
  agent: 'sunbringer',
  combo: [k('ultimate'), k('chain'), k('basic-hold'), k('ex'), k('ultimate')],
  text: t(
    'On Stun, Sunbringer’s burst: Ultimate, held Basic, EX and the second Ultimate.',
    'No Atordoamento, o burst da Alvorada: Ultimate, Básico segurado, EX e a segunda Ultimate.',
  ),
}
const robinAgain = {
  agent: 'robin',
  combo: [k('switch'), k('switch')],
  text: t(
    'When Robin’s bar is full, switch to her and back. Repeat from step 2.',
    'Quando a barra da Robin encher, troque para ela e volte. Repita do passo 2.',
  ),
}
const opener = {
  id: 'opener',
  kind: 'opener' as const,
  when: t('As the fight starts', 'Assim que a luta começa'),
  steps: [
    {
      agent: 'robin',
      combo: [k('ultimate')],
      text: t(
        'She starts on the field with full Decibels when Sunbringer is in the team: use her Ultimate at once.',
        'Ela começa em campo com os Decibéis cheios quando a Alvorada está na equipe: use a Ultimate dela logo de cara.',
      ),
    },
    {
      agent: 'sunbringer',
      combo: [k('switch')],
      text: t(
        'At the Quick Assist prompt, switch to Sunbringer. Robin leaves and starts her DEF buff and shield.',
        'No aviso de Assistência Rápida, troque para a Alvorada. A Robin sai e começa o buff de DEF e o escudo.',
      ),
    },
  ],
}
const wishfireLoop = {
  agent: 'sunbringer',
  combo: [k('basic', 4), k('ex'), k('basic', 2), k('ex')],
  text: t(
    'Repeat: Basic to the 4th hit, EX, Basic twice, EX. It fills Gash, triggers Maim and builds Wishfire.',
    'Repita: Básico até o 4º golpe, EX, Básico duas vezes, EX. Enche o Gash, causa Maim e junta Wishfire.',
  ),
}
const parry = {
  agent: 'sunbringer',
  combo: [k('assist')],
  text: t(
    'When the enemy attacks, press switch to parry: Dracaene blocks and Sunbringer stays on the field.',
    'Quando o inimigo atacar, aperte trocar para aparar: a Dracaene bloqueia e a Alvorada continua em campo.',
  ),
}
const robinStarglow = {
  agent: 'robin',
  combo: [k('switch'), k('switch')],
  text: t(
    'When her Starglow bar is full, switch to her, then take her Quick Assist back to Sunbringer.',
    'Quando a barra Starglow dela encher, troque para ela e use a Assistência Rápida para voltar à Alvorada.',
  ),
}
const stunGoal = {
  agent: 'sunbringer',
  text: t(
    'Aim to reach the Stun with full Decibels and 120 Wishfire, or 3 Gash on the enemy.',
    'Tente chegar ao Atordoamento com os Decibéis cheios e 120 de Wishfire, ou 3 Gash no inimigo.',
  ),
}
const kindledLight = {
  when: t(
    'Wishfire near 160 and no Ultimate ready for the Stun?',
    'Wishfire perto de 160 e sem Ultimate para o Atordoamento?',
  ),
  steps: [
    {
      agent: 'sunbringer',
      combo: [k('basic-hold'), k('ex'), k('basic-mash'), k('ex')],
      text: t(
        'Spend it: hold Basic, EX, mash Basic, EX. The last EX is EEX2, which uses up Flag Order.',
        'Gaste: segure o Básico, EX, Básico várias vezes, EX. O último EX é o EEX2, que gasta o Flag Order.',
      ),
    },
  ],
}
const exOften = t(
  'Use EX whenever you can: it keeps Eternal Day and her team bonus running.',
  'Use EX sempre que puder: mantém o Eternal Day e o bônus dela para a equipe.',
)
const counterAssist = t(
  'Boss Control Skill? Press switch for a Counter Assist: Dracaene interrupts it and adds a full Gash.',
  'O chefe usou um Control Skill? Aperte trocar para o Counter Assist: a Dracaene interrompe e põe 1 Gash cheio.',
)
const neutral = (extra: RotationStepInput[], tips: ReturnType<typeof t>[]) => ({
  id: 'neutral',
  kind: 'neutral' as const,
  when: t(
    'Until the enemy’s Daze bar is almost full',
    'Até a barra de Atordoamento do inimigo quase encher',
  ),
  steps: [wishfireLoop, parry, ...extra, robinStarglow, stunGoal],
  branches: [kindledLight],
  tips: [exOften, counterAssist, ...tips],
})
/** Sunbringer's burst, the same whoever opened the Stun. */
const burstSteps: RotationStepInput[] = [
  {
    agent: 'sunbringer',
    combo: [k('ultimate')],
    text: t(
      'With the enemy Stunned and carrying 3 Gash, use the Ultimate.',
      'Com o inimigo atordoado e com 3 Gash, use a Ultimate.',
    ),
  },
  {
    agent: 'sunbringer',
    combo: [k('chain')],
    text: t(
      'At the Chain Attack prompt, pick Sunbringer herself.',
      'No aviso de Ataque em Cadeia, escolha a própria Alvorada.',
    ),
  },
  {
    agent: 'sunbringer',
    combo: [k('chain-skip'), k('basic-hold')],
    text: t(
      'Skip the next Chain. Hold Basic for the Enhanced Basic, which makes the Wishcore; keep holding.',
      'Pule a próxima Cadeia. Segure o Básico (o Enhanced Basic), que gera o Wishcore; continue segurando.',
    ),
  },
  {
    agent: 'sunbringer',
    combo: [k('ex')],
    text: t(
      'Press EX: with Chain Teeth, it becomes EEX1.',
      'Aperte EX: com o Chain Teeth, ele vira o EEX1.',
    ),
  },
  {
    agent: 'sunbringer',
    combo: [k('chain'), k('ex'), k('basic')],
    text: t(
      'Take the Chain that follows, then EX and Basic until the Stun is almost over.',
      'Faça a Cadeia que aparecer e depois EX e Básico até o Atordoamento quase acabar.',
    ),
  },
  {
    agent: 'sunbringer',
    combo: [k('ultimate')],
    text: t(
      'Second Ultimate: its 1st hit must land in the Stun; the 2nd sets off the Emberburst.',
      'Segunda Ultimate: o 1º golpe precisa acertar no Atordoamento; o 2º detona o Emberburst.',
    ),
  },
]
const burstBranches = [
  {
    when: t(
      'Already at 120 Wishfire when the Stun starts?',
      'Já tem 120 de Wishfire quando o Atordoamento começa?',
    ),
    steps: [
      {
        agent: 'sunbringer',
        combo: [
          k('basic-hold'),
          k('ultimate'),
          k('chain'),
          k('chain-skip'),
          k('ex'),
          k('chain'),
          k('ex'),
          k('ultimate'),
        ],
        text: t(
          'Hold Basic first, then Ultimate. Then Chain into Sunbringer, skip the next, EX, Chain, EX, second Ultimate.',
          'Segure o Básico antes e depois a Ultimate. Então Cadeia na Alvorada, pule a próxima, EX, Cadeia, EX e a segunda Ultimate.',
        ),
      },
    ],
  },
  {
    when: t('EX came out normal instead of EEX1?', 'O EX saiu normal em vez do EEX1?'),
    steps: [
      {
        agent: 'sunbringer',
        combo: [k('ex')],
        text: t(
          'Lindverne was on the field. Use that EX; the next one becomes EEX1.',
          'A Lindverne estava em campo. Use esse EX; o próximo vira o EEX1.',
        ),
      },
    ],
  },
]
const stunWhen = t('When the enemy is Stunned', 'Quando o inimigo fica atordoado')
const burst = (first: RotationStepInput[], tips: ReturnType<typeof t>[] = [], when = stunWhen) => ({
  id: 'stun',
  kind: 'stun' as const,
  when,
  steps: [...first, ...burstSteps],
  branches: burstBranches,
  tips,
})
const mistakes = {
  wishfireCap: t(
    'Leaving Wishfire at 160: Sunbringer stops triggering Maim.',
    'Deixar o Wishfire em 160: a Alvorada para de causar Maim.',
  ),
  eex2: t(
    'Pressing EX on Lindverne with Flag Order when you meant to Ultimate: EEX2 costs you the second Ultimate.',
    'Apertar EX com a Lindverne e Flag Order quando ia usar a Ultimate: o EEX2 custa a segunda Ultimate.',
  ),
  lateUlt: t(
    'Using the second Ultimate after the Stun ends: its 1st hit has to catch the enemy Stunned.',
    'Usar a segunda Ultimate depois que o Atordoamento acabou: o 1º golpe precisa pegar o inimigo atordoado.',
  ),
  autoChain: t(
    'Leaving Chain Attack on auto: the game may pick another Agent and break the combo.',
    'Deixar o Ataque em Cadeia no automático: o jogo pode escolher outro Agente e quebrar o combo.',
  ),
}
const terms = [
  {
    term: 'Eldreda, Lindverne, Dracaene',
    means: t(
      'The three sisters who make up Sunbringer. You play Eldreda or Lindverne, who swap on Special or EX; Dracaene comes in to parry.',
      'As três irmãs que formam a Alvorada. Você joga com a Eldreda ou a Lindverne, que trocam no Especial ou EX; a Dracaene entra para aparar.',
    ),
  },
  {
    term: 'Gash, Maim',
    means: t(
      'Gash builds on the enemy as she hits, up to 3. A heavy hit (4th Basic, EX) spends it for Maim, which gives Wishfire.',
      'O Gash enche no inimigo conforme ela bate, até 3. Um golpe forte (4º Básico, EX) gasta e causa Maim, que dá Wishfire.',
    ),
  },
  {
    term: 'Wishfire',
    means: t(
      'Her resource, up to 160. At 120, holding Basic (Enhanced Basic) turns it into Chain Teeth and Flag Order. At 160, no more Maim.',
      'O recurso dela, até 160. Com 120, segurar o Básico (Enhanced Basic) vira Chain Teeth e Flag Order. Com 160, não há mais Maim.',
    ),
  },
  {
    term: 'Chain Teeth, Flag Order',
    means: t(
      'Chain Teeth turns the next EX into EEX1. Flag Order lets the Ultimate make a Wishcore; EX on Lindverne spends it as EEX2.',
      'O Chain Teeth transforma o próximo EX no EEX1. O Flag Order faz a Ultimate gerar um Wishcore; EX com a Lindverne gasta como EEX2.',
    ),
  },
  {
    term: 'Wishcore',
    means: t(
      'Unlocks the second Ultimate, her strongest move.',
      'Libera a segunda Ultimate, o golpe mais forte dela.',
    ),
  },
  {
    term: 'Embermark, Emberburst',
    means: t(
      'Part of her damage is stored on the enemy, then Emberburst sets it all off. Debuffs count while it is stored, not as it goes off.',
      'Parte do dano dela fica guardada no inimigo, e o Emberburst detona tudo. Debuffs contam enquanto o dano é guardado, não na explosão.',
    ),
  },
  {
    term: 'Eternal Day',
    means: t(
      'A CRIT Rate and DEF ignore buff for 20 s on entering the field. EX and Enhanced Basic refresh it; it pauses off the field.',
      'Buff de Taxa CRIT e DEF ignorada por 20 s ao entrar em campo. EX e Enhanced Basic renovam; ele pausa fora de campo.',
    ),
  },
  {
    term: 'Control Skill, Counter Assist',
    means: t(
      'A Control Skill is a boss move that grabs or locks you. Pressing switch as it starts makes Dracaene interrupt it: a Counter Assist.',
      'Control Skill é um golpe de chefe que agarra ou prende. Apertar trocar quando ele começa faz a Dracaene interromper: é o Counter Assist.',
    ),
  },
]
const rotationSources = ['prydwen-sunbringer', 'game8-sunbringer', 'mobalytics-sunbringer']

const roxyRotation = {
  before: [manualChain],
  summary: [
    openWithRobin,
    buildWishfire,
    {
      agent: 'roxy',
      combo: [k('switch'), k('ex-hold'), k('switch')],
      text: t(
        'With high energy, swap to Roxy: hold EX as long as it lasts, then back to Sunbringer.',
        'Com energia alta, troque para a Roxy: segure o EX o máximo que der e volte para a Alvorada.',
      ),
    },
    burstAtAGlance,
    robinAgain,
  ],
  phases: [
    opener,
    neutral(
      [
        {
          agent: 'roxy',
          combo: [k('switch'), k('ex-hold')],
          text: t(
            'With high energy, switch to her and hold EX as long as it lasts: it builds Daze and Windswept.',
            'Com energia alta, troque para ela e segure o EX o máximo que der: acumula Atordoamento e Windswept.',
          ),
        },
        {
          agent: 'sunbringer',
          combo: [k('switch')],
          text: t(
            'Right after a Windswept, switch back: her hits set off Contamination, and Roxy buffs the team.',
            'Logo depois de um Windswept, volte para ela: os golpes dela causam Contamination, e a Roxy fortalece a equipe.',
          ),
        },
      ],
      [
        t(
          'Swap to Roxy or Robin during Sunbringer’s long EX animations to refresh their buffs.',
          'Troque para a Roxy ou a Robin durante as animações longas de EX da Alvorada para renovar os buffs delas.',
        ),
        t(
          'Bring Roxy in for Assists and her Ultimate when you need extra Daze.',
          'Traga a Roxy para Assistências e para a Ultimate dela quando precisar de mais Atordoamento.',
        ),
      ],
    ),
    burst([]),
  ],
  mistakes: [mistakes.wishfireCap, mistakes.eex2, mistakes.lateUlt, mistakes.autoChain],
  terms: [
    ...terms,
    {
      term: 'Windswept, Contamination',
      means: t(
        'Windswept is the Wind Anomaly Roxy applies. Your DPS hitting it turns it into Contamination, and Roxy then buffs the team.',
        'Windswept é a Anomalia de Vento que a Roxy aplica. Quando a sua DPS bate, vira Contamination, e a Roxy fortalece a equipe.',
      ),
    },
  ],
  sources: [...rotationSources, 'prydwen-roxy'],
}

const juFufuEx = {
  agent: 'ju-fufu',
  combo: [k('switch'), k('ex'), k('switch')],
  text: t(
    'Early in the fight, switch to Ju Fufu for her EX and back: it gets her Tiger’s Roar up sooner.',
    'Logo no começo da luta, troque para a Ju Fufu, use o EX e volte: o Tiger’s Roar dela sai mais cedo.',
  ),
}
const juFufuRotation = {
  before: [
    manualChain,
    t(
      'Unlock Ju Fufu’s Potential (level 1, Potential Archive in the Logistics Shop): her play here assumes it.',
      'Desbloqueie o Potencial da Ju Fufu (nível 1, Potential Archive na Logistics Shop): este ciclo conta com ele.',
    ),
  ],
  summary: [
    openWithRobin,
    {
      agent: 'ju-fufu',
      combo: [k('switch'), k('ex'), k('switch')],
      text: t(
        'Swap to Ju Fufu for her EX, then back; otherwise she stays off the field and Hu Wei fights for her.',
        'Troque para a Ju Fufu, use o EX e volte; no resto do tempo ela fica fora de campo e o Hu Wei luta por ela.',
      ),
    },
    buildWishfire,
    burstAtAGlance,
    robinAgain,
  ],
  phases: [
    { ...opener, steps: [...opener.steps, juFufuEx] },
    neutral(
      [
        {
          agent: 'ju-fufu',
          combo: [k('switch'), k('ex'), k('ultimate'), k('switch')],
          text: t(
            'Daze bar slow to fill? Switch to Ju Fufu for EX and her Ultimate, a burst of Daze, then back.',
            'Atordoamento enchendo devagar? Troque para a Ju Fufu, use o EX e a Ultimate dela, e volte.',
          ),
        },
      ],
      [
        t(
          'Keep Ju Fufu off the field: Hu Wei attacks by himself, and at 100 Might she launches a Chain Attack.',
          'Deixe a Ju Fufu fora de campo: o Hu Wei ataca sozinho e, com 100 de Might, ela solta um Ataque em Cadeia.',
        ),
      ],
    ),
    burst(
      [],
      [
        t(
          'Hitting a Stunned boss fills Ju Fufu’s Might: off the field, her Chain Attack renews Tiger’s Roar for the burst.',
          'Acertar um chefe atordoado enche o Might da Ju Fufu: fora de campo, o Ataque em Cadeia dela renova o Tiger’s Roar.',
        ),
      ],
    ),
  ],
  mistakes: [
    mistakes.wishfireCap,
    mistakes.eex2,
    mistakes.lateUlt,
    t(
      'Keeping Ju Fufu on the field: Hu Wei only builds Might, and her Chain Attack only fires, while she is off it.',
      'Deixar a Ju Fufu em campo: o Hu Wei só junta Might, e o Ataque em Cadeia dela só sai, com ela fora de campo.',
    ),
    mistakes.autoChain,
  ],
  terms: [
    ...terms,
    {
      term: 'Hu Wei, Might, Tiger’s Roar',
      means: t(
        'Hu Wei is Ju Fufu’s tiger. Off the field he builds Might; at 100 her Chain Attack gives the squad Tiger’s Roar: more CRIT DMG and Ultimate damage.',
        'O Hu Wei é o tigre da Ju Fufu. Fora de campo ele junta Might; com 100, o Ataque em Cadeia dela dá Tiger’s Roar à equipe: mais Dano CRIT e dano de Ultimate.',
      ),
    },
  ],
  sources: [...rotationSources, 'prydwen-ju-fufu'],
}

const nicoleRotation = {
  before: [manualChain],
  summary: [
    openWithRobin,
    buildWishfire,
    {
      agent: 'nicole',
      combo: [k('switch'), k('ex'), k('switch')],
      text: t(
        'Daze bar almost full: switch to Nicole for her EX, then back.',
        'Barra de Atordoamento quase cheia: troque para a Nicole, use o EX e volte.',
      ),
    },
    burstAtAGlance,
    robinAgain,
  ],
  phases: [
    opener,
    neutral([], []),
    burst([nicoleDefCut('Sunbringer', 'a Alvorada')], [nicoleRefresh], beforeStunWhen),
  ],
  mistakes: [
    mistakes.wishfireCap,
    mistakes.eex2,
    mistakes.lateUlt,
    t(
      'Using Nicole only at the end of the Stun: the Emberburst doesn’t use a debuff applied as it goes off.',
      'Usar a Nicole só no fim do Atordoamento: o Emberburst não aproveita um debuff aplicado na hora da explosão.',
    ),
    mistakes.autoChain,
  ],
  terms,
  sources: [...rotationSources, 'prydwen-nicole'],
}

const anbyRotation = {
  before: [manualChain],
  summary: [
    openWithRobin,
    buildWishfire,
    {
      agent: 'anby',
      combo: [k('switch'), k('basic', 3), k('ex'), k('basic')],
      text: t(
        'Switch to Anby to fill the Daze bar: Basic 3 times, EX, Basic.',
        'Troque para a Anby para encher o Atordoamento: Básico 3 vezes, EX, Básico.',
      ),
    },
    burstAtAGlance,
    robinAgain,
  ],
  phases: [opener, neutral([anbyDaze, anbyNoEnergy], anbyTips), burst([])],
  mistakes: [mistakes.wishfireCap, mistakes.eex2, mistakes.lateUlt, mistakes.autoChain],
  terms,
  sources: [...rotationSources, 'prydwen-anby'],
}

export const sunbringerTeams: TeamGuideInput = {
  anchor: 'sunbringer',
  gameVersion: '3.4',
  checkedOn: '2026-12-04',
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
              'Same job: another Stun Agent who opens the burst window.',
              'Mesmo papel: outra Atordoadora que abre a janela de burst.',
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
      rotation: roxyRotation,
    },
    {
      id: 'ju-fufu',
      name: t('With Ju Fufu', 'Com a Ju Fufu'),
      standing: 'alternative',
      sources: ['prydwen-sunbringer', 'prydwen-ju-fufu', 'mobalytics-sunbringer'],
      slots: [
        robin,
        sunbringer,
        {
          agent: 'ju-fufu',
          role: 'stun',
          why: t(
            'Lots of Daze from off the field; her Tiger’s Roar boosts both of Sunbringer’s Ultimates.',
            'Muito Atordoamento fora de campo; o Tiger’s Roar dela fortalece as duas Ultimates da Alvorada.',
          ),
          // Her play here (and Prydwen's ranking of it) assumes the reworked kit.
          potential: 1,
          sources: ['prydwen-sunbringer', 'prydwen-ju-fufu', 'mobalytics-sunbringer'],
        },
      ],
      order: {
        edges: [{ from: 'robin', to: 'sunbringer', kind: 'quick-assist' }],
        notes: [
          robinFirst,
          quickAssist,
          t(
            'Ju Fufu goes last: she works from off the field, and you switch to her only for EX.',
            'A Ju Fufu vai por último: ela trabalha fora de campo, e você só troca para ela para o EX.',
          ),
        ],
        inferred: true,
        confirmInGame: checkOrder,
        sources: ['prydwen-sunbringer'],
      },
      bangboo: [sleepwalkerboo, sumoboo, pomPom],
      whyNot,
      rotation: juFufuRotation,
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
                'Works, but her PEN Ratio buff overlaps with Sunbringer’s own DEF ignore.',
                'Funciona, mas a Taxa de Perfuração dela se sobrepõe ao ignorar DEF da Alvorada.',
              ),
              sources: ['prydwen-sunbringer', 'mobalytics-sunbringer'],
            },
            {
              agent: 'claret',
              standing: 'alternative',
              why: t(
                'Can take this slot when Nicole isn’t built.',
                'Pode ocupar esta vaga quando a Nicole não está pronta.',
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
      rotation: nicoleRotation,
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
            'A free Stun Agent; Robin buffs Stun Agents too.',
            'Atordoadora grátis; a Robin também fortalece Atordoadores.',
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
      rotation: anbyRotation,
    },
  ],
  // Only what this team changes in each build (ADR 0018); the rest is on the build pages.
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
          sources: ['prydwen-robin'],
        },
      ],
    },
    {
      agent: 'nicole',
      picks: [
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
      agent: 'anby',
      picks: [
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
  sources: [
    {
      id: 'prydwen-sunbringer',
      kind: 'primary',
      label: 'Prydwen: Sunbringer',
      url: 'https://www.prydwen.gg/zenless/characters/sunbringer',
      checkedOn: '2026-12-04',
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
      id: 'prydwen-roxy',
      kind: 'cross-check',
      label: 'Prydwen: Roxy',
      url: 'https://www.prydwen.gg/zenless/characters/roxy',
      checkedOn: '2026-12-04',
      guideVersion: '3.2',
      took: t('how to play her in a rotation', 'como jogar com ela na rotação'),
    },
    {
      id: 'prydwen-ju-fufu',
      kind: 'primary',
      label: 'Prydwen: Ju Fufu',
      url: 'https://www.prydwen.gg/zenless/characters/ju-fufu',
      checkedOn: '2026-12-04',
      guideVersion: '3.4',
      took: t('how she plays with Sunbringer, Drive Discs', 'como joga com a Alvorada, Discos'),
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
      checkedOn: '2026-12-04',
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
      checkedOn: '2026-12-04',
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
