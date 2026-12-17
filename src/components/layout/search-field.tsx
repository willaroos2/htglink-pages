import { Clock, Search } from 'lucide-react'
import { useState, type ComponentProps, type FocusEvent } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { explorePaths } from '@/app/paths'
import { FindPrompt } from '@/components/find/find-prompt'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { describeFilters, exploreSearch, readFilters } from '@/domain/explore'
import { recentSearchesFor } from '@/domain/selectors'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

/**
 * The search field from the top navigation wireframe. For Community Partners,
 * submitting opens Resources with the search (keeping any other filters when already
 * there). Providers have no Explore yet, so it does nothing for them.
 * While it has focus, a white panel below lists recent text searches and offers Help me find a
 * resource (user decision). The panel uses the light theme inside the dark header, and
 * the browser's own autocomplete is off so it doesn't cover the panel.
 */
export function SearchField({
  className,
  onSearch,
  ...props
}: ComponentProps<typeof InputGroupInput> & { onSearch?: () => void }) {
  const accountType = useDemoStore((s) => s.session.accountType)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  // Searching on Resources keeps its filters; anywhere else it starts afresh.
  const onResources = pathname === explorePaths.resources
  const current = onResources ? readFilters(params) : undefined
  const [open, setOpen] = useState(false)
  // Only searches with words in them: the panel is for repeating what was typed here (user decision).
  const recent = useDemoStore(
    useShallow((s) => recentSearchesFor(s.data, s.session.communityPartnerId).filter((r) => readFilters(new URLSearchParams(r.search)).query)),
  )
  const close = () => {
    setOpen(false)
    onSearch?.()
  }
  // The panel stays while focus is anywhere in the field or the panel.
  const leave = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }

  return (
    <div
      className={cn('relative w-full', className)}
      onFocus={() => setOpen(true)}
      onBlur={leave}
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          if (accountType !== 'community-partner') return
          const query = String(new FormData(event.currentTarget).get('q') ?? '').trim()
          navigate({
            pathname: explorePaths.resources,
            search: exploreSearch('browse', { ...current, query }),
          })
          onSearch?.()
        }}
      >
        <InputGroup>
          <InputGroupAddon>
            <Search aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            key={current?.query ?? ''}
            name="q"
            type="search"
            placeholder={accountType === 'community-partner' ? 'Search resources' : 'Search'}
            aria-label="Search resources"
            defaultValue={current?.query ?? ''}
            autoComplete="off"
            {...props}
          />
        </InputGroup>
      </form>
      {open && accountType === 'community-partner' && (
        <div className="light absolute inset-x-0 top-full z-30 mt-2 rounded-xl border bg-popover p-2 text-popover-foreground shadow-md motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1">
          {recent.length > 0 && (
            <div className="mb-2 flex flex-col">
              <p id="search-recent" className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                Recent searches
              </p>
              <ul aria-labelledby="search-recent" className="flex flex-col">
                {recent.map((r) => {
                  const f = readFilters(new URLSearchParams(r.search))
                  return (
                    <li key={r.id}>
                      <Link
                        to={{ pathname: explorePaths.resources, search: `?${r.search}` }}
                        title={describeFilters(f)}
                        onClick={close}
                        className="flex items-center gap-2 rounded-md px-2 py-2 text-sm outline-none hover:bg-muted focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <Clock aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                        <span className="truncate">{f.query}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
          <FindPrompt onNavigate={close} />
        </div>
      )}
    </div>
  )
}
