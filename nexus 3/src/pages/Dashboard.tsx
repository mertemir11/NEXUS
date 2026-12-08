import {
  Activity,
  ArrowRight,
  Bot,
  Clapperboard,
  Cloud,
  Command,
  Cpu,
  FolderKanban,
  KeyRound,
  RefreshCw,
  ScanEye,
  Sparkles,
  Telescope,
  Wallet,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import { PLANNED_AGENTS, PLANNED_PROVIDERS, PROJECT_CONTENTS } from '../config/catalog'
import { getModule } from '../config/modules'
import { useLogs } from '../lib/logger'
import { useSettings } from '../lib/settings'
import { isDesktop } from '../lib/runtime'
import { describeBackend } from '../services/backend'
import { useDashboardData } from '../services/dashboardData'
import type { BackendHandle } from '../hooks/useBackendStatus'
import { Button, Card, EmptyState, GhostBars, Kbd, StatusPill } from '../components/ui'

interface DashboardProps {
  onNavigate: (id: string) => void
  onOpenPalette: () => void
  backend: BackendHandle
}

function greeting(): string {
  const h = new Date().getHours()
  if (h < 5) return 'Working late'
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

const QUICK_ACTIONS: { to: string; label: string; desc: string; icon: LucideIcon }[] = [
  { to: 'nexus-ai', label: 'Ask NEXUS AI', desc: 'Give the central assistant a goal', icon: Sparkles },
  { to: 'account-hub', label: 'Connect a provider', desc: 'Add an API key or local model', icon: KeyRound },
  { to: 'project-manager', label: 'New project', desc: 'Organize work in one place', icon: FolderKanban },
  { to: 'video-analyzer', label: 'Analyze a video', desc: 'Break down a reference video', icon: ScanEye },
  { to: 'deep-research', label: 'Start research', desc: 'Sourced, structured reports', icon: Telescope },
  { to: 'video-studio', label: 'Produce videos', desc: 'Batch short-form production', icon: Clapperboard },
]

function RuntimeRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 text-[13px]">
      <span className="text-zinc-500">{label}</span>
      <span className="flex items-center gap-2 text-zinc-300">{children}</span>
    </div>
  )
}

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function Dashboard({ onNavigate, onOpenPalette, backend }: DashboardProps) {
  const { settings } = useSettings()
  const logs = useLogs()
  const data = useDashboardData()
  const desc = describeBackend(backend.status)
  const name = settings.displayName.trim()
  const recent = [...logs].reverse().slice(0, 6)

  return (
    <div className="space-y-4">
      {/* Welcome */}
      <section className="panel relative overflow-hidden p-6 animate-fade-up md:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-accent/20 blur-3xl animate-float" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <StatusPill tone="accent" dot>
              Phase 1 · Foundation
            </StatusPill>
            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white md:text-[2.5rem] md:leading-tight">
              {greeting()}
              {name ? `, ${name}` : ''}.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Welcome to NEXUS. The interface is live; the AI engine, shared memory and creative studios come online phase by phase. Anything not built
              yet is clearly marked, and nothing on this screen is simulated.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button variant="primary" icon={Command} onClick={onOpenPalette}>
                Open command palette
              </Button>
              <Button onClick={() => onNavigate('settings')}>Personalize</Button>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.06] bg-ink-950/50 p-4">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Local runtime</span>
              <button
                type="button"
                onClick={backend.recheck}
                className="focus-ring inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                <RefreshCw className={`h-3 w-3 ${backend.status.state === 'checking' ? 'animate-spin' : ''}`} /> Re-check
              </button>
            </div>
            <div className="divide-y divide-white/[0.05]">
              <RuntimeRow label="Interface">
                <StatusPill tone="ok" dot>
                  Running
                </StatusPill>
              </RuntimeRow>
              <RuntimeRow label="Python backend">
                <StatusPill tone={desc.tone} dot>
                  {desc.label}
                </StatusPill>
              </RuntimeRow>
              <RuntimeRow label="Runtime">
                <span className="text-xs">{isDesktop ? 'macOS desktop app' : 'Web browser'}</span>
              </RuntimeRow>
              <RuntimeRow label="Data storage">
                <span className="text-xs">{isDesktop ? 'App-local (webview)' : 'Browser only'}</span>
              </RuntimeRow>
              <RuntimeRow label="Address">
                <span className="font-mono text-xs">{window.location.host}</span>
              </RuntimeRow>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-zinc-600">{desc.detail}</p>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section aria-label="Quick actions" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        {QUICK_ACTIONS.map((a, i) => {
          const Icon = a.icon
          const target = getModule(a.to)
          return (
            <button
              key={a.to}
              type="button"
              onClick={() => onNavigate(a.to)}
              style={{ animationDelay: `${80 + i * 50}ms` }}
              className="focus-ring group panel animate-fade-up p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-white/[0.04]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent ring-1 ring-inset ring-accent/20">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </div>
                <ArrowRight className="h-4 w-4 -translate-x-1 text-zinc-600 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
              </div>
              <div className="mt-3 text-[13px] font-medium text-zinc-100">{a.label}</div>
              <div className="mt-0.5 text-xs leading-snug text-zinc-500">{a.desc}</div>
              {target && target.status === 'planned' && <div className="mt-2 text-[10px] uppercase tracking-wider text-zinc-600">Phase {target.phase}</div>}
            </button>
          )
        })}
      </section>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
        {/* Projects */}
        <Card title="Project overview" icon={FolderKanban} className="xl:col-span-8" delay={150} right={<StatusPill tone="planned">Phase 1 · next</StatusPill>}>
          {data.projects.length === 0 ? (
            <div className="grid items-center gap-6 md:grid-cols-[1fr_1fr]">
              <EmptyState
                compact
                icon={FolderKanban}
                title="No projects yet"
                body="The Project Manager has not been built, so there is nothing to show. Every module will save its work into projects."
                action={{ label: 'View Project Manager plan', onClick: () => onNavigate('project-manager') }}
              />
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-600">Each project will hold</p>
                <div className="flex flex-wrap gap-1.5">
                  {PROJECT_CONTENTS.map((c) => (
                    <span key={c} className="rounded-md border border-dashed border-white/10 px-2 py-1 text-xs text-zinc-500">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {data.projects.map((p) => (
                <li key={p.id} className="flex items-center gap-3 text-sm text-zinc-300">
                  <span className="flex-1 truncate">{p.name}</span>
                  <div className="h-1.5 w-32 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${Math.round(p.progress * 100)}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Providers */}
        <Card title="AI provider connections" icon={Cloud} className="xl:col-span-4" delay={200} right={<StatusPill tone="neutral">0 connected</StatusPill>}>
          <ul className="space-y-2.5">
            {PLANNED_PROVIDERS.map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/[0.04] text-zinc-500">
                  {p.kind === 'local' ? <Cpu className="h-4 w-4" strokeWidth={1.6} /> : <Cloud className="h-4 w-4" strokeWidth={1.6} />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] text-zinc-200">{p.name}</div>
                  <div className="truncate text-[11px] text-zinc-600">{p.note}</div>
                </div>
                <StatusPill tone="planned">Not configured</StatusPill>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] leading-relaxed text-zinc-600">
            NEXUS connects through official APIs and local models. Claude subscriptions (claude.ai) cannot be connected; they are separate from API access.
          </p>
          <div className="mt-3">
            <Button onClick={() => onNavigate('account-hub')}>View Account Hub plan</Button>
          </div>
        </Card>

        {/* Activity (real) */}
        <Card
          title="Recent activity"
          icon={Activity}
          className="xl:col-span-4"
          delay={250}
          right={<StatusPill tone="ok">Real · local events</StatusPill>}
        >
          {recent.length === 0 ? (
            <EmptyState compact icon={Activity} title="No activity recorded" body="App events such as navigation and settings changes will appear here." />
          ) : (
            <ul className="space-y-2.5">
              {recent.map((e) => (
                <li key={e.id} className="flex items-start gap-3 text-[13px]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                  <span className="min-w-0 flex-1 text-zinc-300">{e.message}</span>
                  <span className="shrink-0 font-mono text-[11px] text-zinc-600">{formatTime(e.ts)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4">
            <Button onClick={() => onNavigate('logs')}>Open logs</Button>
          </div>
        </Card>

        {/* Agents */}
        <Card title="Agent status" icon={Bot} className="xl:col-span-4" delay={300} right={<StatusPill tone="neutral">0 running</StatusPill>}>
          <div className="grid grid-cols-2 gap-2">
            {PLANNED_AGENTS.map((a) => (
              <div key={a.id} className="flex items-center gap-2 rounded-lg border border-dashed border-white/10 px-2.5 py-2 text-xs text-zinc-500">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
                <span className="truncate">{a.name}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-zinc-600">Planned agent roles. The agent runtime arrives in Phase 3.</p>
        </Card>

        {/* Workflows */}
        <Card title="Workflow overview" icon={Workflow} className="xl:col-span-4" delay={350} right={<StatusPill tone="planned">Phase 3</StatusPill>}>
          {data.workflows.length === 0 ? (
            <>
              <div className="flex items-center justify-center gap-2 py-3" aria-hidden="true">
                {['Trigger', 'Step', 'Approve'].map((n, i) => (
                  <div key={n} className="flex items-center gap-2">
                    {i > 0 && <div className="h-px w-5 border-t border-dashed border-white/15" />}
                    <div className="rounded-lg border border-dashed border-white/15 px-3 py-2 text-[11px] text-zinc-600">{n}</div>
                  </div>
                ))}
              </div>
              <EmptyState compact icon={Workflow} title="No workflows" body="Schedules, triggers and the visual editor are not built yet." />
            </>
          ) : (
            <ul className="space-y-2 text-sm text-zinc-300">
              {data.workflows.map((w) => (
                <li key={w.id} className="flex justify-between">
                  <span>{w.name}</span>
                  <StatusPill>{w.state}</StatusPill>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Video queue */}
        <Card title="Video production queue" icon={Clapperboard} className="xl:col-span-6" delay={400} right={<StatusPill tone="planned">Phase 4</StatusPill>}>
          {data.videoQueue.length === 0 ? (
            <>
              <div className="space-y-2.5" aria-hidden="true">
                {[72, 46, 28].map((w, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-8 w-14 rounded-md border border-dashed border-white/10" />
                    <div className="h-2 flex-1 overflow-hidden rounded-full border border-dashed border-white/10">
                      <div className="h-full bg-white/[0.03]" style={{ width: `${w}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-zinc-500">
                Queue is empty. Layout preview only — video analysis, generation and rendering are not implemented yet, and no video will be reported as rendered until a
                real file exists.
              </p>
            </>
          ) : (
            <ul className="space-y-2 text-sm text-zinc-300">
              {data.videoQueue.map((v) => (
                <li key={v.id} className="flex justify-between">
                  <span>{v.title}</span>
                  <StatusPill>{v.state}</StatusPill>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Usage */}
        <Card title="Usage and cost" icon={Wallet} className="xl:col-span-6" delay={450} right={<StatusPill tone="planned">Not metering</StatusPill>}>
          <div className="grid grid-cols-3 gap-3">
            {[
              ['Month to date', '—'],
              ['Monthly budget', 'Not set'],
              ['Tokens used', '—'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-3">
                <div className="text-[11px] text-zinc-500">{k}</div>
                <div className="mt-1 font-display text-lg text-zinc-300">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <GhostBars />
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-zinc-600">
            Layout preview — no data. NEXUS does not meter anything yet. When it does, only API billing and usage that providers expose will be shown; subscription usage is never
            estimated. <Kbd>Phase 7</Kbd>
          </p>
        </Card>
      </div>
    </div>
  )
}
