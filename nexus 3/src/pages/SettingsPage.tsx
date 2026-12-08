import { useState } from 'react'
import { RefreshCw, Trash2 } from 'lucide-react'
import { ACCENTS, useSettings } from '../lib/settings'
import { localStore } from '../lib/storage'
import { logger } from '../lib/logger'
import { isDesktop } from '../lib/runtime'
import { BACKEND_URL, describeBackend } from '../services/backend'
import type { BackendHandle } from '../hooks/useBackendStatus'
import { Button, Card, StatusPill } from '../components/ui'

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="text-[13px] font-medium text-zinc-200">{label}</div>
        {hint && <div className="mt-0.5 text-xs text-zinc-500">{hint}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`focus-ring relative h-6 w-11 rounded-full transition-colors duration-200 ${checked ? 'bg-accent' : 'bg-white/10'}`}
    >
      <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-5' : ''}`} />
    </button>
  )
}

export function SettingsPage({ backend }: { backend: BackendHandle }) {
  const { settings, update } = useSettings()
  const desc = describeBackend(backend.status)
  const [confirmingReset, setConfirmingReset] = useState(false)

  const resetLocalData = () => {
    localStore.clearAll()
    window.location.hash = '/dashboard'
    window.location.reload()
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="animate-fade-up">
        <h1 className="font-display text-2xl font-semibold text-white">Settings</h1>
        <p className="mt-1 text-sm text-zinc-500">Preferences are saved on this device only.</p>
      </div>

      <Card title="Appearance and profile" delay={60}>
        <div className="divide-y divide-white/[0.05]">
          <Row label="Display name" hint="Used in the dashboard greeting.">
            <input
              value={settings.displayName}
              maxLength={40}
              onChange={(e) => update({ displayName: e.target.value })}
              placeholder="Your name"
              aria-label="Display name"
              className="focus-ring w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white placeholder-zinc-600 sm:w-56"
            />
          </Row>
          <Row label="Accent color" hint="Applies across the whole interface.">
            <div className="flex gap-2" role="radiogroup" aria-label="Accent color">
              {ACCENTS.map((a) => {
                const selected = settings.accent === a.id
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={a.label}
                    title={a.label}
                    onClick={() => update({ accent: a.id })}
                    className={`focus-ring h-7 w-7 rounded-full transition-transform duration-150 hover:scale-110 ${
                      selected ? 'ring-2 ring-white ring-offset-2 ring-offset-ink-900' : ''
                    }`}
                    style={{ backgroundColor: `rgb(${a.rgb})` }}
                  />
                )
              })}
            </div>
          </Row>
          <Row label="Reduce motion" hint="Turns off animations. The OS-level setting is also respected.">
            <Toggle checked={settings.reduceMotion} onChange={(v) => update({ reduceMotion: v })} label="Reduce motion" />
          </Row>
          <Row label="Collapsed sidebar" hint="Show icons only on wide screens.">
            <Toggle checked={settings.sidebarCollapsed} onChange={(v) => update({ sidebarCollapsed: v })} label="Collapsed sidebar" />
          </Row>
        </div>
      </Card>

      <Card title="Local runtime" delay={120} right={<StatusPill tone={desc.tone} dot>Backend {desc.label.toLowerCase()}</StatusPill>}>
        <div className="space-y-3 text-[13px]">
          <p className="text-zinc-400">
            NEXUS looks for its future local Python backend at <span className="font-mono text-zinc-300">{BACKEND_URL}</span>. That backend (with SQLite storage and Keychain-backed
            credentials) is not part of this version, so “offline” is the expected result.
          </p>
          <p className="text-xs text-zinc-600">{desc.detail}</p>
          <Button icon={RefreshCw} onClick={backend.recheck}>
            Re-check connection
          </Button>
        </div>
      </Card>

      <Card title="Data" delay={180}>
        <Row label="Reset local data" hint="Deletes the settings and local logs NEXUS stored on this device. This cannot be undone.">
          {confirmingReset ? (
            <div className="flex gap-2">
              <Button icon={Trash2} onClick={resetLocalData}>
                Yes, delete
              </Button>
              <Button onClick={() => setConfirmingReset(false)}>Cancel</Button>
            </div>
          ) : (
            <Button icon={Trash2} onClick={() => setConfirmingReset(true)}>
              Reset…
            </Button>
          )}
        </Row>
      </Card>

      <Card title="About" delay={240}>
        <dl className="grid grid-cols-[120px_1fr] gap-y-2 text-[13px]">
          <dt className="text-zinc-500">Version</dt>
          <dd className="text-zinc-300">0.1.0 (foundation)</dd>
          <dt className="text-zinc-500">Runtime</dt>
          <dd className="text-zinc-300">{isDesktop ? 'macOS desktop app (Tauri 2)' : 'Web browser (development mode)'}</dd>
          <dt className="text-zinc-500">Stack</dt>
          <dd className="text-zinc-300">React · TypeScript (strict) · Vite · Tailwind CSS</dd>
          <dt className="text-zinc-500">Network</dt>
          <dd className="text-zinc-300">Local only. NEXUS makes no external network requests in this version.</dd>
        </dl>
        <div className="mt-4">
          <Button onClick={() => logger.info('settings', 'Opened About')}>Log a test event</Button>
        </div>
      </Card>
    </div>
  )
}
