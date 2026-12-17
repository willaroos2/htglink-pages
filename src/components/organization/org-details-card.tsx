import { DetailList } from '@/components/resource/detail-list'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { CommunityPartner } from '@/domain/types'

/** A Community Partner's public details, in a narrow column. */
export function OrgDetailsCard({ organization: o }: { organization: CommunityPartner }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-lg font-semibold">Organization details</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <DetailList
          layout="stacked"
          items={[
            { label: 'Populations served', value: o.populations_served.join(', ') },
            { label: 'Geographic area served', value: o.geographic_area.join('; ') },
            {
              label: 'Contact',
              value: (
                <span className="flex flex-col">
                  <span>
                    {o.contact_name}, {o.contact_role}
                  </span>
                  <a href={`mailto:${o.contact_email}`} className="break-all underline underline-offset-4">
                    {o.contact_email}
                  </a>
                  <span>{o.contact_phone}</span>
                </span>
              ),
            },
            { label: 'Address', value: `${o.address_line_1}, ${o.city}, ${o.state} ${o.zip_code}` },
            { label: 'Mission', value: o.mission_statement },
            { label: 'Vision', value: o.vision_statement },
            { label: 'Organization size', value: `${o.organization_size} people (${o.staff_count} staff)` },
            { label: 'Year founded', value: String(o.year_founded) },
          ]}
        />
      </CardContent>
    </Card>
  )
}
