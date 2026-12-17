import { useEffect, useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ColourTab } from './colour-tab'
import { COMPONENTS } from './component-demos'
import { ComponentBody, ComponentsTab } from './components-tab'
import { LayoutTab } from './layout-tab'
import { ResourceCardsTab } from './resource-cards-tab'
import { TypographyTab } from './typography-tab'

const TABS = [
  { id: 'colour', label: 'Colour', Content: ColourTab },
  { id: 'typography', label: 'Typography', Content: TypographyTab },
  { id: 'layout', label: 'Spacing, radius, elevation', Content: LayoutTab },
  { id: 'components', label: 'Components', Content: ComponentsTab },
  { id: 'resource-cards', label: 'Resource cards', Content: ResourceCardsTab },
]

/** The tab named in the URL hash (#components, or #components/button to jump to one). */
function tabFromHash(): string {
  const [tab] = location.hash.slice(1).split('/')
  if (TABS.some((t) => t.id === tab)) return tab
  return COMPONENTS.some((c) => c.id === tab) ? 'components' : 'colour'
}

export function StyleGuide() {
  const [tab, setTab] = useState(tabFromHash)
  useEffect(() => {
    const onHash = () => setTab(tabFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const choose = (value: string) => {
    setTab(value)
    history.replaceState(null, '', `#${value}`)
    window.scrollTo({ top: 0 })
  }
  return (
    <Tabs value={tab} onValueChange={choose} className="min-h-screen gap-0">
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="mx-auto flex max-w-screen-2xl flex-col gap-3 px-4 pt-5 md:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-heading text-2xl font-semibold tracking-tight">The Link: style guide</h1>
            <a href="./" className="text-sm text-muted-foreground hover:text-foreground hover:underline">
              Open the prototype
            </a>
          </div>
          <TabsList variant="line" className="-mb-px flex-wrap justify-start gap-x-1 gap-y-2 pb-1 group-data-horizontal/tabs:h-auto">
            {TABS.map((t) => (
              <TabsTrigger key={t.id} value={t.id} className="flex-none">
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </header>
      {TABS.map((t) => (
        <TabsContent key={t.id} value={t.id} className="mx-auto w-full min-w-0 max-w-screen-2xl px-4 py-8 md:px-8">
          <t.Content />
        </TabsContent>
      ))}
    </Tabs>
  )
}

/** What a device frame or overlay preview loads: one component, nothing else. */
export function FrameView({ id, open }: { id: string; open: boolean }) {
  const entry = COMPONENTS.find((c) => c.id === id)
  if (!entry) return <p className="p-4 text-sm">Unknown component: {id}</p>
  if (open && entry.Open) return <entry.Open />
  return (
    <div className="p-4">
      <ComponentBody entry={entry} />
    </div>
  )
}
