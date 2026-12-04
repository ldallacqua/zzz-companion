import {
  BangbooSchema,
  RoleSchema,
  TeamGuideSchema,
  type Bangboo,
  type Role,
  type TeamGuide,
} from '@zzz/core'
import { bangboo as bangbooInput } from './bangboo'
import { roles as roleInput } from './roles'
import { teamGuides as guideInput, TEAMS_REVIEWED_FOR } from './team-guides'

/** Teams (ADR 0016; `@zzz/game/teams`): Bangboo, roles and the team guides with their rotations. */

export const bangboo: Bangboo[] = bangbooInput.map((b) => BangbooSchema.parse(b))
export const roles: Role[] = roleInput.map((r) => RoleSchema.parse(r))
export const teamGuides: TeamGuide[] = guideInput.map((g) => TeamGuideSchema.parse(g))

export const bangbooById = new Map(bangboo.map((b) => [b.id, b]))
export const rolesById = new Map(roles.map((r) => [r.id, r]))
export const teamGuidesByAnchor = new Map(teamGuides.map((g) => [g.anchor, g]))

export { TEAMS_REVIEWED_FOR }
