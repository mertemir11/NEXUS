/**
 * Dashboard data contract.
 *
 * `useDashboardData` is the single seam between the Dashboard UI and real data. Today no data source
 * exists, so it returns empty collections and the UI renders honest empty states. When the Python
 * backend and SQLite database arrive, only this hook changes (to call the backend); the Dashboard
 * components already render whatever data they are given.
 */
export interface ProjectSummary {
  id: string
  name: string
  progress: number // 0..1
  updatedAt: number
}

export interface WorkflowSummary {
  id: string
  name: string
  state: 'idle' | 'running' | 'failed'
  lastRunAt: number | null
}

export interface VideoJobSummary {
  id: string
  title: string
  state: 'queued' | 'rendering' | 'done' | 'failed'
  progress: number // 0..1
}

export interface DashboardData {
  source: 'none' | 'backend'
  projects: ProjectSummary[]
  workflows: WorkflowSummary[]
  videoQueue: VideoJobSummary[]
}

const EMPTY: DashboardData = { source: 'none', projects: [], workflows: [], videoQueue: [] }

export function useDashboardData(): DashboardData {
  return EMPTY
}
