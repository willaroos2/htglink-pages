import type { ReactNode } from 'react'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { OrgStack } from '@/components/resource/org-stack'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { plural } from '@/lib/format'

interface OrgProfileHeaderProps {
  organization: { name: string; logo_url?: string; city: string; state: string; website: string }
  /** "Community Partner" or "Provider". */
  typeLabel: string
  /** Every organization linked with this one, for the avatar stack. */
  links: { id: string; name: string; logo_url?: string }[]
  /** The main action: Link, or Edit details on your own profile. */
  action: ReactNode
  /** A short statement beside the name: a Community Partner's vision, a Provider's description. */
  statement?: { label: string; text: string }
}

/** The top of an organization's public profile. */
export function OrgProfileHeader({ organization: o, typeLabel, links, action, statement }: OrgProfileHeaderProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <OrgAvatar name={o.name} logoUrl={o.logo_url} className="size-20 text-xl md:size-24" />
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-col items-start gap-2">
              <Badge variant="secondary">{typeLabel}</Badge>
              <h1 className="font-heading text-2xl font-semibold tracking-tight lg:text-3xl">{o.name}</h1>
              <p className="text-sm text-muted-foreground">
                {o.city}, {o.state} ·{' '}
                <a href={o.website} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  {o.website.replace(/^https?:\/\//, '')}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {action}
              <div className="flex items-center gap-2">
                <OrgStack orgs={links} />
                <span className="text-sm text-muted-foreground">
                  {links.length ? plural(links.length, 'link') : 'No links yet'}
                </span>
              </div>
            </div>
          </div>
        </div>
        {statement && (
          <figure className="flex flex-col gap-1 rounded-lg bg-muted p-4 lg:max-w-sm">
            <figcaption className="text-xs font-medium text-muted-foreground">{statement.label}</figcaption>
            <blockquote className="text-sm leading-relaxed">{statement.text}</blockquote>
          </figure>
        )}
      </CardContent>
    </Card>
  )
}
