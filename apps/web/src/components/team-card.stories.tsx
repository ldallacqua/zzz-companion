import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect } from 'storybook/test'
import { teamGuidesByAnchor } from '@zzz/game'
import { TeamCard } from './team-card'

const sunbringer = teamGuidesByAnchor.get('sunbringer')!
const stun = sunbringer.lineups[0]!

const meta = {
  title: 'Teams/TeamCard',
  component: TeamCard,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
  args: { guide: sunbringer, lineup: stun, roster: { owned: {}, revealed: [], potential: {} } },
} satisfies Meta<typeof TeamCard>

export default meta
type Story = StoryObj<typeof meta>

/** No roster: the best lineup, its standing and its three Agents in game order. */
export const Guest: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Sunbringer' })).toBeVisible()
    await expect(canvas.getByText('Best')).toBeVisible()
    await expect(canvas.getByRole('group', { name: 'Robin · Sunbringer · Roxy' })).toBeVisible()
    await expect(canvas.queryByTestId('field-badge')).toBeNull()
  },
}

/** The reader owns everyone (an alternative counts: Norma takes Roxy's slot). */
export const Ready: Story = {
  args: { roster: { owned: { robin: 0, sunbringer: 0, norma: 2 }, revealed: [], potential: {} } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('field-badge')).toHaveTextContent('Ready')
    await expect(canvas.getByRole('group', { name: 'Robin · Sunbringer · Norma' })).toBeVisible()
  },
}

/** One Agent away: who's missing, greyed out. */
export const OneAway: Story = {
  args: { roster: { owned: { robin: 0, sunbringer: 1 }, revealed: [], potential: {} } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('field-badge')).toHaveTextContent('1 Agent away')
    await expect(canvas.getByText('Missing: Roxy')).toBeVisible()
  },
}

const juFufu = sunbringer.lineups.find((l) => l.id === 'ju-fufu')!
const fufuTeam = { robin: 0, sunbringer: 0, 'ju-fufu': 0 }

/** Everyone owned, but Ju Fufu below the Potential this lineup needs (ADR 0020). */
export const NeedsPotential: Story = {
  args: { lineup: juFufu, roster: { owned: fufuTeam, revealed: [], potential: {} } },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('field-badge')).toHaveTextContent('Needs Potential')
    await expect(canvas.getByTestId('needs-potential')).toHaveTextContent(
      'Ju Fufu needs Potential 1',
    )
    await expect(canvas.queryByText(/^Missing/)).toBeNull()
  },
}

/** With Potential 1, the same lineup is ready. */
export const PotentialMet: Story = {
  args: {
    lineup: juFufu,
    roster: { owned: fufuTeam, revealed: [], potential: { 'ju-fufu': 1 } },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('field-badge')).toHaveTextContent('Ready')
    await expect(canvas.queryByTestId('needs-potential')).toBeNull()
  },
}

/** On build pages several cards share an anchor: the lineup is the title. */
export const TitledByLineup: Story = {
  args: { titleBy: 'lineup', lineup: sunbringer.lineups.find((l) => l.id === 'nicole')! },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'With Nicole' })).toBeVisible()
    await expect(canvas.getByText('Sunbringer')).toBeVisible()
    await expect(canvas.getByText('See the team')).toBeVisible()
  },
}

const nicole = sunbringer.lineups.find((l) => l.id === 'nicole')!

/** A build page's card opens the lineup at its rotation: how to play the Agent in this team. */
export const OpensRotation: Story = {
  args: { titleBy: 'lineup', lineup: nicole, opens: 'rotation' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('See the rotation')).toBeVisible()
    await expect(canvas.getByRole('link')).toHaveAttribute(
      'href',
      expect.stringMatching(/\/teams\/sunbringer\/?#nicole\/rotation$/),
    )
  },
}

/** A lineup with no rotation yet opens its team instead, with the usual label. */
export const NoRotationYet: Story = {
  args: { titleBy: 'lineup', lineup: { ...nicole, rotation: undefined }, opens: 'rotation' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('See the team')).toBeVisible()
    await expect(canvas.getByRole('link')).toHaveAttribute(
      'href',
      expect.stringMatching(/\/teams\/sunbringer\/?#nicole$/),
    )
  },
}

/** A spoiler anchor the reader hasn't met: "Classified team", no name. */
export const ClassifiedAnchor: Story = {
  args: {
    guide: { ...sunbringer, anchor: 'pyrois' },
    lineup: {
      ...stun,
      slots: [stun.slots[0]!, { ...stun.slots[1]!, agent: 'pyrois' }, stun.slots[2]!],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Classified team' })).toBeVisible()
    await expect(canvas.queryByText(/Pyrois/)).toBeNull()
  },
}
