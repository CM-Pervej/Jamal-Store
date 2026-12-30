import type { Entry } from "./entries"

export interface DuplicateGroup {
  value: string
  entries: Entry[]
}

function normalizeName(name: string): string {
  return name.trim().toLowerCase()
}

function normalizeUrl(url: string): string {
  return url.trim().toLowerCase().replace(/\/+$/, '')
}

function findDuplicateGroups(
  entries: Entry[],
  getKey: (entry: Entry) => string
): DuplicateGroup[] {
  const grouped = new Map<string, Entry[]>()

  for (const entry of entries) {
    const key = getKey(entry)
    const group = grouped.get(key) ?? []
    group.push(entry)
    grouped.set(key, group)
  }

  return Array.from(grouped.entries())
    .filter(([, group]) => group.length > 1)
    .map(([value, group]) => ({ value, entries: group }))
}

export function findDuplicateNames(entries: Entry[]): DuplicateGroup[] {
  return findDuplicateGroups(entries, entry => normalizeName(entry.name))
}

export function findDuplicateUrls(entries: Entry[]): DuplicateGroup[] {
  return findDuplicateGroups(entries, entry => normalizeUrl(entry.url))
}
