import { Compass, House, Library, LibraryBig, Network, UserRound, type LucideIcon } from 'lucide-react'
import type { AccountType } from '@/domain/types'

export const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
  'community-partner': 'Community Partner',
  provider: 'Provider',
}

export interface NavItem {
  label: string
  /** Path inside the account type, without the leading `/{accountType}/`. */
  path: string
  icon: LucideIcon
  /** Which side of the search field the item sits on in the desktop bar. */
  group: 'start' | 'end'
  /** Opens the Profile menu (profile link and demo controls) instead of linking straight to the screen. */
  menu?: boolean
  /** Also shown in the phone top bar. Every item is in the menu Sheet on phone and tablet. */
  phone?: boolean
  /** Other paths that show the same screen (for example, another list selected), so the item stays active there. */
  sameScreen?: string[]
}

/**
 * Top navigation, from the low-fi wireframe:
 * Home, Explore | Search | My Resources, My Network, Profile.
 * Community Partners also have Resources after Explore (user decision, December 2026).
 * Both account types use the same labels. Where Provider has no matching
 * screen (Explore), the item goes to a "Not yet specified" placeholder.
 * Profile is a dropdown that also holds the demo controls.
 */
export const NAVIGATION: Record<AccountType, NavItem[]> = {
  'community-partner': [
    { label: 'Home', path: 'home', icon: House, group: 'start' },
    { label: 'Explore', path: 'explore', icon: Compass, group: 'start', phone: true },
    { label: 'Resources', path: 'resources', icon: LibraryBig, group: 'start' },
    {
      label: 'My Resources',
      path: 'my-resources',
      icon: Library,
      group: 'end',
      phone: true,
      sameScreen: ['my-resources/lists', 'my-resources/lists/:listId'],
    },
    { label: 'My Network', path: 'my-network', icon: Network, group: 'end' },
    { label: 'Profile', path: 'profile', icon: UserRound, group: 'end', menu: true },
  ],
  provider: [
    { label: 'Home', path: 'home', icon: House, group: 'start' },
    { label: 'Explore', path: 'explore', icon: Compass, group: 'start', phone: true },
    { label: 'My Resources', path: 'my-resources', icon: Library, group: 'end', phone: true },
    { label: 'My Network', path: 'my-network', icon: Network, group: 'end' },
    { label: 'Profile', path: 'profile', icon: UserRound, group: 'end', menu: true },
  ],
}

export const homePath = (accountType: AccountType) => `/${accountType}/home`
export const navPath = (accountType: AccountType, item: NavItem) => `/${accountType}/${item.path}`
