import { useSyncExternalStore } from 'react'

function subscribe(): () => void {
  return () => {}
}

// false while server-rendering and hydrating, true afterwards: for UI that must not be in the static HTML.
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
