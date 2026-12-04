import type { Role } from '@zzz/core'

/** What an Agent does in a team (not their specialty: a Defense Agent can be the team's Support). */
export const roles: Role[] = [
  { id: 'main-dps', name: { en: 'Main DPS', 'pt-BR': 'DPS principal' } },
  { id: 'sub-dps', name: { en: 'Sub-DPS', 'pt-BR': 'DPS secundário' } },
  { id: 'support', name: { en: 'Support', 'pt-BR': 'Suporte' } },
  { id: 'debuffer', name: { en: 'Debuffer', 'pt-BR': 'Debuffer' } },
  { id: 'stun', name: { en: 'Stun', 'pt-BR': 'Atordoador' } },
]
