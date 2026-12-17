import { MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { organizationPath } from '@/app/paths'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { LinkButton } from '@/components/organization/link-button'
import { StarRating } from '@/components/resource/star-rating'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { CategoryIcon } from '@/components/resource/category-icon'
import type { NetworkOrg } from '@/domain/network'
import type { AccountType } from '@/domain/types'
import { plural } from '@/lib/format'

interface OrgResultProps {
  org: NetworkOrg
  accountType: AccountType
  onLinkChange?: (org: NetworkOrg, linked: boolean) => void
}

/**
 * An organization in a list of results, laid out like a resource result on Explore: logo, then who
 * they are, where, what they offer (Providers) or who they serve (Community Partners), then Link
 * with what they have and the links you share.
 */
export function OrgResult({ org, accountType, onLinkChange }: OrgResultProps) {
  const isProvider = org.kind === 'provider'
  const tags = isProvider ? org.categories.slice(0, 3) : org.audiences.slice(0, 3)
  return (
    <Card className="flex-col gap-4 p-4 sm:flex-row sm:gap-5">
      <OrgAvatar name={org.name} logoUrl={org.logoUrl} className="size-16 shrink-0 self-start sm:size-24" />

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-medium text-muted-foreground">{isProvider ? 'Provider' : 'Community Partner'}</p>
          <h3 className="font-heading text-lg leading-snug font-semibold">
            <Link to={organizationPath(accountType, org.id)} className="hover:underline">
              {org.name}
            </Link>
          </h3>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin aria-hidden className="size-3.5 shrink-0" />
            {org.city}, {org.state}
          </p>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{org.summary}</p>
        {tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground">{isProvider ? 'Offers' : 'Serves'}</span>
            <ul className="flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <li key={t}>
                  <Badge variant="secondary">
                    {isProvider && <CategoryIcon category={t} />}
                    {t}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex shrink-0 flex-col gap-3 sm:w-52">
        <LinkButton organizationId={org.id} organizationName={org.name} onChange={(linked) => onLinkChange?.(org, linked)} />
        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
          {isProvider ? (
            <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
              <span className="font-medium text-foreground">{plural(org.resources.length, 'resource')}</span>
              {org.rating.average !== null && (
                <>
                  ·
                  <StarRating value={org.rating.average} size="sm" />
                  <span className="font-medium text-foreground">{org.rating.average.toFixed(1)}</span>
                </>
              )}
            </span>
          ) : (
            <span>
              <span className="font-medium text-foreground">{org.partner?.organization_size}</span> staff
            </span>
          )}
          <span>{org.inCommon ? `${plural(org.inCommon, 'link')} in common` : 'No links in common'}</span>
        </div>
      </div>
    </Card>
  )
}
