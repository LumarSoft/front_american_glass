'use client'

import { useSyncExternalStore } from 'react'
import {
  getAnswersSnapshot,
  getServerAnswersSnapshot,
  saveAnswer,
  subscribeToAnswers,
  type DiscoveryAnswers,
} from '../lib/discovery-answers-store'

export function useDiscoveryAnswers(): {
  answers: DiscoveryAnswers
  saveAnswer: (key: string, value: string) => void
} {
  const answers = useSyncExternalStore(subscribeToAnswers, getAnswersSnapshot, getServerAnswersSnapshot)
  return { answers, saveAnswer }
}
