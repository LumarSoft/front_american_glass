'use client'

import { useEffect, useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { QUERY_KEYS } from '@/src/lib/query-keys'
import { discoveryService } from '@/src/services/discovery.service'
import type { DiscoveryAnswerInput, DiscoveryAnswers } from '@/src/types/api/discovery'
import { useAuth } from '../context/auth-context'
import { loadDiscoveryAnswers, withAnswer } from '../lib/discovery-answers'

// Answers are saved a moment after the last keystroke, all pending ones in one request.
const SAVE_DELAY_MS = 800
const RETRY_DELAY_MS = 5000
const NO_ANSWERS: DiscoveryAnswers = {}

export type DiscoveryLoadStatus = 'loading' | 'error' | 'ready'
export type DiscoverySaveStatus = 'saved' | 'saving' | 'error'

export interface DiscoveryAnswersSync {
  answers: DiscoveryAnswers
  loadStatus: DiscoveryLoadStatus
  saveStatus: DiscoverySaveStatus
  saveAnswer: (key: string, value: string) => void
  reload: () => void
}

// Loads the answers once and saves every edit to the API. Only DiscoveryAnswersProvider calls it: the pending edits
// and the save timer must be one for the whole panel.
export function useDiscoveryAnswersSync(): DiscoveryAnswersSync {
  const { token } = useAuth()
  const queryClient = useQueryClient()
  const pending = useRef(new Map<string, string>())
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const inFlight = useRef(false)
  const failing = useRef(false)
  const [saveStatus, setSaveStatus] = useState<DiscoverySaveStatus>('saved')

  const query = useQuery({
    queryKey: QUERY_KEYS.discovery.answers,
    queryFn: () => loadDiscoveryAnswers(token as string),
    enabled: !!token,
    // Loaded once per session: afterwards edits only go up, so a refetch never overwrites what is being typed.
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  })

  const { mutate } = useMutation({
    mutationFn: (answers: DiscoveryAnswerInput[]) => discoveryService.saveAnswers(token as string, { answers }),
    onSuccess: (_result, sent) => {
      inFlight.current = false
      failing.current = false
      // An answer edited again while it was being saved stays pending with its new value.
      for (const { key, value } of sent) if (pending.current.get(key) === value) pending.current.delete(key)
      if (pending.current.size > 0) schedule(0)
      else setSaveStatus('saved')
    },
    onError: () => {
      inFlight.current = false
      // One toast per run of failures; the status keeps showing it until a save works.
      if (!failing.current) toast.error('No pudimos guardar las respuestas. Volvemos a intentar en unos segundos.')
      failing.current = true
      setSaveStatus('error')
      schedule(RETRY_DELAY_MS)
    },
  })

  // One request at a time, so an older value can never land after a newer one.
  function flush(): void {
    timer.current = null
    if (inFlight.current || pending.current.size === 0) return
    inFlight.current = true
    mutate([...pending.current].map(([key, value]) => ({ key, value })))
  }

  function schedule(delay: number): void {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(flush, delay)
  }

  function saveAnswer(key: string, value: string): void {
    queryClient.setQueryData<DiscoveryAnswers>(QUERY_KEYS.discovery.answers, current =>
      withAnswer(current ?? NO_ANSWERS, key, value),
    )
    pending.current.set(key, value)
    setSaveStatus('saving')
    schedule(SAVE_DELAY_MS)
  }

  // Leaving the page with answers not saved yet asks first.
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (pending.current.size > 0 || inFlight.current) event.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [])

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  return {
    answers: query.data ?? NO_ANSWERS,
    loadStatus: query.isSuccess ? 'ready' : query.isError ? 'error' : 'loading',
    saveStatus,
    saveAnswer,
    reload: () => void query.refetch(),
  }
}
