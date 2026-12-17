import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createSeed } from '@/data/seed'
import type {
  AccountType,
  CommunityPartnerId,
  DemoData,
  ListItem,
  ProviderId,
  OrganizationId,
  ResourceId,
  NotInterestedReason,
  Status,
} from '@/domain/types'
import * as workflow from '@/domain/workflow'

/**
 * Bump whenever the shape of DemoData or the seed data changes (including CSV edits).
 * Saved data with any other version is discarded and the seed is loaded.
 */
export const SCHEMA_VERSION = 16
export const STORAGE_KEY = 'htlink-demo'

export interface Session {
  accountType: AccountType
  communityPartnerId: CommunityPartnerId
  providerId: ProviderId
}

interface PersistedState {
  session: Session
  data: DemoData
}

interface DemoState extends PersistedState {
  switchAccount: (accountType: AccountType) => void
  restartDemo: () => void
  // Community Partner actions. Each one runs a function from src/domain/workflow.ts.
  saveToList: (resourceId: ResourceId, listId: string) => void
  /** Creates a list and saves the resource to it. Returns the new list's id. */
  saveToNewList: (resourceId: ResourceId, listName: string) => string
  setStatus: (resourceId: ResourceId, status: Status) => void
  removeFromList: (resourceId: ResourceId) => void
  /** Puts a resource back as it was before a save; deletes `createdListId`, a list made for that save. */
  undoSave: (resourceId: ResourceId, previous: ListItem | undefined, createdListId?: string) => void
  /** Creates an empty list. Returns its id. */
  createList: (name: string) => string
  renameList: (listId: string, name: string) => void
  deleteList: (listId: string) => void
  markNotInterested: (resourceId: ResourceId, reason: NotInterestedReason) => void
  /** Remembers the last Explore search (its URL query). */
  recordSearch: (search: string) => void
  /** Remembers that the partner opened a resource (Pick up where you left off). */
  recordView: (resourceId: ResourceId) => void
  /** Saves (or, with an id, updates) a Help me find a resource search. Returns its id. */
  saveGuidedSearch: (search: { id?: string; name: string; search: string }) => string
  /** Saves (or replaces) the partner's feedback on a resource. */
  saveFeedback: (resourceId: ResourceId, fields: Parameters<typeof workflow.saveFeedback>[3]) => void
  /** Without a resource, shows all of this partner's hidden recommendations again. */
  clearNotInterested: (resourceId?: ResourceId) => void
  // Either account type: link the signed-in organization with another, or unlink.
  linkWith: (organizationId: OrganizationId) => void
  unlinkFrom: (organizationId: OrganizationId) => void
}

/** The organization the demo is signed in as, for the current account type. */
export function signedInOrganization(session: Session): OrganizationId {
  return session.accountType === 'community-partner' ? session.communityPartnerId : session.providerId
}

function initialState(): PersistedState {
  const data = createSeed()
  return {
    session: {
      accountType: 'community-partner',
      communityPartnerId: data.communityPartners[0].id,
      providerId: data.providers[0].id,
    },
    data,
  }
}

/** Shallow structural check: if saved data looks wrong, fall back to the seed. */
function isValid(state: unknown): state is PersistedState {
  if (!state || typeof state !== 'object') return false
  const { session, data } = state as Partial<PersistedState>
  if (!session || !data) return false
  const keys: (keyof DemoData)[] = [
    'providers',
    'communityPartners',
    'resources',
    'feedback',
    'lists',
    'listItems',
    'usageEvents',
    'resourceUpdates',
    'links',
    'guidedSearches',
    'recentSearches',
    'recentViews',
    'notInterested',
  ]
  if (!keys.every((k) => Array.isArray(data[k]))) return false
  return (
    data.communityPartners.some((o) => o.id === session.communityPartnerId) &&
    data.providers.some((o) => o.id === session.providerId)
  )
}

export const useDemoStore = create<DemoState>()(
  persist(
    (set, get) => ({
      ...initialState(),
      switchAccount: (accountType) =>
        set((s) => ({ session: { ...s.session, accountType } })),
      restartDemo: () => set(initialState()),
      saveToList: (resourceId, listId) =>
        set((s) => ({ data: workflow.saveToList(s.data, s.session.communityPartnerId, resourceId, listId) })),
      saveToNewList: (resourceId, listName) => {
        const { data, session } = get()
        const created = workflow.createList(data, session.communityPartnerId, listName)
        set({ data: workflow.saveToList(created.data, session.communityPartnerId, resourceId, created.list.id) })
        return created.list.id
      },
      setStatus: (resourceId, status) =>
        set((s) => ({ data: workflow.setStatus(s.data, s.session.communityPartnerId, resourceId, status) })),
      removeFromList: (resourceId) =>
        set((s) => ({ data: workflow.removeFromList(s.data, s.session.communityPartnerId, resourceId) })),
      undoSave: (resourceId, previous, createdListId) =>
        set((s) => ({ data: workflow.undoSave(s.data, s.session.communityPartnerId, resourceId, previous, createdListId) })),
      createList: (name) => {
        const { data, session } = get()
        const created = workflow.createList(data, session.communityPartnerId, name)
        set({ data: created.data })
        return created.list.id
      },
      renameList: (listId, name) =>
        set((s) => ({ data: workflow.renameList(s.data, s.session.communityPartnerId, listId, name) })),
      deleteList: (listId) =>
        set((s) => ({ data: workflow.deleteList(s.data, s.session.communityPartnerId, listId) })),
      recordSearch: (search) =>
        set((s) => {
          const data = workflow.recordSearch(s.data, s.session.communityPartnerId, search)
          return data === s.data ? s : { data }
        }),
      recordView: (resourceId) =>
        set((s) => {
          const data = workflow.recordView(s.data, s.session.communityPartnerId, resourceId)
          return data === s.data ? s : { data }
        }),
      saveGuidedSearch: (search) => {
        const { data, session } = get()
        const saved = workflow.saveGuidedSearch(data, session.communityPartnerId, search)
        set({ data: saved.data })
        return saved.id
      },
      saveFeedback: (resourceId, fields) =>
        set((s) => ({ data: workflow.saveFeedback(s.data, s.session.communityPartnerId, resourceId, fields) })),
      markNotInterested: (resourceId, reason) =>
        set((s) => ({ data: workflow.markNotInterested(s.data, s.session.communityPartnerId, resourceId, reason) })),
      clearNotInterested: (resourceId) =>
        set((s) => ({ data: workflow.clearNotInterested(s.data, s.session.communityPartnerId, resourceId) })),
      linkWith: (organizationId) =>
        set((s) => ({ data: workflow.link(s.data, signedInOrganization(s.session), organizationId) })),
      unlinkFrom: (organizationId) =>
        set((s) => ({ data: workflow.unlink(s.data, signedInOrganization(s.session), organizationId) })),
    }),
    {
      name: STORAGE_KEY,
      version: SCHEMA_VERSION,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ session, data }) => ({ session, data }),
      // Older (or newer) saved versions are never migrated: reset to the seed.
      migrate: () => initialState(),
      merge: (persisted, current) =>
        isValid(persisted) ? { ...current, ...persisted } : { ...current, ...initialState() },
    },
  ),
)
