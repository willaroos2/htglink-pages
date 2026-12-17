// Checks the seed CSVs in /data against the rules in claude/lists.md and CLAUDE.md.
// Run by `npm run check`; exits non-zero if any rule fails.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const DATA = fileURLToPath(new URL('../data/', import.meta.url))
const TODAY = '2026-12-10'

function parseCsv(text) {
  const rows = []
  let row = [], field = '', quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++ }
      else if (ch === '"') quoted = false
      else field += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') { row.push(field); field = '' }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++
      row.push(field); rows.push(row); row = []; field = ''
    } else field += ch
  }
  if (field || row.length) { row.push(field); rows.push(row) }
  const [header, ...body] = rows.filter((r) => r.some((c) => c.trim()))
  return body.map((cells) => Object.fromEntries(header.map((k, i) => [k, (cells[i] ?? '').trim()])))
}
const load = (name) => parseCsv(readFileSync(join(DATA, name), 'utf8'))

const providers = load('providers.csv')
const partners = load('community-partners.csv')
const resources = load('resources.csv')
const feedback = load('feedback.csv')
const lists = load('lists.csv')
const items = load('list-items.csv')
const usage = load('usage-events.csv')
const updates = load('resource-updates.csv')
const links = load('links.csv')
const recentSearches = load('recent-searches.csv')
const recentViews = load('recent-views.csv')
const guidedSearches = load('guided-searches.csv')

const errors = []
const check = (ok, msg) => { if (!ok) errors.push(msg) }
const ids = (rows) => new Set(rows.map((r) => r.id))
const unique = (rows, name) => check(ids(rows).size === rows.length, `${name}: duplicate ids`)
const between = (n, lo, hi, name) => check(n >= lo && n <= hi, `${name}: ${n} (expected ${lo}–${hi})`)
const key = (r) => `${r.community_partner_id}|${r.resource_id}`
const STATUSES = ['want_to_use', 'currently_using', 'completed_use', 'did_not_finish']

for (const [rows, name] of [[providers, 'providers'], [partners, 'community partners'], [resources, 'resources'], [feedback, 'feedback'], [lists, 'lists'], [items, 'list items'], [usage, 'usage events'], [updates, 'resource updates'], [links, 'links'], [recentSearches, 'recent searches'], [recentViews, 'recent views'], [guidedSearches, 'guided searches']]) unique(rows, name)

between(providers.length, 18, 22, 'providers')
between(partners.length, 18, 22, 'community partners')
between(resources.length, 65, 75, 'resources') // about 70 (user decision, December 2026)
between(feedback.length, 95, 105, 'feedback')

const providerIds = ids(providers), partnerIds = ids(partners), resourceIds = ids(resources), listIds = ids(lists)

// Fictional contact details and logos
for (const o of [...providers, ...partners]) {
  check(/\.example\.org$/.test(o.contact_email) && /\.example\.org$/.test(o.website), `${o.id}: email/website must use example.org`)
  check(/\(\d{3}\) 555-01\d\d/.test(o.contact_phone), `${o.id}: phone must be 555-01xx`)
  check(existsSync(join(DATA, o.logo_url)), `${o.id}: missing logo ${o.logo_url}`)
}

// Categories and subcategories are a fixed set, from the user's example rows (res-001 to res-019)
const CATEGORIES = {
  'Tools & Materials': ['Curricula', 'Data', 'Evidence summaries', 'Guides', 'Templates', 'Tools'],
  'Expert Help': ['Adaptation', 'Consultation', 'Interpretation', 'Technical assistance', 'Translation'],
  'Training or Coaching': ['Mentoring', 'Ongoing coaching', 'Skill-building', 'Workshops'],
  'Connections & Networks': ['Communities of practice', 'Expert referrals', 'Introductions', 'Peer exchange'],
}
for (const r of resources) {
  check(r.image_url && existsSync(join(DATA, r.image_url)), `${r.id}: missing image ${r.image_url}`)
  check(CATEGORIES[r.category]?.includes(r.subcategory), `${r.id}: "${r.category} / ${r.subcategory}" is not a set category and subcategory`)
}

// Community goals come from the set list (one or two each); published before any activity
const COMMUNITY_GOALS = [
  'Education and awareness', 'Capacity building', 'Service delivery', 'Health outcomes', 'Language access',
  'Community engagement', 'Workforce support', 'Data and evaluation', 'Funding and sustainability', 'Partnerships and networks',
]
for (const r of resources) {
  const goals = r.community_goals.split(';').map((g) => g.trim()).filter(Boolean)
  check(goals.length >= 1 && goals.length <= 2, `${r.id}: needs one or two community goals`)
  for (const g of goals) check(COMMUNITY_GOALS.includes(g), `${r.id}: "${g}" is not a set community goal`)
  check(/^\d{4}-\d{2}-\d{2}$/.test(r.published_on) && r.published_on <= TODAY, `${r.id}: bad published_on`)
  const activity = [
    ...feedback.filter((f) => f.resource_id === r.id).map((f) => f.submitted_on),
    ...items.filter((i) => i.resource_id === r.id).map((i) => i.added_on),
    ...usage.filter((u) => u.resource_id === r.id).map((u) => u.on),
    ...updates.filter((u) => u.resource_id === r.id).map((u) => u.published_on),
  ]
  for (const d of activity) check(r.published_on <= d, `${r.id}: activity on ${d} before it was published (${r.published_on})`)
}

// Audiences and barriers come from the set lists (user decision, December 2026). Providers fill
// them in for each resource (one to three audiences, one or two barriers); partners pick audiences.
const AUDIENCES = [
  'Older adults', 'Children and youth', 'Parents and caregivers', 'Immigrants and refugees', 'People with limited English',
  'Farmworkers', 'Rural communities', 'Low-income households', 'People with disabilities',
  'Native American and Indigenous communities', 'Faith communities', 'Our staff and volunteers',
]
const BARRIERS = [
  'Language barriers', 'Attendance and engagement', 'Lack of skills or experience in the community', 'Not enough knowledge or information',
]
const splitList = (v) => v.split(';').map((x) => x.trim()).filter(Boolean)
for (const r of resources) {
  const audiences = splitList(r.audiences ?? '')
  const barriers = splitList(r.barriers ?? '')
  between(audiences.length, 1, 3, `${r.id} audiences`)
  between(barriers.length, 1, 2, `${r.id} barriers`)
  for (const a of audiences) check(AUDIENCES.includes(a), `${r.id}: "${a}" is not a set audience`)
  for (const b of barriers) check(BARRIERS.includes(b), `${r.id}: "${b}" is not a set barrier`)
}
for (const c of partners) {
  const audiences = splitList(c.audiences ?? '')
  check(audiences.length >= 1, `${c.id}: needs at least one audience`)
  for (const a of audiences) check(AUDIENCES.includes(a) && a !== 'Our staff and volunteers', `${c.id}: "${a}" is not a community audience`)
}

// Guided searches (Help me find a resource): a known partner, a known step and set-list answers.
for (const g of guidedSearches) {
  check(partners.some((c) => c.id === g.community_partner_id), `${g.id}: unknown community partner`)
  const p = new URLSearchParams(g.search)
  check(['for', 'goal', 'barrier', 'type', 'sub'].includes(p.get('step')), `${g.id}: unknown step`)
  for (const a of p.getAll('for')) check(AUDIENCES.includes(a), `${g.id}: unknown audience "${a}"`)
  for (const v of p.getAll('goal')) check(COMMUNITY_GOALS.includes(v), `${g.id}: unknown goal "${v}"`)
  for (const b of p.getAll('barrier')) check(BARRIERS.includes(b), `${g.id}: unknown barrier "${b}"`)
  check(/^\d{4}-\d{2}-\d{2}$/.test(g.saved_on) && g.saved_on <= TODAY, `${g.id}: bad saved_on`)
}

// Explore sorts, for recent searches
const SORTS = ['completed', 'rated', 'saved', 'newest']

// Recent searches: at most five per partner; Explore's URL query with known values, finding something
for (const s of recentSearches) {
  check(partnerIds.has(s.community_partner_id), `${s.id}: unknown community partner`)
  check(s.searched_on <= TODAY, `${s.id}: searched in the future`)
  const p = new URLSearchParams(s.search)
  const cats = p.getAll('type'), subs = p.getAll('sub'), goals = p.getAll('goal')
  for (const c of cats) check(c in CATEGORIES, `${s.id}: unknown type "${c}"`)
  for (const x of subs) check(cats.some((c) => CATEGORIES[c]?.includes(x)), `${s.id}: subcategory "${x}" has no picked type`)
  for (const g of goals) check(COMMUNITY_GOALS.includes(g), `${s.id}: unknown goal "${g}"`)
  check(!p.get('sort') || SORTS.includes(p.get('sort')), `${s.id}: unknown sort`)
  const words = (p.get('q') ?? '').toLowerCase().split(/\s+/).filter(Boolean)
  const found = resources.some((r) => {
    const text = [r.name, r.description, r.tags, r.category, r.subcategory, r.community_goals].join(' ').toLowerCase()
    const mySubs = subs.filter((x) => CATEGORIES[r.category]?.includes(x))
    const rGoals = r.community_goals.split(';').map((g) => g.trim())
    return words.every((w) => text.includes(w)) && (!cats.length || (cats.includes(r.category) && (!mySubs.length || mySubs.includes(r.subcategory)))) &&
      (!goals.length || goals.some((g) => rGoals.includes(g)))
  })
  check(found, `${s.id}: finds no resources`)
}
for (const id of new Set(recentSearches.map((s) => s.community_partner_id))) {
  check(recentSearches.filter((s) => s.community_partner_id === id).length <= 5, `recent searches: more than five for ${id}`)
}

// Recent views: known partner and resource, not in the future, a resource once per partner, at most 10 each
const resourceIdSet = new Set(resources.map((r) => r.id))
for (const v of recentViews) {
  check(partnerIds.has(v.community_partner_id), `${v.id}: unknown community partner`)
  check(resourceIdSet.has(v.resource_id), `${v.id}: unknown resource`)
  check(v.viewed_on <= TODAY, `${v.id}: viewed in the future`)
}
check(new Set(recentViews.map(key)).size === recentViews.length, 'recent views: a resource viewed twice by a partner')
for (const id of partnerIds) between(recentViews.filter((v) => v.community_partner_id === id).length, 0, 10, `recent views for ${id}`)

// Resources belong to a provider; rating column matches feedback
for (const r of resources) {
  check(providerIds.has(r.provider_id), `${r.id}: unknown provider ${r.provider_id}`)
  check(/\.example\.org\//.test(r.link), `${r.id}: link must use example.org`)
  const vals = feedback.filter((f) => f.resource_id === r.id && f.experience_rating).map((f) => +f.experience_rating)
  const expected = vals.length ? String(Math.round(vals.reduce((a, b) => a + b) / vals.length)) : ''
  check(r.rating === expected, `${r.id}: rating ${r.rating || '(blank)'} but feedback averages to ${expected || '(none)'}`)
}

// Feedback
const fbByPair = new Map()
for (const f of feedback) {
  check(resourceIds.has(f.resource_id), `${f.id}: unknown resource`)
  check(partnerIds.has(f.community_partner_id), `${f.id}: unknown community partner`)
  check(['Yes', 'No', 'Not yet'].includes(f.used), `${f.id}: bad used value`)
  check(f.submitted_on <= TODAY, `${f.id}: submitted in the future`)
  check(!fbByPair.has(key(f)), `${f.id}: second feedback for ${key(f)}`)
  // Feedback can be published part-way (user decision): used=Yes needs a rating; the rest may still be blank.
  if (f.used === 'Yes') check(f.experience_rating, `${f.id}: used=Yes needs a rating`)
  if (f.used === 'No') check(f.not_used_reason && !f.experience_rating, `${f.id}: used=No needs a reason and no rating`)
  if (f.used === 'Not yet') check(!f.experience_rating && !f.not_used_reason, `${f.id}: Not yet should be empty`)
  fbByPair.set(key(f), f)
}

// Lists: 2–4 per partner, unique names
for (const p of partners) {
  const own = lists.filter((l) => l.community_partner_id === p.id)
  between(own.length, 2, 4, `${p.id} lists`)
  check(new Set(own.map((l) => l.name)).size === own.length, `${p.id}: duplicate list names`)
}

// List items: one list per resource per partner; status agrees with feedback
const itemByPair = new Map()
for (const i of items) {
  const list = lists.find((l) => l.id === i.list_id)
  check(list && list.community_partner_id === i.community_partner_id, `${i.id}: list belongs to another partner`)
  check(resourceIds.has(i.resource_id), `${i.id}: unknown resource`)
  check(STATUSES.includes(i.status), `${i.id}: bad status`)
  check(!itemByPair.has(key(i)), `${i.id}: ${key(i)} is on more than one list`)
  check(i.added_on <= i.status_changed_on && i.status_changed_on <= TODAY, `${i.id}: bad dates`)
  check(list && list.created_on <= i.added_on, `${i.id}: added before its list was created`)
  itemByPair.set(key(i), i)
  const f = fbByPair.get(key(i))
  if (f) {
    // A resource the organization didn't use comes off its list (user decision), so used=No is never on a list.
    const allowed = { Yes: ['completed_use', 'currently_using', 'did_not_finish'], No: [], 'Not yet': ['want_to_use', 'currently_using'] }[f.used]
    check(allowed.includes(i.status), `${i.id}: status ${i.status} disagrees with ${f.id} (used=${f.used})`)
    check(i.added_on <= f.submitted_on, `${i.id}: saved after feedback ${f.id}`)
  }
}

// Usage: latest event matches the list status; never before saving
for (const u of usage) {
  check(partnerIds.has(u.community_partner_id) && resourceIds.has(u.resource_id), `${u.id}: unknown reference`)
  check(STATUSES.includes(u.status) && u.on <= TODAY, `${u.id}: bad status or date`)
}
for (const [k, i] of itemByPair) {
  const events = usage.filter((u) => key(u) === k).sort((a, b) => a.on.localeCompare(b.on))
  check(events.length > 0 && events.at(-1).status === i.status, `${i.id}: last usage event does not match status`)
}

// Resource updates: belong to the resource's provider; dated; "prompted by feedback"
// only when earlier feedback on the resource suggested a change
const resourceById = new Map(resources.map((r) => [r.id, r]))
for (const u of updates) {
  const r = resourceById.get(u.resource_id)
  check(r, `${u.id}: unknown resource ${u.resource_id}`)
  check(!r || r.provider_id === u.provider_id, `${u.id}: provider is not the resource's provider`)
  check(/^\d{4}-\d{2}-\d{2}$/.test(u.published_on) && u.published_on <= TODAY, `${u.id}: bad or future published_on`)
  check(u.title && u.summary, `${u.id}: needs a title and summary`)
  check(['Yes', 'No'].includes(u.prompted_by_feedback), `${u.id}: prompted_by_feedback must be Yes or No`)
  if (u.prompted_by_feedback === 'Yes') {
    check(
      feedback.some(
        (f) => f.resource_id === u.resource_id && f.suggested_change && f.suggested_change !== 'No changes needed' && f.submitted_on < u.published_on,
      ),
      `${u.id}: prompted by feedback, but no earlier feedback suggested a change`,
    )
  }
}
between(updates.length, 25, 40, 'resource updates')

// Links between organizations: mutual, one row per pair (ids in sorted order)
const orgIds = new Set([...providerIds, ...partnerIds])
const linkPairs = new Set()
const linkCount = new Map()
for (const l of links) {
  const a = l.organization_a_id, b = l.organization_b_id
  check(orgIds.has(a) && orgIds.has(b), `${l.id}: unknown organization`)
  check(a < b, `${l.id}: organization ids must be different and in sorted order`)
  check(!linkPairs.has(`${a}|${b}`), `${l.id}: duplicate link ${a}–${b}`)
  linkPairs.add(`${a}|${b}`)
  check(/^\d{4}-\d{2}-\d{2}$/.test(l.linked_on) && l.linked_on <= TODAY, `${l.id}: bad or future linked_on`)
  for (const o of [a, b]) linkCount.set(o, (linkCount.get(o) ?? 0) + 1)
}
check((linkCount.get('cp-001') ?? 0) >= 5, 'default account cp-001 needs at least 5 links')
check([...orgIds].some((o) => !linkCount.has(o)) && Math.max(...linkCount.values()) >= 10, 'links are not spread unevenly')

// Coverage the demo needs
const counts = Object.fromEntries(STATUSES.map((s) => [s, items.filter((i) => i.status === s).length]))
for (const s of STATUSES) check(counts[s] > 0, `no saved resources with status ${s}`)
const pending = items.filter((i) => i.status === 'completed_use' && !fbByPair.has(key(i)))
check(pending.length > 0, 'no resources pending feedback')
check(pending.some((i) => i.community_partner_id === 'cp-001'), 'default account cp-001 has nothing pending feedback')
const offList = feedback.filter((f) => !itemByPair.has(key(f)))
check(offList.length > 0, 'no feedback on resources outside a list')
const perResource = resources.map((r) => feedback.filter((f) => f.resource_id === r.id).length)
check(perResource.some((n) => n === 0) && perResource.some((n) => n >= 3), 'feedback is not spread unevenly')

if (errors.length) {
  console.error(`validate:data found ${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}
console.log(
  `validate:data OK. ${providers.length} providers, ${partners.length} community partners, ${resources.length} resources, ` +
    `${feedback.length} feedback, ${lists.length} lists, ${items.length} saved resources, ${usage.length} usage events. ` +
    `Statuses: ${STATUSES.map((s) => `${s} ${counts[s]}`).join(', ')}. Pending feedback: ${pending.length}. ` +
    `Feedback outside lists: ${offList.length}. Resources with no feedback: ${perResource.filter((n) => n === 0).length}. ` +
    `Resource updates: ${updates.length} (${updates.filter((u) => u.prompted_by_feedback === 'Yes').length} prompted by feedback). ` +
    `Links: ${links.length}.`,
)
