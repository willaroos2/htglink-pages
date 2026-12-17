import { OrgAvatarLink } from '@/components/organization/org-avatar-link'
import { AvatarGroupCount } from '@/components/ui/avatar'

interface OrgStackProps {
  orgs: { id: string; name: string; logo_url?: string }[]
  /** How many avatars to show before the "+N" count. */
  max?: number
}

/** Overlapping organization avatars, each opening that organization's profile, with a count of the rest. */
export function OrgStack({ orgs, max = 3 }: OrgStackProps) {
  if (!orgs.length) return null
  const rest = orgs.length - max
  return (
    <ul className="flex -space-x-2">
      {orgs.slice(0, max).map((o) => (
        <li key={o.id} className="flex">
          <OrgAvatarLink organization={o} className="size-9 ring-2 ring-background" />
        </li>
      ))}
      {rest > 0 && (
        <li className="flex">
          <AvatarGroupCount className="size-9 rounded-md text-xs ring-2 ring-background">+{rest}</AvatarGroupCount>
        </li>
      )}
    </ul>
  )
}
