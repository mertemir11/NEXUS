import { ArrowLeft, Check, Construction, ListChecks, Wrench } from 'lucide-react'
import { PHASES, sectionLabel, type NexusModule } from '../config/modules'
import { Button, Card, StatusPill } from '../components/ui'

interface ModulePageProps {
  module: NexusModule
  onNavigate: (id: string) => void
}

/** Honest placeholder shown for modules that have not been built. It contains no fake data or controls. */
export function ModulePage({ module: m, onNavigate }: ModulePageProps) {
  const Icon = m.icon
  const phase = PHASES.find((p) => p.n === m.phase)

  return (
    <div className="space-y-4">
      <section className="panel relative overflow-hidden p-6 animate-fade-up md:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl animate-float" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent ring-1 ring-inset ring-accent/25">
            <span className="absolute inset-0 rounded-2xl bg-accent/20 animate-ping-soft" aria-hidden="true" />
            <Icon className="relative h-7 w-7" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">{sectionLabel(m.section)}</span>
              <StatusPill tone="planned">Planned · Phase {m.phase}</StatusPill>
            </div>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white">{m.label}</h1>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-400">{m.description}</p>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Current status" icon={Construction} delay={80} className="lg:col-span-1">
          <p className="text-sm leading-relaxed text-zinc-300">Not built yet.</p>
          <p className="mt-2 text-xs leading-relaxed text-zinc-500">
            This page is an honest placeholder. It has no working features and shows no data. {m.label} is scheduled for Phase {m.phase}
            {phase ? ` (${phase.name})` : ''}.
          </p>
          <div className="mt-4">
            <Button icon={ArrowLeft} onClick={() => onNavigate('dashboard')}>
              Back to Dashboard
            </Button>
          </div>
        </Card>

        <Card title="Planned capabilities" icon={ListChecks} delay={140} className="lg:col-span-1">
          <ul className="space-y-2.5">
            {m.plannedFeatures.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-[13px] leading-snug text-zinc-300">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-600" />
                {f}
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Requirements" icon={Wrench} delay={200} className="lg:col-span-1">
          {m.requirements && m.requirements.length > 0 ? (
            <ul className="space-y-2.5">
              {m.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-[13px] leading-snug text-zinc-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />
                  {r}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">No special requirements.</p>
          )}
        </Card>
      </div>

      <Card title="Roadmap" delay={260}>
        <ol className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {PHASES.map((p) => {
            const current = p.n === m.phase
            return (
              <li
                key={p.n}
                className={`rounded-lg border px-3 py-2.5 text-[13px] transition-colors ${
                  current ? 'border-accent/40 bg-accent/10 text-white' : 'border-white/[0.06] text-zinc-500'
                }`}
              >
                <div className={`text-[10px] font-semibold uppercase tracking-wider ${current ? 'text-accent' : 'text-zinc-600'}`}>Phase {p.n}</div>
                {p.name}
              </li>
            )
          })}
        </ol>
      </Card>
    </div>
  )
}
