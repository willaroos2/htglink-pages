import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from '@/components/ui/item'

export interface ScreenLink {
  to: string
  title: string
  description?: string
}

export interface ScreenLinkGroup {
  heading: string
  links: ScreenLink[]
  /** Shown when `links` is empty. */
  emptyText?: string
}

/** Links to the screens below this one, as full-width rows that work on every size. */
export function ScreenLinks({ groups }: { groups: ScreenLinkGroup[] }) {
  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <section key={group.heading} className="flex flex-col gap-2">
          <h2 className="text-sm font-medium text-muted-foreground">{group.heading}</h2>
          {group.links.length === 0 ? (
            <p className="text-sm text-muted-foreground">{group.emptyText ?? 'Nothing here yet.'}</p>
          ) : (
            <ItemGroup className="gap-2">
              {group.links.map((link) => (
                <Item key={link.to} variant="outline" asChild>
                  <Link to={link.to}>
                    <ItemContent>
                      <ItemTitle>{link.title}</ItemTitle>
                      {link.description && <ItemDescription>{link.description}</ItemDescription>}
                    </ItemContent>
                    <ItemActions>
                      <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                    </ItemActions>
                  </Link>
                </Item>
              ))}
            </ItemGroup>
          )}
        </section>
      ))}
    </div>
  )
}
