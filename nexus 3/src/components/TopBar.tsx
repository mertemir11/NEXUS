import { ChevronRight, Menu, Search } from 'lucide-react'
import type { NexusModule } from '../config/modules'
import { sectionLabel } from '../config/modules'
import { describeBackend } from '../services/backend'
import type { BackendHandle } from '../hooks/useBackendStatus'
import { Kbd, StatusPill } from './ui'

interface TopBarProps {
  module: NexusModule | undefined
  backend: BackendHandle
  onOpenMobileNav: () => void
  onOpenPalette: () => void
  onNavigate: (id: string) => void
}

export function TopBar({ module, backend, onOpenMobileNav, onOpenPalette, onNavigate }: TopBarProps) {
  const desc = describeBackend(backend.status)

  return (
    <header className="z-20 flex h-14 shrink-0 items-center gap-3 border-b border-white/[0.06] bg-ink-950/60 px-4 backdrop-blur-xl md:px-6">
      <button
        type="button"
        onClick={onOpenMobileNav}
        aria-label="Open navigation"
        className="focus-ring -ml-1 rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-[13px]">
        {module ? (
          <>
            <span className="hidden text-zinc-500 sm:inline">{sectionLabel(module.section)}</span>
            <ChevronRight className="hidden h-3.5 w-3.5 text-zinc-700 sm:inline" />
            <span className="truncate font-medium text-zinc-100">{module.label}</span>
          </>
        ) : (
          <button type="button" onClick={() => onNavigate('dashboard')} className="focus-ring rounded text-zinc-300 hover:text-white">
            Not found
          </button>
        )}
      </nav>

      <div className="flex-1" />

      <button
        type="button"
        onClick={onOpenPalette}
        className="focus-ring hidden items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-1.5 text-[13px] text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-300 md:flex"
      >
        <Search className="h-3.5 w-3.5" />
        Jump to…
        <Kbd>⌘K</Kbd>
      </button>

      <span title={`Local backend: ${desc.detail}`}>
        <StatusPill tone={desc.tone} dot>
          Backend {desc.label.toLowerCase()}
        </StatusPill>
      </span>
    </header>
  )
}
