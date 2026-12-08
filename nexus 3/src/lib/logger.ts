import { useSyncExternalStore } from 'react'
import { localStore } from './storage'

/**
 * Local application event log. Entries are real events that happened in this app
 * (navigation, settings changes, backend checks). Never log credentials or tokens here.
 */
export type LogLevel = 'info' | 'warn' | 'error'

export interface LogEntry {
  id: string
  ts: number
  level: LogLevel
  source: string
  message: string
}

const STORAGE_KEY = 'logs'
const MAX_ENTRIES = 300

let entries: LogEntry[] = localStore.get<LogEntry[]>(STORAGE_KEY, [])
const listeners = new Set<() => void>()

function emit(next: LogEntry[]): void {
  entries = next
  localStore.set(STORAGE_KEY, entries)
  listeners.forEach((l) => l())
}

function add(level: LogLevel, source: string, message: string): void {
  const entry: LogEntry = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    ts: Date.now(),
    level,
    source,
    message,
  }
  emit([...entries, entry].slice(-MAX_ENTRIES))
}

export const logger = {
  info: (source: string, message: string) => add('info', source, message),
  warn: (source: string, message: string) => add('warn', source, message),
  error: (source: string, message: string) => add('error', source, message),
  clear: () => emit([]),
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  getSnapshot: () => entries,
}

export function useLogs(): LogEntry[] {
  return useSyncExternalStore(logger.subscribe, logger.getSnapshot)
}
