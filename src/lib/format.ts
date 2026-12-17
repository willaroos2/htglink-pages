/** "Oct 6, 2026" from an ISO date (YYYY-MM-DD), read as a local date. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/** "1 organization", "32 organizations". */
export function plural(count: number, one: string, many = `${one}s`): string {
  return `${count} ${count === 1 ? one : many}`
}

/** "Oct 6" from an ISO date this year, "Oct 6, 2025" from any other year. */
export function formatShortDate(iso: string): string {
  const full = formatDate(iso)
  const thisYear = `, ${new Date().getFullYear()}`
  return full.endsWith(thisYear) ? full.slice(0, -thisYear.length) : full
}
