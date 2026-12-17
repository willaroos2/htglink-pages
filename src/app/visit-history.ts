import { useEffect } from 'react'
import { useLocation, useMatches, useNavigationType } from 'react-router'
import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Crumb } from '@/components/layout/back-link'
import type { AccountType } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'
import { isFocusedFlow } from './paths'
import { screenCrumbs } from './screen-crumbs'
import type { Screen } from './sitemap'

/** Set on every screen route so the shell can name the page being visited. */
export interface ScreenHandle {
  accountType: AccountType
  trail: Screen[]
}

interface Visit extends Crumb {
  /** The history entry this one was opened from. */
  from?: string
}

interface VisitState {
  /** Pages visited in this tab, keyed by the router's history entry key. */
  visits: Record<string, Visit>
  /** The entry being shown. */
  current?: string
  record: (key: string, visit: Crumb, how: 'PUSH' | 'REPLACE' | 'POP') => void
}

/** Kept per tab (sessionStorage), like the browser history it mirrors, so a refresh keeps the back link. */
const useVisits = create<VisitState>()(
  persist(
    (set) => ({
      visits: {},
      record: (key, visit, how) =>
        set((s) => {
          const known = s.visits[key]
          // A new entry came from the page on screen; a replaced one inherits that page's origin;
          // going back or forward to an entry we know keeps its origin.
          const from =
            known && s.current === key
              ? known.from // the same page again (its name changed)
              : how === 'PUSH' ? s.current : how === 'REPLACE' && s.current ? s.visits[s.current]?.from : known?.from
          return { current: key, visits: { ...s.visits, [key]: { ...visit, from: from === key ? undefined : from } } }
        }),
    }),
    { name: 'htlink-visits', storage: createJSONStorage(() => sessionStorage) },
  ),
)

/** Records the current screen's name and URL against its history position. Call once, in the shell. */
export function useRecordVisit() {
  const location = useLocation()
  const matches = useMatches()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore((s) => s.session)
  const record = useVisits((s) => s.record)
  const how = useNavigationType()

  const match = matches.at(-1)
  const handle = match?.handle as ScreenHandle | undefined
  const to = location.pathname + location.search
  const resolved = handle ? screenCrumbs(handle.accountType, handle.trail, match!.params, data, session) : undefined
  const label = resolved && 'crumbs' in resolved ? resolved.crumbs.at(-1)?.label : undefined

  useEffect(() => {
    if (label) record(location.key, { label, to }, how)
  }, [location.key, label, to, how, record])
}

/**
 * The page the user came from in this tab, if the app knows it. Full-screen flows (Give
 * feedback, Help me find a resource) and earlier visits to this same page are skipped, so after
 * feedback the resource page leads back to where the partner was before (user decision).
 * `direct` says whether it is the browser's previous entry, so going back can be a real history step.
 */
export function usePreviousVisit(): (Crumb & { direct: boolean }) | undefined {
  const location = useLocation()
  return useVisits(
    useShallow((s) => {
      let from = s.visits[location.key]?.from
      let direct = true
      const seen = new Set<string>()
      while (from && !seen.has(from)) {
        seen.add(from)
        const visit = s.visits[from]
        if (!visit) return undefined
        const pathname = visit.to.split('?')[0]
        if (!isFocusedFlow(pathname) && visit.to !== location.pathname + location.search && pathname !== location.pathname) {
          return { label: visit.label, to: visit.to, direct }
        }
        direct = false
        from = visit.from
      }
      return undefined
    }),
  )
}

/**
 * The page the user came from before this screen: earlier entries on the same screen (steps of
 * a flow, kept in the URL search) are skipped. Help me find a resource's Exit uses it.
 */
export function useOriginVisit(): Crumb | undefined {
  const location = useLocation()
  return useVisits((s) => {
    let from = s.visits[location.key]?.from
    const seen = new Set<string>()
    while (from && !seen.has(from)) {
      seen.add(from)
      const visit = s.visits[from]
      if (!visit) return undefined
      if (visit.to.split('?')[0] !== location.pathname) return visit
      from = visit.from
    }
    return undefined
  })
}
