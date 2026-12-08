import { useCallback, useEffect, useRef, useState } from 'react'
import { Compass } from 'lucide-react'
import { getModule } from './config/modules'
import { useHashRoute } from './lib/router'
import { useSettings } from './lib/settings'
import { logger } from './lib/logger'
import { useBackendStatus } from './hooks/useBackendStatus'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { CommandPalette } from './components/CommandPalette'
import { Button, EmptyState } from './components/ui'
import { Dashboard } from './pages/Dashboard'
import { ModulePage } from './pages/ModulePage'
import { SettingsPage } from './pages/SettingsPage'
import { LogsPage } from './pages/LogsPage'

export default function App() {
  const [route, navigate] = useHashRoute('dashboard')
  const { settings, update } = useSettings()
  const backend = useBackendStatus()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const lastLogged = useRef<string | null>(null)

  const current = getModule(route)

  // Record navigation (guarded so React StrictMode's double-run does not duplicate entries).
  useEffect(() => {
    if (lastLogged.current === route) return
    if (lastLogged.current === null) logger.info('app', 'NEXUS started (frontend foundation v0.1.0)')
    lastLogged.current = route
    logger.info('navigation', current ? `Opened ${current.label}` : `Unknown route "${route}"`)
    setMobileNavOpen(false)
    mainRef.current?.scrollTo({ top: 0 })
  }, [route, current])

  // ⌘K / Ctrl+K toggles the command palette.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toggleSidebar = useCallback(() => update({ sidebarCollapsed: !settings.sidebarCollapsed }), [update, settings.sidebarCollapsed])
  const openPalette = useCallback(() => setPaletteOpen(true), [])

  const renderPage = () => {
    switch (route) {
      case 'dashboard':
        return <Dashboard onNavigate={navigate} onOpenPalette={openPalette} backend={backend} />
      case 'settings':
        return <SettingsPage backend={backend} />
      case 'logs':
        return <LogsPage />
      default:
        if (current) return <ModulePage module={current} onNavigate={navigate} />
        return (
          <div className="panel mx-auto mt-10 max-w-md p-6">
            <EmptyState icon={Compass} title="Page not found" body={`There is no module called “${route}”.`} />
            <div className="flex justify-center">
              <Button onClick={() => navigate('dashboard')}>Go to Dashboard</Button>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="flex h-full overflow-hidden">
      <Sidebar
        activeId={route}
        collapsed={settings.sidebarCollapsed}
        mobileOpen={mobileNavOpen}
        onNavigate={navigate}
        onToggleCollapsed={toggleSidebar}
        onCloseMobile={() => setMobileNavOpen(false)}
        onOpenPalette={openPalette}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          module={current}
          backend={backend}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onOpenPalette={openPalette}
          onNavigate={navigate}
        />
        <main ref={mainRef} className="min-h-0 flex-1 overflow-y-auto">
          <div key={route} className="mx-auto w-full max-w-[1400px] p-4 animate-fade-in md:p-6 lg:p-8">
            {renderPage()}
          </div>
        </main>
      </div>

      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} onNavigate={navigate} onToggleSidebar={toggleSidebar} />}
    </div>
  )
}
