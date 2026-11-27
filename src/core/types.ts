export type SkillDomain =
  | 'dsa'
  | 'typescript_web'
  | 'python_ai'
  | 'backend_apis'
  | 'databases'
  | 'cloud_devops'
  | 'security'
  | 'system_design'

export type SkillVector = Record<SkillDomain, number> // 0..5 proficiency

export interface CareerRole {
  id: string
  title: string
  tagline: string
  indiaCompBand: string
  globalCompBand: string
  targetSkills: SkillVector
  mustHaveTools: string[]
  capstoneIdea: string
}

export interface SkillGap {
  domain: SkillDomain
  label: string
  current: number
  target: number
  deficit: number
  priorityScore: number
  recommendedResource: string
}

export interface RoleRecommendation {
  role: CareerRole
  fitPercent: number
  strengths: string[]
  topGaps: SkillGap[]
}

export interface RoadmapWeek {
  week: number
  focusDomain: SkillDomain
  title: string
  hours: number
  tasks: string[]
  deliverable: string
  resource: string
}

export interface GitHubSkillSummary {
  username: string
  reposAnalyzed: number
  topLanguages: Array<{ lang: string; count: number }>
  inferredSkills: SkillVector
  highlights: string[]
}

export interface QuizQuestion {
  id: string
  domain: SkillDomain
  prompt: string
  options: Array<{ label: string; score: number }>
}
