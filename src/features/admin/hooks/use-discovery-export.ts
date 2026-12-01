'use client'

import { toast } from 'sonner'
import { buildDiscoveryMarkdown, downloadTextFile, type DiscoveryBlock } from '../lib/discovery-export'
import { useDiscoveryAnswers } from './use-discovery-answers'

export function useDiscoveryExport(blocks: DiscoveryBlock[]): { download: () => void; copy: () => Promise<void> } {
  const { answers } = useDiscoveryAnswers()

  function download(): void {
    const now = new Date()
    const day = now.toLocaleDateString('sv-SE') // YYYY-MM-DD in local time
    downloadTextFile(buildDiscoveryMarkdown(blocks, answers, now), `relevamiento-american-glass-${day}.md`)
  }

  async function copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(buildDiscoveryMarkdown(blocks, answers, new Date()))
      toast.success('Copiamos las respuestas: pegalas en un mail o un mensaje.')
    } catch {
      toast.error('No se pudieron copiar. Probá con "Descargar respuestas".')
    }
  }

  return { download, copy }
}
