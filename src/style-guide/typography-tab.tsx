import { useRef } from 'react'
import { Badge } from '@/components/ui/badge'
import { Code, Section, useMeasured } from './parts'
import { fontTokens, utilityUsage } from './source'

const SAMPLE = 'Find, save and share community health resources'

/**
 * The type styles the prototype uses, with the class names as they appear in the code.
 * `phone` and `web` are written out in full so the stylesheet has both; they differ
 * only where the code uses a breakpoint prefix (`lg:text-3xl`, `md:text-sm`).
 */
const ROLES: { name: string; usage: string; code: string; phone: string; web?: string }[] = [
  {
    name: 'Page title',
    usage: 'The h1 on every screen (PageHeader, resource and profile pages).',
    code: 'font-heading text-2xl font-semibold tracking-tight lg:text-3xl',
    phone: 'font-heading text-2xl font-semibold tracking-tight',
    web: 'font-heading text-3xl font-semibold tracking-tight',
  },
  {
    name: 'Page section title',
    usage: 'Headings that divide a long page into sections, below a rule (My Resources).',
    code: 'font-heading text-2xl font-semibold tracking-tight',
    phone: 'font-heading text-2xl font-semibold tracking-tight',
  },
  {
    name: 'Panel title',
    usage: 'The name of what is selected in a section, above its card: a list, a review view, a status.',
    code: 'font-heading text-xl font-semibold tracking-tight',
    phone: 'font-heading text-xl font-semibold tracking-tight',
  },
  { name: 'Section title', usage: 'Card and section headings (h2).', code: 'font-heading text-lg font-semibold', phone: 'font-heading text-lg font-semibold' },
  { name: 'Card title', usage: 'shadcn CardTitle default: resource card names.', code: 'font-heading text-base leading-snug font-medium', phone: 'font-heading text-base leading-snug font-medium' },
  { name: 'Body', usage: 'Default text inside cards, lists and menus.', code: 'text-sm', phone: 'text-sm' },
  { name: 'Lead text', usage: 'A resource’s description and quoted feedback on its page.', code: 'text-base leading-relaxed', phone: 'text-base leading-relaxed' },
  { name: 'Long-form body', usage: 'Descriptions and paragraphs of feedback.', code: 'text-sm leading-relaxed', phone: 'text-sm leading-relaxed' },
  { name: 'Emphasis', usage: 'Names and labels in lists; buttons and nav links.', code: 'text-sm font-medium', phone: 'text-sm font-medium' },
  { name: 'Secondary text', usage: 'Supporting details, counts, empty-state copy.', code: 'text-sm text-muted-foreground', phone: 'text-sm text-muted-foreground' },
  { name: 'Caption', usage: 'Dates, meta lines, helper text.', code: 'text-xs text-muted-foreground', phone: 'text-xs text-muted-foreground' },
  { name: 'Field label', usage: 'Labels above values in detail lists.', code: 'text-xs font-medium text-muted-foreground', phone: 'text-xs font-medium text-muted-foreground' },
  { name: 'Badge', usage: 'Categories, tags and status chips.', code: 'text-xs font-medium', phone: 'text-xs font-medium' },
  {
    name: 'Form input',
    usage: 'Text typed into inputs and the search field. 16px on phones stops iOS zooming in.',
    code: 'text-base md:text-sm',
    phone: 'text-base',
    web: 'text-sm',
  },
]

const SIZES = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'] as const
const sizeUsage = utilityUsage(/\btext-(xs|sm|base|lg|xl|[2-9]xl)\b/g)
const weightUsage = utilityUsage(/\bfont-(thin|light|normal|medium|semibold|bold|extrabold)\b/g)
const WEIGHT_CLASS: Record<string, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
}
const SIZE_CLASS: Record<(typeof SIZES)[number], string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
  '5xl': 'text-5xl',
}

const px = (value: string) => `${Math.round(parseFloat(value) * 100) / 100}px`

interface Metrics {
  family: string
  size: string
  weight: string
  lineHeight: string
  tracking: string
}

function useMetrics(ref: React.RefObject<HTMLElement | null>): Metrics | undefined {
  return useMeasured(() => {
    if (!ref.current) return undefined
    const s = getComputedStyle(ref.current)
    return {
      family: s.fontFamily.split(',')[0].replace(/['"]/g, ''),
      size: px(s.fontSize),
      weight: s.fontWeight,
      lineHeight: s.lineHeight === 'normal' ? 'normal' : px(s.lineHeight),
      tracking: s.letterSpacing === 'normal' ? '0' : s.letterSpacing,
    }
  })
}

function MetricsLine({ m }: { m?: Metrics }) {
  if (!m) return null
  return (
    <span className="font-mono text-xs text-muted-foreground">
      {m.size} / {m.lineHeight} · weight {m.weight} · tracking {m.tracking} · {m.family}
    </span>
  )
}

function Specimen({ className, label }: { className: string; label?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const m = useMetrics(ref)
  return (
    <div className="flex min-w-0 flex-col gap-1">
      {label && <Badge variant="outline">{label}</Badge>}
      <p ref={ref} className={className}>
        {SAMPLE}
      </p>
      <MetricsLine m={m} />
    </div>
  )
}

export function TypographyTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Typefaces" description="Font tokens from the @theme block of the stylesheet.">
        <div className="flex flex-col gap-2">
          {fontTokens.map((f) => (
            <p key={f.name} className="text-sm">
              <Code>--{f.name}</Code> <span className="text-muted-foreground">{f.value}</span>
            </p>
          ))}
          <p className="font-heading text-3xl font-semibold tracking-tight">Poppins and Inter Aa Bb Cc 0123456789</p>
        </div>
      </Section>

      <Section
        title="Type styles"
        description="Each style as the prototype uses it, at its real size, weight and line height. Where phone and web differ, both are shown: phone is below 768px for inputs (md) and below 1024px for page titles (lg)."
      >
        <div className="flex flex-col divide-y rounded-xl border">
          {ROLES.map((r) => (
            <div key={r.name} className="grid gap-4 p-4 lg:grid-cols-12">
              <div className="flex flex-col gap-1 lg:col-span-4">
                <span className="text-sm font-medium">{r.name}</span>
                <span className="text-sm text-muted-foreground">{r.usage}</span>
                <Code className="w-fit">{r.code}</Code>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {r.web ? (
                  <>
                    <Specimen className={r.phone} label="Phone" />
                    <Specimen className={r.web} label="Web" />
                  </>
                ) : (
                  <div className="sm:col-span-2">
                    <Specimen className={r.phone} label="Phone and web" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Size scale" description="Tailwind's text sizes. The count is how often each appears in the app's class names.">
        <div className="flex flex-col gap-4">
          {SIZES.filter((s) => sizeUsage.has(s)).map((s) => (
            <div key={s} className="grid items-baseline gap-2 sm:grid-cols-12">
              <div className="flex gap-2 sm:col-span-3">
                <Code>text-{s}</Code>
                <span className="text-xs text-muted-foreground">used {sizeUsage.get(s)}×</span>
              </div>
              <div className="sm:col-span-9">
                <Specimen className={SIZE_CLASS[s]} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Weights" description="Font weights used in the app.">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium text-muted-foreground">Weight · class · uses</p>
          {Object.keys(WEIGHT_CLASS)
            .filter((w) => weightUsage.has(w))
            .map((w) => (
              <div key={w} className="flex flex-wrap items-baseline gap-3">
                <span className={`${WEIGHT_CLASS[w]} text-lg`}>The Link</span>
                <Code>{WEIGHT_CLASS[w]}</Code>
                <span className="text-xs text-muted-foreground">used {weightUsage.get(w)}×</span>
              </div>
            ))}
        </div>
      </Section>
    </div>
  )
}
