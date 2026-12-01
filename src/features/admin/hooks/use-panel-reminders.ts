'use client'

import { useSyncExternalStore } from 'react'
import { useIsClient } from '@/src/hooks/use-is-client'
import {
  getReminderStage,
  getServerReminderStage,
  setReminderStage,
  subscribeToReminders,
  type ReminderStage,
} from '../lib/panel-reminders-store'
import { answerKey, DOMAIN_DECISION_QUESTION } from '../previews/section-guides'
import { useDiscoveryAnswers } from './use-discovery-answers'

const DOMAIN_ANSWER_KEY = answerKey('dominio', DOMAIN_DECISION_QUESTION)

// Which reminder is open now ('none' while the page hydrates and the answers load). The domain one is skipped once it
// has an answer.
export function usePanelReminders(): {
  current: ReminderStage | 'none'
  domainAnswerKey: string
  closeDomain: () => void
  closeDiscovery: () => void
} {
  const isClient = useIsClient()
  const stage = useSyncExternalStore(subscribeToReminders, getReminderStage, getServerReminderStage)
  const { answers, loadStatus } = useDiscoveryAnswers()
  const domainAnswered = Boolean(answers[DOMAIN_ANSWER_KEY]?.trim())

  let current: ReminderStage | 'none' = isClient && loadStatus === 'ready' ? stage : 'none'
  if (current === 'domain' && domainAnswered) current = 'discovery'

  return {
    current,
    domainAnswerKey: DOMAIN_ANSWER_KEY,
    closeDomain: () => setReminderStage('discovery'),
    closeDiscovery: () => setReminderStage('done'),
  }
}
