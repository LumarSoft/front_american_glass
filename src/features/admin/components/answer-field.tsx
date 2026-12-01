'use client'

import { useId } from 'react'
import { Textarea } from '@/src/components/ui/textarea'
import { useDiscoveryAnswers } from '../hooks/use-discovery-answers'

interface AnswerFieldProps {
  storageKey: string
  label: string
  placeholder?: string
}

// A discovery question with the client's answer, saved as it is typed.
export function AnswerField({ storageKey, label, placeholder = 'Respuesta de American Glass…' }: AnswerFieldProps) {
  const id = useId()
  const { answers, saveAnswer } = useDiscoveryAnswers()

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <Textarea
        id={id}
        value={answers[storageKey] ?? ''}
        onChange={event => saveAnswer(storageKey, event.target.value)}
        placeholder={placeholder}
        className="min-h-14 bg-background dark:bg-input/30"
      />
    </div>
  )
}
