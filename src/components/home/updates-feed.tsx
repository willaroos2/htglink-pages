import { CircleCheck, FilePlus, MessageSquare, RefreshCw, Sparkles, Star, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { explorePaths, myResourcesPaths, organizationPath } from '@/app/paths'
import { ResourceCard } from '@/components/resource/resource-card'
import { OrgAvatarLink } from '@/components/organization/org-avatar-link'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import type { HomeUpdate, HomeUpdateKind } from '@/domain/home'
import { pendingFeedback } from '@/domain/selectors'
import type { CommunityPartnerId, DemoData, Resource } from '@/domain/types'
import { formatDate } from '@/lib/format'

export const UPDATE_ICONS: Record<HomeUpdateKind, LucideIcon> = {
  feedback_impact: Sparkles,
  new_resource: FilePlus,
  resource_update: RefreshCw,
  feedback: MessageSquare,
  completed: CircleCheck,
}

const KIND_LABELS: Record<HomeUpdateKind, string> = {
  feedback_impact: 'Provider responded to your feedback',
  new_resource: 'New resource',
  resource_update: 'Resource update',
  feedback: 'Feedback received',
  completed: 'Completed',
}

/** How many show at first, and the most "Show more" reaches: Home is not an endless feed (user request). */
const FIRST = 8
const MOST = 20

interface UpdatesFeedProps {
  data: DemoData
  cpId: CommunityPartnerId
  updates: HomeUpdate[]
  filtered?: boolean
}

/** Home's "Updates": relevant news from the partner's network, newest first. */
export function UpdatesFeed({ data, cpId, updates, filtered = false }: UpdatesFeedProps) {
  const [shown, setShown] = useState(FIRST)
  const pendingIds = new Set(pendingFeedback(data, cpId).map((i) => i.resource_id))
  if (!updates.length) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyTitle>{filtered ? 'No updates of this type' : 'No updates yet'}</EmptyTitle>
          <EmptyDescription>
            {filtered
              ? 'Pick another type, or show all updates.'
              : 'Link with organizations and save resources to hear about new resources, updates and feedback.'}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }
  const visible = updates.slice(0, Math.min(shown, MOST))
  return (
    <div className="flex flex-col gap-4">
      <ol className="flex flex-col divide-y">
        {visible.map((u) => {
          const org = data.providers.find((p) => p.id === u.organizationId) ?? data.communityPartners.find((c) => c.id === u.organizationId)
          const resource = data.resources.find((r) => r.id === u.resourceId)
          if (!org || !resource) return null
          const Icon = UPDATE_ICONS[u.kind]
          const orgLink = (
            <Link to={organizationPath('community-partner', org.id)} className="hover:underline">
              {org.name}
            </Link>
          )
          const resourceLink = (
            <Link to={explorePaths.resource(resource.id)} className="underline underline-offset-4">
              {resource.name}
            </Link>
          )
          // What the partner said about this resource, for "You asked" and the feedback quote.
          const ownFeedback = data.feedback.find((f) => f.community_partner_id === cpId && f.resource_id === resource.id)
          const theirFeedback = data.feedback.find((f) => `fb-${f.id}` === u.id)
          const pending = u.kind === 'resource_update' && pendingIds.has(resource.id)

          return (
            <li key={u.id} className="flex items-start gap-3 py-5 first:pt-0 md:gap-4">
              <OrgAvatarLink organization={org} className="size-8 md:size-10" />
              <div className="flex min-w-0 flex-1 flex-col gap-3 md:flex-row md:items-start md:gap-4">
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                      <Icon className="size-4" aria-hidden />
                      {KIND_LABELS[u.kind]}
                    </span>
                    <span>{formatDate(u.on)}</span>
                  </p>
                  <p className="font-heading leading-snug font-semibold md:text-lg">{sentence(u, orgLink, resourceLink)}</p>

                  {u.update && (
                    <p className="border-l-4 pl-3.5 text-muted-foreground">
                      <span className="font-medium text-foreground">{u.update.title}.</span> {u.update.summary}
                    </p>
                  )}
                  {u.kind === 'feedback_impact' && ownFeedback?.suggested_change && (
                    <p className="rounded-xl bg-muted px-3.5 py-2.5 text-sm text-muted-foreground">
                      <b className="font-semibold text-foreground">You asked</b> on {formatDate(ownFeedback.submitted_on)} ({ownFeedback.suggested_change})
                      {ownFeedback.suggested_change_comment && <>: “{ownFeedback.suggested_change_comment}”</>}
                    </p>
                  )}
                  {u.kind === 'feedback' && theirFeedback && (
                    <>
                      {(theirFeedback.goal_helpfulness_comment ?? theirFeedback.recommend_reason) && (
                        <p className="border-l-4 pl-3.5 text-muted-foreground">
                          “{theirFeedback.goal_helpfulness_comment ?? theirFeedback.recommend_reason}”
                        </p>
                      )}
                      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        {u.rating && (
                          <span className="inline-flex items-center gap-1.5">
                            <Star className="size-4 fill-current text-foreground" aria-hidden />
                            Experience {u.rating} out of 5
                          </span>
                        )}
                        {theirFeedback.would_recommend === 'Yes' && <span>Would recommend</span>}
                      </p>
                    </>
                  )}
                  {u.kind === 'new_resource' && <NewResourceBox resource={resource} />}
                  {pending && <p className="text-sm text-muted-foreground">You completed this resource and feedback is still pending.</p>}
                </div>
                <div className="shrink-0">
                  {pending ? (
                    <Button asChild>
                      <Link to={myResourcesPaths.pendingReview(resource.id)}>
                        Give feedback<span className="sr-only"> on {resource.name}</span>
                      </Link>
                    </Button>
                  ) : (
                    <Button asChild variant="outline">
                      <Link to={explorePaths.resource(resource.id)}>
                        {ACTION_LABELS[u.kind]}
                        <span className="sr-only"> for {resource.name}</span>
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      {shown < MOST && updates.length > shown && (
        <Button variant="outline" className="self-center" onClick={() => setShown(MOST)}>
          Show more
        </Button>
      )}
    </div>
  )
}

const ACTION_LABELS: Record<HomeUpdateKind, string> = {
  feedback_impact: 'Changelog',
  resource_update: 'Changelog',
  feedback: 'All feedback',
  new_resource: 'View resource',
  completed: 'View resource',
}

function sentence(u: HomeUpdate, org: ReactNode, resource: ReactNode): ReactNode {
  switch (u.kind) {
    case 'new_resource':
      return <>{org} posted a new resource: {resource}</>
    case 'feedback_impact':
      return <>{org} changed {resource}</>
    case 'resource_update':
      return <>{org} updated {resource}</>
    case 'feedback':
      return <>{org} shared feedback on {resource}</>
    case 'completed':
      return <>{org} completed using {resource}</>
  }
}

/** A new resource in the feed: a small card with its category and the start of its description. */
export function NewResourceBox({ resource }: { resource: Resource }) {
  return <ResourceCard size="sm" resource={resource} to={explorePaths.resource(resource.id)} tags description />
}
