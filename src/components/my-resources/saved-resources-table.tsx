import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { SavedRow } from '@/domain/selectors'
import { RatingSummary } from './rating-summary'
import { SavedResourceActions } from './saved-resource-actions'
import { StatusSelect } from './status-select'

const MAX_TAGS = 2

function Tags({ tags }: { tags: string[] }) {
  const rest = tags.length - MAX_TAGS
  return (
    <div className="flex flex-wrap gap-1">
      {tags.slice(0, MAX_TAGS).map((t) => (
        <Badge key={t} variant="outline">
          {t}
        </Badge>
      ))}
      {rest > 0 && <Badge variant="outline">+{rest}</Badge>}
    </div>
  )
}

const resourcePath = (row: SavedRow) => explorePaths.resource(row.resource.id)

/**
 * Saved resources as a table (tablet and desktop) or stacked rows (phone).
 * Columns follow the My Resources wireframe: name, provider, category, tags,
 * rating, actions. Status is changed in the actions column.
 */
export function SavedResourcesTable({ rows, showList = false }: { rows: SavedRow[]; showList?: boolean }) {
  return (
    <>
      <Table className="hidden md:table">
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Provider</TableHead>
            {showList && <TableHead>List</TableHead>}
            <TableHead>Category</TableHead>
            <TableHead className="hidden lg:table-cell">Tags</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.item.id}>
              <TableCell className="max-w-56 font-medium whitespace-normal">
                <Link to={resourcePath(row)} className="hover:underline">
                  {row.resource.name}
                </Link>
              </TableCell>
              <TableCell className="max-w-40 whitespace-normal text-muted-foreground">{row.providerName}</TableCell>
              {showList && <TableCell className="max-w-40 whitespace-normal">{row.list.name}</TableCell>}
              <TableCell className="max-w-40 whitespace-normal">
                {row.resource.category}
                <span className="block text-xs text-muted-foreground">{row.resource.subcategory}</span>
              </TableCell>
              <TableCell className="hidden max-w-48 whitespace-normal lg:table-cell">
                <Tags tags={row.resource.tags} />
              </TableCell>
              <TableCell>
                <RatingSummary rating={row.rating} ownRating={row.ownRating} />
              </TableCell>
              <TableCell>
                <div className="flex items-center justify-end gap-1">
                  <StatusSelect resourceId={row.resource.id} status={row.item.status} resourceName={row.resource.name} size="sm" className="w-36" />
                  <SavedResourceActions row={row} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <ul className="flex flex-col divide-y md:hidden">
        {rows.map((row) => (
          <li key={row.item.id} className="flex flex-col gap-2 py-3 first:pt-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 flex-col gap-0.5">
                <Link to={resourcePath(row)} className="text-sm font-medium hover:underline">
                  {row.resource.name}
                </Link>
                <span className="text-xs text-muted-foreground">
                  {row.providerName} · {row.resource.category} / {row.resource.subcategory}
                  {showList && ` · ${row.list.name}`}
                </span>
              </div>
              <SavedResourceActions row={row} />
            </div>
            <Tags tags={row.resource.tags} />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <RatingSummary rating={row.rating} ownRating={row.ownRating} />
              <StatusSelect resourceId={row.resource.id} status={row.item.status} resourceName={row.resource.name} size="sm" className="w-40" />
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
