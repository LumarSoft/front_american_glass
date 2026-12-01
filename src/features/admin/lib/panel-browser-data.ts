// Everything the panel keeps in this browser's localStorage uses this prefix: the tours already seen and the answers
// typed before the API stored them. The theme preference belongs to next-themes and stays.
const PANEL_KEY_PREFIX = 'ag_'

/** Leaves this browser as if it never opened the panel, so every tour starts by itself again. */
export function clearPanelBrowserData(): void {
  try {
    Object.keys(window.localStorage)
      .filter(key => key.startsWith(PANEL_KEY_PREFIX))
      .forEach(key => window.localStorage.removeItem(key))
  } catch {
    // Storage blocked: the panel could not have stored anything either.
  }
}
