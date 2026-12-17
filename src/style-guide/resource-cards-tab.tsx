import { useState, type ReactNode } from 'react'
import { MemoryRouter } from 'react-router'
import { AlsoWaitingRow, NextToReview } from '@/components/home/pending-banner'
import { NotInterestedMenu } from '@/components/explore/not-interested-menu'
import { RateResource } from '@/components/resource/rate-resource'
import { ResourceCard } from '@/components/resource/resource-card'
import { SaveToList } from '@/components/resource/save-to-list'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { resourceRating, savedByCount, savedRows } from '@/domain/selectors'
import { useDemoStore } from '@/store/demo-store'
import { Code, Section, SubHeading } from './parts'

interface Option {
  key: string
  label: string
  /** The prop it sets. */
  prop: string
  on: boolean
  /** Checking this unchecks these. */
  excludes?: string[]
}

/** One card: a checkbox for each part that can be turned on or off, beside the live card. */
function CardRow({
  title,
  description,
  options,
  width,
  widths,
  children,
}: {
  title: string
  description: ReactNode
  options: Option[]
  width?: string
  /** Show the card at several widths, each with a caption. */
  widths?: { label: string; className: string }[]
  children: (on: Record<string, boolean>) => ReactNode
}) {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(options.map((o) => [o.key, o.on])))
  const toggle = (option: Option, checked: boolean) =>
    setOn((prev) => ({
      ...prev,
      ...Object.fromEntries((option.excludes ?? []).map((k) => [k, false])),
      [option.key]: checked,
    }))
  const id = (key: string) => `${title}-${key}`.replace(/\W+/g, '-')

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <SubHeading>{title}</SubHeading>
        <p className="max-w-3xl text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-surface p-4 lg:grid-cols-4">
        <fieldset className="flex flex-col gap-3 lg:col-span-1">
          <legend className="mb-3 text-sm font-semibold">Parts</legend>
          {options.map((o) => (
            <div key={o.key} className="flex items-center gap-2">
              <Checkbox id={id(o.key)} checked={on[o.key]} onCheckedChange={(c) => toggle(o, c === true)} />
              <Label htmlFor={id(o.key)} className="font-normal">
                {o.label} <Code>{o.prop}</Code>
              </Label>
            </div>
          ))}
        </fieldset>
        <div className="min-w-0 lg:col-span-3">
          {widths ? (
            <div className="flex flex-wrap items-start gap-6">
              {widths.map((w) => (
                <div key={w.label} className="flex flex-col gap-2">
                  <span className="text-xs text-muted-foreground">{w.label}</span>
                  <div className={w.className}>{children(on)}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className={width}>{children(on)}</div>
          )}
        </div>
      </div>
    </div>
  )
}

/** Where each size is used, and what it turns on. */
const PLACEMENTS: { place: string; size: string; on: string }[] = [
  {
    place: 'Explore: Picked for you',
    size: 'M',
    on: 'Provider, tags, rating, Save to list (button), Not interested button in the footer, status. The first pick stretches to two rows.',
  },
  {
    place: 'Home: Picked for you',
    size: 'M',
    on: 'The same, plus Why this? with Not interested inside it, in place of the footer button.',
  },
  {
    place: 'Provider profile: Published resources',
    size: 'M',
    on: 'Tags and rating. No provider, since the page is theirs.',
  },
  {
    place: 'Organization resources list, Related on the resource page',
    size: 'M',
    on: 'Provider, tags and rating. Nothing the person can change.',
  },
  {
    place: 'Explore: All resources',
    size: 'L',
    on: 'Provider, tags, published date, community rating and your review (five empty stars until reviewed), and in the tinted column Save to list, saved-by count and status. The reviews panel is dark when the status is Completed use, and the status only shows once it is on a list.',
  },
  {
    place: 'My Resources: Latest added',
    size: 'S',
    on: 'Provider, category and list name; the footer holds Save to list, the status and Review.',
  },
  {
    place: 'Home: Currently using, Pick up where you left off',
    size: 'S',
    on: 'Provider only.',
  },
  {
    place: 'Home: Updates, new resource',
    size: 'S',
    on: 'Category and description. The update already names the provider.',
  },
  {
    place: 'Home: Feedback waiting, Next to review',
    size: 'Feature',
    on: 'Label, provider, completed date and Your rating stars. Stacks under 540px.',
  },
  {
    place: 'Home: Feedback waiting, Also waiting',
    size: 'S',
    on: 'Completed date and Give feedback.',
  },
]

/**
 * One resource card, in three sizes. Every part is optional and each placement turns on the ones it
 * needs. They are the real components on seed data, so a change shows here.
 */
export function ResourceCardsTab() {
  const data = useDemoStore((s) => s.data)
  const rated = data.resources.find((r) => resourceRating(data, r.id).average !== null) ?? data.resources[0]
  const provider = data.providers.find((p) => p.id === rated.provider_id)
  const rating = resourceRating(data, rated.id)
  const cpId = useDemoStore((s) => s.session.communityPartnerId)
  const pendingRow = savedRows(data, cpId).find((r) => r.pendingFeedback)
  const completedRow = savedRows(data, cpId).find((r) => r.item.status === 'completed_use')
  const saveFor = (on: Record<string, boolean>) => (on.saveButton ? 'compact' : on.saveIcon ? 'icon' : undefined)

  return (
    <MemoryRouter>
      <div className="flex min-w-0 flex-col gap-12">
        <Section
          title="Resource cards"
          description={
            <>
              One component, <Code>ResourceCard</Code>, in three sizes. S is a row for lists and feeds, M is a portrait card for grids, and
              L is a wide card for search results that stacks into M below 768px. The image and title are always there. Turn the other parts
              on and off to see what each placement can show. Parts always appear in the same order: title, provider, tags, rating, then the
              reason and controls.
            </>
          }
        >
          <div className="flex flex-col gap-10">
            <CardRow
              title="S: row"
              description="For lists and feeds: My Resources, Currently using, Pick up where you left off, new resources in Updates, Also waiting."
              width="max-w-md"
              options={[
                {
                  key: 'provider',
                  label: 'Provider',
                  prop: 'provider',
                  on: true,
                },
                {
                  key: 'tags',
                  label: 'Category chip',
                  prop: 'tags',
                  on: false,
                },
                { key: 'rating', label: 'Rating', prop: 'rating', on: false },
                {
                  key: 'description',
                  label: 'Description',
                  prop: 'description',
                  on: false,
                },
                { key: 'meta', label: 'Note line', prop: 'meta', on: false },
                {
                  key: 'status',
                  label: 'Status dropdown (footer, with the list button)',
                  prop: 'status',
                  on: false,
                },
                {
                  key: 'saveIcon',
                  label: 'Save to list icon',
                  prop: 'save="icon"',
                  on: false,
                },
                {
                  key: 'saveButton',
                  label: 'Save to list button',
                  prop: 'save="compact"',
                  on: false,
                  excludes: ['saveIcon'],
                },
                {
                  key: 'menu',
                  label: 'Not interested (corner, or beside the Save to list button)',
                  prop: 'menu',
                  on: false,
                },
                {
                  key: 'action',
                  label: 'Button at the end',
                  prop: 'action',
                  on: false,
                },
              ]}
            >
              {(on) => (
                <ResourceCard
                  size="sm"
                  resource={rated}
                  to="/"
                  provider={on.provider ? provider : undefined}
                  tags={on.tags}
                  rating={on.rating ? rating : undefined}
                  description={on.description}
                  meta={on.meta ? 'Completed use Dec 3' : undefined}
                  status={on.status}
                  save={saveFor(on)}
                  menu={on.menu ? <NotInterestedMenu resource={rated} labelled /> : undefined}
                  action={
                    on.action ? (
                      <Button variant="outline" size="sm" className="relative z-10 shrink-0">
                        Give feedback
                      </Button>
                    ) : undefined
                  }
                />
              )}
            </CardRow>

            <CardRow
              title="M: portrait"
              description="For grids: Explore and Home picks, a provider's resources, Related. The image, the title and the tags, then Why this? with Not interested inside it, the provider beside the community rating, a full-width Review resource button, and a footer with Save to list and the status. A long list name is cut short to fit. A title longer than three lines is cut off with an ellipsis. Under 360px wide the title is one size smaller, and the provider and community feedback stack, one above the other, with larger type."
              widths={[
                { label: '360px and wider', className: 'w-90' },
                { label: 'Under 360px: mobile', className: 'w-72' },
              ]}
              options={[
                {
                  key: 'provider',
                  label: 'Provider',
                  prop: 'provider',
                  on: true,
                },
                {
                  key: 'tags',
                  label: 'Two category chips',
                  prop: 'tags',
                  on: true,
                },
                { key: 'rating', label: 'Rating', prop: 'rating', on: true },
                {
                  key: 'reason',
                  label: 'Why this?',
                  prop: 'reason',
                  on: true,
                },
                {
                  key: 'menu',
                  label: 'Not interested button (in the reason, or the footer)',
                  prop: 'menu',
                  on: true,
                },
                {
                  key: 'saveIcon',
                  label: 'Save to list icon',
                  prop: 'save="icon"',
                  on: false,
                  excludes: ['saveButton'],
                },
                {
                  key: 'saveButton',
                  label: 'Save to list button',
                  prop: 'save="compact"',
                  on: true,
                  excludes: ['saveIcon'],
                },
                {
                  key: 'status',
                  label: 'Status dropdown',
                  prop: 'status',
                  on: true,
                },
                {
                  key: 'action',
                  label: 'Review resource button (below the provider)',
                  prop: 'action',
                  on: true,
                },
              ]}
            >
              {(on) => (
                <ResourceCard
                  size="md"
                  resource={rated}
                  to="/"
                  provider={on.provider ? provider : undefined}
                  tags={on.tags}
                  rating={on.rating ? rating : undefined}
                  reason={on.reason ? 'Serves communities you serve.' : undefined}
                  menu={on.menu ? <NotInterestedMenu resource={rated} labelled /> : undefined}
                  status={on.status}
                  save={saveFor(on)}
                  action={on.action ? <Button>Review resource</Button> : undefined}
                />
              )}
            </CardRow>

            <CardRow
              title="L: wide"
              description="For search results: All resources on Explore. The image, then the provider, title, tags and published date with a lighter panel of ratings below. The tinted column on the right holds Save to list, the saved-by count and the status. When the resource is marked Completed use, the reviews panel turns dark. The status shows only once the resource is on a list."
              options={[
                {
                  key: 'provider',
                  label: 'Provider',
                  prop: 'provider',
                  on: true,
                },
                {
                  key: 'tags',
                  label: 'Two category chips',
                  prop: 'tags',
                  on: true,
                },
                { key: 'rating', label: 'Rating', prop: 'rating', on: true },
                {
                  key: 'savedBy',
                  label: 'Saved-by count',
                  prop: 'savedBy',
                  on: true,
                },
                {
                  key: 'saveFull',
                  label: 'Save to list and status',
                  prop: 'save="full"',
                  on: true,
                },
                {
                  key: 'menu',
                  label: 'Not interested button (bottom of the rail)',
                  prop: 'menu',
                  on: false,
                },
                {
                  key: 'ownRating',
                  label: 'Your review',
                  prop: 'ownRating',
                  on: true,
                },
                {
                  key: 'reviewed',
                  label: 'Already reviewed (otherwise five empty stars)',
                  prop: 'ownRating',
                  on: false,
                },
                {
                  key: 'completed',
                  label: 'Status is Completed use (dark reviews panel)',
                  prop: '',
                  on: false,
                },
              ]}
            >
              {(on) => (
                <ResourceCard
                  size="lg"
                  resource={on.completed && completedRow ? completedRow.resource : rated}
                  to="/"
                  provider={on.provider ? provider : undefined}
                  tags={on.tags}
                  rating={on.rating ? rating : undefined}
                  savedBy={on.savedBy ? savedByCount(data, rated.id) : undefined}
                  menu={on.menu ? <NotInterestedMenu resource={rated} labelled /> : undefined}
                  save={on.saveFull ? 'full' : undefined}
                  ownRating={on.ownRating ? (on.reviewed ? 4 : null) : undefined}
                  reviewPath="/"
                />
              )}
            </CardRow>

            <CardRow
              title="Feature: next to review"
              description="One resource leading a section: Next to review on the Home feedback banner. An image beside the label, title, provider and five stars to rate it. Under 540px wide the image moves above the details."
              widths={[
                { label: '540px and wider', className: 'w-full max-w-xl' },
                { label: 'Under 540px: stacked', className: 'w-80' },
              ]}
              options={[
                { key: 'label', label: 'Label chip', prop: 'label', on: true },
                { key: 'provider', label: 'Provider', prop: 'provider', on: true },
                { key: 'meta', label: 'Note line', prop: 'meta', on: false },
                { key: 'action', label: 'Your rating stars', prop: 'action', on: true },
              ]}
            >
              {(on) => (
                <ResourceCard
                  size="feature"
                  resource={rated}
                  to="/"
                  label={on.label ? 'Next to review' : undefined}
                  provider={on.provider ? provider : undefined}
                  meta={on.meta ? 'Completed use Nov 27, 2026' : undefined}
                  action={on.action ? <RateResource giveFeedbackPath="/" size="lg" label="Your rating" /> : undefined}
                />
              )}
            </CardRow>
          </div>
        </Section>

        {pendingRow && (
          <Section
            title="Home: feedback banner"
            description="Next to review is the feature card. The other resources waiting are small cards with Give feedback at the end of the row."
          >
            <div className="grid grid-cols-1 gap-3 rounded-3xl bg-primary p-5 lg:grid-cols-5">
              <NextToReview row={pendingRow} />
              <div className="lg:col-span-2">
                <AlsoWaitingRow row={pendingRow} />
              </div>
            </div>
          </Section>
        )}

        <Section
          title="Save to list"
          description={
            <>
              Three forms of the same control, by how much the list matters on that card. <Code>full</Code> is on the resource page and the
              wide card, <Code>compact</Code> shows the list's name in a card footer, and <Code>icon</Code> is a bookmark button for small
              cards or where the list is secondary.
            </>
          }
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {(['full', 'compact', 'icon'] as const).map((display) => (
              <div key={display} className="flex min-w-0 flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <SubHeading>{display}</SubHeading>
                  <p className="text-sm text-muted-foreground">
                    {display === 'full'
                      ? 'A button, and the status picker once it is saved.'
                      : display === 'compact'
                        ? 'A smaller button, with the list name once saved.'
                        : 'An icon button. A filled bookmark means it is saved.'}
                  </p>
                </div>
                <div className="flex max-w-56 flex-col gap-2 rounded-xl border bg-surface p-4">
                  <SaveToList resourceId={rated.id} resourceName={rated.name} display={display} />
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Where each size is used"
          description="The rules for each placement. Turning a part on elsewhere means changing this table first."
        >
          <div className="min-w-0 overflow-x-auto rounded-xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Placement</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Shows</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PLACEMENTS.map((p) => (
                  <TableRow key={p.place}>
                    <TableCell className="font-medium whitespace-normal">{p.place}</TableCell>
                    <TableCell>{p.size}</TableCell>
                    <TableCell className="whitespace-normal">{p.on}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Section>
      </div>
    </MemoryRouter>
  )
}
