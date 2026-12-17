import { Star } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router'
import { organizationPath } from '@/app/paths'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import type { Provider, Resource } from '@/domain/types'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'
import { CategoryIcon } from './category-icon'
import { ResourceImage } from './resource-image'
import { StatusSelect } from '@/components/my-resources/status-select'
import { savedPlacement } from '@/domain/selectors'
import { useShallow } from 'zustand/react/shallow'
import { RateResource } from './rate-resource'
import { SaveToList } from './save-to-list'

/** Below this card width, the medium card stacks its provider and community feedback (the mobile version). */
const MD_MIN_WIDTH = 360

/** True while the element is narrower than `limit` px. Measures the element, not the window, so it works in any column. */
function useNarrow(ref: RefObject<HTMLElement | null>, limit: number) {
  const [narrow, setNarrow] = useState(false)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setNarrow(el.getBoundingClientRect().width < limit)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, limit])
  return narrow
}

/** Below this card width, the feature card stacks its image above its details. */
const FEATURE_MIN_WIDTH = 540

export type ResourceCardSize = 'sm' | 'md' | 'lg' | 'feature'

interface ResourceCardProps {
  /**
   * sm: a row for lists and feeds. md: a portrait card for grids. lg: a wide card for search results,
   * which stacks into md below the md breakpoint. feature: one resource leading a section, such as Next to review on
   * Home: an image beside a label, the title, the provider and one action; below 540px it stacks.
   */
  size?: ResourceCardSize
  resource: Resource
  /** Where the card links to. The whole card is one link; the controls sit above it. Without it the card isn't a link. */
  to?: string
  /** Leave out on a provider's own pages, or where the provider is already named. */
  provider?: Pick<Provider, 'id' | 'name'> & { logo_url?: string }
  /** Leave out to hide the rating line. */
  rating?: { average: number | null; count: number }
  /** Category and subcategory chips. On by default for md and lg, off for sm (which shows only the category). */
  tags?: boolean
  /** sm only: the first two lines of the description. */
  description?: boolean
  /** feature only: the label in the first chip, such as "Next to review". */
  label?: string
  /** A muted line under the details, such as when it was completed. On lg it defaults to the published date; pass false to hide it. */
  meta?: ReactNode
  /** lg only: this organization's own rating, shown as Your review beside the community's. null means it hasn't reviewed it. */
  ownRating?: number | null
  /** lg only: the Give feedback screen. When there's no review of its own yet, Your review shows five empty stars that link here with their rating. */
  reviewPath?: string
  /** md only: why it was picked. */
  reason?: string
  /** lg only: how many organizations saved it, shown in the rail under the list button. */
  savedBy?: number
  /**
   * The list control. full and compact are buttons in the tray (full adds the status picker once saved);
   * icon is a bookmark button in the corner, for when the list matters less.
   */
  save?: 'full' | 'compact' | 'icon'
  /**
   * The status picker for a saved resource, disabled until it is saved. On sm and md it sits in the footer beside
   * the list button (on sm a list icon becomes that button). lg always has it in the rail.
   */
  status?: boolean
  /** A menu such as Not interested: in the corner on sm, or to the right of Save to list when the footer has it. On md it is a labelled button, inside the reason if there is one, otherwise in the footer. On lg it is a labelled button at the bottom of the rail. */
  menu?: ReactNode
  /** One more control: at the end of an sm row, or in the footer of md. */
  action?: ReactNode
  /** More controls for the tray, below the details. */
  tray?: ReactNode
  className?: string
}

/**
 * A resource as a card, in three sizes. Every part is optional and each placement turns on the ones it
 * needs (see the Resource cards page in the style guide). Always in this order: title, provider, tags,
 * rating, then the reason and controls.
 */
export function ResourceCard({
  size = 'md',
  resource,
  to,
  provider,
  rating,
  tags = size !== 'sm',
  description = false,
  meta,
  ownRating,
  reviewPath,
  reason,
  savedBy,
  save,
  menu,
  status = false,
  label,
  action,
  tray,
  className,
}: ResourceCardProps) {
  const accountType = useDemoStore((s) => s.session.accountType)
  const cardRef = useRef<HTMLDivElement>(null)
  const narrow = useNarrow(cardRef, size === 'feature' ? FEATURE_MIN_WIDTH : MD_MIN_WIDTH)
  const stacked = narrow && size === 'md'
  // lg: a resource marked Completed use gets a dark reviews panel.
  const completed = useDemoStore(
    (s) => size === 'lg' && savedPlacement(s.data, s.session.communityPartnerId, resource.id)?.item.status === 'completed_use',
  )

  // On md the menu is a labelled button: inside the reason when there is one, otherwise in the footer.
  const menuInReason = size === 'md' && !!reason
  // On sm, the list selector stays in the corner on its own. Next to the status picker both go in the footer.
  const smStatus = size === 'sm' && status
  const footerSave = save === 'full' || save === 'compact' ? save : smStatus && save === 'icon' ? 'compact' : undefined
  // On sm the menu sits in the corner, or in the footer to the right of a Save to list button.
  const menuInTray = (size === 'md' && !reason) || (size === 'sm' && !!footerSave)
  const cornerMenu = size === 'sm' && !footerSave ? menu : undefined
  const iconSave = save === 'icon' && size !== 'lg' && !smStatus
  const corner = (iconSave || cornerMenu) && (
    <div className="relative z-10 ml-auto flex shrink-0 items-center gap-1 self-start">
      {iconSave && <SaveToList resourceId={resource.id} resourceName={resource.name} display="icon" />}
      {cornerMenu}
    </div>
  )
  const showStatus = status && (size === 'sm' || size === 'md')
  const trayControls = size !== 'lg' && (footerSave || showStatus || tray || (menuInTray && menu)) && (
    <div className="relative z-10 flex min-w-0 flex-wrap items-center gap-2">
      {footerSave && (
        <div className={cn('flex flex-col gap-2', size === 'md' || smStatus ? 'min-w-0 flex-auto' : 'min-w-40 flex-1')}>
          <SaveToList resourceId={resource.id} resourceName={resource.name} display={footerSave} />
        </div>
      )}
      {showStatus && <CardStatus resource={resource} className="w-auto min-w-0 flex-1 basis-36" />}
      {menuInTray && menu}
      {tray}
    </div>
  )

  // lg: the rail beside the details: list, how many saved it, status.
  const rail = size === 'lg' && (save === 'full' || tray || menu || savedBy !== undefined) && (
    <div className={cn('relative z-10 flex min-w-0 shrink-0 flex-col gap-3 rounded-2xl bg-muted p-2 md:w-60 md:p-3')}>
      {save === 'full' ? (
        <SaveToList
          resourceId={resource.id}
          resourceName={resource.name}
          display="full"
          between={savedBy !== undefined && <SavedBy count={savedBy} />}
        />
      ) : (
        savedBy !== undefined && <SavedBy count={savedBy} />
      )}
      {menu}
      {tray}
    </div>
  )

  const details = (
    <Details
      size={size}
      resource={resource}
      to={to}
      provider={provider}
      rating={rating}
      tags={tags}
      description={description}
      meta={meta}
      ownRating={ownRating}
      reviewPath={reviewPath}
      completed={completed}
      action={size === 'sm' ? undefined : action}
      stacked={stacked}
      reason={reason}
      reasonMenu={menuInReason ? menu : undefined}
    />
  )

  const base = cn('relative h-full w-full transition-shadow has-focus-visible:ring-3 has-focus-visible:ring-ring/50')

  if (size === 'feature') {
    return (
      <Card ref={cardRef} className={cn(base, 'gap-0 rounded-2xl p-4 shadow-none hover:shadow-md', className)}>
        <div className={cn('flex gap-6', narrow ? 'flex-col' : 'flex-row')}>
          {/* Wide: the image fills whatever height the details make, without adding to it. */}
          <div className={cn('shrink-0', narrow ? '' : 'relative w-56')}>
            <ResourceImage src={resource.image_url} size="sm" className={narrow ? 'aspect-video' : 'absolute inset-0'} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
            {label && (
              <Badge variant="secondary" className="h-6 px-3 text-xs font-semibold tracking-wide uppercase">
                {label}
              </Badge>
            )}
            <h3 className="font-heading text-2xl leading-tight font-semibold">
              {to ? (
                <Link to={to} className="outline-none after:absolute after:inset-0">
                  {resource.name}
                </Link>
              ) : (
                resource.name
              )}
            </h3>
            {provider && (
              <div className="flex min-w-0 items-center gap-3">
                <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className="size-9 shrink-0" />
                <div className="flex min-w-0 flex-col">
                  <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Published by</span>
                  <ProviderLink provider={provider} accountType={accountType} wrap />
                </div>
              </div>
            )}
            {meta && <p className="text-sm text-muted-foreground">{meta}</p>}
            {action && <div className={cn('relative z-10 mt-auto flex flex-col', narrow ? 'w-full' : 'items-start')}>{action}</div>}
          </div>
        </div>
      </Card>
    )
  }

  if (size === 'sm') {
    return (
      <Card className={cn(base, 'gap-0 rounded-2xl border bg-card p-0 shadow-none! hover:bg-muted', className)}>
        <div className="flex flex-wrap items-start gap-x-4 gap-y-3 p-4">
          <ResourceImage src={resource.image_url} size="sm" className="size-12 shrink-0 rounded-lg" />
          {details}
          {corner}
          {action && <div className="self-center">{action}</div>}
        </div>
        {trayControls && <div className="border-t bg-muted/50 p-4">{trayControls}</div>}
      </Card>
    )
  }

  if (size === 'md') {
    return (
      <Card ref={cardRef} className={cn(base, 'gap-0 p-0 hover:shadow-md', className)}>
        <div className="relative p-4 pb-0">
          <ResourceImage src={resource.image_url} size="sm" className="aspect-video" />
          {corner && <div className="absolute top-6 right-6 rounded-full bg-card shadow-sm">{corner}</div>}
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">{details}</div>
        {trayControls && <div className="border-t bg-muted/50 p-4">{trayControls}</div>}
      </Card>
    )
  }

  return (
    <Card className={cn(base, 'gap-4 p-4 hover:shadow-md md:flex-row md:gap-6', className)}>
      {/* The image fills whatever height the details and rail make, without adding to it. */}
      <div className="relative shrink-0 md:w-56">
        <ResourceImage src={resource.image_url} size="sm" className="aspect-video md:absolute md:inset-0 md:aspect-auto" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 md:py-2">{details}</div>
      {rail}
    </Card>
  )
}

function SavedBy({ count }: { count: number }) {
  return <p className="text-xs text-muted-foreground">{plural(count, 'organization')} saved this</p>
}

type DetailsProps = Pick<
  ResourceCardProps,
  'provider' | 'rating' | 'description' | 'meta' | 'ownRating' | 'reviewPath' | 'action' | 'reason' | 'to'
> & {
  /** lg: the reviews panel is dark. */
  completed?: boolean
  reasonMenu?: ReactNode
  /** md only: the mobile version, with the provider and community feedback stacked. */
  stacked?: boolean
  size: ResourceCardSize
  resource: Resource
  tags: boolean
}

/**
 * The part every size shares. sm and md: title, provider, tags, rating, note, reason. lg follows the
 * wide design: provider with a Published by label, then the title, tags, a note, and a panel with the
 * ratings and the Review resource button.
 */
function Details({
  size,
  resource,
  to,
  provider,
  rating,
  tags,
  description,
  meta,
  ownRating,
  reviewPath,
  action,
  reason,
  reasonMenu,
  stacked,
  completed,
}: DetailsProps) {
  const accountType = useDemoStore((s) => s.session.accountType)
  const sm = size === 'sm'
  const lg = size === 'lg'
  const md = size === 'md'

  const title = (
    <h3
      className={cn(
        'font-heading leading-snug font-semibold',
        lg ? 'text-xl leading-tight' : md ? cn('line-clamp-3', stacked ? 'text-lg' : 'text-xl', 'leading-tight') : 'line-clamp-2 text-sm',
      )}
    >
      {to ? (
        <Link to={to} className="outline-none after:absolute after:inset-0">
          {resource.name}
        </Link>
      ) : (
        resource.name
      )}
    </h3>
  )

  const providerLine = provider && (
    <div className={cn('flex min-w-0 items-center gap-3', md && 'min-w-32 flex-1')}>
      {!sm && <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className={lg || md ? 'size-9 shrink-0' : 'size-5 shrink-0'} />}
      {lg || md ? (
        <div className="flex min-w-0 flex-col">
          <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Published by</span>
          <ProviderLink provider={provider} accountType={accountType} wrap={md} />
        </div>
      ) : (
        <p className="flex min-w-0 text-sm text-muted-foreground">
          <ProviderLink provider={provider} accountType={accountType} />
        </p>
      )}
    </div>
  )

  const tagList = tags && (
    <div className="flex flex-wrap gap-1.5">
      <Badge variant="secondary" className="max-w-full">
        <CategoryIcon category={resource.category} />
        <span className="truncate">{resource.category}</span>
      </Badge>
      {!sm && (
        <Badge variant="secondary" className="max-w-full">
          <CategoryIcon category={resource.category} />
          <span className="truncate">{resource.subcategory}</span>
        </Badge>
      )}
    </div>
  )

  const note = meta && <p className="text-sm text-muted-foreground">{meta}</p>

  if (size === 'md') {
    return (
      <>
        {title}
        {tagList}
        {reason && (
          <div className="flex flex-col gap-1 rounded-xl bg-muted px-4 py-3 text-sm leading-snug">
            <p>
              <b className="font-semibold">Why this?</b> {reason}
            </p>
            {reasonMenu && <div className="relative z-10 flex justify-end">{reasonMenu}</div>}
          </div>
        )}
        {note}
        {(providerLine || rating) && !stacked && (
          <div className="mt-auto flex flex-wrap items-start justify-between gap-x-4 gap-y-3 pt-1">
            {providerLine}
            {rating && (
              <div className="flex shrink-0 flex-col gap-1">
                <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Community feedback</span>
                <RatingLine rating={rating} />
              </div>
            )}
          </div>
        )}
        {(provider || rating) && stacked && (
          <div className="mt-auto flex flex-col gap-4 pt-1">
            {provider && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Published by</span>
                <div className="flex min-w-0 items-center gap-3">
                  <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className="size-10 shrink-0" />
                  <ProviderLink provider={provider} accountType={accountType} className="text-base" wrap />
                </div>
              </div>
            )}
            {rating && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Community feedback</span>
                <RatingLine rating={rating} large />
              </div>
            )}
          </div>
        )}
        {action && <div className="relative z-10 flex flex-col">{action}</div>}
      </>
    )
  }

  // lg: provider, title, tags and the published date, then a lighter panel with the ratings.
  if (lg) {
    const showReviews = rating || ownRating !== undefined
    return (
      <>
        {providerLine}
        {title}
        {tagList}
        {note}
        {showReviews && (
          <div
            className={cn(
              'relative z-10 mt-auto flex flex-wrap items-center gap-x-10 gap-y-3 rounded-2xl p-4',
              completed ? 'dark bg-card text-card-foreground' : 'bg-muted/50',
            )}
          >
            <LgRatings rating={rating} ownRating={ownRating} reviewPath={reviewPath} />
          </div>
        )}
      </>
    )
  }

  return (
    <div className={cn('flex min-w-0 flex-1 flex-col', sm ? 'min-w-40 gap-1.5' : 'gap-2')}>
      {title}
      {providerLine}
      {sm && description && <p className="line-clamp-2 text-sm text-muted-foreground">{resource.description}</p>}
      {tagList}
      {rating && <RatingLine rating={rating} />}
      {note}
      {reason && (
        <div className="flex flex-col gap-1 rounded-xl bg-muted px-3 py-2 text-sm leading-snug">
          <p>
            <b className="font-semibold">Why this?</b> {reason}
          </p>
          {reasonMenu && <div className="relative z-10 flex justify-end">{reasonMenu}</div>}
        </div>
      )}
    </div>
  )
}

function ProviderLink({
  provider,
  accountType,
  className,
  wrap = false,
}: {
  provider: NonNullable<ResourceCardProps['provider']>
  accountType: Parameters<typeof organizationPath>[0]
  className?: string
  /** Let a long name run to two lines instead of cutting it off. */
  wrap?: boolean
}) {
  return (
    <Link
      to={organizationPath(accountType, provider.id)}
      className={cn(
        'relative z-10 text-sm text-muted-foreground hover:text-foreground hover:underline',
        wrap ? 'line-clamp-2' : 'truncate',
        className,
      )}
    >
      {provider.name}
    </Link>
  )
}

/** One star, the average out of 5 and the review count: "★ 4.5 / 5 · 25 reviews". */
function RatingLine({
  rating,
  hideCount = false,
  large = false,
}: {
  rating: { average: number | null; count: number }
  hideCount?: boolean
  large?: boolean
}) {
  if (rating.average === null) return <p className={cn('text-muted-foreground', large ? 'text-sm' : 'text-xs')}>No ratings yet</p>
  return (
    <p className={cn('flex items-center gap-1.5 text-muted-foreground', large ? 'text-sm' : 'text-xs')}>
      <Star className={cn('shrink-0 fill-current text-foreground', large ? 'size-4' : 'size-3.5')} aria-hidden />
      <span className="font-medium whitespace-nowrap text-foreground">{rating.average.toFixed(1)} / 5</span>
      {!hideCount && <span className="whitespace-nowrap">· {plural(rating.count, 'review')}</span>}
    </p>
  )
}

/** The status picker for a card: this organization's status for the resource, disabled until it is saved. */
function CardStatus({ resource, className }: { resource: Resource; className?: string }) {
  const placement = useDemoStore(useShallow((s) => savedPlacement(s.data, s.session.communityPartnerId, resource.id)))
  return (
    <StatusSelect resourceId={resource.id} status={placement?.item.status} resourceName={resource.name} size="sm" className={className} />
  )
}

/** The community rating and this organization's own review, each under a small label. */
function LgRatings({
  rating,
  ownRating,
  reviewPath,
}: {
  rating?: { average: number | null; count: number }
  ownRating?: number | null
  reviewPath?: string
}) {
  return (
    <>
      {rating && (
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">Community</span>
          <RatingLine rating={rating} />
        </div>
      )}
      {ownRating !== undefined && (
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">Your review</span>
          {ownRating !== null ? (
            <RatingLine rating={{ average: ownRating, count: 1 }} hideCount />
          ) : reviewPath ? (
            // No review yet: five empty stars. Hover fills them up to that star; a click opens the review with that rating.
            <RateResource giveFeedbackPath={reviewPath} size="xs" caption={false} />
          ) : (
            <span className="text-sm text-muted-foreground">Not reviewed yet</span>
          )}
        </div>
      )}
    </>
  )
}
