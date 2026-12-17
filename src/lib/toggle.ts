/** Adds the value to the list, or removes it if it's there. Returns a new list. */
export const toggle = <T,>(list: readonly T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
