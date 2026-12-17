import { Navigate } from 'react-router'
import { networkPath } from '@/app/paths'
import { PageHeader } from '@/components/layout/page-header'
import { OrganizationsView } from '@/components/network/organizations-view'
import { networkSearch } from '@/domain/network'
import type { ScreenPageProps } from './screen-page'

/**
 * My Network (user decision, December 2026): the organizations you're linked with. Finding more
 * moved to Explore's Organizations tab. The filters live in the URL.
 */
export function NetworkPage({ accountType }: ScreenPageProps) {
  return (
    <>
      <PageHeader title="My Network" description="Keep up with the Providers and Community Partners you’re linked with." />
      <OrganizationsView mode="links" accountType={accountType} />
    </>
  )
}

/** The sitemap's All organizations, My Links and type screens open the matching page and filter. */
export function NetworkRedirect({ accountType, trail }: ScreenPageProps) {
  const path = trail.map((s) => s.path).join('/')
  if (path === 'my-network/links') return <Navigate to={networkPath(accountType)} replace />
  const kinds = path === 'my-network/all/providers' ? ['provider' as const] : path === 'my-network/all/community-partners' ? ['community-partner' as const] : []
  return <Navigate to={`/${accountType}/explore${networkSearch('all', { kinds }, 'organizations')}`} replace />
}
