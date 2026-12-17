import { StarRating } from '@/components/resource/star-rating'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { plural } from '@/lib/format'

export interface ProviderStats {
  published: number
  rating: { average: number | null; count: number }
  feedback: number
  /** Community Partners with one of these resources at each status right now. */
  partnersUsing: number
  partnersCompleted: number
}

/** A Provider's resources at a glance: what they publish and how it's received. */
export function ProviderStatsCard({ stats, className }: { stats: ProviderStats; className?: string }) {
  const rows: [string, string][] = [
    ['Resources published', String(stats.published)],
    ['Feedback received', String(stats.feedback)],
    ['Organizations using now', String(stats.partnersUsing)],
    ['Organizations that completed use', String(stats.partnersCompleted)],
  ]
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Published resources</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <StarRating value={stats.rating.average} />
            {stats.rating.average !== null && <span className="font-semibold">{stats.rating.average.toFixed(1)}</span>}
          </div>
          <span className="text-sm text-muted-foreground">
            {stats.rating.count ? `Average of ${plural(stats.rating.count, 'rating')}` : 'No ratings yet'}
          </span>
        </div>
        <dl className="flex flex-col">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3 py-1.5 text-sm">
              <dt>{label}</dt>
              <dd className="tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  )
}
