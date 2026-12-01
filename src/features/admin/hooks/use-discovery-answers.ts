'use client'

import { useDiscoveryAnswersContext } from '../context/discovery-answers-context'
import type { DiscoveryAnswersSync } from './use-discovery-answers-sync'

/** American Glass' answers, saved to the API as they are typed. Fields wait for `loadStatus === 'ready'`. */
export function useDiscoveryAnswers(): DiscoveryAnswersSync {
  return useDiscoveryAnswersContext()
}
