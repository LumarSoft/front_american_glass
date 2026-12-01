/** Question key → answer. A key is `<scope>::<question>`; `pdfs::inventario` holds the PDF list as JSON text. */
export type DiscoveryAnswers = Record<string, string>

export interface DiscoveryAnswersResponse {
  answers: DiscoveryAnswers
}

export interface DiscoveryAnswerInput {
  key: string
  /** An empty string clears the answer. */
  value: string
}

export interface SaveDiscoveryAnswersRequest {
  answers: DiscoveryAnswerInput[]
}
