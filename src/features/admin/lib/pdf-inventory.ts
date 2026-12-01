// The list of PDFs American Glass wants to load into the platform: one row per kind of PDF and company. Saved as JSON
// under a single key of the discovery answers, so it travels with them (localStorage, export).

export interface PdfRow {
  kind: string
  company: string
  where: string
  purpose: string
  sampleSent: boolean
}

export const PDF_INVENTORY_KEY = 'pdfs::inventario'
const DEFAULT_ROWS = 3

export const EMPTY_PDF_ROW: PdfRow = { kind: '', company: '', where: '', purpose: '', sampleSent: false }

function isPdfRow(value: unknown): value is PdfRow {
  if (typeof value !== 'object' || value === null) return false
  const row = value as Record<string, unknown>
  return (
    typeof row.kind === 'string' &&
    typeof row.company === 'string' &&
    typeof row.where === 'string' &&
    typeof row.purpose === 'string' &&
    typeof row.sampleSent === 'boolean'
  )
}

export function isPdfRowEmpty(row: PdfRow): boolean {
  return !row.kind.trim() && !row.company.trim() && !row.where.trim() && !row.purpose.trim() && !row.sampleSent
}

export function parsePdfRows(raw: string | undefined): PdfRow[] {
  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.every(isPdfRow) && parsed.length > 0) return parsed
    } catch {
      // Unreadable value: start over with empty rows.
    }
  }
  return Array.from({ length: DEFAULT_ROWS }, () => EMPTY_PDF_ROW)
}

// '' when every row is empty, so an untouched list does not count as answered.
export function serializePdfRows(rows: PdfRow[]): string {
  return rows.every(isPdfRowEmpty) ? '' : JSON.stringify(rows)
}

export function filledPdfRows(raw: string | undefined): PdfRow[] {
  return parsePdfRows(raw).filter(row => !isPdfRowEmpty(row))
}

function cell(text: string): string {
  return text.trim().replace(/\|/g, '/').replace(/\n+/g, ' ') || '—'
}

export function pdfRowsToMarkdown(raw: string | undefined): string[] {
  const rows = filledPdfRows(raw)
  if (rows.length === 0) return ['_Sin cargar_', '']
  return [
    '| Qué es | Empresa | Dónde se carga | Para qué sirve | Ejemplo enviado a Nico |',
    '|---|---|---|---|---|',
    ...rows.map(
      row =>
        `| ${cell(row.kind)} | ${cell(row.company)} | ${cell(row.where)} | ${cell(row.purpose)} | ${row.sampleSent ? 'Sí' : 'No'} |`,
    ),
    '',
  ]
}
