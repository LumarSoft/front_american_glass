// Answers to the discovery questions, kept in this browser's localStorage until there is an API for them.

import { createLocalStore } from '@/src/lib/local-store'

export type DiscoveryAnswers = Record<string, string>

function isAnswers(value: unknown): value is DiscoveryAnswers {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every(item => typeof item === 'string')
  )
}

const store = createLocalStore<DiscoveryAnswers>('ag_discovery_answers_v1', isAnswers, {})

export const subscribeToAnswers = store.subscribe
export const getAnswersSnapshot = store.getSnapshot
export const getServerAnswersSnapshot = store.getServerSnapshot

export function saveAnswer(key: string, value: string): void {
  const next = { ...store.getSnapshot() }
  if (value === '') delete next[key]
  else next[key] = value
  store.set(next)
}
