import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { STATUSES, STATUS_LABELS, type ResourceId, type Status } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'

interface StatusSelectProps {
  resourceId: ResourceId
  /** Without a status (the resource isn't saved yet) the select is disabled. */
  status?: Status
  /** Names the resource for screen readers when several selects share a page. */
  resourceName?: string
  size?: 'sm' | 'default'
  className?: string
}

/** Change a saved resource's status. Any status can be chosen at any time (claude/lists.md). */
export function StatusSelect({ resourceId, status, resourceName, size = 'default', className }: StatusSelectProps) {
  const setStatus = useDemoStore((s) => s.setStatus)
  return (
    <Select value={status ?? ''} disabled={!status} onValueChange={(value) => setStatus(resourceId, value as Status)}>
      <SelectTrigger size={size} className={className} aria-label={resourceName ? `Status of ${resourceName}` : 'Status'}>
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        {STATUSES.map((s) => (
          <SelectItem key={s} value={s}>
            {STATUS_LABELS[s]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
