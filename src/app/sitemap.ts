import type { AccountType } from '@/domain/types'

/**
 * Every screen in the two sitemaps in claude/app-fundamentals.md.
 * Routes, navigation and placeholder screens are all built from this tree.
 * The two account types are siloed: each has its own tree.
 */

/** Kinds of URL parameter; see src/app/screen-params.ts for samples and labels. */
export type ParamKind =
  | 'listId'
  | 'status'
  | 'pendingResourceId'
  | 'resourceId'
  | 'publishedResourceId'
  | 'feedbackId'
  | 'communityPartnerId'
  | 'organizationListId'
  | 'providerId'
  | 'providerListId'

export interface Screen {
  /** URL segment. A parameter segment is `:name` and needs `param`. */
  path: string
  title: string
  /** What the screen is for, from the spec. Shown on the placeholder. */
  description: string
  param?: ParamKind
  children?: Screen[]
  /** Behavior not yet specified in the spec. */
  unspecified?: boolean
}

/** A top-level screen of an account type's sitemap. */
export type Section = Screen

const viewResourceCP: Screen = {
  path: ':resourceId',
  param: 'resourceId',
  title: 'View a resource',
  description: 'Everything about one resource, with options to save it and give feedback.',
  children: [
    { path: 'feedback', title: 'All feedback', description: 'Feedback from Community Partners who used this resource.' },
    { path: 'give-feedback', title: 'Give feedback', description: 'The feedback flow for this resource.' },
    { path: 'changelog', title: 'Changelog', description: 'Updates the Provider has published for this resource.' },
  ],
}

const organizations = (): Section => ({
  path: 'my-network',
  title: 'My Network',
  description: 'Find Community Partners and Providers, and see the organizations you link with.',
  children: [
    {
      path: 'all',
      title: 'All organizations',
      description: 'Every organization on The Link.',
      children: [
        {
          path: 'community-partners',
          title: 'Community Partners',
          description: 'Organizations that find, use and give feedback on resources.',
          children: [
            {
              path: ':organizationId',
              param: 'communityPartnerId',
              title: 'View an organization',
              description: "A Community Partner's profile.",
              // Not in the spec's sitemap: the profile's "Organization's resources" rows open these (user decision).
              children: [
                {
                  path: 'status',
                  title: 'Resources by status',
                  description: "This organization's saved resources, by status.",
                  children: [
                    { path: ':status', param: 'status', title: 'Status', description: "This organization's saved resources with this status." },
                  ],
                },
                {
                  path: 'lists',
                  title: 'Lists',
                  description: "This organization's lists.",
                  children: [
                    { path: ':listId', param: 'organizationListId', title: 'List', description: 'Resources on this list.' },
                  ],
                },
              ],
            },
          ],
        },
        {
          path: 'providers',
          title: 'Providers',
          description: 'Organizations that publish resources.',
          children: [{ path: ':organizationId', param: 'providerId', title: 'View an organization', description: "A Provider's profile." }],
        },
      ],
    },
    {
      path: 'links',
      title: 'My Links',
      description: 'Organizations you have connected with on the platform.',
      unspecified: true,
    },
  ],
})

export const SITEMAP: Record<AccountType, Section[]> = {
  'community-partner': [
    {
      path: 'home',
      title: 'Home',
      description: 'What you have going on, and updates from your network.',
    },
    {
      path: 'explore',
      title: 'Explore',
      description: 'Discover resources by goal, type and audience, with picks for you.',
      children: [
        {
          path: 'find',
          title: 'Help me find a resource',
          description: 'A guided search for the right resource.',
        },
        viewResourceCP,
      ],
    },
    {
      // Split from Explore (user decision, December 2026): the full list with every filter.
      path: 'resources',
      title: 'Resources',
      description: 'Every resource on The Link, with all the filters.',
    },
    {
      path: 'my-resources',
      title: 'My Resources',
      description: "Everything on your organization's lists.",
      children: [
        {
          path: 'lists',
          title: 'All lists',
          description: 'Your lists. Each saved resource is on exactly one list.',
          children: [
            { path: ':listId', param: 'listId', title: 'View a list', description: 'Resources on this list with their progress, in tabs by status.' },
          ],
        },
        {
          path: 'status',
          title: 'Resources by status',
          description: 'Your saved resources across all lists, by status.',
          children: [
            { path: ':status', param: 'status', title: 'Status', description: 'Every saved resource with this status, across all lists.' },
          ],
        },
        {
          path: 'pending-feedback',
          title: 'Resources pending feedback',
          description: 'Resources you completed but have not given feedback on yet.',
          children: [
            { path: ':resourceId', param: 'pendingResourceId', title: 'Feedback flow', description: 'Give feedback on a resource you completed.' },
          ],
        },
      ],
    },
    organizations(),
    {
      path: 'profile',
      title: 'Profile',
      description: "Your organization's public profile. Details and resource use are tabs on the page (user decision).",
      children: [{ path: 'edit', title: 'Edit details', description: "Change your organization's details." }],
    },
  ],

  provider: [
    {
      path: 'home',
      title: 'Home',
      description: 'Your home feed.',
      unspecified: true,
    },
    {
      // In the top navigation wireframe but not in the Provider sitemap.
      path: 'explore',
      title: 'Explore',
      description: 'Shown in the top navigation wireframe. The spec does not yet say what Providers explore.',
      unspecified: true,
    },
    {
      path: 'my-resources',
      title: 'My Resources',
      description: 'The resources you publish, and how they are used.',
      children: [
        {
          path: 'published',
          title: 'Published resources',
          description: 'Every resource your organization has published.',
          children: [
            {
              path: ':resourceId',
              param: 'publishedResourceId',
              title: 'View a resource',
              description: 'One of your resources: details, feedback, usage and updates.',
              children: [
                {
                  path: 'details',
                  title: 'Details',
                  description: 'What Community Partners see about this resource.',
                  children: [{ path: 'edit', title: 'Edit details', description: "Change this resource's details." }],
                },
                {
                  path: 'feedback',
                  title: 'All feedback',
                  description: 'Feedback Community Partners have given on this resource.',
                  children: [
                    { path: ':feedbackId', param: 'feedbackId', title: 'Feedback page', description: 'One piece of feedback in full.' },
                  ],
                },
                { path: 'usage', title: 'Usage and stats', description: 'How Community Partners are using this resource.', unspecified: true },
                {
                  path: 'updates',
                  title: 'Updates',
                  description: 'Updates from feedback received, plus your own updates.',
                  unspecified: true,
                },
              ],
            },
          ],
        },
        {
          path: 'post',
          title: 'Post a resource',
          description: 'Publish a new resource.',
          children: [{ path: 'details', title: 'Resource details', description: 'Describe the new resource.' }],
        },
        {
          path: 'lists',
          title: 'My lists',
          description: "Your organization's lists.",
          unspecified: true,
          children: [
            { path: ':listId', param: 'providerListId', title: 'View a list', description: 'One of your lists.', unspecified: true },
          ],
        },
      ],
    },
    organizations(),
    {
      path: 'profile',
      title: 'Profile',
      description: "Your organization's public profile, with the resources it publishes (user decision).",
      children: [{ path: 'edit', title: 'Edit details', description: "Change your organization's details." }],
    },
  ],
}
