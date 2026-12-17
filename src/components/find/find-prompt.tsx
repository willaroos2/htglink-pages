import { Compass } from 'lucide-react'
import { Link } from 'react-router'
import { explorePaths } from '@/app/paths'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * "Not sure where to start?", leading to Help me find a resource. In Explore's header, and
 * under the top navigation's search while it has focus.
 */
export function FindPrompt({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <div className={cn('flex flex-col gap-3 rounded-lg bg-muted p-3 sm:flex-row sm:items-center sm:gap-4 sm:pl-4', className)}>
      <span className="text-sm">Not sure where to start?</span>
      <Button asChild size="sm" className="w-fit">
        <Link to={explorePaths.find} onClick={onNavigate}>
          <Compass data-icon="inline-start" />
          Help me find something
        </Link>
      </Button>
    </div>
  )
}
