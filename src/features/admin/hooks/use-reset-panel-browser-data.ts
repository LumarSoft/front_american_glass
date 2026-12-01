'use client'

import { clearPanelBrowserData } from '../lib/panel-browser-data'
import { useDiscoveryAnswers } from './use-discovery-answers'

// Clears what the panel stored in this browser and reloads, so the tours and reminders start over. The answers are in
// the API and stay. It waits until the answers are loaded: by then any answers saved only in this browser went up.
export function useResetPanelBrowserData(): { reset: () => void; disabled: boolean } {
  const { loadStatus } = useDiscoveryAnswers()

  return {
    reset: () => {
      clearPanelBrowserData()
      window.location.reload()
    },
    disabled: loadStatus !== 'ready',
  }
}
