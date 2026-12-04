import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import storybook from 'eslint-plugin-storybook'

const config = [
  ...nextVitals,
  ...nextTs,
  ...storybook.configs['flat/recommended'],
  {
    // What a page imports ships in its first load: the '@zzz/game' index builds every catalogue
    // (Agents, builds, team guides), which cost every page its Lighthouse score once.
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/**/*.stories.tsx', 'src/**/*.test.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@zzz/game',
              message:
                'Import the subpath you need: @zzz/game/agents, /gear, /teams, /credits or /input-icons.',
            },
          ],
        },
      ],
    },
  },
  {
    ignores: [
      '.next/**',
      'out/**',
      'storybook-static/**',
      'playwright-report/**',
      'test-results/**',
      'next-env.d.ts',
    ],
  },
]

export default config
