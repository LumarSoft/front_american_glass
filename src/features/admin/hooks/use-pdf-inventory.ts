'use client'

import { EMPTY_PDF_ROW, PDF_INVENTORY_KEY, parsePdfRows, serializePdfRows, type PdfRow } from '../lib/pdf-inventory'
import { useDiscoveryAnswers } from './use-discovery-answers'

export function usePdfInventory(): {
  rows: PdfRow[]
  ready: boolean
  updateRow: (index: number, patch: Partial<PdfRow>) => void
  addRow: () => void
  removeRow: (index: number) => void
} {
  const { answers, saveAnswer, loadStatus } = useDiscoveryAnswers()
  const rows = parsePdfRows(answers[PDF_INVENTORY_KEY])
  const save = (next: PdfRow[]) => saveAnswer(PDF_INVENTORY_KEY, serializePdfRows(next))

  return {
    rows,
    ready: loadStatus === 'ready',
    updateRow: (index, patch) => save(rows.map((row, i) => (i === index ? { ...row, ...patch } : row))),
    // An all-empty list serializes to '', so a new row needs the current ones kept by hand.
    addRow: () => saveAnswer(PDF_INVENTORY_KEY, JSON.stringify([...rows, EMPTY_PDF_ROW])),
    removeRow: index => save(rows.length > 1 ? rows.filter((_, i) => i !== index) : [EMPTY_PDF_ROW]),
  }
}
