'use client'

import { useState, useSyncExternalStore } from 'react'
import {
  getSeenToursSnapshot,
  getServerSeenToursSnapshot,
  markTourSeen,
  subscribeToSeenTours,
} from '../lib/tour-seen-store'
import { usePanelReminders } from './use-panel-reminders'

// A section's guided tour: it starts by itself the first time the section opens in this browser (once the
// panel reminders are closed) and can be started again at any time.
export function useSectionTour(
  href: string,
  stepCount: number,
): { open: boolean; step: number; start: () => void; close: () => void; next: () => void; prev: () => void } {
  const seen = useSyncExternalStore(subscribeToSeenTours, getSeenToursSnapshot, getServerSeenToursSnapshot)
  const { current: reminder } = usePanelReminders()
  const [startedByHand, setStartedByHand] = useState(false)
  const [step, setStep] = useState(0)

  const startsByItself = reminder === 'done' && !seen.includes(href)
  const open = stepCount > 0 && (startedByHand || startsByItself)

  function close(): void {
    markTourSeen(href)
    setStartedByHand(false)
    setStep(0)
  }

  return {
    open,
    step,
    start: () => {
      setStep(0)
      setStartedByHand(true)
    },
    close,
    next: () => (step >= stepCount - 1 ? close() : setStep(step + 1)),
    prev: () => setStep(Math.max(0, step - 1)),
  }
}
