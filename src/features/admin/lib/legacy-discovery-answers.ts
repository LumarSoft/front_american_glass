// Before the API stored them, discovery answers lived only in each browser's localStorage. The first time the panel
// loads the answers in a browser, the ones only that browser has go up to the API once (see loadDiscoveryAnswers);
// the local copy stays as a backup and is never read again.

import type { DiscoveryAnswers } from '@/src/types/api/discovery'

const LEGACY_KEY = 'ag_discovery_answers_v1'
const UPLOADED_KEY = 'ag_discovery_answers_v1_uploaded'

function isAnswers(value: unknown): value is DiscoveryAnswers {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every(item => typeof item === 'string')
  )
}

/** The answers saved in this browser before the API stored them; empty once they were uploaded. */
export function readLegacyAnswers(): DiscoveryAnswers {
  try {
    if (window.localStorage.getItem(UPLOADED_KEY)) return {}
    const raw = window.localStorage.getItem(LEGACY_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : {}
    return isAnswers(parsed) ? parsed : {}
  } catch {
    // Storage blocked or unreadable: there is nothing to upload.
    return {}
  }
}

export function markLegacyAnswersUploaded(): void {
  try {
    window.localStorage.setItem(UPLOADED_KEY, new Date().toISOString())
  } catch {
    // Storage blocked: nothing could be read from it either.
  }
}
