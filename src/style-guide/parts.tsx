import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { STYLES_CHANGED, type ForcedState } from './forced-states'

/** Re-renders when the stylesheet changes (hot reload in dev), so measured values stay live. */
export function useStylesVersion(): number {
  const [version, setVersion] = useState(0)
  useEffect(() => {
    const bump = () => setVersion((v) => v + 1)
    window.addEventListener(STYLES_CHANGED, bump)
    return () => window.removeEventListener(STYLES_CHANGED, bump)
  }, [])
  return version
}

/** Runs `measure` after layout, and again whenever the stylesheet changes. */
export function useMeasured<T>(measure: () => T, deps: unknown[] = []): T | undefined {
  const version = useStylesVersion()
  const [value, setValue] = useState<T>()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => setValue(measure()), [version, ...deps])
  return value
}

export function Section({ title, description, children, id }: { title: string; description?: ReactNode; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="flex min-w-0 scroll-mt-28 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-lg font-semibold">{title}</h2>
        {description && <p className="max-w-3xl text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  )
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-base font-semibold text-foreground">{children}</h2>
}

/** Inline code: class names, token names, file paths. */
export function Code({ children, className }: { children: ReactNode; className?: string }) {
  return <code className={cn('rounded-sm bg-muted px-1 py-0.5 font-mono text-xs break-words', className)}>{children}</code>
}

/**
 * A phone-sized device frame. It's an iframe, not a narrow box, so the app's
 * breakpoints (which respond to the window width) give the real phone layout.
 */
export function DeviceFrame({ src, width = 375, height }: { src: string; width?: number; height?: number }) {
  const ref = useRef<HTMLIFrameElement>(null)
  const [contentHeight, setContentHeight] = useState(height ?? 200)
  useEffect(() => {
    if (height) return
    const frame = ref.current
    if (!frame) return
    let observer: ResizeObserver | undefined
    const watch = () => {
      const doc = frame.contentDocument
      if (!doc?.body) return
      observer?.disconnect()
      observer = new ResizeObserver(() => setContentHeight(doc.documentElement.scrollHeight))
      observer.observe(doc.body)
    }
    frame.addEventListener('load', watch)
    watch()
    return () => {
      frame.removeEventListener('load', watch)
      observer?.disconnect()
    }
  }, [height, src])
  return (
    <div className="w-fit rounded-4xl border-8 border-foreground bg-background p-1 shadow-lg">
      <iframe ref={ref} src={src} width={width} height={height ?? contentHeight} title="Phone preview" className="block rounded-3xl" />
    </div>
  )
}

/** A full-width frame for overlays (dialogs, menus) so they open without covering the guide. */
export function OverlayFrame({ src, height = 360 }: { src: string; height?: number }) {
  return (
    <iframe src={src} height={height} title="Open preview" className="block w-full rounded-xl border border-dashed bg-background" />
  )
}

export type StateName = 'live' | 'default' | ForcedState | 'disabled' | 'error' | 'selected' | 'filled'

const STATE_LABELS: Record<StateName, string> = {
  live: 'Live (try it)',
  default: 'Default',
  hover: 'Hover',
  focus: 'Focus',
  pressed: 'Pressed',
  disabled: 'Disabled',
  error: 'Error',
  selected: 'Selected',
  filled: 'Filled',
}

export interface StateProps {
  disabled?: boolean
  invalid?: boolean
  selected?: boolean
  filled?: boolean
}

/**
 * Rows of a component in every state, side by side. Hover, focus and pressed
 * are forced with `data-force`; disabled and error use the real attributes.
 */
function StateCell({ state, children }: { state: StateName; children: ReactNode }) {
  return (
    <div
      data-force={state === 'hover' || state === 'focus' || state === 'pressed' ? state : undefined}
      className={cn('flex w-fit', state !== 'live' && state !== 'disabled' && 'pointer-events-none')}
      inert={state !== 'live' || undefined}
    >
      {children}
    </div>
  )
}

const stateProps = (s: StateName): StateProps => ({
  disabled: s === 'disabled',
  invalid: s === 'error',
  selected: s === 'selected',
  filled: s === 'filled' || s === 'error',
})

const headLabel = 'text-xs font-medium whitespace-nowrap text-muted-foreground'

/**
 * A component in every state, side by side. Hover, focus and pressed are forced
 * with `data-force`; disabled and error use the real attributes.
 * One row wraps onto new lines when it runs out of room; several rows form a
 * table with the state names along the top.
 */
export function StateGrid<R extends string>({
  rows,
  states,
  render,
}: {
  rows: readonly R[]
  states: StateName[]
  render: (row: R, props: StateProps) => ReactNode
}) {
  if (rows.length === 1) {
    return (
      <div className="flex flex-wrap gap-x-6 gap-y-5">
        {states.map((s) => (
          <div key={s} className="flex flex-col gap-2">
            <span className={headLabel}>{STATE_LABELS[s]}</span>
            <StateCell state={s}>{render(rows[0], stateProps(s))}</StateCell>
          </div>
        ))}
      </div>
    )
  }
  return (
    <VariantTable
      rows={rows}
      columns={states}
      columnLabel={(s) => STATE_LABELS[s]}
      render={(row, s) => <StateCell state={s}>{render(row, stateProps(s))}</StateCell>}
    />
  )
}

/**
 * Rows (variants) × columns (sizes or states), labels along the top and down
 * the side so every label lines up whatever the size of what's in the cell.
 */
export function VariantTable<R extends string, C extends string>({
  rows,
  columns,
  render,
  columnLabel = (c) => c,
  rowHeading = 'Variant',
}: {
  rows: readonly R[]
  columns: readonly C[]
  render: (row: R, column: C) => ReactNode
  columnLabel?: (column: C) => string
  rowHeading?: string
}) {
  const showRows = rows.length > 1
  return (
    <div className="overflow-x-auto">
      <table className="border-separate border-spacing-x-0 border-spacing-y-0 text-left">
        <thead>
          <tr>
            {showRows && <th className={cn(headLabel, 'pr-6 pb-3')}>{rowHeading}</th>}
            {columns.map((c) => (
              <th key={c} className={cn(headLabel, 'pr-6 pb-3 align-bottom')}>
                {columnLabel(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row}>
              {showRows && (
                <th className="py-3 pr-6 align-middle text-xs font-normal whitespace-nowrap">
                  <Code>{row}</Code>
                </th>
              )}
              {columns.map((c) => (
                <td key={c} className="py-3 pr-6 align-middle">
                  {render(row, c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** A labelled grid cell for the variant and size grids. */
export function Cell({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      {children}
      {label && <span className="text-xs text-muted-foreground">{label}</span>}
    </div>
  )
}

/**
 * Lists the class names the rendered component actually uses, read from the DOM
 * after it renders: one entry per `data-slot` and variant.
 */
export function ClassNames({ target }: { target: React.RefObject<HTMLElement | null> }) {
  const entries = useMeasured(() => {
    const seen = new Map<string, string>()
    target.current?.querySelectorAll<HTMLElement>('[data-slot]').forEach((el) => {
      const slot = el.dataset.slot!
      const variant = [el.dataset.variant, el.dataset.size].filter(Boolean).join(' · ')
      const key = variant ? `${slot} (${variant})` : slot
      if (!seen.has(key)) seen.set(key, typeof el.className === 'string' ? el.className : '')
    })
    return [...seen]
  })
  if (!entries?.length) return null
  return (
    <details className="rounded-lg border">
      <summary className="cursor-pointer px-3 py-2 text-sm font-medium">Class names used ({entries.length})</summary>
      <dl className="flex flex-col gap-3 border-t px-3 py-3">
        {entries.map(([slot, classes]) => (
          <div key={slot} className="flex flex-col gap-1">
            <dt>
              <Badge variant="outline" className="font-mono">
                {slot}
              </Badge>
            </dt>
            <dd className="font-mono text-xs break-words text-muted-foreground">{classes}</dd>
          </div>
        ))}
      </dl>
    </details>
  )
}
