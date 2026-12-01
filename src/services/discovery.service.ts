import { apiRequest } from '@/src/lib/api-client'
import type { DiscoveryAnswersResponse, SaveDiscoveryAnswersRequest } from '@/src/types/api/discovery'

export const discoveryService = {
  answers: (token: string): Promise<DiscoveryAnswersResponse> =>
    apiRequest<DiscoveryAnswersResponse>('/discovery/answers', { token }),

  saveAnswers: (token: string, data: SaveDiscoveryAnswersRequest): Promise<void> =>
    apiRequest<void>('/discovery/answers', { method: 'PUT', token, body: data }),
}
