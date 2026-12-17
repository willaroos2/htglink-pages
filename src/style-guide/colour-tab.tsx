import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { contrastRatio, resolveToken, toHex, toRgba } from './color'
import { Code, Section, useMeasured } from './parts'
import { colorTokens, hasDarkTheme, stylesheetPath, utilityUsage } from './source'

const names = colorTokens.map((t) => t.name)
const has = (name: string) => names.includes(name)

/** The text colour that goes with a background token: `card` → `card-foreground`, `background` → `foreground`. */
const partnerOf = (n: string) => (n === 'background' ? 'foreground' : `${n}-foreground`)

/** Base tokens with their text partner, grouped in stylesheet order. */
const families = names
  .filter((n) => !n.endsWith('foreground'))
  .map((n) => ({ base: n, foreground: has(partnerOf(n)) ? partnerOf(n) : undefined }))

const GROUPS: { title: string; description: string; match: (name: string) => boolean }[] = [
  { title: 'Surfaces', description: 'Page, card and popover backgrounds, each with its text colour.', match: (n) => ['background', 'card', 'popover'].includes(n) },
  { title: 'Actions and emphasis', description: 'Buttons, badges, selected and muted areas.', match: (n) => ['primary', 'secondary', 'muted', 'accent', 'destructive'].includes(n) },
  { title: 'Lines and focus', description: 'Borders, input outlines and the focus ring.', match: (n) => ['border', 'input', 'ring'].includes(n) },
  { title: 'Charts', description: 'Defined by the theme. No charts in the prototype yet.', match: (n) => n.startsWith('chart-') },
]
const grouped = GROUPS.map((g) => ({ ...g, families: families.filter((f) => g.match(f.base)) }))
const ungrouped = families.filter((f) => !GROUPS.some((g) => g.match(f.base)))
if (ungrouped.length) grouped.push({ title: 'Other', description: 'Tokens not yet placed in a group.', match: () => false, families: ungrouped })

type Kind = 'text' | 'large text' | 'non-text'

/** Text/background pairings the app uses, plus every token with a `-foreground` partner. */
interface Pair {
  fg: string
  bg: string
  kind: Kind
  note: string
}

const PAIRINGS: Pair[] = (
  [
  ...families.filter((f) => f.foreground).map((f) => ({ fg: f.foreground!, bg: f.base, kind: 'text' as Kind, note: `Text on ${f.base}` })),
  { fg: 'muted-foreground', bg: 'background', kind: 'text', note: 'Secondary text on the page' },
  { fg: 'muted-foreground', bg: 'card', kind: 'text', note: 'Secondary text in cards' },
  { fg: 'foreground', bg: 'muted', kind: 'text', note: 'Text in muted panels' },
  { fg: 'destructive', bg: 'background', kind: 'text', note: 'Error messages' },
  { fg: 'primary', bg: 'background', kind: 'text', note: 'Links' },
  { fg: 'ring', bg: 'background', kind: 'non-text', note: 'Focus ring (needs 3:1)' },
  { fg: 'input', bg: 'background', kind: 'non-text', note: 'Input outline (needs 3:1 to identify a field)' },
    { fg: 'border', bg: 'background', kind: 'non-text', note: 'Decorative dividers (no minimum)' },
  ] satisfies Pair[]
).filter((p) => has(p.fg) && has(p.bg))

const usage = utilityUsage(/\b(?:bg|text|border|ring|fill|stroke|outline|decoration|from|to|via)-([a-z]+(?:-[a-z0-9]+)*)(?:\/\d+)?\b/g)
const uses = (token: string) => usage.get(token) ?? 0

function grade(ratio: number, kind: Kind): { label: string; pass: boolean } {
  if (kind === 'non-text') return ratio >= 3 ? { label: '3:1 pass', pass: true } : { label: 'Under 3:1', pass: false }
  if (ratio >= 7) return { label: 'AAA', pass: true }
  if (ratio >= 4.5) return { label: 'AA', pass: true }
  if (ratio >= 3) return { label: 'AA large only', pass: false }
  return { label: 'Fail', pass: false }
}

function useResolved() {
  return useMeasured(() => Object.fromEntries(names.map((n) => [n, toRgba(resolveToken(n))])))
}

export function ColourTab() {
  const rgba = useResolved()
  return (
    <div className="flex flex-col gap-12">
      <p className="max-w-3xl text-sm text-muted-foreground">
        Every colour token in <Code>{stylesheetPath}</Code>, read from the stylesheet the prototype loads. Values and contrast ratios are
        measured live in the browser, so a change to the theme shows here straight away. The theme has no separate primitive palette yet: each
        token holds its own value.
        {hasDarkTheme && ' The stylesheet also defines dark values; the prototype doesn’t use dark mode, so they aren’t shown.'}
      </p>

      {grouped
        .filter((g) => g.families.length)
        .map((g) => (
          <Section key={g.title} title={g.title} description={g.description}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {g.families.map((f) => (
                <TokenCard key={f.base} base={f.base} foreground={f.foreground} rgba={rgba} />
              ))}
            </div>
          </Section>
        ))}

      <Section
        title="Contrast"
        description="WCAG 2 contrast for each text and background pairing, measured from the live tokens. Body text needs 4.5:1 (AA); large text (18px, or 14px bold) and non-text parts like focus rings need 3:1."
      >
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Sample</th>
                <th className="px-3 py-2 font-medium">Foreground</th>
                <th className="px-3 py-2 font-medium">Background</th>
                <th className="px-3 py-2 font-medium">Used for</th>
                <th className="px-3 py-2 font-medium">Ratio</th>
                <th className="px-3 py-2 font-medium">Result</th>
              </tr>
            </thead>
            <tbody>
              {PAIRINGS.map((p) => {
                const ratio = rgba ? contrastRatio(rgba[p.fg], rgba[p.bg]) : undefined
                const result = ratio === undefined ? undefined : grade(ratio, p.kind)
                return (
                  <tr key={`${p.fg}/${p.bg}`} className="border-t">
                    <td className="px-3 py-2">
                      <Pairing fg={p.fg} bg={p.bg} kind={p.kind} />
                    </td>
                    <td className="px-3 py-2">
                      <Code>{p.fg}</Code>
                    </td>
                    <td className="px-3 py-2">
                      <Code>{p.bg}</Code>
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">{p.note}</td>
                    <td className="px-3 py-2 font-medium tabular-nums">{ratio?.toFixed(2)}:1</td>
                    <td className="px-3 py-2">
                      {result && (
                        <Badge variant={result.pass ? 'secondary' : 'destructive'} className="whitespace-nowrap">
                          {result.label}
                        </Badge>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  )
}

const swatchStyle = (token: string) => ({ background: `var(--${token})` })
const textStyle = (token: string) => ({ color: `var(--${token})` })

function Pairing({ fg, bg, kind }: { fg: string; bg: string; kind: Kind }) {
  return (
    <div className="flex h-10 w-24 items-center justify-center rounded-md ring-1 ring-foreground/10" style={swatchStyle(bg)}>
      {kind === 'non-text' ? (
        <span className="h-5 w-14 rounded-sm border-2 border-current" style={textStyle(fg)} />
      ) : (
        <span className="text-base font-medium" style={textStyle(fg)}>
          Aa text
        </span>
      )}
    </div>
  )
}

function TokenCard({ base, foreground, rgba }: { base: string; foreground?: string; rgba?: Record<string, ReturnType<typeof toRgba>> }) {
  const tokens = foreground ? [base, foreground] : [base]
  const ratio = rgba && foreground ? contrastRatio(rgba[foreground], rgba[base]) : undefined
  return (
    <Card className="gap-0 py-0">
      <div className="flex h-24 items-end justify-between border-b p-3" style={swatchStyle(base)}>
        {foreground && (
          <span className="text-sm font-medium" style={textStyle(foreground)}>
            Aa {ratio !== undefined && `${ratio.toFixed(1)}:1`}
          </span>
        )}
      </div>
      <CardContent className="flex flex-col gap-3 py-3">
        {tokens.map((t) => {
          const raw = colorTokens.find((c) => c.name === t)!.value
          return (
            <div key={t} className="flex items-start gap-2">
              <span className="mt-0.5 size-4 shrink-0 rounded-sm ring-1 ring-foreground/10" style={swatchStyle(t)} />
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-medium">--{t}</span>
                <span className="font-mono text-xs text-muted-foreground">{rgba ? toHex(rgba[t]) : '…'}</span>
                <span className="font-mono text-xs break-all text-muted-foreground">{raw}</span>
                <span className="text-xs text-muted-foreground">
                  Classes: <Code>bg-{t}</Code> <Code>text-{t}</Code> · used {uses(t)}×
                </span>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
