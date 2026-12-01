'use client'

import { Route } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { TourOverlay } from '@/src/components/ui/tour-overlay'
import { useSectionTour } from '../hooks/use-section-tour'
import { buildTourSteps } from '../previews/section-tours'
import { AnswerField } from './answer-field'

interface SectionTourProps {
  href: string
}

// "Recorrido guiado" button plus the tour itself, which also starts by itself the first time.
export function SectionTour({ href }: SectionTourProps) {
  const steps = buildTourSteps(href)
  const tour = useSectionTour(href, steps.length)
  const current = steps[tour.step]
  if (steps.length === 0) return null

  return (
    <>
      <Button variant="outline" size="sm" onClick={tour.start}>
        <Route />
        Recorrido guiado
      </Button>
      {tour.open && current && (
        <TourOverlay
          target={current.target}
          title={current.title}
          body={current.body}
          index={tour.step}
          total={steps.length}
          onNext={tour.next}
          onPrev={tour.prev}
          onClose={tour.close}
        >
          {current.questions.length > 0 && (
            <div className="flex flex-col gap-3 rounded-lg bg-muted/50 p-3">
              {current.questions.map(question => (
                <AnswerField key={question.key} storageKey={question.key} label={question.label} />
              ))}
            </div>
          )}
        </TourOverlay>
      )}
    </>
  )
}
