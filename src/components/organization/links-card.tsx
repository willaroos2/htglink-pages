import { OrgStack } from '@/components/resource/org-stack'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { plural } from '@/lib/format'

type Org = { id: string; name: string; logo_url?: string }

interface LinkGroup {
  label: string
  linked: Org[]
  /** How many of them the viewer is also linked with. Omit on your own profile. */
  inCommon?: number
}

/** "Links and connections": who the organization is linked with, by type. */
export function LinksCard({ groups }: { groups: LinkGroup[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Links and connections</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-2">
        {groups.map((g) => (
          <section key={g.label} className="flex flex-col gap-2" aria-label={g.label}>
            <h3 className="text-sm font-medium">{g.label}</h3>
            {g.linked.length ? (
              <>
                <OrgStack orgs={g.linked} max={4} />
                <p className="text-sm text-muted-foreground">
                  {plural(g.linked.length, 'link')}
                  {g.inCommon !== undefined && ` · ${g.inCommon} in common`}
                </p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">No links yet</p>
            )}
          </section>
        ))}
      </CardContent>
    </Card>
  )
}
