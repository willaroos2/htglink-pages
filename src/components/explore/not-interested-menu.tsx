import { EyeOff, MoreHorizontal } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { NOT_INTERESTED_REASONS, type Resource } from '@/domain/types'
import { useDemoStore } from '@/store/demo-store'

/**
 * "Not interested" on a recommendation (claude/lists.md): pick a reason and it's
 * hidden from your recommendations. Not a list or status action. A toast offers Undo.
 */
export function NotInterestedMenu({ resource, labelled = false }: { resource: Pick<Resource, 'id' | 'name'>; labelled?: boolean }) {
  const markNotInterested = useDemoStore((s) => s.markNotInterested)
  const clearNotInterested = useDemoStore((s) => s.clearNotInterested)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {labelled ? (
          <Button variant="ghost" size="sm">
            <EyeOff data-icon="inline-start" />
            Not interested<span className="sr-only"> in {resource.name}</span>
          </Button>
        ) : (
          <Button variant="ghost" size="icon-sm" aria-label={`More for ${resource.name}`}>
            <MoreHorizontal />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="flex items-center gap-2">
          <EyeOff className="size-4" aria-hidden />
          Not interested
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Tell us why</DropdownMenuLabel>
        {NOT_INTERESTED_REASONS.map((reason) => (
          <DropdownMenuItem
            key={reason}
            onSelect={() => {
              markNotInterested(resource.id, reason)
              toast(`${resource.name} is hidden from your recommendations`, {
                action: { label: 'Undo', onClick: () => clearNotInterested(resource.id) },
              })
            }}
          >
            {reason}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
