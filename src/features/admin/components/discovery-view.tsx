'use client'

import Link from 'next/link'
import { ArrowRight, Copy, Download, RotateCcw } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card'
import { useDiscoveryAnswers } from '../hooks/use-discovery-answers'
import { useDiscoveryExport } from '../hooks/use-discovery-export'
import { useResetPanelBrowserData } from '../hooks/use-reset-panel-browser-data'
import { countAnswered, getDiscoveryBlocks } from '../lib/discovery-export'
import { answerKey, notesKey } from '../previews/section-guides'
import { AnswerField } from './answer-field'
import { DiscoverySaveStatus } from './discovery-save-status'
import { PdfInventoryCard } from './pdf-inventory-card'
import { RESET_TOURS_ACCENT } from './reset-tours-accent'

const BLOCKS = getDiscoveryBlocks()

export function DiscoveryView() {
  const { answers } = useDiscoveryAnswers()
  const { download, copy } = useDiscoveryExport(BLOCKS)
  const resetBrowserData = useResetPanelBrowserData()
  const { answered, total } = countAnswered(BLOCKS, answers)

  return (
    <div className="flex min-w-0 flex-col gap-5 p-4 md:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex max-w-2xl flex-col gap-1">
          <h1 className="font-display text-xl font-semibold tracking-tight">Relevamiento</h1>
          <p className="text-sm text-muted-foreground">
            Todas las preguntas para American Glass en un solo lugar. Las respuestas se guardan solas mientras escriben
            (también las que se cargan en cada sección) y nos llegan directo: no hace falta mandarnos nada.
          </p>
          <DiscoverySaveStatus />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={resetBrowserData.reset}
            disabled={resetBrowserData.disabled}
            className={RESET_TOURS_ACCENT}
          >
            <RotateCcw />
            Reiniciar recorridos
          </Button>
          <Button variant="outline" size="sm" onClick={copy}>
            <Copy />
            Copiar
          </Button>
          <Button size="sm" onClick={download}>
            <Download />
            Descargar respuestas
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Avance</span>
          <span className="text-muted-foreground tabular-nums">
            {answered} de {total} preguntas respondidas
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-[width]"
            style={{ width: `${total ? (answered / total) * 100 : 0}%` }}
          />
        </div>
      </div>

      <PdfInventoryCard />

      {BLOCKS.map(block => (
        <Card key={block.scope}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-3">
              {block.title}
              {block.href && (
                <Link
                  href={block.href}
                  className="flex items-center gap-1 text-xs font-normal text-primary underline-offset-4 hover:underline"
                >
                  Ver la sección <ArrowRight className="size-3" />
                </Link>
              )}
            </CardTitle>
            <CardDescription>{block.intro}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {block.questions.map(question => (
              <AnswerField key={question} storageKey={answerKey(block.scope, question)} label={question} />
            ))}
            <AnswerField
              storageKey={notesKey(block.scope)}
              label={block.href ? '¿Qué les parece esta pantalla? ¿Qué agregarían o sacarían?' : 'Otros comentarios'}
              placeholder="Comentarios, ideas, dudas…"
            />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
