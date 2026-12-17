// Fails if app code uses hard-coded colors or arbitrary Tailwind values.
// shadcn's own files (src/components/ui/*.tsx and shadcn.css) and the theme (src/index.css) are exempt.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const EXEMPT = [/^src\/components\/ui\/[^/]+\.(tsx|css)$/, /^src\/index\.css$/]
const RULES = [
  { name: 'hex color', re: /#[0-9a-fA-F]{3,8}\b/ },
  { name: 'color function', re: /\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color-mix)\(/ },
  { name: 'arbitrary Tailwind value', re: /[\w-]-\[[^\]\s]+\]/ },
  { name: 'arbitrary Tailwind property', re: /(?:^|[\s"'`])\[[a-z-]+:[^\]\s]+\]/ },
  { name: 'Tailwind palette color', re: /\b(?:bg|text|border|ring|fill|stroke|from|to|via|outline|decoration|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white)\b/ },
  { name: 'inline style', re: /style=\{\{/ },
]

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    if (statSync(path).isDirectory()) yield* walk(path)
    else if (/\.(tsx?|css)$/.test(entry)) yield path
  }
}

const problems = []
for (const file of walk(join(ROOT, 'src'))) {
  const rel = relative(ROOT, file)
  if (EXEMPT.some((re) => re.test(rel))) continue
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (line.includes('lint-tokens-ignore')) return
      for (const rule of RULES) {
        if (rule.re.test(line)) problems.push(`${rel}:${i + 1}  ${rule.name}: ${line.trim()}`)
      }
    })
}

if (problems.length) {
  console.error(`lint:tokens found ${problems.length} problem(s). Use theme tokens instead:\n`)
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log('lint:tokens: no hard-coded colors or arbitrary values.')
