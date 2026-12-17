import { useEffect, type ComponentType } from 'react'
import { createHashRouter, Navigate, Outlet, useLocation, type RouteObject } from 'react-router'
import { AppShell } from '@/components/layout/app-shell'
import type { AccountType } from '@/domain/types'
import { ExplorePage } from '@/pages/explore-page'
import { ResourcesPage } from '@/pages/resources-page'
import { FeedbackPage } from '@/pages/feedback-page'
import { FindPage } from '@/pages/find-page'
import { HomePage } from '@/pages/home-page'
import { OrganizationPage, OwnProfilePage } from '@/pages/organization-page'
import { ListPage } from '@/pages/list-page'
import { MyResourcesPage, MyResourcesRedirect, ReviewsRedirect, StatusPage } from '@/pages/my-resources-page'
import { NetworkPage, NetworkRedirect } from '@/pages/network-page'
import { OrgResourcesPage } from '@/pages/org-resources-page'
import { OwnProviderProfilePage, ProviderOrganizationPage } from '@/pages/provider-profile-page'
import { ResourcePage } from '@/pages/resource-page'
import { ScreenPage, type ScreenPageProps } from '@/pages/screen-page'
import { useDemoStore } from '@/store/demo-store'
import { homePath } from './navigation'
import { SITEMAP, type Screen } from './sitemap'
import type { ScreenHandle } from './visit-history'

/** My Network moved from /{accountType}/organizations to /{accountType}/my-network. */
function OldNetworkRedirect() {
  const { pathname, search } = useLocation()
  return <Navigate to={pathname.replace('/organizations', '/my-network') + search} replace />
}

/** Redirects to the current account's home. */
function HomeRedirect() {
  const accountType = useDemoStore((s) => s.session.accountType)
  return <Navigate to={homePath(accountType)} replace />
}

/**
 * The URL decides the account type, so shared or refreshed links open as the
 * right account.
 */
function AccountRoute({ accountType }: { accountType: AccountType }) {
  const current = useDemoStore((s) => s.session.accountType)
  const switchAccount = useDemoStore((s) => s.switchAccount)

  useEffect(() => {
    if (accountType !== current) switchAccount(accountType)
  }, [accountType, current, switchAccount])

  if (accountType !== current) return null
  return <Outlet />
}

const forBothAccounts = (path: string, page: ComponentType<ScreenPageProps>) =>
  Object.fromEntries((Object.keys(SITEMAP) as AccountType[]).map((type) => [`${type}/${path}`, page]))

/**
 * Screens that have been built, keyed by account type and sitemap path.
 * Every other screen renders as a placeholder (ScreenPage).
 */
const BUILT_SCREENS: Partial<Record<string, ComponentType<ScreenPageProps>>> = {
  'community-partner/home': HomePage,
  'community-partner/explore': ExplorePage,
  'community-partner/explore/find': FindPage,
  'community-partner/resources': ResourcesPage,
  'community-partner/explore/:resourceId': ResourcePage,
  'community-partner/explore/:resourceId/give-feedback': FeedbackPage,
  'community-partner/my-resources': MyResourcesPage,
  'community-partner/my-resources/lists': MyResourcesRedirect,
  'community-partner/my-resources/lists/:listId': ListPage,
  'community-partner/my-resources/status': MyResourcesRedirect,
  'community-partner/my-resources/status/:status': StatusPage,
  'community-partner/my-resources/pending-feedback': ReviewsRedirect,
  'community-partner/my-resources/pending-feedback/:resourceId': FeedbackPage,
  'community-partner/profile': OwnProfilePage,
  'provider/profile': OwnProviderProfilePage,
  ...forBothAccounts('my-network', NetworkPage),
  ...forBothAccounts('my-network/all', NetworkRedirect),
  ...forBothAccounts('my-network/all/providers', NetworkRedirect),
  ...forBothAccounts('my-network/all/community-partners', NetworkRedirect),
  ...forBothAccounts('my-network/links', NetworkRedirect),
  ...forBothAccounts('my-network/all/providers/:organizationId', ProviderOrganizationPage),
  ...forBothAccounts('my-network/all/community-partners/:organizationId', OrganizationPage),
  ...forBothAccounts('my-network/all/community-partners/:organizationId/status/:status', OrgResourcesPage),
  ...forBothAccounts('my-network/all/community-partners/:organizationId/lists/:listId', OrgResourcesPage),
}

/** One route per sitemap screen, nested as in the sitemap. */
function screenRoutes(accountType: AccountType, screens: Screen[], trail: Screen[] = []): RouteObject[] {
  return screens.map((screen) => {
    const path = [...trail, screen]
    const Page = BUILT_SCREENS[[accountType, ...path.map((s) => s.path)].join('/')] ?? ScreenPage
    return {
      path: screen.path,
      children: [
        { index: true, element: <Page accountType={accountType} trail={path} />, handle: { accountType, trail: path } satisfies ScreenHandle },
        ...screenRoutes(accountType, screen.children ?? [], path),
      ],
    }
  })
}

const accountRoutes = (Object.keys(SITEMAP) as AccountType[]).map(
  (accountType): RouteObject => ({
    path: accountType,
    element: <AccountRoute accountType={accountType} />,
    children: [
      { index: true, element: <Navigate to="home" replace /> },
      ...screenRoutes(accountType, SITEMAP[accountType]),
      // My Network was at /organizations: old links still open it.
      { path: 'organizations/*', element: <OldNetworkRedirect /> },
      { path: '*', element: <Navigate to={homePath(accountType)} replace /> },
    ],
  }),
)

export const routes: RouteObject[] = [
  {
    element: <AppShell />,
    children: [
      { index: true, element: <HomeRedirect /> },
      ...accountRoutes,
      { path: '*', element: <HomeRedirect /> },
    ],
  },
]

// Hash routing: GitHub Pages serves only index.html, so refreshes must not hit the server.
export const router = createHashRouter(routes)
