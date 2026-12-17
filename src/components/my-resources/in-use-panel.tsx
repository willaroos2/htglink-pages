import { explorePaths } from '@/app/paths'
import { ResourceCard } from '@/components/resource/resource-card'
import type { SavedRow } from '@/domain/selectors'
import { plural } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useDemoStore } from '@/store/demo-store'

/**
 * Currently using: every resource in use, as standard cards in a grid on a dark panel, like
 * Home's feedback banner (user decision: no sideways scrolling, no dark cards).
 */
export function InUsePanel({ rows }: { rows: SavedRow[] }) {
  const providers = useDemoStore((s) => s.data.providers)
  return (
    <section
      aria-labelledby="in-use"
      className="flex flex-col gap-5 rounded-3xl bg-primary p-5 text-primary-foreground shadow-tile md:p-8"
    >
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h2 id="in-use" className="font-heading text-xl font-semibold tracking-tight">
          Currently using
        </h2>
        <p className="opacity-80">{plural(rows.length, 'resource')}</p>
      </div>
      {rows.length ? (
        <ul className={cn('grid gap-4 md:grid-cols-2 lg:gap-5', rows.length !== 2 && rows.length !== 4 && 'lg:grid-cols-3')}>
          {rows.map(({ item, resource, providerName }) => (
            <li key={item.id} className="min-w-0">
              <ResourceCard
                resource={resource}
                to={explorePaths.resource(resource.id)}
                provider={providers.find((p) => p.id === resource.provider_id) ?? { id: resource.provider_id, name: providerName }}
                status
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="opacity-80">Set a saved resource to “Currently using” and it will show here.</p>
      )}
    </section>
  )
}
