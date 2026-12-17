import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths, organizationPath } from '@/app/paths'
import { Card } from '@/components/ui/card'
import { feedbackImpact } from '@/domain/home'
import { savedPlacement } from '@/domain/selectors'
import type { CommunityPartnerId, DemoData } from '@/domain/types'
import { formatDate } from '@/lib/format'

/**
 * "You asked. They changed it.": the latest Provider update prompted by this partner's
 * feedback, as the partner's suggestion and the Provider's change (home feed mockup).
 * Nothing shows when no update came from the partner's feedback.
 */
export function FeedbackHighlight({ data, cpId, className }: { data: DemoData; cpId: CommunityPartnerId; className?: string }) {
  const [latest, other] = feedbackImpact(data, cpId)
  if (!latest) return null
  const resource = data.resources.find((r) => r.id === latest.resource_id)
  const provider = data.providers.find((p) => p.id === latest.provider_id)
  const feedback = data.feedback.find((f) => f.community_partner_id === cpId && f.resource_id === latest.resource_id)
  if (!resource || !provider) return null
  const status = savedPlacement(data, cpId, resource.id)?.item.status
  const otherResource = other && data.resources.find((r) => r.id === other.resource_id)

  return (
    <Card role="complementary" aria-labelledby="changed-title" className={`bg-muted ${className ?? ''}`}>
      <div className="flex flex-col gap-3 px-(--card-spacing)">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          <Sparkles className="size-4" aria-hidden />A Provider acted on your feedback
        </p>
        <h2 id="changed-title" className="font-heading text-xl leading-tight font-bold tracking-tight lg:text-2xl">
          You asked. They changed&nbsp;it.
        </h2>
      </div>

      <div className="flex flex-col px-(--card-spacing)">
        {feedback?.suggested_change && (
          <>
            <figure className="flex flex-col gap-2 rounded-2xl bg-card p-4">
              <figcaption className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                You suggested · {formatDate(feedback.submitted_on)}
              </figcaption>
              {feedback.suggested_change_comment && (
                <blockquote className="font-heading text-lg leading-snug font-semibold">“{feedback.suggested_change_comment}”</blockquote>
              )}
              <p className="text-sm text-muted-foreground">Suggested change: {feedback.suggested_change}</p>
            </figure>
            <span
              aria-hidden
              className="relative z-10 -my-3.5 flex size-10 items-center justify-center self-center rounded-full bg-primary text-primary-foreground ring-4 ring-muted"
            >
              <ArrowDown className="size-5" />
            </span>
          </>
        )}
        <figure className="flex flex-col gap-2 rounded-2xl bg-primary p-4 pt-6 text-primary-foreground">
          <figcaption className="text-xs font-semibold tracking-wider uppercase">
            <Link to={organizationPath('community-partner', provider.id)} className="hover:underline">
              {provider.name}
            </Link>{' '}
            changed it · {formatDate(latest.published_on)}
          </figcaption>
          <p className="font-semibold">
            <Link to={explorePaths.resource(resource.id)} className="hover:underline">
              {resource.name}
            </Link>
          </p>
          <blockquote className="font-heading text-lg leading-snug font-semibold">
            “{latest.title}. {latest.summary}”
          </blockquote>
          {status === 'currently_using' && <p className="text-sm opacity-80">You are Currently using this</p>}
        </figure>
      </div>

      <div className="flex flex-col gap-3 px-(--card-spacing)">
        <Link to={explorePaths.resource(resource.id)} className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">
          See the changelog
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        {other && otherResource && (
          <p className="text-sm text-muted-foreground">
            Also: <Link to={explorePaths.resource(otherResource.id)} className="font-semibold text-foreground hover:underline">{other.title}</Link>
          </p>
        )}
      </div>
    </Card>
  )
}
