import { OrgCard } from '@/components/network/org-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { NetworkOrg, OrgRecommendation } from '@/domain/network'
import type { AccountType } from '@/domain/types'

interface RecommendedOrgsProps {
  recommendations: OrgRecommendation[]
  accountType: AccountType
  onLinkChange: (org: NetworkOrg, linked: boolean) => void
}

/** A shelf of organizations to link with, above All organizations (like Picked for you on Explore). */
export function RecommendedOrgs({ recommendations, accountType, onLinkChange }: RecommendedOrgsProps) {
  if (!recommendations.length) return null
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="font-heading text-xl font-semibold tracking-tight">Recommended links</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recommendations.map(({ org, reason }) => (
            <li key={org.id}>
              <OrgCard org={org} accountType={accountType} onLinkChange={onLinkChange} reason={reason} />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
