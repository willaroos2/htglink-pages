import type { Crumb } from '@/components/layout/back-link'
import type { AccountType, DemoData } from '@/domain/types'
import type { Session } from '@/store/demo-store'
import { paramLabel } from './screen-params'
import type { Screen } from './sitemap'

/**
 * The trail to a sitemap screen (the back link uses its parent), with parameters resolved to record names.
 * Returns `notFound` with the last good crumb if a parameter names a record that doesn't exist.
 */
export function screenCrumbs(
  accountType: AccountType,
  trail: Screen[],
  params: Record<string, string | undefined>,
  data: DemoData,
  session: Session,
): { crumbs: Crumb[]; url: string } | { notFound: Crumb } {
  const crumbs: Crumb[] = []
  let url = `/${accountType}`
  for (const screen of trail) {
    let label = screen.title
    if (screen.param) {
      const value = params[screen.path.slice(1)] ?? ''
      const found = paramLabel(screen.param, value, data, session, params)
      if (!found) return { notFound: crumbs.at(-1) ?? { label: 'Home', to: `/${accountType}/home` } }
      label = found
      url += `/${encodeURIComponent(value)}`
    } else {
      url += `/${screen.path}`
    }
    crumbs.push({ label, to: url })
  }
  return { crumbs, url }
}
