import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
}

interface OrgAvatarProps {
  name: string
  logoUrl?: string
  className?: string
}

/** An organization's logo, falling back to its initials. */
export function OrgAvatar({ name, logoUrl, className }: OrgAvatarProps) {
  return (
    <Avatar className={cn('rounded-md after:rounded-md', className)}>
      {logoUrl && <AvatarImage src={logoUrl} alt="" className="rounded-md" />}
      <AvatarFallback className="rounded-md text-xs">{initials(name)}</AvatarFallback>
    </Avatar>
  )
}
