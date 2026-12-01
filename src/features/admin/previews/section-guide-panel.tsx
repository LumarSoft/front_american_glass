import Link from 'next/link'
import { ChevronDown, FlaskConical } from 'lucide-react'
import { AnswerField } from '../components/answer-field'
import { answerKey, notesKey, type SectionGuide } from './section-guides'

interface SectionGuidePanelProps {
  href: string
  guide: SectionGuide
}

// Collapsible note above a preview: it flags the sample data, gives the talking points for the section and
// collects the client's answers.
export function SectionGuidePanel({ href, guide }: SectionGuidePanelProps) {
  return (
    <details open className="group rounded-lg border border-dashed border-warning/40 bg-warning/6">
      <summary className="flex cursor-pointer list-none items-center gap-2.5 px-3 py-2 text-sm [&::-webkit-details-marker]:hidden">
        <FlaskConical className="size-4 shrink-0 text-warning" />
        <span className="flex-1">
          <span className="font-medium">Vista de ejemplo con datos ficticios.</span>{' '}
          <span className="text-muted-foreground">Guía para definir esta sección con American Glass.</span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
      </summary>

      <div className="flex flex-col gap-4 border-t border-dashed border-warning/40 px-3 py-3 text-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Qué buscamos</span>
            <p>{guide.goal}</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Qué se puede definir
            </span>
            <ul className="flex list-disc flex-col gap-1 pl-4 marker:text-muted-foreground">
              {guide.adjustable.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Preguntas para American Glass
          </span>
          <div className="grid gap-3 md:grid-cols-2">
            {guide.questions.map(question => (
              <AnswerField key={question} storageKey={answerKey(href, question)} label={question} />
            ))}
            <AnswerField
              storageKey={notesKey(href)}
              label="¿Qué les parece esta pantalla? ¿Qué agregarían o sacarían?"
              placeholder="Comentarios, ideas, cosas que no les sirven…"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Las respuestas se guardan solas y nos llegan directo. Todas las preguntas juntas están en{' '}
            <Link href="/admin/relevamiento" className="font-medium text-primary underline-offset-4 hover:underline">
              Relevamiento
            </Link>
            .
          </p>
        </div>
      </div>
    </details>
  )
}
