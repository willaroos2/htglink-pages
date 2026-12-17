import { PackageOpen } from 'lucide-react'
import { useParams } from 'react-router'
import { useShallow } from 'zustand/react/shallow'
import { resourcePagePath } from '@/app/paths'
import { screenCrumbs } from '@/app/screen-crumbs'
import { PageHeader } from '@/components/layout/page-header'
import { BackLink } from '@/components/layout/back-link'
import { ResourceCard } from '@/components/resource/resource-card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { resourceRating } from '@/domain/selectors'
import { STATUS_LABELS, type Status } from '@/domain/types'
import { plural } from '@/lib/format'
import { useDemoStore } from '@/store/demo-store'
import { NotFoundPage } from './placeholder-page'
import type { ScreenPageProps } from './screen-page'

/**
 * Another Community Partner's saved resources, filtered by status or by list.
 * Opened from "Organization's resources" on their profile. Read-only.
 * Not in the spec's sitemap; added by user decision.
 */
export function OrgResourcesPage({ accountType, trail }: ScreenPageProps) {
  const params = useParams()
  const data = useDemoStore((s) => s.data)
  const session = useDemoStore(useShallow((s) => s.session))
  const resolved = screenCrumbs(accountType, trail, params, data, session)
  if ('notFound' in resolved) return <NotFoundPage back={resolved.notFound} />

  const org = data.communityPartners.find((o) => o.id === params.organizationId)
  const status = params.status as Status | undefined
  const list = params.listId ? data.lists.find((l) => l.id === params.listId) : undefined
  const items = data.listItems.filter(
    (i) => i.community_partner_id === org?.id && (status ? i.status === status : i.list_id === list?.id),
  )
  const resources = items.flatMap((i) => data.resources.filter((r) => r.id === i.resource_id))
  const title = status ? STATUS_LABELS[status] : (list?.name ?? '')

  return (
    <>
      <div className="flex flex-col gap-3">
        <BackLink items={resolved.crumbs} />
        <PageHeader
          title={title}
          description={`${org?.name}: ${plural(resources.length, 'resource')}${status ? ' with this status' : ' on this list'}`}
        />
      </div>
      {resources.length ? (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {resources.map((r) => (
            <li key={r.id}>
              <ResourceCard
                resource={r}
                provider={data.providers.find((p) => p.id === r.provider_id)}
                rating={resourceRating(data, r.id)}
                to={resourcePagePath(session, r)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <PackageOpen />
            </EmptyMedia>
            <EmptyTitle>Nothing here</EmptyTitle>
            <EmptyDescription>This organization has no resources {status ? 'with this status' : 'on this list'}.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </>
  )
}
