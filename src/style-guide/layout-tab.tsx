import { useRef } from 'react'
import { Code, Section, useMeasured } from './parts'
import { appSources, radiusTokens, utilityUsage } from './source'

const spacingUsage = utilityUsage(/(?<![\w-])-?(?:gap(?:-[xy])?|space-[xy]|[pm][xytblrse]?|inset(?:-[xy])?|top|left|right|bottom)-(\d+(?:\.5)?)\b/g) // lint-tokens-ignore: a regex, not a class
const spacingSteps = [...spacingUsage.keys()].map(Number).sort((a, b) => a - b)

const roundedUsage = utilityUsage(/\brounded(?:-[tblrse]{1,2})?-(none|xs|sm|md|lg|xl|2xl|3xl|4xl|full)\b/g)
const plainRounded = Object.values(appSources).reduce((n, t) => n + (t.match(/\brounded\b(?!-)/g)?.length ?? 0), 0)

const shadowUsage = utilityUsage(/\bshadow(-(?:2xs|xs|sm|md|lg|xl|2xl))?\b(?![-/])/g)
/** Written out in full so the stylesheet has each one; shown when the app uses it. */
const SHADOW_CLASSES = ['shadow-xs', 'shadow-sm', 'shadow', 'shadow-md', 'shadow-lg', 'shadow-xl']
const shadowUses = (cls: string) => shadowUsage.get(cls.replace('shadow', '')) ?? 0
const SHADOWS = SHADOW_CLASSES.filter((c) => shadowUses(c) > 0)

/** A computed box-shadow without its empty (transparent, zero) layers. */
const visibleLayers = (shadow: string) =>
  shadow === 'none'
    ? 'none'
    : shadow
        .split(/,(?![^(]*\))/)
        .map((l) => l.trim())
        .filter((l) => !/^rgba\(0, 0, 0, 0\)|0px 0px 0px 0px$/.test(l))
        .join(', ') || 'none'

const BREAKPOINTS = [
  { prefix: 'sm', min: 640, note: 'Large phones: two-column grids start' },
  { prefix: 'md', min: 768, note: 'Tablet: the top bar shows search; profile pages go to two columns' },
  { prefix: 'lg', min: 1024, note: 'Desktop: full navigation, three-column profile pages' },
  { prefix: 'xl', min: 1280, note: 'Wide desktop' },
]
const breakpointUsage = utilityUsage(/\b(sm|md|lg|xl|2xl):/g)

const barWidth = (step: number) => ({ width: `calc(var(--spacing) * ${step})` })
const cornerRadius = (radius: string) => ({ borderRadius: radius })

const px = (v: string) => `${Math.round(parseFloat(v) * 100) / 100}px`

export function LayoutTab() {
  const base = useMeasured(() => getComputedStyle(document.documentElement).getPropertyValue('--spacing').trim())
  const basePx = useMeasured(() => {
    const probe = document.createElement('div')
    probe.style.width = 'var(--spacing)'
    document.body.appendChild(probe)
    const w = getComputedStyle(probe).width
    probe.remove()
    return parseFloat(w)
  })
  return (
    <div className="flex flex-col gap-12">
      <Section
        title="Spacing"
        description={
          <>
            Tailwind spacing: every step is a multiple of <Code>--spacing</Code> ({base || '…'}
            {basePx ? ` = ${basePx}px` : ''}), so <Code>gap-4</Code> is 4 × {basePx ?? '…'}px. These are the steps the app uses in
            padding, margins and gaps, with how often each appears.
          </>
        }
      >
        <div className="flex flex-col gap-2">
          {spacingSteps.map((step) => (
            <div key={step} className="grid grid-cols-12 items-center gap-3">
              <span className="col-span-3 flex gap-2 sm:col-span-2">
                <Code>{step}</Code>
              </span>
              <span className="col-span-2 font-mono text-xs text-muted-foreground sm:col-span-1">{basePx ? `${step * basePx}px` : ''}</span>
              <div className="col-span-5 sm:col-span-7">
                <div className="h-3 rounded-sm bg-primary" style={barWidth(step)} />
              </div>
              <span className="col-span-2 text-right text-xs text-muted-foreground">used {spacingUsage.get(String(step))}×</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Breakpoints" description="Where the layout changes. The app is built phone-first: unprefixed classes apply to phones, prefixed ones from that width up.">
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">Prefix</th>
                <th className="px-3 py-2 font-medium">From</th>
                <th className="px-3 py-2 font-medium">In the prototype</th>
                <th className="px-3 py-2 font-medium">Uses</th>
              </tr>
            </thead>
            <tbody>
              {BREAKPOINTS.map((b) => (
                <tr key={b.prefix} className="border-t">
                  <td className="px-3 py-2">
                    <Code>{b.prefix}:</Code>
                  </td>
                  <td className="px-3 py-2 tabular-nums">{b.min}px</td>
                  <td className="px-3 py-2 text-muted-foreground">{b.note}</td>
                  <td className="px-3 py-2 tabular-nums">{breakpointUsage.get(b.prefix) ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        title="Radius"
        description={
          <>
            Radius tokens from the stylesheet. All are calculated from <Code>--radius</Code>, so changing that one value rounds everything
            in step. Plain <Code>rounded</Code> is used {plainRounded}×.
          </>
        }
      >
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {radiusTokens.map((t) => (
            <RadiusSample key={t.name} name={t.name} expression={t.value} />
          ))}
          {roundedUsage.has('full') && <RadiusSample name="full" expression="9999px" />}
        </div>
      </Section>

      <Section
        title="Elevation"
        description="The prototype is mostly flat. Cards use a 1px ring instead of a shadow; shadows are kept for things that float above the page: menus, popovers, dialogs and sheets."
      >
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          <ElevationSample className="shadow-tile" label="shadow-tile" note="Cards (Card): white tiles on the light page background" />
          {SHADOWS.map((s) => (
            <ElevationSample key={s} className={s} label={s} note={`used ${shadowUses(s)}×`} />
          ))}
        </div>
      </Section>
    </div>
  )
}

function RadiusSample({ name, expression }: { name: string; expression: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const value = useMeasured(() => (ref.current ? px(getComputedStyle(ref.current).borderTopLeftRadius) : undefined))
  const usage = name.startsWith('radius-') ? roundedUsage.get(name.slice(7)) : undefined
  // Tailwind inlines the @theme radius tokens instead of emitting them as variables,
  // so draw each one from its own formula in the stylesheet.
  const radius = name === 'full' ? '9999px' : expression
  return (
    <div className="flex flex-col gap-2">
      <div ref={ref} className="aspect-square w-full border-2 border-primary bg-muted" style={cornerRadius(radius)} />
      <span className="text-sm font-medium">{name === 'full' ? 'rounded-full' : `--${name}`}</span>
      <span className="font-mono text-xs text-muted-foreground">{value}</span>
      <span className="font-mono text-xs break-words text-muted-foreground">{expression}</span>
      {name.startsWith('radius-') && (
        <span className="text-xs text-muted-foreground">
          <Code>rounded-{name.slice(7)}</Code> · used {usage ?? 0}×
        </span>
      )}
    </div>
  )
}

function ElevationSample({ className, label, note }: { className: string; label: string; note: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const value = useMeasured(() => (ref.current ? visibleLayers(getComputedStyle(ref.current).boxShadow) : undefined))
  return (
    <div className="flex flex-col gap-2">
      <div ref={ref} className={`h-24 rounded-xl bg-card ${className}`} />
      <Code className="w-fit">{label}</Code>
      <span className="text-xs text-muted-foreground">{note}</span>
      <span className="font-mono text-xs break-words text-muted-foreground">{value}</span>
    </div>
  )
}
