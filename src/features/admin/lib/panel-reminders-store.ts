// The reminders that open with the panel, one after the other: first the domain question, then the invitation to
// Relevamiento; section tours wait until both are closed. Kept in memory, so they show again on every page load.

export type ReminderStage = 'domain' | 'discovery' | 'done'

const listeners = new Set<() => void>()
let stage: ReminderStage = 'domain'

export function subscribeToReminders(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getReminderStage(): ReminderStage {
  return stage
}

export function getServerReminderStage(): ReminderStage {
  return 'domain'
}

export function setReminderStage(next: ReminderStage): void {
  stage = next
  listeners.forEach(listener => listener())
}
