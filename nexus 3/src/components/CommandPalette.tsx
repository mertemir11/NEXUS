import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { CornerDownLeft, PanelLeft, Search } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { MODULES, sectionLabel } from '../config/modules'
import { Kbd } from './ui'

interface PaletteItem {
  id: string
  label: string
  hint: string
  icon: LucideIcon
  run: () => void
}

interface CommandPaletteProps {
  onClose: () => void
  onNavigate: (id: string) => void
  onToggleSidebar: () => void
}

export function CommandPalette({ onClose, onNavigate, onToggleSidebar }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)

  const items = useMemo<PaletteItem[]>(
    () => [
      ...MODULES.map((m) => ({
        id: m.id,
        label: m.label,
        hint: `${sectionLabel(m.section)}${m.status === 'planned' ? ' · Planned' : ''}`,
        icon: m.icon,
        run: () => onNavigate(m.id),
      })),
      { id: 'action:sidebar', label: 'Collapse / expand sidebar', hint: 'Action', icon: PanelLeft, run: onToggleSidebar },
    ],
    [onNavigate, onToggleSidebar],
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((i) => `${i.label} ${i.hint}`.toLowerCase().includes(q))
  }, [items, query])

  useEffect(() => {
    setIndex(0)
  }, [query])

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [index])

  const choose = (item: PaletteItem | undefined) => {
    if (!item) return
    onClose()
    item.run()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => (results.length ? (i + 1) % results.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      choose(results[index])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm animate-fade-in"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="panel w-full max-w-xl overflow-hidden bg-ink-850/95 animate-pop"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-4">
          <Search className="h-4 w-4 text-zinc-500" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Jump to a module…"
            aria-label="Search modules"
            className="h-12 flex-1 bg-transparent text-sm text-white placeholder-zinc-600 outline-none"
          />
          <Kbd>esc</Kbd>
        </div>

        <div ref={listRef} className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <p className="px-3 py-8 text-center text-sm text-zinc-500">No matches for “{query}”.</p>}
          {results.map((item, i) => {
            const Icon = item.icon
            const active = i === index
            return (
              <button
                key={item.id}
                type="button"
                data-active={active}
                onMouseEnter={() => setIndex(i)}
                onClick={() => choose(item)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                  active ? 'bg-accent/10 text-white' : 'text-zinc-400'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-accent' : 'text-zinc-500'}`} strokeWidth={1.75} />
                <span className="flex-1 truncate">{item.label}</span>
                <span className="text-xs text-zinc-600">{item.hint}</span>
                {active && <CornerDownLeft className="h-3.5 w-3.5 text-zinc-500" />}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
