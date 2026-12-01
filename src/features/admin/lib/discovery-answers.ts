// American Glass' answers to the discovery questions. They are stored in the API (GET/PUT /discovery/answers), so
// every panel user sees the same answers and they reach us without anyone sending a file.

import { discoveryService } from '@/src/services/discovery.service'
import type { DiscoveryAnswerInput, DiscoveryAnswers } from '@/src/types/api/discovery'
import { markLegacyAnswersUploaded, readLegacyAnswers } from './legacy-discovery-answers'

// Same limits as the API's SaveDiscoveryAnswersDto.
const DISCOVERY_KEY_MAX_LENGTH = 255
export const DISCOVERY_ANSWER_MAX_LENGTH = 16000

export function withAnswer(answers: DiscoveryAnswers, key: string, value: string): DiscoveryAnswers {
  const next = { ...answers }
  if (value === '') delete next[key]
  else next[key] = value
  return next
}

// The answers saved only in this browser that the API does not have yet. When both have one, the API's wins.
function legacyAnswersToUpload(saved: DiscoveryAnswers): DiscoveryAnswerInput[] {
  return Object.entries(readLegacyAnswers())
    .filter(([key, value]) => value.trim() && !saved[key]?.trim())
    .filter(([key, value]) => key.length <= DISCOVERY_KEY_MAX_LENGTH && value.length <= DISCOVERY_ANSWER_MAX_LENGTH)
    .map(([key, value]) => ({ key, value }))
}

/** Loads the saved answers and, once per browser, uploads the ones typed here before the API stored them. */
export async function loadDiscoveryAnswers(token: string): Promise<DiscoveryAnswers> {
  const { answers } = await discoveryService.answers(token)
  const legacy = legacyAnswersToUpload(answers)
  if (legacy.length > 0) await discoveryService.saveAnswers(token, { answers: legacy })
  markLegacyAnswersUploaded()
  return legacy.reduce((merged, { key, value }) => withAnswer(merged, key, value), answers)
}
