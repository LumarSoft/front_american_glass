import { GENERAL_TOPICS, SECTION_GUIDES, answerKey, notesKey } from '../previews/section-guides'
import type { DiscoveryAnswers } from '@/src/types/api/discovery'
import { NAV_ITEMS } from './nav-items'
import { filledPdfRows, PDF_INVENTORY_KEY, pdfRowsToMarkdown } from './pdf-inventory'

export interface DiscoveryBlock {
  scope: string
  title: string
  intro: string
  href?: string
  questions: string[]
}

// Every block of questions, in the order the discovery page and the export show them.
export function getDiscoveryBlocks(): DiscoveryBlock[] {
  const general = GENERAL_TOPICS.map(topic => ({
    scope: topic.id,
    title: topic.title,
    intro: topic.intro,
    questions: topic.questions,
  }))
  const sections = NAV_ITEMS.flatMap(item => {
    const guide = SECTION_GUIDES[item.href]
    if (!guide) return []
    return [{ scope: item.href, title: item.label, intro: guide.goal, href: item.href, questions: guide.questions }]
  })
  return [...general, ...sections]
}

export function countAnswered(
  blocks: DiscoveryBlock[],
  answers: DiscoveryAnswers,
): { answered: number; total: number } {
  const keys = blocks.flatMap(block => block.questions.map(question => answerKey(block.scope, question)))
  const answered = keys.filter(key => answers[key]?.trim()).length
  // The PDF list counts as one more question, answered once it has a row.
  const pdfsAnswered = filledPdfRows(answers[PDF_INVENTORY_KEY]).length > 0 ? 1 : 0
  return { answered: answered + pdfsAnswered, total: keys.length + 1 }
}

export function buildDiscoveryMarkdown(blocks: DiscoveryBlock[], answers: DiscoveryAnswers, date: Date): string {
  const lines = [
    `# Relevamiento American Glass`,
    '',
    `Exportado el ${date.toLocaleString('es-AR', { hourCycle: 'h23' })}`,
    '',
    '## Carga de PDFs',
    '',
    ...pdfRowsToMarkdown(answers[PDF_INVENTORY_KEY]),
  ]
  for (const block of blocks) {
    lines.push(`## ${block.title}`, '')
    for (const question of block.questions) {
      const answer = answers[answerKey(block.scope, question)]?.trim()
      lines.push(`**${question}**`, '', answer || '_Sin respuesta_', '')
    }
    const notes = answers[notesKey(block.scope)]?.trim()
    if (notes) lines.push('**Comentarios**', '', notes, '')
  }
  return lines.join('\n')
}

export function downloadTextFile(text: string, fileName: string): void {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}
