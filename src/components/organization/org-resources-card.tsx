import { Link } from 'react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export interface ResourceRow {
  label: string
  count: number
  to: string
}

interface OrgResourcesCardProps {
  byStatus: ResourceRow[]
  lists: ResourceRow[]
  className?: string
}

/** "Organization's resources": saved resources by status and by list. Rows with resources link to them. */
export function OrgResourcesCard({ byStatus, lists, className }: OrgResourcesCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Organization's resources</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <RowGroup heading="By status" rows={byStatus} />
        <RowGroup heading="Lists" rows={lists} empty="No lists yet" />
      </CardContent>
    </Card>
  )
}

function RowGroup({ heading, rows, empty }: { heading: string; rows: ResourceRow[]; empty?: string }) {
  return (
    <section className="flex flex-col gap-1" aria-label={heading}>
      <h3 className="text-xs font-medium text-muted-foreground">{heading}</h3>
      {rows.length === 0 && empty && <p className="text-sm text-muted-foreground">{empty}</p>}
      <ul className="flex flex-col">
        {rows.map((r) => (
          <li key={r.to}>
            {r.count > 0 ? (
              <Link
                to={r.to}
                className="-mx-2 flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
              >
                <span className="underline underline-offset-4">{r.label}</span>
                <span className="tabular-nums">{r.count}</span>
              </Link>
            ) : (
              <span className="flex items-center justify-between gap-3 py-1.5 text-sm text-muted-foreground">
                <span>{r.label}</span>
                <span className="tabular-nums">0</span>
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
