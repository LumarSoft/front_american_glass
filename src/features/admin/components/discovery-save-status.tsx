'use client'

import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { useDiscoveryAnswers } from '../hooks/use-discovery-answers'

// Tells whether the answers are loaded and saved, so the client knows they reached us.
export function DiscoverySaveStatus() {
  const { loadStatus, saveStatus, reload } = useDiscoveryAnswers()

  if (loadStatus === 'loading') {
    return (
      <span className="flex items-center gap-1.5 text-sm text-muted-foreground" role="status">
        <Loader2 className="size-4 animate-spin" />
        Cargando respuestas…
      </span>
    )
  }

  if (loadStatus === 'error') {
    return (
      <span className="flex flex-wrap items-center gap-2 text-sm text-destructive" role="alert">
        <AlertCircle className="size-4" />
        No pudimos traer las respuestas.
        <Button variant="outline" size="sm" onClick={reload}>
          Reintentar
        </Button>
      </span>
    )
  }

  if (saveStatus === 'error') {
    return (
      <span className="flex items-center gap-1.5 text-sm text-destructive" role="alert">
        <AlertCircle className="size-4" />
        Todavía no se guardó lo último. Reintentando…
      </span>
    )
  }

  if (saveStatus === 'saving') {
    return (
      <span className="flex items-center gap-1.5 text-sm text-muted-foreground" role="status">
        <Loader2 className="size-4 animate-spin" />
        Guardando…
      </span>
    )
  }

  return (
    <span className="flex items-center gap-1.5 text-sm text-success" role="status">
      <CheckCircle2 className="size-4" />
      Todo guardado
    </span>
  )
}
