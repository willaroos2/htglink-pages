import { useRef, useState } from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { COMPONENTS, type ComponentEntry } from './component-demos'
import { ClassNames, Code, DeviceFrame, OverlayFrame, SubHeading } from './parts'
import { appSources, usedIn } from './source'

const frameUrl = (id: string, open = false) => `style-guide.html?frame=${id}${open ? '&open' : ''}`

/** shadcn components in the codebase that no app screen uses, so they're left out. */
const UNUSED = Object.keys(appSources)
  .filter((p) => /^src\/components\/ui\/[\w-]+\.tsx$/.test(p))
  .map((p) => p.slice('src/components/ui/'.length, -4))
  .filter((file) => !COMPONENTS.some((c) => c.file === file) || !usedIn(file).length)

/** The component's demos: variants, states and, for overlays, an open preview. */
export function ComponentBody({ entry }: { entry: ComponentEntry }) {
  return (
    <div className="flex flex-col gap-8">
      <entry.Demo />
      {entry.Open && (
        <div className="flex flex-col gap-3">
          <SubHeading>Open</SubHeading>
          <OverlayFrame src={frameUrl(entry.id, true)} height={entry.openHeight} />
        </div>
      )}
    </div>
  )
}

function ComponentSection({ entry }: { entry: ComponentEntry }) {
  const [view, setView] = useState('web')
  const ref = useRef<HTMLDivElement>(null)
  const files = usedIn(entry.file)
  return (
    <section id={entry.id} className="flex scroll-mt-28 flex-col gap-6 border-t pt-16 first:border-t-0 first:pt-0">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-3xl flex-col gap-2">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">{entry.name}</h1>
          <p className="text-sm">{entry.usage}</p>
          <p className="text-xs text-muted-foreground">
            <Code>@/components/ui/{entry.file}</Code> · used in {files.length ? files.join(', ') : 'no app screens'}
          </p>
        </div>
        <Tabs value={view} onValueChange={setView}>
          <TabsList aria-label={`${entry.name} preview size`}>
            <TabsTrigger value="web">Web</TabsTrigger>
            <TabsTrigger value="mobile">Mobile (375)</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      {view === 'web' ? (
        <>
          <div ref={ref}>
            <ComponentBody entry={entry} />
          </div>
          <ClassNames target={ref} />
        </>
      ) : (
        <DeviceFrame src={frameUrl(entry.id)} />
      )}
    </section>
  )
}

export function ComponentsTab() {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <nav aria-label="Components" className="lg:col-span-3 xl:col-span-2">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm lg:sticky lg:top-32 lg:flex-col">
          {COMPONENTS.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="text-muted-foreground hover:text-foreground hover:underline">
                {c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex min-w-0 flex-col gap-16 lg:col-span-9 xl:col-span-10">
        <p className="max-w-3xl text-sm text-muted-foreground">
          The shadcn components the prototype uses, rendered from the real code. “Live” cells respond to the pointer and keyboard; the
          other state cells are frozen so you can compare them. Mobile renders the component in a 375px frame, where the app’s phone
          breakpoints apply.
          {UNUSED.length > 0 && (
            <>
              {' '}
              In the codebase but not used by any screen, so not shown: {UNUSED.map((f) => f).join(', ')}.
            </>
          )}
        </p>
        {COMPONENTS.map((c) => (
          <ComponentSection key={c.id} entry={c} />
        ))}
      </div>
    </div>
  )
}
