import { Link2, Menu } from 'lucide-react'
import { useState } from 'react'
import { Link, matchPath, useLocation } from 'react-router'
import { homePath, NAVIGATION, navPath, type NavItem } from '@/app/navigation'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { ProfileMenu } from './profile-menu'
import { SearchField } from './search-field'

/**
 * The product's top navigation, from the low-fi wireframe.
 * Desktop: logo, Home, Explore (and Resources for Community Partners), search, then My Resources, My Network and Profile.
 * Tablet: logo, centered search, Profile and a menu button.
 * Phone: logo mark, Explore, My Resources, Profile and a menu button; search is in the menu.
 * On tablet and phone every link is also in the menu Sheet. Profile is always a dropdown (ProfileMenu).
 */
export function TopNav() {
  const accountType = useDemoStore((s) => s.session.accountType)
  const items = NAVIGATION[accountType].filter((item) => !item.menu)
  const profile = NAVIGATION[accountType].find((item) => item.menu)
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  // Active only on the section's own screen, not on its sub pages (user decision).
  const isActive = (item: NavItem) =>
    [item.path, ...(item.sameScreen ?? [])].some(
      (path) => matchPath({ path: `/${accountType}/${path}`, end: true }, pathname) !== null,
    )

  const linkGroup = (label: string, groupItems: NavItem[]) => (
    <NavigationMenu viewport={false} aria-label={label}>
      <NavigationMenuList className="gap-1">
        {groupItems.map((item) => (
            <NavigationMenuItem key={item.path}>
              <NavigationMenuLink
                asChild
                active={isActive(item)}
                className="px-3 font-medium decoration-2 underline-offset-8 data-active:bg-transparent data-active:font-semibold data-active:underline data-active:hover:bg-muted"
              >
                <Link to={navPath(accountType, item)} aria-current={isActive(item) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
      </NavigationMenuList>
    </NavigationMenu>
  )

  return (
    // The dark theme tokens apply inside the header only, giving it the dark style (user decision).
    <header className="dark sticky top-0 z-30 bg-card text-foreground">
      <div className="flex h-16 items-center gap-2 px-4 md:gap-4 md:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-6 md:flex-1 md:basis-0">
          <Link
            to={homePath(accountType)}
            aria-label="The Link, home"
            className="flex shrink-0 items-center gap-2 rounded-md font-heading font-semibold"
          >
            <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Link2 className="size-4" aria-hidden />
            </span>
            <span className="hidden md:inline">The Link</span>
          </Link>
          <div className="hidden lg:block">{linkGroup('Main', items.filter((item) => item.group === 'start'))}</div>
        </div>


        {/* Center column: on tablet and desktop the two sides share the leftover width equally, so search stays centered. */}
        <SearchField className="hidden min-w-0 max-w-md md:block" />

        <div className="ml-auto flex items-center gap-1 md:ml-0 md:flex-1 md:basis-0 md:justify-end">
          {/* Phone */}
          <div className="md:hidden">
            {linkGroup('Main', items.filter((item) => item.phone))}
          </div>
          {/* Desktop */}
          <div className="hidden items-center gap-1 lg:flex">
            {linkGroup('Your organization', items.filter((item) => item.group === 'end'))}
            {profile && <ProfileMenu profilePath={navPath(accountType, profile)} active={isActive(profile)} />}
          </div>
          {/* Phone and tablet */}
          <div className="flex items-center lg:hidden">
            {profile && <ProfileMenu profilePath={navPath(accountType, profile)} variant="avatar" />}
            <Button variant="ghost" size="icon-lg" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu className="size-6" />
            </Button>
          </div>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        {/* Opening the menu doesn't focus search, which would bring up the phone keyboard (user decision). */}
        <SheetContent side="right" className="lg:hidden" onOpenAutoFocus={(e) => e.preventDefault()}>
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
            <SheetDescription className="sr-only">Search and main navigation</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-4 px-4">
            <SearchField className="md:hidden" onSearch={() => setMenuOpen(false)} />
            <nav aria-label="Main">
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={navPath(accountType, item)}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-muted',
                        isActive(item) && 'bg-muted font-semibold',
                      )}
                      aria-current={isActive(item) ? 'page' : undefined}
                    >
                      <item.icon className="size-5 text-muted-foreground" aria-hidden />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
