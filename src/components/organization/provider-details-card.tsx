import { DetailList } from '@/components/resource/detail-list'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Provider } from '@/domain/types'

/** A Provider's public details, in a narrow column. */
export function ProviderDetailsCard({ organization: o }: { organization: Provider }) {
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
            { label: 'Resources and expertise', value: o.resources_and_expertise.join(', ') },
            { label: 'Cost', value: o.cost_range },
            { label: 'Adaptable', value: o.adaptation_notes ? `${o.adaptable}. ${o.adaptation_notes}` : o.adaptable },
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
          ]}
        />
      </CardContent>
    </Card>
  )
}
