import { CAREER_ROLES, DOMAIN_RESOURCES, SKILL_LABELS } from './catalog'
import type {
  CareerRole,
  RoadmapWeek,
  RoleRecommendation,
  SkillDomain,
  SkillGap,
  SkillVector,
} from './types'

const ALL_DOMAINS: SkillDomain[] = [
  'dsa',
  'typescript_web',
  'python_ai',
  'backend_apis',
  'databases',
  'cloud_devops',
  'security',
  'system_design',
]

export function clampSkill(val: number): number {
  return Math.max(0, Math.min(5, Number(val.toFixed(1))))
}

/**
 * Computes weighted role fit (0..100%) penalizing deficits on high-weight target skills
 * while rewarding existing strengths.
 */
export function computeRoleFit(current: SkillVector, role: CareerRole): RoleRecommendation {
  let weightedAttained = 0
  let totalWeight = 0
  const gaps: SkillGap[] = []
  const strengths: string[] = []

  for (const dom of ALL_DOMAINS) {
    const cur = clampSkill(current[dom] ?? 0)
    const tgt = role.targetSkills[dom]
    const weight = tgt // higher target requirement carries higher role weight
    totalWeight += weight
    const ratio = tgt > 0 ? Math.min(1.08, cur / tgt) : 1
    weightedAttained += ratio * weight

    const deficit = Math.max(0, Number((tgt - cur).toFixed(1)))
    if (deficit <= 0.4 && cur >= 2.5) {
      strengths.push(`${SKILL_LABELS[dom]} (${cur}/${tgt})`)
    }
    if (deficit > 0.2) {
      gaps.push({
        domain: dom,
        label: SKILL_LABELS[dom],
        current: cur,
        target: tgt,
        deficit,
        priorityScore: Number((deficit * tgt).toFixed(2)),
        recommendedResource: DOMAIN_RESOURCES[dom],
      })
    }
  }

  gaps.sort((a, b) => b.priorityScore - a.priorityScore)
  const fitPercent = Math.max(12, Math.min(99, Math.round((weightedAttained / Math.max(1, totalWeight)) * 100)))

  return {
    role,
    fitPercent,
    strengths: strengths.slice(0, 3),
    topGaps: gaps,
  }
}

export function discoverCareerPaths(current: SkillVector): RoleRecommendation[] {
  return CAREER_ROLES.map(r => computeRoleFit(current, r)).sort((a, b) => b.fitPercent - a.fitPercent)
}

/**
 * Generates an actionable 8-week personalized learning roadmap focusing proportionally
 * on the student's highest-priority skill gaps and ending in a portfolio capstone.
 */
export function generateLearningRoadmap(
  current: SkillVector,
  role: CareerRole,
  hoursPerWeek: number,
  weeksCount = 8,
): RoadmapWeek[] {
  const { topGaps } = computeRoleFit(current, role)
  const safeHours = Math.max(4, Math.min(40, Math.round(hoursPerWeek)))
  const activeGaps: SkillGap[] =
    topGaps.length > 0
      ? topGaps
      : [
          {
            domain: 'system_design',
            label: SKILL_LABELS.system_design,
            current: current.system_design,
            target: role.targetSkills.system_design,
            deficit: 0.5,
            priorityScore: 2,
            recommendedResource: DOMAIN_RESOURCES.system_design,
          },
        ]

  const roadmap: RoadmapWeek[] = []
  for (let w = 1; w <= weeksCount; w++) {
    if (w >= weeksCount - 1) {
      roadmap.push({
        week: w,
        focusDomain: w === weeksCount - 1 ? activeGaps[0].domain : 'cloud_devops',
        title: w === weeksCount - 1 ? 'Capstone Build & Benchmarks' : 'Deploy, Document & Mock Interviews',
        hours: safeHours,
        tasks:
          w === weeksCount - 1
            ? [
                `Implement core architecture for: ${role.capstoneIdea}`,
                `Add automated unit/integration tests and latency/accuracy benchmarks`,
              ]
            : [
                'Containerize and deploy project with CI checks and crisp architecture README',
                `Run 2 timed mock interviews targeting ${role.title} fundamentals`,
              ],
        deliverable: w === weeksCount - 1 ? 'Working GitHub MVP + Test Suite' : 'Live Demo + Portfolio Case Study',
        resource: w === weeksCount - 1 ? activeGaps[0].recommendedResource : DOMAIN_RESOURCES.system_design,
      })
      continue
    }

    const gap = activeGaps[(w - 1) % Math.min(activeGaps.length, 4)]
    roadmap.push({
      week: w,
      focusDomain: gap.domain,
      title: `Close ${gap.label} Gap (${gap.current} → ${gap.target})`,
      hours: safeHours,
      tasks: [
        `Study ${gap.recommendedResource} (~${Math.round(safeHours * 0.45)} hrs)`,
        `Build a focused hands-on mini-module applying ${gap.label} to ${role.title} (~${Math.round(safeHours * 0.55)} hrs)`,
      ],
      deliverable: `Mini-project commit + short technical notes on ${gap.label}`,
      resource: gap.recommendedResource,
    })
  }
  return roadmap
}

export function exportRoadmapMarkdown(
  rec: RoleRecommendation,
  roadmap: RoadmapWeek[],
  hoursPerWeek: number,
): string {
  const lines = [
    `# CareerAtlas AI — Personalized Roadmap: ${rec.role.title}`,
    '',
    `- **Role Fit:** ${rec.fitPercent}%`,
    `- **Compensation Band:** ${rec.role.indiaCompBand} (India) / ${rec.role.globalCompBand} (Global)`,
    `- **Weekly Commitment:** ${hoursPerWeek} hrs/week`,
    '',
    '## Top Skill Gaps to Close',
    ...rec.topGaps.slice(0, 5).map(
      g => `- **${g.label}**: ${g.current}/5 → ${g.target}/5 (Priority ${g.priorityScore}) — *${g.recommendedResource}*`,
    ),
    '',
    '## 8-Week Action Plan',
    ...roadmap.flatMap(w => [
      `### Week ${w.week}: ${w.title} (${w.hours} hrs)`,
      ...w.tasks.map(t => `- [ ] ${t}`),
      `- **Deliverable:** ${w.deliverable}`,
      '',
    ]),
  ]
  return lines.join('\n')
}
