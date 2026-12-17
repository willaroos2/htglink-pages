import { ArrowUpRight, Check, UsersRound, type LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import type { Audience, Resource } from '@/domain/types'
import { cn } from '@/lib/utils'
import { GOAL_ICONS } from './resource-icons'

interface ResourceFitProps {
  resource: Resource
  /** The audiences on the signed-in partner's profile. Any the resource is also for show as matched. */
  yours: readonly Audience[]
}

/**
 * Who the resource is for, what it helps with and its community goals: the fields guided matching uses.
 * Audiences have no icons of their own, so no community is reduced to a symbol.
 */
export function ResourceFit({ resource, yours }: ResourceFitProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-6">
        <h2 className="font-heading text-lg font-semibold">Is it a fit for your community?</h2>
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-3">
          <FitGroup title="Who it’s for">
            {resource.audiences.map((a) => (
              <AudienceItem key={a} label={a} matched={yours.includes(a)} />
            ))}
          </FitGroup>
          <FitGroup title={resource.community_goals.length > 1 ? 'Community goals' : 'Community goal'}>
            {resource.community_goals.map((g) => (
              <FitItem key={g} icon={GOAL_ICONS[g]} label={g} />
            ))}
          </FitGroup>
          <section className="flex flex-col gap-4">
            <h3 className="border-b pb-3 font-heading text-base font-semibold">Tagged with</h3>
            <ul className="flex flex-wrap gap-1.5">
              {resource.tags.map((t) => (
                <li key={t}>
                  <Badge variant="outline">{t}</Badge>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <dl className="flex min-w-0 flex-col gap-3 text-sm">
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              <dt className="text-muted-foreground">Link</dt>
              <dd className="min-w-0">
                <a href={resource.link} target="_blank" rel="noreferrer" className="break-all underline underline-offset-4">
                  {resource.link}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>
          <Button asChild variant="outline" className="w-fit shrink-0">
            <a href={resource.link} target="_blank" rel="noreferrer">
              View resource
              <ArrowUpRight />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function FitGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="border-b pb-3 font-heading text-base font-semibold">{title}</h3>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  )
}

function FitItem({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <li className="flex items-center gap-3">
      <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 text-sm leading-snug font-medium">{label}</span>
    </li>
  )
}

/**
 * An audience, matched or not against the partner's profile. A match is a filled check with
 * "Matches your organization"; no match looks like any other item in the card.
 */
function AudienceItem({ label, matched }: { label: string; matched: boolean }) {
  return (
    <li className="flex items-center gap-3">
      <span
        aria-hidden
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-full',
          matched ? 'bg-primary text-primary-foreground' : 'bg-muted',
        )}
      >
        {matched ? <Check className="size-5" /> : <UsersRound className="size-5" />}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 text-sm leading-snug">
        <span className="font-medium">{label}</span>
        {matched && <span className="text-xs font-semibold">Matches your organization</span>}
      </span>
    </li>
  )
}
