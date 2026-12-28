'use client'

import { useSyncExternalStore } from 'react'
import {
  closeNewYearGreeting,
  isNewYearGreetingPending,
  subscribeToNewYearGreeting,
} from '../lib/new-year-greeting-store'

// The New Year greeting: whether it is on screen (never in the server's HTML), and how to close it for good.
export function useNewYearGreeting(): { open: boolean; close: () => void } {
  const open = useSyncExternalStore(subscribeToNewYearGreeting, isNewYearGreetingPending, () => false)
  return { open, close: closeNewYearGreeting }
}
