import { describe, expect, it } from 'vitest'
import { CAREER_ROLES, DEFAULT_SKILLS } from '../src/core/catalog'
import {
  computeRoleFit,
  discoverCareerPaths,
  exportRoadmapMarkdown,
  generateLearningRoadmap,
} from '../src/core/engine'
import type { SkillVector } from '../src/core/types'

describe('CareerAtlas AI engine', () => {
  it('ranks Full-Stack & AI roles highest when TypeScript + Python AI skills dominate', () => {
    const profile: SkillVector = {
      ...DEFAULT_SKILLS,
      typescript_web: 4.5,
      python_ai: 4.4,
      backend_apis: 4.0,
    }
    const ranked = discoverCareerPaths(profile)
    expect(ranked).toHaveLength(CAREER_ROLES.length)
    expect(ranked[0].fitPercent).toBeGreaterThanOrEqual(ranked[1].fitPercent)
    expect(['ai-systems-eng', 'fullstack-product']).toContain(ranked[0].role.id)
  })

  it('prioritizes highest weighted skill gaps accurately', () => {
    const aiRole = CAREER_ROLES.find(r => r.id === 'ai-systems-eng')!
    const profile: SkillVector = {
      ...DEFAULT_SKILLS,
      python_ai: 1.5, // target 4.5 -> deficit 3.0 -> high priorityScore
      security: 2.0, // target 2.5 -> deficit 0.5 -> lower priorityScore
    }
    const rec = computeRoleFit(profile, aiRole)
    expect(rec.topGaps.length).toBeGreaterThan(0)
    expect(rec.topGaps[0].domain).toBe('python_ai')
    expect(rec.topGaps[0].priorityScore).toBeGreaterThan(rec.topGaps[rec.topGaps.length - 1].priorityScore)
  })

  it('generates an 8-week learning roadmap ending in capstone + mock interview weeks', () => {
    const aiRole = CAREER_ROLES.find(r => r.id === 'ai-systems-eng')!
    const roadmap = generateLearningRoadmap(DEFAULT_SKILLS, aiRole, 12, 8)
    expect(roadmap).toHaveLength(8)
    expect(roadmap[0].hours).toBe(12)
    expect(roadmap[6].title).toContain('Capstone')
    expect(roadmap[7].title).toContain('Mock Interviews')
  })

  it('exports structured Markdown checklist containing role and weekly tasks', () => {
    const rec = discoverCareerPaths(DEFAULT_SKILLS)[0]
    const roadmap = generateLearningRoadmap(DEFAULT_SKILLS, rec.role, 15, 8)
    const md = exportRoadmapMarkdown(rec, roadmap, 15)
    expect(md).toContain(`# CareerAtlas AI — Personalized Roadmap: ${rec.role.title}`)
    expect(md).toContain('### Week 1:')
    expect(md).toContain('- [ ] ')
  })
})
