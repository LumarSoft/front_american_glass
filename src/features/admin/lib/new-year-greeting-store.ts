import { createLocalStore } from '@/src/lib/local-store'

// The greeting stops on its own: the first moment of January 11, 2027 in Argentina.
const ENDS_AT = Date.parse('2027-01-11T00:00:00-03:00')

const seen = createLocalStore<boolean>(
  'ag_new_year_2027_seen',
  (value): value is boolean => typeof value === 'boolean',
  false,
)

export const subscribeToNewYearGreeting = seen.subscribe

export function isNewYearGreetingPending(): boolean {
  return Date.now() < ENDS_AT && !seen.getSnapshot()
}

export function closeNewYearGreeting(): void {
  seen.set(true)
}
