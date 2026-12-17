import { ChevronDown, RotateCcw, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { ACCOUNT_TYPE_LABELS, homePath } from '@/app/navigation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { navigationMenuTriggerStyle } from '@/components/ui/navigation-menu'
import type { AccountType } from '@/domain/types'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { OrgAvatar } from './org-avatar'

interface ProfileMenuProps {
  /** Where the profile screen is. */
  profilePath: string
  /** True when the current screen is inside Profile; underlines the desktop trigger. */
  active?: boolean
  /** `text` is the desktop "Profile" link; `avatar` is the phone and tablet button. */
  variant?: 'text' | 'avatar'
}

/**
 * The Profile item in the top navigation, as a dropdown.
 * It links to the profile and holds the demo controls: view the app as a
 * Community Partner or a Provider, and restart the demo.
 */
export function ProfileMenu({ profilePath, active = false, variant = 'text' }: ProfileMenuProps) {
  const navigate = useNavigate()
  const accountType = useDemoStore((s) => s.session.accountType)
  const switchAccount = useDemoStore((s) => s.switchAccount)
  const restartDemo = useDemoStore((s) => s.restartDemo)
  const accounts = useDemoStore(
    useShallow((s) => ({
      'community-partner': s.data.communityPartners.find((o) => o.id === s.session.communityPartnerId),
      provider: s.data.providers.find((o) => o.id === s.session.providerId),
    })),
  )
  const current = accounts[accountType]

  const viewAs = (value: string) => {
    const type = value as AccountType
    if (type === accountType) return
    switchAccount(type)
    navigate(homePath(type))
  }

  /** Restores the seed data straight away, with no confirmation or message, and goes home. */
  const restart = () => {
    restartDemo()
    navigate(homePath(useDemoStore.getState().session.accountType))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {variant === 'text' ? (
          <button
            type="button"
            data-active={active || undefined}
            className={cn(
              navigationMenuTriggerStyle(),
              'gap-1 px-3 decoration-2 underline-offset-8 data-active:font-semibold data-active:underline',
            )}
          >
            Profile
            <ChevronDown className="size-3 text-muted-foreground" aria-hidden />
          </button>
        ) : (
          <Button variant="ghost" size="icon" aria-label="Profile">
            <OrgAvatar name={current?.name ?? ''} logoUrl={current?.logo_url} className="size-7" />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="flex items-center gap-2 font-normal">
          <OrgAvatar name={current?.name ?? ''} logoUrl={current?.logo_url} className="size-8" />
          <span className="grid min-w-0 leading-tight">
            <span className="truncate font-medium text-foreground">{current?.name}</span>
            <span className="truncate text-xs text-muted-foreground">{ACCOUNT_TYPE_LABELS[accountType]}</span>
          </span>
        </DropdownMenuLabel>
        <DropdownMenuItem asChild>
          <Link to={profilePath}>
            <UserRound />
            View profile
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs text-muted-foreground">Demo: view the app as</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={accountType} onValueChange={viewAs}>
          {(Object.keys(ACCOUNT_TYPE_LABELS) as AccountType[]).map((type) => (
            <DropdownMenuRadioItem key={type} value={type}>
              <span className="grid min-w-0 leading-tight">
                <span className="truncate">{ACCOUNT_TYPE_LABELS[type]}</span>
                <span className="truncate text-xs text-muted-foreground">{accounts[type]?.name}</span>
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>

        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={restart}>
          <RotateCcw />
          Restart demo
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
