import {
  Activity,
  AudioLines,
  Bot,
  Boxes,
  Braces,
  Brain,
  Clapperboard,
  FileSearch,
  FolderKanban,
  FolderTree,
  Globe,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  Library,
  Mic,
  Music,
  Network,
  PanelsTopLeft,
  Plug,
  Radar,
  ScanEye,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Swords,
  Telescope,
  TerminalSquare,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

/**
 * Module registry.
 *
 * Every NEXUS feature is declared here once. The sidebar, command palette, breadcrumbs and
 * placeholder pages are all generated from this list, so adding a module means adding an entry
 * (and, when it is built, a page component) — no other core code needs to change.
 */

export type SectionId =
  | 'core'
  | 'creation'
  | 'intelligence'
  | 'automation'
  | 'developer'
  | 'personal'
  | 'system'

/** `available` = has a working page today. `planned` = honest placeholder page. */
export type ModuleStatus = 'available' | 'planned'

export interface NexusModule {
  id: string
  label: string
  section: SectionId
  icon: LucideIcon
  tagline: string
  description: string
  /** Development phase in which the real implementation is planned. */
  phase: number
  status: ModuleStatus
  plannedFeatures: string[]
  requirements?: string[]
}

export const SECTIONS: { id: SectionId; label: string }[] = [
  { id: 'core', label: 'Core' },
  { id: 'creation', label: 'Creation' },
  { id: 'intelligence', label: 'Intelligence' },
  { id: 'automation', label: 'Automation' },
  { id: 'developer', label: 'Developer' },
  { id: 'personal', label: 'Personal' },
  { id: 'system', label: 'System' },
]

export const PHASES: { n: number; name: string }[] = [
  { n: 1, name: 'Foundation' },
  { n: 2, name: 'Unified AI Engine' },
  { n: 3, name: 'Agents & Automation' },
  { n: 4, name: 'Video Production' },
  { n: 5, name: 'Creative Tools' },
  { n: 6, name: 'Research & Intelligence' },
  { n: 7, name: 'Developer Tools' },
  { n: 8, name: 'Polish & Release' },
]

export const MODULES: NexusModule[] = [
  // ───────────── CORE ─────────────
  {
    id: 'dashboard',
    label: 'Dashboard',
    section: 'core',
    icon: LayoutDashboard,
    tagline: 'Your command overview.',
    description: 'A single view of projects, providers, agents, workflows, queues and costs.',
    phase: 1,
    status: 'available',
    plannedFeatures: [],
  },
  {
    id: 'nexus-ai',
    label: 'NEXUS AI',
    section: 'core',
    icon: Sparkles,
    tagline: 'One assistant that coordinates everything.',
    description:
      'The central assistant: you describe a goal in plain language and NEXUS turns it into a plan, runs it across modules and agents, and reports back.',
    phase: 2,
    status: 'planned',
    plannedFeatures: [
      'Natural-language commands turned into stored, inspectable plans',
      'Access to every module as a tool',
      'Human approval checkpoints before sensitive actions',
      'Project-aware answers using shared memory',
    ],
    requirements: ['At least one AI provider connection (API key or local model)', 'Local Python backend'],
  },
  {
    id: 'account-hub',
    label: 'Account Hub',
    section: 'core',
    icon: KeyRound,
    tagline: 'Manage every provider connection in one place.',
    description:
      'Connect and manage authorized AI providers. API keys, local models and reference-only entries are kept strictly separate.',
    phase: 2,
    status: 'planned',
    plannedFeatures: [
      'Add, rename, disable and revoke connections',
      'Connection health and provider-exposed usage only (never invented)',
      'Credentials stored in the macOS Keychain, never shown in the UI',
      'Clear separation between subscription accounts and API billing',
    ],
    requirements: ['Local Python backend', 'macOS Keychain access'],
  },
  {
    id: 'model-arena',
    label: 'Model Arena',
    section: 'core',
    icon: Swords,
    tagline: 'Compare models side by side.',
    description: 'Send one prompt to several connected models and judge the answers together.',
    phase: 2,
    status: 'planned',
    plannedFeatures: [
      'Side-by-side answers with speed and cost metrics',
      'Blind comparison mode with hidden model identities',
      'Cross-critique between models',
      'Combined final answer',
    ],
    requirements: ['Two or more connected models'],
  },
  {
    id: 'ai-memory',
    label: 'AI Memory',
    section: 'core',
    icon: Brain,
    tagline: 'Shared memory that outlives any single model.',
    description:
      'A provider-independent memory store plus checkpoints and continuation packages so work can resume on another authorized connection.',
    phase: 2,
    status: 'planned',
    plannedFeatures: [
      'Global, project, session and temporary-task memory',
      'Inspect, edit, export and delete anything stored',
      'Structured continuation packages instead of raw transcripts',
      'Hybrid full-text and semantic retrieval',
    ],
    requirements: ['Local Python backend', 'SQLite database'],
  },

  // ───────────── CREATION ─────────────
  {
    id: 'video-studio',
    label: 'Video Studio',
    section: 'creation',
    icon: Clapperboard,
    tagline: 'Short-form video production, concept to export.',
    description: 'Style profiles, batch generation, a timeline editor and subtitles for 9:16, 16:9 and 1:1 video.',
    phase: 4,
    status: 'planned',
    plannedFeatures: [
      'Reusable style profiles',
      'Batch concept, script and storyboard generation',
      'Timeline editor with multiple tracks',
      'Subtitle studio with SRT/VTT export',
    ],
    requirements: ['FFmpeg', 'A connected video-generation provider for AI clips'],
  },
  {
    id: 'image-studio',
    label: 'Image Studio',
    section: 'creation',
    icon: ImageIcon,
    tagline: 'Generate and edit images.',
    description: 'Text-to-image, editing, variations and project-based image libraries across multiple providers.',
    phase: 5,
    status: 'planned',
    plannedFeatures: ['Text-to-image and image editing', 'Prompt history and presets', 'Per-project asset libraries'],
    requirements: ['A connected image-generation provider'],
  },
  {
    id: 'music-studio',
    label: 'Music Studio',
    section: 'creation',
    icon: Music,
    tagline: 'Beats, ambience and sound effects.',
    description: 'Describe a sound in natural language and manage generated audio with licensing details.',
    phase: 5,
    status: 'planned',
    plannedFeatures: ['Mood, genre and BPM controls', 'Audio library with preview', 'Licensing and usage-rights tracking'],
    requirements: ['A connected music-generation provider'],
  },
  {
    id: 'voice-studio',
    label: 'Voice Studio',
    section: 'creation',
    icon: Mic,
    tagline: 'Voiceovers and transcription.',
    description: 'Text-to-speech, transcription and voiceover sync using only authorized voices.',
    phase: 5,
    status: 'planned',
    plannedFeatures: ['Multi-language text-to-speech', 'Pronunciation editing', 'Transcription and audio cleanup'],
    requirements: ['A connected speech provider or local model'],
  },
  {
    id: 'thumbnail-generator',
    label: 'Thumbnail Generator',
    section: 'creation',
    icon: PanelsTopLeft,
    tagline: 'Compare thumbnail concepts.',
    description: 'Generate and refine thumbnail concepts from a title and topic.',
    phase: 5,
    status: 'planned',
    plannedFeatures: ['Multiple concepts per topic', 'Typography and text positioning controls', 'Saved templates'],
    requirements: ['A connected image-generation provider'],
  },

  // ───────────── INTELLIGENCE ─────────────
  {
    id: 'deep-research',
    label: 'Deep Research',
    section: 'intelligence',
    icon: Telescope,
    tagline: 'Sourced, structured research reports.',
    description: 'Multi-source research with contradiction checks. Citations are verified, never fabricated.',
    phase: 6,
    status: 'planned',
    plannedFeatures: ['Quick, deep and comparative modes', 'Verified citations and source links', 'PDF and Markdown export'],
    requirements: ['A connected AI provider', 'Permitted web access'],
  },
  {
    id: 'video-analyzer',
    label: 'Video Analyzer',
    section: 'intelligence',
    icon: ScanEye,
    tagline: 'Break down how a video is made.',
    description: 'Analyze uploaded or permitted videos for pacing, structure, captions, hooks and more.',
    phase: 4,
    status: 'planned',
    plannedFeatures: ['Upload-based analysis', 'Scene, pacing and hook breakdown', 'One-click style profile creation'],
    requirements: ['FFmpeg', 'A vision-capable model'],
  },
  {
    id: 'document-intelligence',
    label: 'Document Intelligence',
    section: 'intelligence',
    icon: FileSearch,
    tagline: 'Ask questions of your documents.',
    description: 'Summaries, extraction and Q&A across PDF, DOCX, TXT, Markdown, CSV, XLSX and PPTX.',
    phase: 6,
    status: 'planned',
    plannedFeatures: ['Chunked retrieval for large files', 'Document comparison', 'Cross-document search'],
    requirements: ['Local Python backend', 'A connected AI provider'],
  },
  {
    id: 'competitor-intelligence',
    label: 'Competitor Intelligence',
    section: 'intelligence',
    icon: Radar,
    tagline: 'Understand public competitor content.',
    description: 'Analysis of publicly accessible websites and content only. No private accounts.',
    phase: 6,
    status: 'planned',
    plannedFeatures: ['Public content and strategy comparison', 'Trend identification', 'Historical reports'],
    requirements: ['Permitted web access', 'A connected AI provider'],
  },
  {
    id: 'universal-search',
    label: 'Universal Search',
    section: 'intelligence',
    icon: Search,
    tagline: 'Search everything in NEXUS.',
    description: 'One search across projects, conversations, files, research, assets, prompts and memory.',
    phase: 6,
    status: 'planned',
    plannedFeatures: ['Full-text and semantic search', 'Filters by type and project', 'Results from every module'],
    requirements: ['Local Python backend', 'SQLite database'],
  },

  // ───────────── AUTOMATION ─────────────
  {
    id: 'ai-agents',
    label: 'AI Agents',
    section: 'automation',
    icon: Bot,
    tagline: 'Specialist agents that work together.',
    description: 'A team of role-based agents with budgets, logs and approval requests.',
    phase: 3,
    status: 'planned',
    plannedFeatures: ['Ten specialist agent roles', 'Agent-to-agent review and hand-off', 'Activity logs and task monitoring'],
    requirements: ['Unified AI Engine (Phase 2)'],
  },
  {
    id: 'workflow-builder',
    label: 'Workflow Builder',
    section: 'automation',
    icon: Workflow,
    tagline: 'Visual, repeatable automations.',
    description: 'Drag-and-drop workflows with schedules, triggers, retries and approval gates.',
    phase: 3,
    status: 'planned',
    plannedFeatures: ['Visual node editor', 'Manual, scheduled and event triggers', 'Pause, resume and retry'],
    requirements: ['Local Python backend', 'Persistent task queue'],
  },
  {
    id: 'browser-agent',
    label: 'Browser Agent',
    section: 'automation',
    icon: Globe,
    tagline: 'Supervised browsing tasks.',
    description: 'An AI-driven browser with a visible action log. Submitting, buying and publishing always need your approval.',
    phase: 7,
    status: 'planned',
    plannedFeatures: ['Visible activity log', 'Approval before irreversible actions', 'Respect for site terms and access controls'],
    requirements: ['Local Python backend', 'Permission service'],
  },
  {
    id: 'project-manager',
    label: 'Project Manager',
    section: 'automation',
    icon: FolderKanban,
    tagline: 'Every activity organized as a project.',
    description: 'Projects tie together files, conversations, memory, agents, tasks, workflows and assets.',
    phase: 1,
    status: 'planned',
    plannedFeatures: ['Kanban board and task list', 'Timeline, priorities and deadlines', 'Checkpoints and AI-generated summaries'],
    requirements: ['Local Python backend', 'SQLite database'],
  },

  // ───────────── DEVELOPER ─────────────
  {
    id: 'coding-lab',
    label: 'Coding Lab',
    section: 'developer',
    icon: Braces,
    tagline: 'AI-assisted development environment.',
    description: 'Open local projects, edit files, run tests and review changes with AI coding agents.',
    phase: 7,
    status: 'planned',
    plannedFeatures: ['Code editor and file explorer', 'Test runner and terminal output', 'Change review before applying'],
    requirements: ['Local Python backend', 'Sandbox'],
  },
  {
    id: 'code-sandbox',
    label: 'Code Sandbox',
    section: 'developer',
    icon: Boxes,
    tagline: 'Isolated execution for untrusted code.',
    description: 'Run generated code in an isolated environment, never directly on your system.',
    phase: 7,
    status: 'planned',
    plannedFeatures: ['Isolated execution', 'Resource and time limits', 'Explicit approval for risky commands'],
    requirements: ['Local Python backend', 'Container or VM runtime'],
  },
  {
    id: 'terminal',
    label: 'Terminal',
    section: 'developer',
    icon: TerminalSquare,
    tagline: 'NEXUS commands and a real shell.',
    description: 'Application commands such as "nexus status", kept strictly separate from operating-system shell commands.',
    phase: 7,
    status: 'planned',
    plannedFeatures: ['nexus status / accounts / models / projects / costs', 'Custom commands and shortcuts', 'Permission-gated shell access'],
    requirements: ['Local Python backend'],
  },
  {
    id: 'api-monitor',
    label: 'API Monitor',
    section: 'developer',
    icon: Activity,
    tagline: 'Usage, costs and budgets.',
    description: 'Provider usage and spend. Only data that providers expose or NEXUS meters itself is shown.',
    phase: 7,
    status: 'planned',
    plannedFeatures: ['Per-provider and per-project cost', 'Monthly budgets and warnings', 'Confirmation before expensive operations'],
    requirements: ['Unified AI Engine (Phase 2)'],
  },
  {
    id: 'smart-file-manager',
    label: 'Smart File Manager',
    section: 'developer',
    icon: FolderTree,
    tagline: 'Organize files with approval.',
    description: 'Search, categorize and clean up files. Nothing is moved, renamed or deleted without confirmation.',
    phase: 7,
    status: 'planned',
    plannedFeatures: ['Duplicate and large-file finder', 'AI summaries and previews', 'Approval-gated rename and move'],
    requirements: ['Local Python backend', 'File-system permission'],
  },

  // ───────────── PERSONAL ─────────────
  {
    id: 'second-brain',
    label: 'Second Brain',
    section: 'personal',
    icon: Network,
    tagline: 'A persistent personal knowledge base.',
    description: 'Notes, ideas, decisions and references with semantic search and a knowledge graph.',
    phase: 6,
    status: 'planned',
    plannedFeatures: ['Tags, categories and project links', 'Knowledge graph', 'Import and export'],
    requirements: ['Local Python backend', 'SQLite database'],
  },
  {
    id: 'prompt-library',
    label: 'Prompt Library',
    section: 'personal',
    icon: Library,
    tagline: 'Versioned, reusable prompts.',
    description: 'Save, version, compare and reuse prompts and templates with variables.',
    phase: 7,
    status: 'planned',
    plannedFeatures: ['Version history', 'Templates with variables', 'Prompt comparison'],
    requirements: ['Local Python backend', 'SQLite database'],
  },
  {
    id: 'meeting-assistant',
    label: 'Meeting Assistant',
    section: 'personal',
    icon: AudioLines,
    tagline: 'Transcripts, summaries and action items.',
    description: 'Process recordings you have consent to use into summaries, decisions and follow-ups.',
    phase: 7,
    status: 'planned',
    plannedFeatures: ['Transcription', 'Action-item extraction', 'Consent acknowledgement before processing'],
    requirements: ['A speech-to-text provider or local model'],
  },

  // ───────────── SYSTEM ─────────────
  {
    id: 'settings',
    label: 'Settings',
    section: 'system',
    icon: Settings,
    tagline: 'Personalize NEXUS.',
    description: 'Name, accent color, motion and layout preferences.',
    phase: 1,
    status: 'available',
    plannedFeatures: [],
  },
  {
    id: 'integrations',
    label: 'Integrations',
    section: 'system',
    icon: Plug,
    tagline: 'Connect external services.',
    description: 'Provider adapters and third-party integrations, each with honest setup instructions.',
    phase: 2,
    status: 'planned',
    plannedFeatures: ['Provider adapter catalog', 'Setup guides with required keys', 'Connection tests'],
    requirements: ['Local Python backend'],
  },
  {
    id: 'logs',
    label: 'Logs',
    section: 'system',
    icon: ScrollText,
    tagline: 'What NEXUS has been doing.',
    description: 'Local application events recorded on this device.',
    phase: 1,
    status: 'available',
    plannedFeatures: [],
  },
  {
    id: 'security',
    label: 'Security',
    section: 'system',
    icon: ShieldCheck,
    tagline: 'Permissions, secrets and data control.',
    description: 'The central place for permission policies, credential handling and data export or deletion.',
    phase: 1,
    status: 'planned',
    plannedFeatures: ['Permission policies for sensitive actions', 'Keychain-backed credential storage', 'Data export and deletion'],
    requirements: ['Local Python backend', 'macOS Keychain access'],
  },
]

const moduleIndex = new Map(MODULES.map((m) => [m.id, m]))

export function getModule(id: string): NexusModule | undefined {
  return moduleIndex.get(id)
}

export function modulesInSection(section: SectionId): NexusModule[] {
  return MODULES.filter((m) => m.section === section)
}

export function sectionLabel(section: SectionId): string {
  return SECTIONS.find((s) => s.id === section)?.label ?? ''
}
