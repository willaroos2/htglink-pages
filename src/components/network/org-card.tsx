import { MapPin, Sparkles } from 'lucide-react'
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

interface OrgCardProps {
  org: NetworkOrg
  accountType: AccountType
  onLinkChange?: (org: NetworkOrg, linked: boolean) => void
  /** Why it's recommended, shown above the actions. */
  reason?: string
}

/**
 * An organization in My Network: who they are and where, what they offer (Providers) or who they
 * serve (Community Partners), links in common, and Link.
 */
export function OrgCard({ org, accountType, onLinkChange, reason }: OrgCardProps) {
  const isProvider = org.kind === 'provider'
  const tags = isProvider ? org.categories.slice(0, 3) : org.audiences.slice(0, 3)
  return (
    <Card className="h-full gap-4 p-4">
      <div className="flex items-start gap-3">
        <OrgAvatar name={org.name} logoUrl={org.logoUrl} className="size-12" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-xs font-medium text-muted-foreground">{isProvider ? 'Provider' : 'Community Partner'}</p>
          <h3 className="font-heading text-base leading-snug font-semibold">
            <Link to={organizationPath(accountType, org.id)} className="hover:underline">
              {org.name}
            </Link>
          </h3>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin aria-hidden className="size-3.5 shrink-0" />
            {org.city}, {org.state}
          </p>
        </div>
      </div>

      <p className="line-clamp-2 text-sm text-muted-foreground">{org.summary}</p>

      {tags.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-muted-foreground">{isProvider ? 'Offers' : 'Serves'}</p>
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

      {reason && (
        <p className="flex items-start gap-2 rounded-xl bg-muted px-3 py-2.5 text-sm leading-snug">
          <Sparkles className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>
            <b className="font-semibold">Why this?</b> {reason}
          </span>
        </p>
      )}

      <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t pt-4">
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
        <LinkButton
          organizationId={org.id}
          organizationName={org.name}
          size="sm"
          onChange={(linked) => onLinkChange?.(org, linked)}
        />
      </div>
    </Card>
  )
}
