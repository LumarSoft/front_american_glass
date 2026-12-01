// Answers to the discovery questions, kept in this browser's localStorage until there is an API for them.
// Shaped as an external store so React can read it with useSyncExternalStore.

export type DiscoveryAnswers = Record<string, string>

const STORAGE_KEY = 'ag_discovery_answers_v1'
const EMPTY: DiscoveryAnswers = {}

const listeners = new Set<() => void>()
let cachedRaw: string | null = null
let cached: DiscoveryAnswers = EMPTY

function isAnswers(value: unknown): value is DiscoveryAnswers {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every(item => typeof item === 'string')
  )
}

function read(): DiscoveryAnswers {
  let raw: string | null
  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    // Storage blocked (private window, site data off): keep what this tab has in memory.
    return cached
  }
  if (raw === cachedRaw) return cached

  cachedRaw = raw
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : {}
    cached = isAnswers(parsed) ? parsed : EMPTY
  } catch {
    cached = EMPTY
  }
  return cached
}

export function subscribeToAnswers(listener: () => void): () => void {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function getAnswersSnapshot(): DiscoveryAnswers {
  return read()
}

export function getServerAnswersSnapshot(): DiscoveryAnswers {
  return EMPTY
}

export function saveAnswer(key: string, value: string): void {
  const next = { ...read() }
  if (value === '') delete next[key]
  else next[key] = value

  const raw = JSON.stringify(next)
  try {
    window.localStorage.setItem(STORAGE_KEY, raw)
  } catch {
    // Storage blocked: the answer still lives in memory for this tab.
  }
  cachedRaw = raw
  cached = next
  listeners.forEach(listener => listener())
}
