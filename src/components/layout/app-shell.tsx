import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import { isFocusedFlow } from '@/app/paths'
import { useRecordVisit } from '@/app/visit-history'
import { TopNav } from './top-nav'

/**
 * Responsive frame for every screen: the top navigation (except in the full-screen flows), then the page.
 * No sidebar and no bottom tab bar. Demo controls are in the Profile menu.
 */
export function AppShell() {
  useRecordVisit()
  useScrollToTop()
  // Full-screen flows (Help me find a resource, Give feedback) have no top navigation (user decision).
  const focused = isFocusedFlow(useLocation().pathname)
  return (
    <div className="flex min-h-svh flex-col">
      {!focused && <TopNav />}
      <main className="mx-auto flex w-full max-w-page flex-1 flex-col gap-6 px-4 pt-6 pb-10 md:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

/**
 * A new page opens at the top. Back and Forward (POP) are left to the browser, and changes
 * within a page (filters, answers) keep their place.
 */
function useScrollToTop() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const last = useRef(pathname)
  useLayoutEffect(() => {
    if (last.current === pathname) return
    last.current = pathname
    if (navigationType !== 'POP') window.scrollTo({ top: 0 })
  }, [pathname, navigationType])
}
