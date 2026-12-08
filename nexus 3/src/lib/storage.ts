/**
 * Local persistence boundary.
 *
 * Today this is backed by the browser's localStorage and is used only for UI preferences and the
 * local event log. Application data (projects, memory, conversations, usage) will live in SQLite
 * behind the future Python backend, accessed through `src/services/`. Components must not touch
 * localStorage directly, so swapping the implementation later requires no UI changes.
 */
const PREFIX = 'nexus:'

export interface KeyValueStore {
  get<T>(key: string, fallback: T): T
  set<T>(key: string, value: T): void
  remove(key: string): void
  clearAll(): void
}

export const localStore: KeyValueStore = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(PREFIX + key)
      return raw === null ? fallback : (JSON.parse(raw) as T)
    } catch {
      return fallback
    }
  },
  set<T>(key: string, value: T): void {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch {
      // Storage may be full or disabled; preferences simply won't persist.
    }
  },
  remove(key: string): void {
    try {
      window.localStorage.removeItem(PREFIX + key)
    } catch {
      // ignore
    }
  },
  clearAll(): void {
    try {
      const keys: string[] = []
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i)
        if (k && k.startsWith(PREFIX)) keys.push(k)
      }
      keys.forEach((k) => window.localStorage.removeItem(k))
    } catch {
      // ignore
    }
  },
}
