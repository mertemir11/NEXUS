import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export type Tone = 'neutral' | 'ok' | 'warn' | 'error' | 'planned' | 'accent'

const toneClasses: Record<Tone, string> = {
  neutral: 'bg-white/5 text-zinc-400 ring-white/10',
  ok: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20',
  warn: 'bg-amber-400/10 text-amber-300 ring-amber-400/20',
  error: 'bg-rose-400/10 text-rose-300 ring-rose-400/20',
  planned: 'bg-white/[0.03] text-zinc-500 ring-white/[0.08]',
  accent: 'bg-accent/10 text-accent ring-accent/25',
}

export function StatusPill({ tone = 'neutral', dot = false, children }: { tone?: Tone; dot?: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${toneClasses[tone]}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

interface CardProps {
  title: string
  icon?: LucideIcon
  right?: ReactNode
  className?: string
  delay?: number
  children: ReactNode
}

export function Card({ title, icon: Icon, right, className = '', delay = 0, children }: CardProps) {
  return (
    <section className={`panel flex min-w-0 flex-col animate-fade-up ${className}`} style={{ animationDelay: `${delay}ms` }}>
      <header className="flex items-center justify-between gap-3 px-5 pt-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {Icon && <Icon className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />}
          <h2 className="truncate font-display text-[13px] font-medium tracking-wide text-zinc-200">{title}</h2>
        </div>
        {right}
      </header>
      <div className="flex-1 p-5 pt-4">{children}</div>
    </section>
  )
}

interface ButtonProps {
  children: ReactNode
  onClick: () => void
  variant?: 'primary' | 'ghost'
  icon?: LucideIcon
  className?: string
  disabled?: boolean
  title?: string
}

export function Button({ children, onClick, variant = 'ghost', icon: Icon, className = '', disabled, title }: ButtonProps) {
  const base =
    'focus-ring inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-[13px] font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50'
  const styles =
    variant === 'primary'
      ? 'bg-accent text-ink-950 hover:brightness-110 active:scale-[0.98]'
      : 'bg-white/[0.04] text-zinc-200 ring-1 ring-inset ring-white/10 hover:bg-white/[0.08] active:scale-[0.98]'
  return (
    <button type="button" onClick={onClick} disabled={disabled} title={title} className={`${base} ${styles} ${className}`}>
      {Icon && <Icon className="h-4 w-4" strokeWidth={1.9} />}
      {children}
    </button>
  )
}

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  body: string
  action?: { label: string; onClick: () => void }
  compact?: boolean
}

export function EmptyState({ icon: Icon, title, body, action, compact = false }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center text-center ${compact ? 'py-4' : 'py-8'}`}>
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] text-zinc-500">
        <Icon className="h-5 w-5" strokeWidth={1.5} />
      </div>
      <p className="text-sm font-medium text-zinc-200">{title}</p>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-zinc-500">{body}</p>
      {action && (
        <div className="mt-4">
          <Button onClick={action.onClick}>{action.label}</Button>
        </div>
      )}
    </div>
  )
}

/** Dashed, empty-looking chart used to show where data will appear. It carries no data. */
export function GhostBars() {
  const heights = [35, 52, 40, 66, 48, 72, 58, 80, 62, 90, 70, 55, 76, 64]
  return (
    <div className="flex h-20 items-end gap-1.5" aria-hidden="true">
      {heights.map((h, i) => (
        <div key={i} className="flex-1 rounded-t border border-dashed border-white/10 bg-white/[0.015]" style={{ height: `${h}%` }} />
      ))}
    </div>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return <span className="kbd">{children}</span>
}
