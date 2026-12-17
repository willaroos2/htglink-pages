import { Globe, HandCoins, MapPin, SlidersHorizontal, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { organizationPath } from '@/app/paths'
import { OrgAvatar } from '@/components/layout/org-avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Provider } from '@/domain/types'

/** The Provider behind a resource. Cost and adaptability are the Provider's, not the resource's. */
export function AboutProvider({ provider }: { provider: Provider }) {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <OrgAvatar name={provider.name} logoUrl={provider.logo_url} className="size-14 shrink-0" />
        <h2 className="min-w-40 flex-1 font-heading text-lg leading-snug font-semibold">About {provider.name}</h2>
        <Button asChild variant="outline">
          <Link to={organizationPath('community-partner', provider.id)}>
            View Provider<span className="sr-only">, {provider.name}</span>
          </Link>
        </Button>
      </div>
      <p className="max-w-prose text-sm leading-relaxed">{provider.description}</p>
      <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <Fact icon={HandCoins} label="Cost" value={provider.cost_range} />
        <Fact icon={MapPin} label="Location" value={`${provider.city}, ${provider.state}`} />
        <Fact
          icon={SlidersHorizontal}
          label="Adaptable"
          value={provider.adaptation_notes ? `${provider.adaptable}. ${provider.adaptation_notes}` : provider.adaptable}
        />
        <Fact
          icon={Globe}
          label="Website"
          value={
            <a href={provider.website} target="_blank" rel="noreferrer" className="break-all underline underline-offset-4">
              {provider.website.replace(/^https?:\/\//, '')}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          }
        />
      </dl>
      <dl className="grid gap-x-6 gap-y-5 border-t pt-5 sm:grid-cols-2">
        <Chips label="Populations served" values={provider.populations_served} />
        <Chips label="Resources and expertise" values={provider.resources_and_expertise} />
      </dl>
    </section>
  )
}

function Fact({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: ReactNode }) {
  return (
    <div className="relative flex flex-col pl-8">
      <dt className="text-sm text-muted-foreground">
        <Icon aria-hidden className="absolute top-0 left-0 size-5" />
        {label}
      </dt>
      <dd className="text-sm font-medium">{value}</dd>
    </div>
  )
}

function Chips({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="flex flex-wrap gap-1.5">
        {values.map((v) => (
          <Badge key={v} variant="secondary" className="h-auto whitespace-normal">
            {v}
          </Badge>
        ))}
      </dd>
    </div>
  )
}
