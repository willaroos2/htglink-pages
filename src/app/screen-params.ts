// Sample values and labels for URL parameters, so placeholder screens can
// link to real seed data and show what they are about.
import { pendingFeedback } from '@/domain/selectors'
import { STATUSES, STATUS_LABELS, type DemoData, type Status } from '@/domain/types'
import type { Session } from '@/store/demo-store'
import type { ParamKind } from './sitemap'

export interface ParamOption {
  value: string
  label: string
}

/** How many sample links a placeholder shows for long collections. */
const MAX_SAMPLES = 3

type Params = Record<string, string | undefined>

/** Example values for a parameter, scoped to the signed-in organization. */
export function paramSamples(kind: ParamKind, data: DemoData, session: Session, params: Params): ParamOption[] {
  const resourceName = (id: string) => data.resources.find((r) => r.id === id)?.name ?? id
  switch (kind) {
    case 'listId':
      return data.lists
        .filter((l) => l.community_partner_id === session.communityPartnerId)
        .map((l) => ({ value: l.id, label: l.name }))
    case 'status':
      return STATUSES.map((s) => ({ value: s, label: STATUS_LABELS[s] }))
    case 'pendingResourceId':
      return pendingFeedback(data, session.communityPartnerId).map((i) => ({
        value: i.resource_id,
        label: resourceName(i.resource_id),
      }))
    case 'resourceId':
      return data.resources.slice(0, MAX_SAMPLES).map((r) => ({ value: r.id, label: r.name }))
    case 'publishedResourceId':
      return data.resources
        .filter((r) => r.provider_id === session.providerId)
        .slice(0, MAX_SAMPLES)
        .map((r) => ({ value: r.id, label: r.name }))
    case 'feedbackId':
      return data.feedback
        .filter((f) => f.resource_id === params.resourceId)
        .slice(0, MAX_SAMPLES)
        .map((f) => ({ value: f.id, label: feedbackLabel(data, f.id) }))
    case 'communityPartnerId':
      return data.communityPartners.slice(0, MAX_SAMPLES).map((o) => ({ value: o.id, label: o.name }))
    case 'organizationListId':
      return data.lists
        .filter((l) => l.community_partner_id === params.organizationId)
        .map((l) => ({ value: l.id, label: l.name }))
    case 'providerId':
      return data.providers.slice(0, MAX_SAMPLES).map((o) => ({ value: o.id, label: o.name }))
    case 'providerListId':
      return [] // Provider lists are not specified yet, so there is no seed data.
  }
}

function feedbackLabel(data: DemoData, feedbackId: string) {
  const f = data.feedback.find((x) => x.id === feedbackId)
  const org = data.communityPartners.find((o) => o.id === f?.community_partner_id)
  return `Feedback from ${org?.name ?? 'a Community Partner'}`
}

/** Label for a parameter value, or undefined if it does not exist for this organization. */
export function paramLabel(
  kind: ParamKind,
  value: string,
  data: DemoData,
  session: Session,
  params: Params,
): string | undefined {
  switch (kind) {
    case 'status':
      return STATUS_LABELS[value as Status]
    case 'feedbackId': {
      const f = data.feedback.find((x) => x.id === value && x.resource_id === params.resourceId)
      return f && feedbackLabel(data, f.id)
    }
    case 'resourceId':
    case 'pendingResourceId':
      return data.resources.find((r) => r.id === value)?.name
    case 'listId':
    case 'publishedResourceId':
    case 'communityPartnerId':
    case 'organizationListId':
    case 'providerId':
    case 'providerListId':
      return paramSamples(kind, data, session, params).find((o) => o.value === value)?.label ??
        lookupAll(kind, value, data, session)
  }
}

// paramSamples is capped; look up the full collection for valid values beyond the samples.
function lookupAll(kind: ParamKind, value: string, data: DemoData, session: Session) {
  switch (kind) {
    case 'publishedResourceId':
      return data.resources.find((r) => r.id === value && r.provider_id === session.providerId)?.name
    case 'communityPartnerId':
      return data.communityPartners.find((o) => o.id === value)?.name
    case 'providerId':
      return data.providers.find((o) => o.id === value)?.name
    default:
      return undefined
  }
}
