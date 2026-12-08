import { useMemo, useState } from 'react'
import { Download, ScrollText, Trash2 } from 'lucide-react'
import { logger, useLogs, type LogLevel } from '../lib/logger'
import { Button, Card, EmptyState, StatusPill, type Tone } from '../components/ui'

type Filter = 'all' | LogLevel
const FILTERS: Filter[] = ['all', 'info', 'warn', 'error']
const levelTone: Record<LogLevel, Tone> = { info: 'neutral', warn: 'warn', error: 'error' }

export function LogsPage() {
  const logs = useLogs()
  const [filter, setFilter] = useState<Filter>('all')

  const shown = useMemo(() => {
    const list = filter === 'all' ? logs : logs.filter((l) => l.level === filter)
    return [...list].reverse()
  }, [logs, filter])

  const exportLogs = () => {
    const blob = new Blob([JSON.stringify(logs, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'nexus-logs.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3 animate-fade-up">
        <div>
          <h1 className="font-display text-2xl font-semibold text-white">Logs</h1>
          <p className="mt-1 text-sm text-zinc-500">Local application events recorded on this device. Credentials are never logged.</p>
        </div>
        <div className="flex gap-2">
          <Button icon={Download} onClick={exportLogs} disabled={logs.length === 0}>
            Export JSON
          </Button>
          <Button icon={Trash2} onClick={() => logger.clear()} disabled={logs.length === 0}>
            Clear
          </Button>
        </div>
      </div>

      <Card
        title={`${shown.length} event${shown.length === 1 ? '' : 's'}`}
        icon={ScrollText}
        delay={60}
        right={
          <div className="flex gap-1" role="group" aria-label="Filter by level">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`focus-ring rounded-md px-2.5 py-1 text-xs capitalize transition-colors ${
                  filter === f ? 'bg-accent/15 text-accent' : 'text-zinc-500 hover:bg-white/[0.05] hover:text-zinc-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        }
      >
        {shown.length === 0 ? (
          <EmptyState icon={ScrollText} title="No log entries" body="Events appear here as you use NEXUS." />
        ) : (
          <ul className="divide-y divide-white/[0.05]">
            {shown.map((l) => (
              <li key={l.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-[13px]">
                <span className="w-[76px] shrink-0 font-mono text-xs text-zinc-600">{new Date(l.ts).toLocaleTimeString()}</span>
                <StatusPill tone={levelTone[l.level]}>{l.level}</StatusPill>
                <span className="w-24 shrink-0 truncate font-mono text-xs text-zinc-500">{l.source}</span>
                <span className="min-w-0 flex-1 text-zinc-300">{l.message}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
