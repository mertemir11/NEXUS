/**
 * Detects whether NEXUS is running inside the Tauri desktop shell or a normal browser tab.
 * Tauri injects `window.__TAURI_INTERNALS__` into its webview, so no extra npm package is needed.
 */
export type RuntimeKind = 'desktop' | 'browser'

export const runtime: RuntimeKind =
  typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window ? 'desktop' : 'browser'

export const isDesktop = runtime === 'desktop'
