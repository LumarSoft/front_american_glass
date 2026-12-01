'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Globe, ListChecks } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog'
import { useDiscoveryAnswers } from '../hooks/use-discovery-answers'
import { usePanelReminders } from '../hooks/use-panel-reminders'
import { countAnswered, getDiscoveryBlocks } from '../lib/discovery-export'
import { DOMAIN_DECISION_QUESTION } from '../previews/section-guides'
import { AnswerField } from './answer-field'

const DISCOVERY_HREF = '/admin/relevamiento'
const BLOCKS = getDiscoveryBlocks()

// Reminders shown when the panel opens: the pending domain decision, then the invitation to Relevamiento.
export function PanelReminders() {
  const pathname = usePathname()
  const router = useRouter()
  const { answers } = useDiscoveryAnswers()
  const { current, domainAnswerKey, closeDomain, closeDiscovery } = usePanelReminders()
  const { answered, total } = countAnswered(BLOCKS, answers)
  const domainAnswered = Boolean(answers[domainAnswerKey]?.trim())

  function goToDiscovery(): void {
    closeDiscovery()
    router.push(DISCOVERY_HREF)
  }

  return (
    <>
      <Dialog open={current === 'domain'} onOpenChange={open => !open && closeDomain()}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Globe className="size-4 text-primary" />
              Recordatorio: hablar del dominio
            </DialogTitle>
            <DialogDescription>
              American Glass ya tiene su página web. Falta definir en qué dominio va a funcionar la plataforma.
            </DialogDescription>
          </DialogHeader>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm marker:text-muted-foreground">
            <li>
              <span className="font-medium">Usar su dominio actual:</span> nos dan acceso y rearmamos la página pública,
              más linda y pensada para darse a conocer, con el panel en el mismo dominio.
            </li>
            <li>
              <span className="font-medium">Comprar un dominio aparte</span> para toda la parte administrativa, y su
              página queda como está.
            </li>
          </ul>
          <AnswerField
            storageKey={domainAnswerKey}
            label={DOMAIN_DECISION_QUESTION}
            placeholder="Qué decidieron, quién administra el dominio, próximos pasos…"
          />
          <DialogFooter>
            <Button variant={domainAnswered ? 'default' : 'outline'} onClick={closeDomain}>
              {domainAnswered ? 'Listo' : 'Recordámelo después'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={current === 'discovery' && pathname !== DISCOVERY_HREF}
        onOpenChange={open => !open && closeDiscovery()}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ListChecks className="size-4 text-primary" />
              Todas las preguntas, en un solo lugar
            </DialogTitle>
            <DialogDescription>
              En Relevamiento están todas las preguntas ordenadas por tema. Lo más importante: qué PDFs quieren cargar,
              de qué empresas, dónde y para qué, y pasarle a Nico un ejemplo de cada uno por WhatsApp.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-sm">
              <span className="font-medium">Avance</span>
              <span className="text-muted-foreground tabular-nums">
                {answered} de {total} respondidas
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${total ? (answered / total) * 100 : 0}%` }}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeDiscovery}>
              Ahora no
            </Button>
            <Button onClick={goToDiscovery}>
              <ListChecks />
              Ir a Relevamiento
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
