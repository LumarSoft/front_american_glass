'use client'

import { useId } from 'react'
import { Textarea } from '@/src/components/ui/textarea'
import { useDiscoveryAnswers } from '../hooks/use-discovery-answers'
import { DISCOVERY_ANSWER_MAX_LENGTH } from '../lib/discovery-answers'

interface AnswerFieldProps {
  storageKey: string
  label: string
  placeholder?: string
}

// A discovery question with the client's answer, saved to the API as it is typed. Disabled until the saved answers
// arrive, so nothing typed meanwhile can overwrite them.
export function AnswerField({ storageKey, label, placeholder = 'Respuesta de American Glass…' }: AnswerFieldProps) {
  const id = useId()
  const { answers, saveAnswer, loadStatus } = useDiscoveryAnswers()

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Textarea
        id={id}
        value={answers[storageKey] ?? ''}
        onChange={event => saveAnswer(storageKey, event.target.value)}
        placeholder={loadStatus === 'ready' ? placeholder : 'Cargando respuestas…'}
        disabled={loadStatus !== 'ready'}
        maxLength={DISCOVERY_ANSWER_MAX_LENGTH}
        className="min-h-14 bg-background dark:bg-input/30"
      />
    </div>
  )
}
