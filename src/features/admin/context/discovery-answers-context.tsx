'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { useDiscoveryAnswersSync, type DiscoveryAnswersSync } from '../hooks/use-discovery-answers-sync'

const DiscoveryAnswersContext = createContext<DiscoveryAnswersSync | null>(null)

export function useDiscoveryAnswersContext(): DiscoveryAnswersSync {
  const ctx = useContext(DiscoveryAnswersContext)
  if (!ctx) throw new Error('useDiscoveryAnswersContext must be used within a DiscoveryAnswersProvider')
  return ctx
}

// The discovery answers for the whole panel: the Relevamiento page, each section's guide and tour, and the reminders.
export function DiscoveryAnswersProvider({ children }: { children: ReactNode }) {
  const sync = useDiscoveryAnswersSync()
  return <DiscoveryAnswersContext.Provider value={sync}>{children}</DiscoveryAnswersContext.Provider>
}
