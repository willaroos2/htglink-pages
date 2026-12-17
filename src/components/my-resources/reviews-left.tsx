import { Search } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Accordion } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { ReviewRow } from '@/domain/selectors'
import { plural } from '@/lib/format'
import { ReviewItem } from './review-item'

const RATINGS = {
  any: { label: 'Any rating', match: () => true },
  '5': { label: '5 out of 5', match: (n) => n === 5 },
  '4': { label: '4 out of 5', match: (n) => n === 4 },
  low: { label: '3 or lower', match: (n) => n !== null && n <= 3 },
  none: { label: 'No rating', match: (n) => n === null },
} satisfies Record<string, { label: string; match: (rating: number | null) => boolean }>
type RatingFilter = keyof typeof RATINGS

const newest = (a: ReviewRow, b: ReviewRow) => b.feedback.submitted_on.localeCompare(a.feedback.submitted_on)
/** Reviews without a rating go last, whichever way ratings are sorted. */
const byRating = (direction: 1 | -1) => (a: ReviewRow, b: ReviewRow) => {
  const [x, y] = [a.feedback.experience_rating, b.feedback.experience_rating]
  if (x === null || y === null) return x === y ? newest(a, b) : x === null ? 1 : -1
  return (x - y) * direction || newest(a, b)
}

const SORTS = {
  newest: { label: 'Newest first', compare: newest },
  oldest: { label: 'Oldest first', compare: (a, b) => newest(b, a) },
  highest: { label: 'Highest rated', compare: byRating(-1) },
  lowest: { label: 'Lowest rated', compare: byRating(1) },
  name: { label: 'Resource, A to Z', compare: (a, b) => a.resource.name.localeCompare(b.resource.name) },
} satisfies Record<string, { label: string; compare: (a: ReviewRow, b: ReviewRow) => number }>
type Sort = keyof typeof SORTS

/** Everything searchable in a review: the resource, the Provider and the partner's own words. */
const searchText = ({ resource, providerName, feedback: f }: ReviewRow) =>
  [
    resource.name,
    providerName,
    f.not_used_reason,
    f.goal,
    f.goal_helpfulness_comment,
    f.community_fit_comment,
    f.suggested_change,
    f.suggested_change_comment,
    f.recommend_reason,
    f.private_note,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

const options = (entries: Record<string, { label: string }>) => Object.entries(entries).map(([value, { label }]) => ({ value, label }))

/**
 * Reviews you've left: search, filters and sort, then every review, opening in place.
 * `openId` (from "Read your review") starts with that review open, outlined and in view.
 */
export function ReviewsLeft({ rows, openId }: { rows: ReviewRow[]; openId?: string }) {
  const [query, setQuery] = useState('')
  const [provider, setProvider] = useState('all')
  const [rating, setRating] = useState<RatingFilter>('any')
  const [sort, setSort] = useState<Sort>('newest')
  const [changed, setChanged] = useState(false)
  const searchId = useId()
  const changedId = useId()
  const linked = useRef<HTMLLIElement>(null)

  useEffect(() => {
    linked.current?.scrollIntoView({ block: 'center' })
  }, [])

  const q = query.trim().toLowerCase()
  const shown = rows
    .filter(
      (r) =>
        (provider === 'all' || r.resource.provider_id === provider) &&
        RATINGS[rating].match(r.feedback.experience_rating) &&
        (!changed || r.providerChange) &&
        (!q || searchText(r).includes(q)),
    )
    .sort(SORTS[sort].compare)
  const providers = [...new Map(rows.map((r) => [r.resource.provider_id, r.providerName]))]
    .map(([value, label]) => ({ value: value as string, label }))
    .sort((a, b) => a.label.localeCompare(b.label))
  const clear = () => {
    setQuery('')
    setProvider('all')
    setRating('any')
    setChanged(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <div role="search" aria-label="Reviews you’ve left" className="grid gap-x-4 gap-y-3 md:grid-cols-3 lg:grid-cols-12">
        <div className="flex flex-col gap-1.5 md:col-span-3 lg:col-span-5">
          <Label htmlFor={searchId}>Search</Label>
          <InputGroup className="bg-card">
            <InputGroupAddon>
              <Search aria-hidden />
            </InputGroupAddon>
            <InputGroupInput
              id={searchId}
              type="search"
              placeholder="Resource, provider or words in a review"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </InputGroup>
        </div>
        <FilterSelect
          label="Provider"
          value={provider}
          onChange={setProvider}
          options={[{ value: 'all', label: 'All providers' }, ...providers]}
          className="lg:col-span-3"
        />
        <FilterSelect label="Rating" value={rating} onChange={(v) => setRating(v as RatingFilter)} options={options(RATINGS)} className="lg:col-span-2" />
        <FilterSelect label="Sort by" value={sort} onChange={(v) => setSort(v as Sort)} options={options(SORTS)} className="lg:col-span-2" />
      </div>
      <Label htmlFor={changedId} className="min-h-8 w-fit cursor-pointer font-normal">
        <Checkbox id={changedId} checked={changed} onCheckedChange={(on) => setChanged(on === true)} className="border-muted-foreground bg-card" />
        Provider made a change
      </Label>

      <p role="status" className="sr-only">
        {plural(shown.length, 'review')} shown
      </p>
      <Card className="gap-0 py-0">
        {shown.length ? (
          <Accordion type="multiple" defaultValue={openId ? [openId] : []} asChild>
            <ol>
              {shown.map((r) => (
                <ReviewItem key={r.feedback.id} row={r} linked={r.feedback.id === openId} ref={r.feedback.id === openId ? linked : undefined} />
              ))}
            </ol>
          </Accordion>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>{rows.length ? 'No reviews match' : 'No reviews yet'}</EmptyTitle>
              <EmptyDescription>
                {rows.length ? 'Try another search or clear the filters.' : 'Reviews you leave on resources will show here.'}
              </EmptyDescription>
            </EmptyHeader>
            {rows.length > 0 && (
              <EmptyContent>
                <Button variant="outline" onClick={clear}>
                  Clear filters
                </Button>
              </EmptyContent>
            )}
          </Empty>
        )}
      </Card>
    </div>
  )
}

interface FilterSelectProps {
  label: ReactNode
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  className?: string
}

function FilterSelect({ label, value, onChange, options, className }: FilterSelectProps) {
  const id = useId()
  return (
    <div className={className}>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id}>{label}</Label>
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger id={id} className="w-full min-w-0 bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
