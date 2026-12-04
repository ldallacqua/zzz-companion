import type { TeamGuideInput } from '@zzz/core'
import { janeTeams } from './jane'
import { sunbringerTeams } from './sunbringer'

/** The game version every team guide was last checked for (see `BUILDS_REVIEWED_FOR`). */
export const TEAMS_REVIEWED_FOR = '3.4'

/** One file per anchor keeps diffs readable. Order = the Teams index's default order. */
export const teamGuides: TeamGuideInput[] = [sunbringerTeams, janeTeams]
