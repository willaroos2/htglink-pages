import { Check, ChevronDown, Plus, Unlink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { linkedOrganizationIds } from '@/domain/selectors'
import type { OrganizationId } from '@/domain/types'
import { signedInOrganization, useDemoStore } from '@/store/demo-store'

interface LinkButtonProps {
  organizationId: OrganizationId
  organizationName: string
  size?: 'default' | 'sm'
  /** After linking or unlinking, for example to confirm it when the card leaves the list. */
  onChange?: (linked: boolean) => void
}

/**
 * Link the signed-in organization with this one, or unlink.
 * Links are mutual and immediate; how linking works is not yet specified.
 */
export function LinkButton({ organizationId, organizationName, size = 'default', onChange }: LinkButtonProps) {
  const linked = useDemoStore((s) => linkedOrganizationIds(s.data, signedInOrganization(s.session)).has(organizationId))
  const linkWith = useDemoStore((s) => s.linkWith)
  const unlinkFrom = useDemoStore((s) => s.unlinkFrom)

  if (!linked) {
    return (
      <Button
        size={size}
        onClick={() => {
          linkWith(organizationId)
          onChange?.(true)
        }}
      >
        <Plus />
        Link
      </Button>
    )
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size={size}>
          <Check />
          Linked
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem variant="destructive" onSelect={() => {
            unlinkFrom(organizationId)
            onChange?.(false)
          }}
        >
          <Unlink />
          Unlink from {organizationName}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
