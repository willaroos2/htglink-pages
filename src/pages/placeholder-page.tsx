import { Construction, SearchX } from 'lucide-react'
import { Link } from 'react-router'
import { PageHeader } from '@/components/layout/page-header'
import { BackLink, type Crumb } from '@/components/layout/back-link'
import { ScreenLinks, type ScreenLinkGroup } from '@/components/layout/screen-links'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'

interface PlaceholderPageProps {
  title: string
  /** The screen type when the title is a record's name, e.g. "View a list". */
  screenName?: string
  description?: string
  /** The spec has not defined this screen's behavior yet. */
  unspecified?: boolean
  trail?: Crumb[]
  links?: ScreenLinkGroup[]
}

/** Stand-in for a screen that has not been built yet, linked to the screens around it. */
export function PlaceholderPage({
  title,
  screenName,
  description,
  unspecified,
  trail = [],
  links = [],
}: PlaceholderPageProps) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <BackLink items={trail} />
        {(screenName || unspecified) && (
          <div className="flex flex-wrap items-center gap-2">
            {screenName && <span className="text-sm text-muted-foreground">{screenName}</span>}
            {unspecified && <Badge variant="outline">Not yet specified</Badge>}
          </div>
        )}
        <PageHeader title={title} description={description} />
      </div>
      {links.length > 0 && <ScreenLinks groups={links} />}
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Construction />
          </EmptyMedia>
          <EmptyTitle>Coming soon</EmptyTitle>
          <EmptyDescription>This screen hasn't been built yet.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </>
  )
}

interface NotFoundPageProps {
  /** Where to go instead, usually the parent screen. */
  back: Crumb
}

/** A link to a record that does not exist (for example after Restart demo). */
export function NotFoundPage({ back }: NotFoundPageProps) {
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchX />
        </EmptyMedia>
        <EmptyTitle>We couldn't find that</EmptyTitle>
        <EmptyDescription>It may have been removed, or the demo was restarted.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild variant="outline">
          <Link to={back.to}>Go to {back.label}</Link>
        </Button>
      </EmptyContent>
    </Empty>
  )
}
