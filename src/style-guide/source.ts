// Reads the prototype's own source so the style guide can't drift from it:
// tokens from src/index.css, variant names from the shadcn component files,
// and usage counts from the app code.
import indexCss from '@/index.css?raw'

const sources = import.meta.glob<string>('/src/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true })

/** App source files (everything except the style guide itself), keyed by path from the repo root. */
export const appSources: Record<string, string> = Object.fromEntries(
  Object.entries(sources)
    .filter(([path]) => !path.startsWith('/src/style-guide/'))
    .map(([path, text]) => [path.slice(1), text]),
)

export const stylesheetPath = 'src/index.css'

/** The text inside the first `selector { ... }` block, braces balanced. */
function block(css: string, selector: string): string {
  const start = css.indexOf(`${selector} {`)
  if (start < 0) return ''
  const open = css.indexOf('{', start)
  let depth = 0
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++
    else if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i)
  }
  return ''
}

export interface CssVariable {
  name: string
  value: string
}

function variables(text: string): CssVariable[] {
  return [...text.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => ({ name: m[1], value: m[2].trim() }))
}

const rootVariables = variables(block(indexCss, ':root'))
const themeVariables = variables(block(indexCss, '@theme inline'))

/** Every colour token in `:root`, in the order the stylesheet lists them. */
export const colorTokens = rootVariables.filter((v) => /^(oklch|oklab|lab|lch|rgb|hsl|#)/.test(v.value))

/** The dark theme exists in the stylesheet, but the prototype doesn't switch to it. */
export const hasDarkTheme = indexCss.includes('.dark {')

/** Radius tokens from `@theme`, plus the base `--radius` they're calculated from. */
export const radiusTokens: CssVariable[] = [
  ...rootVariables.filter((v) => v.name === 'radius'),
  ...themeVariables.filter((v) => v.name.startsWith('radius-')),
]

export const fontTokens = themeVariables.filter((v) => v.name.startsWith('font-'))

/** The keys of one `variants: { group: { ... } }` object in a cva() call. */
export function variantKeys(source: string, group: string, from = 0): string[] {
  const variantsAt = source.indexOf('variants: {', from)
  if (variantsAt < 0) return []
  const groupAt = source.slice(variantsAt).search(new RegExp(`\\b${group}:\\s*\\{`))
  if (groupAt < 0) return []
  return objectKeys(source, source.indexOf('{', variantsAt + groupAt))
}

/** Top-level keys of the object literal that opens at `open`. Skips over strings. */
function objectKeys(src: string, open: number): string[] {
  const keys: string[] = []
  let depth = 0
  for (let i = open; i < src.length; i++) {
    const c = src[i]
    if (c === '"' || c === "'" || c === '`') {
      let end = i + 1
      while (end < src.length && (src[end] !== c || src[end - 1] === '\\')) end++
      if (depth === 1 && /^\s*:/.test(src.slice(end + 1, end + 4))) keys.push(src.slice(i + 1, end))
      i = end
      continue
    }
    if (c === '{') depth++
    else if (c === '}' && --depth === 0) break
    else if (depth === 1 && /[A-Za-z_$]/.test(c) && /[{,\s]/.test(src[i - 1])) {
      const m = /^([\w$]+)\s*:/.exec(src.slice(i, i + 40))
      if (m) {
        keys.push(m[1])
        i += m[1].length - 1
      }
    }
  }
  return keys
}

/** The source of a shadcn component in src/components/ui. */
export function uiSource(file: string): string {
  return appSources[`src/components/ui/${file}.tsx`] ?? ''
}

/** App files (outside components/ui) that import a shadcn component. */
export function usedIn(file: string): string[] {
  return Object.entries(appSources)
    .filter(([path, text]) => !path.startsWith('src/components/ui/') && text.includes(`@/components/ui/${file}'`))
    .map(([path]) => path.replace(/^src\//, ''))
    .sort()
}

/**
 * How often each value of a Tailwind utility appears in the app's class names,
 * including responsive and state variants (`lg:text-3xl` counts as `3xl`).
 */
export function utilityUsage(pattern: RegExp): Map<string, number> {
  const counts = new Map<string, number>()
  for (const text of Object.values(appSources)) {
    for (const m of text.matchAll(pattern)) {
      const key = m[1] ?? ''
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
  }
  return counts
}
