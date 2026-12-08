/**
 * Client boundary for the future local Python backend (FastAPI + SQLite).
 *
 * The backend does not exist yet, so the check below is expected to report "offline". It is a real
 * network probe, not a simulation: once a service answers on this address, NEXUS will report it as online.
 */
export const BACKEND_URL = 'http://127.0.0.1:8765'

export type BackendStatus =
  | { state: 'checking' }
  | { state: 'offline'; reason: string }
  | { state: 'online'; detail: string }

export async function checkBackend(timeoutMs = 1500): Promise<BackendStatus> {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(`${BACKEND_URL}/health`, { signal: controller.signal })
    if (!res.ok) return { state: 'offline', reason: `Backend answered with HTTP ${res.status}` }
    return { state: 'online', detail: BACKEND_URL }
  } catch (err) {
    const aborted = err instanceof DOMException && err.name === 'AbortError'
    return {
      state: 'offline',
      reason: aborted ? 'Connection timed out' : 'Nothing is listening yet (the backend is not built in this version)',
    }
  } finally {
    window.clearTimeout(timer)
  }
}

export interface BackendDescription {
  tone: 'neutral' | 'warn' | 'ok'
  label: string
  detail: string
}

export function describeBackend(status: BackendStatus): BackendDescription {
  switch (status.state) {
    case 'checking':
      return { tone: 'neutral', label: 'Checking…', detail: `Probing ${BACKEND_URL}` }
    case 'online':
      return { tone: 'ok', label: 'Online', detail: status.detail }
    case 'offline':
      return { tone: 'warn', label: 'Offline', detail: status.reason }
  }
}
