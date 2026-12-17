import { useParams } from 'react-router'
import { screenCrumbs } from '@/app/screen-crumbs'
import { paramSamples } from '@/app/screen-params'
import type { Screen } from '@/app/sitemap'
import type { ScreenLinkGroup } from '@/components/layout/screen-links'
import type { AccountType } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage, PlaceholderPage } from './placeholder-page'

export interface ScreenPageProps {
  accountType: AccountType
  /** The sitemap path to this screen: its section first, the screen itself last. */
  trail: Screen[]
}

/** Renders any sitemap screen as a placeholder, with real names from the seed data. */
export function ScreenPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore((s) => s.session)

  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />
  const { crumbs, url } = resolved

  const screen = trail[trail.length - 1]
  const children = screen.children ?? []
  const staticChildren = children.filter((c) => !c.param)
  const links: ScreenLinkGroup[] = []
  if (staticChildren.length) {
    links.push({
      heading: 'Go to',
      links: staticChildren.map((c) => ({ to: `${url}/${c.path}`, title: c.title, description: c.description })),
    })
  }
  for (const child of children.filter((c) => c.param)) {
    links.push({
      heading: `${child.title} (examples from the demo data)`,
      links: paramSamples(child.param!, data, session, params).map((o) => ({
        to: `${url}/${encodeURIComponent(o.value)}`,
        title: o.label,
      })),
      emptyText: 'There are no examples of this in the demo data.',
    })
  }

  return (
    <PlaceholderPage
      title={crumbs[crumbs.length - 1].label}
      screenName={screen.param ? screen.title : undefined}
      description={screen.description}
      unspecified={screen.unspecified}
      trail={crumbs}
      links={links}
    />
  )
}
