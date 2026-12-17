// Data model. CSV-backed entities mirror the columns in /data one-to-one.
// Generated entities (lists, list items, usage) have no CSV.

export type ProviderId = `pr-${string}`
export type CommunityPartnerId = `cp-${string}`
export type ResourceId = `res-${string}`
export type OrganizationId = ProviderId | CommunityPartnerId

export type AccountType = 'community-partner' | 'provider'

export interface Provider {
  id: ProviderId
  name: string
  logo_url: string
  website: string
  address_line_1: string
  city: string
  state: string
  zip_code: string
  contact_name: string
  contact_role: string
  contact_email: string
  contact_phone: string
  populations_served: string[]
  description: string
  resources_and_expertise: string[]
  cost_range: string
  adaptable: 'Yes' | 'No' | 'Limited'
  adaptation_notes: string
}

export interface CommunityPartner {
  id: CommunityPartnerId
  name: string
  logo_url: string
  registration_number: string
  website: string
  address_line_1: string
  city: string
  state: string
  zip_code: string
  contact_name: string
  contact_role: string
  contact_email: string
  contact_phone: string
  geographic_area: string[]
  organization_size: string
  staff_count: number
  year_founded: number
  populations_served: string[]
  /** Who the partner serves, from AUDIENCES: the first answer in Help me find a resource. */
  audiences: Audience[]
  vision_statement: string
  mission_statement: string
}

export interface Resource {
  id: ResourceId
  provider_id: ProviderId
  name: string
  category: string
  subcategory: string
  tags: string[]
  description: string
  link: string
  /** Bundled URL of its image; empty if it has none. */
  image_url: string
  /** One or two of COMMUNITY_GOALS. */
  community_goals: CommunityGoal[]
  /** Who it's for: one to three of AUDIENCES, filled in by the Provider (user decision). */
  audiences: Audience[]
  /** What it helps with: one or two of BARRIERS, filled in by the Provider (user decision). */
  barriers: Barrier[]
  /** When it was added to The Link (ISO date). */
  published_on: string
  // The CSV's `rating` column is not stored: rating is derived from feedback.
}

export type FeedbackUsed = 'Yes' | 'No' | 'Not yet'

export interface Feedback {
  id: string
  resource_id: ResourceId
  community_partner_id: CommunityPartnerId
  submitted_on: string // ISO date
  used: FeedbackUsed
  not_used_reason: string | null
  experience_rating: number | null
  goal: string | null
  goal_helpfulness: number | null
  goal_helpfulness_comment: string | null
  community_fit: number | null
  community_fit_comment: string | null
  suggested_change: string | null
  suggested_change_comment: string | null
  would_recommend: 'Yes' | 'No' | null
  recommend_reason: string | null
  private_note: string | null
}

export const STATUSES = [
  'want_to_use',
  'currently_using',
  'completed_use',
  'did_not_finish',
] as const
export type Status = (typeof STATUSES)[number]

export const STATUS_LABELS: Record<Status, string> = {
  want_to_use: 'Want to use',
  currently_using: 'Currently using',
  completed_use: 'Completed use',
  did_not_finish: 'Did not finish',
}

/** Resource types: categories and their subcategories (validated in scripts/validate-data.mjs). */
export const CATEGORIES = {
  'Tools & Materials': ['Guides', 'Tools', 'Data', 'Curricula', 'Templates', 'Evidence summaries'],
  'Expert Help': ['Consultation', 'Translation', 'Interpretation', 'Adaptation', 'Technical assistance'],
  'Training or Coaching': ['Workshops', 'Ongoing coaching', 'Skill-building', 'Mentoring'],
  'Connections & Networks': ['Peer exchange', 'Introductions', 'Expert referrals', 'Communities of practice'],
} as const satisfies Record<string, readonly string[]>
export type Category = keyof typeof CATEGORIES

/** The set list of community goals a resource supports (user decision: replaces free text). */
export const COMMUNITY_GOALS = [
  'Education and awareness',
  'Capacity building',
  'Service delivery',
  'Health outcomes',
  'Language access',
  'Community engagement',
  'Workforce support',
  'Data and evaluation',
  'Funding and sustainability',
  'Partnerships and networks',
] as const
export type CommunityGoal = (typeof COMMUNITY_GOALS)[number]

/**
 * Who a resource is for (user decision, December 2026). Providers pick these; tags cover
 * anything else. Community Partners pick from the same list for their profile.
 */
export const AUDIENCES = [
  'Older adults',
  'Children and youth',
  'Parents and caregivers',
  'Immigrants and refugees',
  'People with limited English',
  'Farmworkers',
  'Rural communities',
  'Low-income households',
  'People with disabilities',
  'Native American and Indigenous communities',
  'Faith communities',
  'Our staff and volunteers',
] as const
export type Audience = (typeof AUDIENCES)[number]

/** What gets in the way: the barriers a resource helps with (user story, Help me find a resource). */
export const BARRIERS = [
  'Language barriers',
  'Attendance and engagement',
  'Lack of skills or experience in the community',
  'Not enough knowledge or information',
] as const
export type Barrier = (typeof BARRIERS)[number]

/** A Community Partner's own list. Lists hold resources only. */
export interface List {
  id: string
  community_partner_id: CommunityPartnerId
  name: string
  created_on: string
}

/** Membership of a resource on a list. One per (partner, resource). */
export interface ListItem {
  id: string
  community_partner_id: CommunityPartnerId
  list_id: string
  resource_id: ResourceId
  status: Status
  added_on: string
  status_changed_on: string
}

/** Append-only status history. Survives removal from a list. */
export interface UsageEvent {
  id: string
  community_partner_id: CommunityPartnerId
  resource_id: ResourceId
  status: Status
  on: string
  source: 'save' | 'user' | 'feedback-prompt'
}

/** A change a Provider published for a resource: the resource's changelog. */
export interface ResourceUpdate {
  id: string
  resource_id: ResourceId
  provider_id: ProviderId
  published_on: string // ISO date
  title: string
  summary: string
  /** The update answers a suggested change in feedback. */
  prompted_by_feedback: boolean
}

/**
 * Two organizations that have linked on The Link. Links are mutual: one record
 * per pair, ids in sorted order. How linking works is not yet specified.
 */
export interface Link {
  id: string
  organization_a_id: OrganizationId
  organization_b_id: OrganizationId
  linked_on: string // ISO date
}

/** How Explore's Browse tab sorts resources. */
export const EXPLORE_SORTS = {
  completed: 'Most completed',
  rated: 'Highest rated',
  saved: 'Most saved',
  newest: 'Newest',
} as const
export type ExploreSort = keyof typeof EXPLORE_SORTS

/**
 * A saved Help me find a resource search: its answers and step, as the flow's URL query
 * (src/domain/guided-search.ts). Opening it resumes the flow where it was saved (user decision).
 */
export interface GuidedSearch {
  id: string
  community_partner_id: CommunityPartnerId
  name: string
  /** The flow's URL query, without the leading "?". */
  search: string
  saved_on: string
}

/** A partner's last Explore search, for "Continue your last search" on Home. One per partner. */
export interface RecentSearch {
  id: string
  community_partner_id: CommunityPartnerId
  /** Explore's URL query, without the leading "?" (src/domain/explore.ts). */
  search: string
  searched_on: string
}

/**
 * A resource a partner opened, for "Pick up where you left off" on Home. Latest last; a resource
 * viewed again moves to the end, and only the most recent few per partner are kept.
 */
export interface RecentView {
  id: string
  community_partner_id: CommunityPartnerId
  resource_id: ResourceId
  viewed_on: string
}

export const NOT_INTERESTED_REASONS = [
  'Not relevant to our work',
  'We use something similar',
  'Not right for our community',
  'Other',
] as const
export type NotInterestedReason = (typeof NOT_INTERESTED_REASONS)[number]

/**
 * "Not interested" on a recommendation (claude/lists.md): hides it from this
 * partner's recommendations. Not a list or status action. Starts empty.
 */
export interface NotInterested {
  community_partner_id: CommunityPartnerId
  resource_id: ResourceId
  reason: NotInterestedReason
  on: string
}

export interface DemoData {
  providers: Provider[]
  communityPartners: CommunityPartner[]
  resources: Resource[]
  feedback: Feedback[]
  lists: List[]
  listItems: ListItem[]
  usageEvents: UsageEvent[]
  resourceUpdates: ResourceUpdate[]
  links: Link[]
  guidedSearches: GuidedSearch[]
  recentSearches: RecentSearch[]
  recentViews: RecentView[]
  notInterested: NotInterested[]
}
