import { Search } from 'lucide-react'
import { useState, type ComponentProps, type FocusEvent } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router'
import { explorePaths } from '@/app/paths'
import { FindPrompt } from '@/components/find/find-prompt'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { exploreSearch, readFilters } from '@/domain/explore'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

/**
 * The search field from the top navigation wireframe. For Community Partners,
 * submitting opens Explore's Browse tab with the search (keeping any other filters
 * when already on Explore). Providers have no Explore yet, so it does nothing for them.
 * While it has focus, a panel below offers Help me find a resource (user decision).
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
            {...props}
          />
        </InputGroup>
      </form>
      {open && accountType === 'community-partner' && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 rounded-xl border bg-popover p-2 text-popover-foreground shadow-md motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1">
          <FindPrompt
            onNavigate={() => {
              setOpen(false)
              onSearch?.()
            }}
          />
        </div>
      )}
    </div>
  )
}
