// Writes public/THIRD_PARTY_NOTICES.txt: the licence of every third-party work in the built site.
// Run with `npm run notices` after changing dependencies.
import { readFileSync, writeFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').trim()
const version = (pkg) => JSON.parse(read(`node_modules/${pkg}/package.json`)).version

const entries = [
  {
    name: 'Liquid Glass UI',
    by: 'Bilal Abdullah Gürşen',
    url: 'https://liquidglass.onemorethink.dev · https://github.com/bilalgursen/liquid-glass',
    use: 'Glass components in src/components/liquid-glass/, copied verbatim from the official registry.',
    license: read('src/components/liquid-glass/LICENSE'),
  },
  {
    name: 'Distortion Waves (part of Libraries.dev)',
    by: 'Jakub Antalik',
    url: 'https://libraries.dev/waves · https://github.com/Jakubantalik/Libraries.dev',
    use: 'Included in Liquid Glass UI as glass-wave-model.ts and glass-wave-renderer.ts.',
    license: read('licenses/distortion-waves.LICENSE'),
  },
  {
    name: 'Glisse',
    by: 'Kelvin Zhang',
    url: 'https://github.com/0kzh/glisse',
    use: 'Liquid Glass UI uses its glass tint, frost, saturation and bezel bend.',
    license: read('licenses/glisse.LICENSE'),
  },
  {
    name: 'liquid-glass',
    by: 'Glass HQ',
    url: 'https://github.com/Glass-HQ/liquid-glass',
    use: 'Liquid Glass UI uses its pointer light and its values.',
    license: read('licenses/glass-hq-liquid-glass.LICENSE'),
  },
  {
    name: 'Liquid Glass Studio',
    by: 'Charles Yin',
    url: 'https://github.com/iyinchao/liquid-glass-studio',
    use: 'Liquid Glass UI uses its fusion of glass shapes (smooth union of distance fields).',
    license: read('licenses/liquid-glass-studio.LICENSE'),
  },
  {
    name: `UI SDK (@ui-sdk/core, @ui-sdk/react) ${version('@ui-sdk/react')}`,
    by: 'Vercel, Inc.',
    url: 'https://github.com/vercel-labs/ui',
    use: 'Keyboard, focus, form and ARIA behaviour of the glass controls.',
    license: read('node_modules/@ui-sdk/react/LICENSE'),
  },
  {
    name: `React and React DOM ${version('react')}, Scheduler ${version('scheduler')}`,
    by: 'Meta Platforms, Inc. and affiliates',
    url: 'https://react.dev · https://github.com/facebook/react',
    use: 'User interface library.',
    license: read('node_modules/react/LICENSE'),
  },
  {
    name: `Tailwind CSS ${version('tailwindcss')}`,
    by: 'Tailwind Labs, Inc.',
    url: 'https://tailwindcss.com',
    use: 'Stylesheet framework (its base styles are in the built CSS).',
    license: read('node_modules/tailwindcss/LICENSE'),
  },
]

const rule = '='.repeat(78)
const text = [
  'Skyrim Vampire Life: third-party notices',
  '',
  'This site includes the following third-party software. Each keeps its own licence, reproduced in full below.',
  '',
  ...entries.flatMap((e) => [rule, e.name, `By ${e.by}`, e.url, e.use, rule, '', e.license, '', '']),
].join('\n')

writeFileSync(new URL('../public/THIRD_PARTY_NOTICES.txt', import.meta.url), text)
console.log(`Wrote public/THIRD_PARTY_NOTICES.txt (${entries.length} entries)`)
