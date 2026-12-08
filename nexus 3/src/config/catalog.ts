/**
 * Static catalogs of what NEXUS is designed to support.
 * These describe PLANNED capabilities. They are not live connections or live status.
 */

export type ConnectionKind = 'api' | 'local'

export interface PlannedProvider {
  id: string
  name: string
  kind: ConnectionKind
  note: string
}

export const PLANNED_PROVIDERS: PlannedProvider[] = [
  { id: 'anthropic', name: 'Anthropic API', kind: 'api', note: 'Official API key, billed per use' },
  { id: 'openai', name: 'OpenAI API', kind: 'api', note: 'Official API key, billed per use' },
  { id: 'ollama', name: 'Local models (Ollama)', kind: 'local', note: 'Runs on this Mac, no provider limits' },
]

export interface PlannedAgent {
  id: string
  name: string
}

export const PLANNED_AGENTS: PlannedAgent[] = [
  { id: 'research', name: 'Research' },
  { id: 'scriptwriter', name: 'Scriptwriter' },
  { id: 'video-editor', name: 'Video Editor' },
  { id: 'strategist', name: 'Content Strategist' },
  { id: 'coding', name: 'Coding' },
  { id: 'debugging', name: 'Debugging' },
  { id: 'qc', name: 'Quality Control' },
  { id: 'pm', name: 'Project Manager' },
  { id: 'data', name: 'Data Analyst' },
  { id: 'creative', name: 'Creative Director' },
]

export const PROJECT_CONTENTS = [
  'Files',
  'Conversations',
  'Memory',
  'Agents',
  'Tasks',
  'Workflows',
  'Assets',
  'Research',
  'Checkpoints',
]
