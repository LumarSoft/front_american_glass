// Which sections already showed their guided tour in this browser, so it only starts by itself once.

import { createLocalStore } from '@/src/lib/local-store'

function isStringList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string')
}

const store = createLocalStore<string[]>('ag_tours_seen_v1', isStringList, [])

export const subscribeToSeenTours = store.subscribe
export const getSeenToursSnapshot = store.getSnapshot
export const getServerSeenToursSnapshot = store.getServerSnapshot

export function markTourSeen(href: string): void {
  const seen = store.getSnapshot()
  if (!seen.includes(href)) store.set([...seen, href])
}

export function resetSeenTours(): void {
  store.set([])
}
