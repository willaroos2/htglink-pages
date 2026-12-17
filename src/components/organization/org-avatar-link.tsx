import { Link } from 'react-router'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { organizationPath } from '@/app/paths'
import type { OrganizationId } from '@/domain/types'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

interface OrgAvatarLinkProps {
  organization: { id: string; name: string; logo_url?: string }
  className?: string
}

/** An organization's avatar that opens its profile. Hover or focus shows the name. */
export function OrgAvatarLink({ organization: o, className }: OrgAvatarLinkProps) {
  const accountType = useDemoStore((s) => s.session.accountType)
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          to={organizationPath(accountType, o.id as OrganizationId)}
          aria-label={o.name}
          className="relative shrink-0 rounded-md outline-none hover:z-10 focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <OrgAvatar name={o.name} logoUrl={o.logo_url} className={cn('transition-opacity hover:opacity-80', className)} />
        </Link>
      </TooltipTrigger>
      <TooltipContent>{o.name}</TooltipContent>
    </Tooltip>
  )
}
