import { Ban, Bookmark, CircleCheck, MessageSquare, Play, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from '@/components/ui/item'
import type { Activity, ActivityKind } from '@/domain/selectors'
import { formatDate } from '@/lib/format'

export interface ActivityRow {
  activity: Activity
  resourceName: string
  /** The resource's page, if the viewer can open it. */
  to?: string
}

const ICONS: Record<ActivityKind, LucideIcon> = {
  saved: Bookmark,
  started: Play,
  completed: CircleCheck,
  stopped: Ban,
  reviewed: MessageSquare,
}

function sentence({ activity: a }: ActivityRow, resource: ReactNode): ReactNode {
  switch (a.kind) {
    case 'saved':
      return a.listName ? (
        <>
          Added {resource} to ‘{a.listName}’
        </>
      ) : (
        <>Saved {resource}</>
      )
    case 'started':
      return <>Started using {resource}</>
    case 'completed':
      return <>Completed use of {resource}</>
    case 'stopped':
      return <>Stopped using {resource} before finishing</>
    case 'reviewed':
      return <>Reviewed {resource}</>
  }
}

/** A Community Partner's resource activity, newest first, a page at a time. */
export function ActivityFeed({ rows, pageSize = 10 }: { rows: ActivityRow[]; pageSize?: number }) {
  const [shown, setShown] = useState(pageSize)
  if (!rows.length) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyTitle>No activity yet</EmptyTitle>
          <EmptyDescription>Saving, using and reviewing resources will show here.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }
  return (
    <div className="flex flex-col gap-4">
      <ItemGroup className="gap-2">
        {rows.slice(0, shown).map((row) => {
          const Icon = ICONS[row.activity.kind]
          const resource = row.to ? (
            <Link to={row.to} className="font-medium underline underline-offset-4">
              {row.resourceName}
            </Link>
          ) : (
            <span className="font-medium">{row.resourceName}</span>
          )
          return (
            <Item key={row.activity.id} variant="outline" size="sm">
              <ItemMedia variant="icon">
                <Icon aria-hidden />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="block font-normal">{sentence(row, resource)}</ItemTitle>
                <ItemDescription>{formatDate(row.activity.on)}</ItemDescription>
              </ItemContent>
            </Item>
          )
        })}
      </ItemGroup>
      {shown < rows.length && (
        <Button variant="outline" className="self-center" onClick={() => setShown((n) => n + pageSize)}>
          Show more
        </Button>
      )}
    </div>
  )
}
