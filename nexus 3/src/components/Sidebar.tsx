import { ChevronsLeft, Search } from 'lucide-react'
import { MODULES, SECTIONS, modulesInSection } from '../config/modules'
import { Kbd } from './ui'

interface SidebarProps {
  activeId: string
  collapsed: boolean
  mobileOpen: boolean
  onNavigate: (id: string) => void
  onToggleCollapsed: () => void
  onCloseMobile: () => void
  onOpenPalette: () => void
}

function Logo() {
  return (
    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/30 to-accent/5 ring-1 ring-inset ring-accent/30">
      <svg viewBox="0 0 64 64" className="h-5 w-5" aria-hidden="true">
        <path d="M18 46V18l28 28V18" fill="none" stroke="rgb(var(--accent))" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export function Sidebar({ activeId, collapsed, mobileOpen, onNavigate, onToggleCollapsed, onCloseMobile, onOpenPalette }: SidebarProps) {
  const hideWhenCollapsed = collapsed ? 'lg:hidden' : ''

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm animate-fade-in lg:hidden" onClick={onCloseMobile} aria-hidden="true" />}

      <aside
        aria-label="Primary"
        className={`fixed inset-y-0 left-0 z-40 flex w-[272px] flex-col border-r border-white/[0.06] bg-ink-900/90 backdrop-blur-2xl transition-[transform,width] duration-300 ease-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'lg:w-[76px]' : 'lg:w-[272px]'}`}
      >
        {/* Brand */}
        <div className={`flex h-14 shrink-0 items-center gap-3 px-4 ${collapsed ? 'lg:justify-center lg:px-0' : ''}`}>
          <Logo />
          <div className={`min-w-0 leading-tight ${hideWhenCollapsed}`}>
            <div className="font-display text-[15px] font-semibold tracking-[0.18em] text-white">NEXUS</div>
            <div className="text-[10px] uppercase tracking-[0.14em] text-zinc-500">AI Command Center</div>
          </div>
        </div>

        {/* Search */}
        <div className="px-3 pb-3">
          <button
            type="button"
            onClick={onOpenPalette}
            title="Search and jump to a module (⌘K)"
            className={`focus-ring flex w-full items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-[13px] text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-300 ${
              collapsed ? 'lg:justify-center lg:px-0' : ''
            }`}
          >
            <Search className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span className={`flex-1 text-left ${hideWhenCollapsed}`}>Search</span>
            <span className={hideWhenCollapsed}>
              <Kbd>⌘K</Kbd>
            </span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
          {SECTIONS.map((section) => (
            <div key={section.id} className="mt-4 first:mt-1">
              <div className={`px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600 ${hideWhenCollapsed}`}>
                {section.label}
              </div>
              {collapsed && <div className="mx-3 mb-2 hidden h-px bg-white/[0.06] lg:block" />}
              <ul className="space-y-0.5">
                {modulesInSection(section.id).map((m) => {
                  const active = m.id === activeId
                  const Icon = m.icon
                  return (
                    <li key={m.id}>
                      <button
                        type="button"
                        onClick={() => onNavigate(m.id)}
                        title={collapsed ? m.label : undefined}
                        aria-current={active ? 'page' : undefined}
                        className={`focus-ring group relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[13px] transition-colors duration-150 ${
                          active ? 'bg-accent/10 text-white' : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                        } ${collapsed ? 'lg:justify-center lg:px-0' : ''}`}
                      >
                        {active && (
                          <span
                            className="absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-accent"
                            style={{ boxShadow: '0 0 12px rgb(var(--accent))' }}
                          />
                        )}
                        <Icon
                          className={`h-[17px] w-[17px] shrink-0 transition-colors ${active ? 'text-accent' : 'text-zinc-500 group-hover:text-zinc-300'}`}
                          strokeWidth={1.75}
                        />
                        <span className={`truncate ${hideWhenCollapsed}`}>{m.label}</span>
                        {m.status === 'planned' && (
                          <span className={`ml-auto h-1 w-1 shrink-0 rounded-full bg-zinc-600 ${hideWhenCollapsed}`} title="Planned — not built yet" />
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-white/[0.06] p-3">
          <button
            type="button"
            onClick={onToggleCollapsed}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`focus-ring hidden w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] text-zinc-500 transition-colors hover:bg-white/[0.04] hover:text-zinc-200 lg:flex ${
              collapsed ? 'lg:justify-center lg:px-0' : ''
            }`}
          >
            <ChevronsLeft className={`h-4 w-4 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} strokeWidth={1.75} />
            <span className={hideWhenCollapsed}>Collapse</span>
          </button>
          <div className={`mt-1 flex items-center gap-2 px-3 py-1 text-[11px] text-zinc-600 ${hideWhenCollapsed}`}>
            <span className="h-1 w-1 rounded-full bg-zinc-600" /> Planned module · {MODULES.filter((m) => m.status === 'planned').length} of{' '}
            {MODULES.length}
          </div>
          <div className={`px-3 text-[11px] text-zinc-700 ${hideWhenCollapsed}`}>v0.1.0 · Local only</div>
        </div>
      </aside>
    </>
  )
}
