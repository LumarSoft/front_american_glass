// A value kept in localStorage, shaped as an external store for useSyncExternalStore. If storage is blocked
// (private window, site data off) the value still lives in memory for the tab.

export interface LocalStore<T> {
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => T
  getServerSnapshot: () => T
  set: (next: T) => void
}

export function createLocalStore<T>(key: string, isValid: (value: unknown) => value is T, empty: T): LocalStore<T> {
  const listeners = new Set<() => void>()
  let cachedRaw: string | null = null
  let cached: T = empty

  function getSnapshot(): T {
    let raw: string | null
    try {
      raw = window.localStorage.getItem(key)
    } catch {
      return cached
    }
    if (raw === cachedRaw) return cached

    cachedRaw = raw
    try {
      const parsed: unknown = raw ? JSON.parse(raw) : empty
      cached = isValid(parsed) ? parsed : empty
    } catch {
      cached = empty
    }
    return cached
  }

  function subscribe(listener: () => void): () => void {
    listeners.add(listener)
    const onStorage = (event: StorageEvent) => {
      if (event.key === key) listener()
    }
    window.addEventListener('storage', onStorage)
    return () => {
      listeners.delete(listener)
      window.removeEventListener('storage', onStorage)
    }
  }

  function set(next: T): void {
    const raw = JSON.stringify(next)
    try {
      window.localStorage.setItem(key, raw)
    } catch {
      // Storage blocked: keep the value in memory only.
    }
    cachedRaw = raw
    cached = next
    listeners.forEach(listener => listener())
  }

  return { subscribe, getSnapshot, getServerSnapshot: () => empty, set }
}
