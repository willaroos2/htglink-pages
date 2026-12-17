// Seed data. The CSVs in /data are the source; they are bundled at build time.
// See scripts/generate-data.py (how they were made) and scripts/validate-data.mjs (rules).
import providersCsv from '../../data/providers.csv?raw'
import communityPartnersCsv from '../../data/community-partners.csv?raw'
import resourcesCsv from '../../data/resources.csv?raw'
import feedbackCsv from '../../data/feedback.csv?raw'
import listsCsv from '../../data/lists.csv?raw'
import listItemsCsv from '../../data/list-items.csv?raw'
import usageEventsCsv from '../../data/usage-events.csv?raw'
import resourceUpdatesCsv from '../../data/resource-updates.csv?raw'
import linksCsv from '../../data/links.csv?raw'
import recentSearchesCsv from '../../data/recent-searches.csv?raw'
import recentViewsCsv from '../../data/recent-views.csv?raw'
import guidedSearchesCsv from '../../data/guided-searches.csv?raw'
import type {
  CommunityPartner,
  DemoData,
  Feedback,
  GuidedSearch,
  Link,
  List,
  ListItem,
  Provider,
  Resource,
  ResourceUpdate,
  RecentSearch,
  RecentView,
  UsageEvent,
} from '@/domain/types'
import { parseCsv } from './csv'

const logoUrls = import.meta.glob('../../data/logos/*.svg', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** Map a CSV `logo_url` such as `logos/cp-001.svg` to its bundled URL. */
function logo(path: string): string {
  return logoUrls[`../../data/${path}`] ?? ''
}

const imageUrls = import.meta.glob('../../data/resource images/*.{png,jpg,jpeg,JPG}', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** Map a CSV `image_url` such as `resource images/teachers.png` to its bundled URL. */
function resourceImage(path: string): string {
  return imageUrls[`../../data/${path}`] ?? ''
}

const list = (value: string) =>
  value
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
const orNull = (value: string) => (value === '' ? null : value)
const numOrNull = (value: string) => (value === '' ? null : Number(value))

function toProvider(r: Record<string, string>): Provider {
  return {
    ...(r as unknown as Provider),
    logo_url: logo(r.logo_url),
    populations_served: list(r.populations_served),
    resources_and_expertise: list(r.resources_and_expertise),
    adaptable: r.adaptable as Provider['adaptable'],
  }
}

function toCommunityPartner(r: Record<string, string>): CommunityPartner {
  return {
    ...(r as unknown as CommunityPartner),
    logo_url: logo(r.logo_url),
    geographic_area: list(r.geographic_area),
    populations_served: list(r.populations_served),
    audiences: list(r.audiences) as CommunityPartner['audiences'],
    staff_count: Number(r.staff_count),
    year_founded: Number(r.year_founded),
  }
}

function toResource(r: Record<string, string>): Resource {
  return {
    id: r.id as Resource['id'],
    provider_id: r.provider_id as Resource['provider_id'],
    name: r.name,
    category: r.category,
    subcategory: r.subcategory,
    tags: list(r.tags),
    description: r.description,
    link: r.link,
    image_url: resourceImage(r.image_url),
    community_goals: list(r.community_goals) as Resource['community_goals'],
    audiences: list(r.audiences) as Resource['audiences'],
    barriers: list(r.barriers) as Resource['barriers'],
    published_on: r.published_on,
  }
}

function toFeedback(r: Record<string, string>): Feedback {
  return {
    id: r.id,
    resource_id: r.resource_id as Feedback['resource_id'],
    community_partner_id: r.community_partner_id as Feedback['community_partner_id'],
    submitted_on: r.submitted_on,
    used: r.used as Feedback['used'],
    not_used_reason: orNull(r.not_used_reason),
    experience_rating: numOrNull(r.experience_rating),
    goal: orNull(r.goal),
    goal_helpfulness: numOrNull(r.goal_helpfulness),
    goal_helpfulness_comment: orNull(r.goal_helpfulness_comment),
    community_fit: numOrNull(r.community_fit),
    community_fit_comment: orNull(r.community_fit_comment),
    suggested_change: orNull(r.suggested_change),
    suggested_change_comment: orNull(r.suggested_change_comment),
    would_recommend: orNull(r.would_recommend) as Feedback['would_recommend'],
    recommend_reason: orNull(r.recommend_reason),
    private_note: orNull(r.private_note),
  }
}

function toResourceUpdate(r: Record<string, string>): ResourceUpdate {
  return {
    id: r.id,
    resource_id: r.resource_id as ResourceUpdate['resource_id'],
    provider_id: r.provider_id as ResourceUpdate['provider_id'],
    published_on: r.published_on,
    title: r.title,
    summary: r.summary,
    prompted_by_feedback: r.prompted_by_feedback === 'Yes',
  }
}

// Generated CSVs have no list-valued or nullable columns, so rows map directly.
const asList = (r: Record<string, string>) => r as unknown as List
const asListItem = (r: Record<string, string>) => r as unknown as ListItem
const asUsageEvent = (r: Record<string, string>) => r as unknown as UsageEvent
const asLink = (r: Record<string, string>) => r as unknown as Link
const asRecentSearch = (r: Record<string, string>) => r as unknown as RecentSearch
const asRecentView = (r: Record<string, string>) => r as unknown as RecentView
const asGuidedSearch = (r: Record<string, string>) => r as unknown as GuidedSearch

const SEED: DemoData = Object.freeze({
  providers: parseCsv(providersCsv).map(toProvider),
  communityPartners: parseCsv(communityPartnersCsv).map(toCommunityPartner),
  resources: parseCsv(resourcesCsv).map(toResource),
  feedback: parseCsv(feedbackCsv).map(toFeedback),
  lists: parseCsv(listsCsv).map(asList),
  listItems: parseCsv(listItemsCsv).map(asListItem),
  usageEvents: parseCsv(usageEventsCsv).map(asUsageEvent),
  resourceUpdates: parseCsv(resourceUpdatesCsv).map(toResourceUpdate),
  links: parseCsv(linksCsv).map(asLink),
  guidedSearches: parseCsv(guidedSearchesCsv).map(asGuidedSearch),
  recentSearches: parseCsv(recentSearchesCsv).map(asRecentSearch),
  recentViews: parseCsv(recentViewsCsv).map(asRecentView),
  notInterested: [],
})

/** A fresh deep copy of the seed, so state can never mutate it. */
export function createSeed(): DemoData {
  return structuredClone(SEED)
}
