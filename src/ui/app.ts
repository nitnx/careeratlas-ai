import { CAREER_ROLES, DEFAULT_SKILLS, DIAGNOSTIC_QUIZ, SKILL_LABELS } from '../core/catalog'
import {
  clampSkill,
  discoverCareerPaths,
  exportRoadmapMarkdown,
  generateLearningRoadmap,
} from '../core/engine'
import { fetchGithubSkillSummary } from '../core/github'
import type { GitHubSkillSummary, SkillDomain, SkillVector } from '../core/types'

const DOMAINS: SkillDomain[] = [
  'dsa',
  'typescript_web',
  'python_ai',
  'backend_apis',
  'databases',
  'cloud_devops',
  'security',
  'system_design',
]

type ActiveTab = 'paths' | 'gap_radar' | 'roadmap' | 'quiz'

interface AppState {
  skills: SkillVector
  selectedRoleId: string
  hoursPerWeek: number
  activeTab: ActiveTab
  githubUsername: string
  githubSummary: (GitHubSkillSummary & { live?: boolean }) | null
  githubLoading: boolean
  completedTasks: Record<string, boolean>
  quizAnswers: Record<string, number>
  toast: string | null
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function loadCompletedTasks(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem('careeratlas_tasks_v1')
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
  } catch {
    return {}
  }
}

function saveCompletedTasks(tasks: Record<string, boolean>): void {
  try {
    localStorage.setItem('careeratlas_tasks_v1', JSON.stringify(tasks))
  } catch {
    // ignore storage quota errors
  }
}

function renderRadarSvg(current: SkillVector, target: SkillVector): string {
  const cx = 165
  const cy = 165
  const maxR = 112
  const count = DOMAINS.length

  const pointAt = (idx: number, val: number): [number, number] => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / count
    const r = (Math.max(0, Math.min(5, val)) / 5) * maxR
    return [Number((cx + r * Math.cos(angle)).toFixed(1)), Number((cy + r * Math.sin(angle)).toFixed(1))]
  }

  const rings = [1, 2, 3, 4, 5].map(level => {
    const pts = DOMAINS.map((_, idx) => pointAt(idx, level).join(',')).join(' ')
    return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="1" />`
  })

  const axes = DOMAINS.map((dom, idx) => {
    const [x2, y2] = pointAt(idx, 5)
    const [lx, ly] = pointAt(idx, 5.85)
    const shortLabel = SKILL_LABELS[dom].split(' ')[0]
    return `
      <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="rgba(148,163,184,0.2)" stroke-width="1" />
      <text x="${lx}" y="${ly}" fill="#cbd5e1" font-size="10.5" font-weight="600" text-anchor="middle" dominant-baseline="middle">${escapeHtml(shortLabel)}</text>
    `
  })

  const targetPts = DOMAINS.map((dom, idx) => pointAt(idx, target[dom]).join(',')).join(' ')
  const currentPts = DOMAINS.map((dom, idx) => pointAt(idx, current[dom]).join(',')).join(' ')

  return `
    <svg viewBox="0 0 330 330" width="330" height="330" role="img" aria-label="Skill gap radar chart">
      ${rings.join('')}
      ${axes.join('')}
      <polygon points="${targetPts}" fill="rgba(129,140,248,0.16)" stroke="#818cf8" stroke-width="2" stroke-dasharray="4 3" />
      <polygon points="${currentPts}" fill="rgba(52,211,153,0.26)" stroke="#34d399" stroke-width="2.5" />
      <circle cx="${cx}" cy="${cy}" r="3" fill="#38bdf8" />
    </svg>
  `
}

export function mountCareerAtlasApp(root: HTMLElement): void {
  const state: AppState = {
    skills: { ...DEFAULT_SKILLS },
    selectedRoleId: CAREER_ROLES[0].id,
    hoursPerWeek: 14,
    activeTab: 'paths',
    githubUsername: 'nitnx',
    githubSummary: null,
    githubLoading: false,
    completedTasks: loadCompletedTasks(),
    quizAnswers: {},
    toast: null,
  }

  let toastTimer: number | null = null
  const showToast = (msg: string) => {
    state.toast = msg
    if (toastTimer) window.clearTimeout(toastTimer)
    render()
    toastTimer = window.setTimeout(() => {
      state.toast = null
      render()
    }, 2600)
  }

  async function importGitHubProfile(username: string): Promise<void> {
    const clean = username.trim().replace(/[^a-zA-Z0-9-]/g, '')
    if (!clean) {
      showToast('Enter a valid GitHub handle')
      return
    }
    state.githubLoading = true
    state.githubUsername = clean
    render()
    try {
      let data: (GitHubSkillSummary & { live?: boolean }) | null = null
      try {
        const resp = await fetch(`/api/github-profile?username=${encodeURIComponent(clean)}`)
        if (resp.ok && (resp.headers.get('content-type') ?? '').includes('application/json')) {
          data = (await resp.json()) as GitHubSkillSummary & { live?: boolean }
        }
      } catch {
        // fallback cleanly to direct GitHub REST API on static hosting
      }
      if (!data?.inferredSkills) {
        data = await fetchGithubSkillSummary(clean)
      }
      if (data.inferredSkills) {
        state.githubSummary = data
        state.skills = { ...data.inferredSkills }
        const ranked = discoverCareerPaths(state.skills)
        state.selectedRoleId = ranked[0].role.id
        showToast(
          `Synced @${data.username} (${data.reposAnalyzed} repos${data.live ? ' via live GitHub API' : ' heuristic'})`,
        )
      }
    } catch {
      showToast('Error loading GitHub telemetry')
    } finally {
      state.githubLoading = false
      render()
    }
  }

  function render(): void {
    const rankedPaths = discoverCareerPaths(state.skills)
    const activeRec = rankedPaths.find(r => r.role.id === state.selectedRoleId) ?? rankedPaths[0]
    const roadmap = generateLearningRoadmap(state.skills, activeRec.role, state.hoursPerWeek, 8)

    const totalChecklistItems = roadmap.reduce((acc, w) => acc + w.tasks.length, 0)
    const checkedCount = roadmap.reduce(
      (acc, w) =>
        acc +
        w.tasks.filter((_, idx) => Boolean(state.completedTasks[`${activeRec.role.id}-w${w.week}-t${idx}`])).length,
      0,
    )
    const progressPct = totalChecklistItems > 0 ? Math.round((checkedCount / totalChecklistItems) * 100) : 0

    root.innerHTML = `
      <div class="ca-shell">
        <header class="ca-topbar">
          <div class="ca-brand">
            <div class="ca-logo">CA</div>
            <div>
              <h1>CareerAtlas AI</h1>
              <p>Real-Time Career Discovery, Skill-Gap Radar &amp; Adaptive 8-Week Roadmap Architect</p>
            </div>
          </div>
          <div class="ca-badges">
            <span class="ca-pill live">Live GitHub Telemetry</span>
            <span class="ca-pill">Top Match: ${escapeHtml(activeRec.role.title)} (${activeRec.fitPercent}%)</span>
            <span class="ca-pill">Progress: ${checkedCount}/${totalChecklistItems} tasks (${progressPct}%)</span>
          </div>
        </header>

        <div class="ca-grid">
          <aside>
            <section class="ca-card">
              <div class="ca-card-title">
                <span>1. Import GitHub Profile</span>
                <button class="ca-btn secondary" id="btn-open-quiz" type="button">Diagnostic Quiz</button>
              </div>
              <form id="gh-form" class="ca-row">
                <input
                  id="gh-username"
                  class="ca-input"
                  value="${escapeHtml(state.githubUsername)}"
                  placeholder="GitHub handle (e.g. nitnx)"
                  aria-label="GitHub username"
                />
                <button class="ca-btn" type="submit" ${state.githubLoading ? 'disabled' : ''}>
                  ${state.githubLoading ? 'Scanning...' : 'Auto-Analyze'}
                </button>
              </form>
              ${
                state.githubSummary
                  ? `<div class="ca-status">
                      <strong>@${escapeHtml(state.githubSummary.username)}</strong> · ${state.githubSummary.reposAnalyzed} repos analyzed
                      ${state.githubSummary.topLanguages
                        .slice(0, 4)
                        .map(l => `${escapeHtml(l.lang)} (${l.count})`)
                        .join(', ')}
                      <div style="margin-top:4px;color:#94a3b8">${escapeHtml(state.githubSummary.highlights.slice(0, 2).join(' · '))}</div>
                    </div>`
                  : `<div class="ca-status">Sync public repos to auto-calibrate your 8 skill dimensions, or tune sliders below.</div>`
              }
            </section>

            <section class="ca-card">
              <div class="ca-card-title">
                <span>2. Your 8-Axis Skill Profile</span>
                <button class="ca-btn secondary" id="btn-reset-skills" type="button">Reset</button>
              </div>
              ${DOMAINS.map(
                dom => `
                <div class="ca-slider-row">
                  <div class="ca-slider-head">
                    <span>${escapeHtml(SKILL_LABELS[dom])}</span>
                    <span class="ca-slider-val" id="val-${dom}">${state.skills[dom].toFixed(1)} / 5.0</span>
                  </div>
                  <input
                    class="ca-range"
                    type="range"
                    min="0"
                    max="5"
                    step="0.1"
                    value="${state.skills[dom]}"
                    data-skill="${dom}"
                    aria-label="${escapeHtml(SKILL_LABELS[dom])}"
                  />
                </div>
              `,
              ).join('')}

              <div class="ca-slider-row" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border)">
                <div class="ca-slider-head">
                  <span>Weekly Study Budget</span>
                  <span class="ca-slider-val" id="val-hours">${state.hoursPerWeek} hrs/wk</span>
                </div>
                <input
                  id="hours-range"
                  class="ca-range"
                  type="range"
                  min="4"
                  max="40"
                  step="1"
                  value="${state.hoursPerWeek}"
                  aria-label="Weekly Study Budget"
                />
              </div>
            </section>
          </aside>

          <main>
            <div class="ca-tabs">
              <button class="ca-tab ${state.activeTab === 'paths' ? 'active' : ''}" data-tab="paths" type="button">
                Career Matches (${rankedPaths.length})
              </button>
              <button class="ca-tab ${state.activeTab === 'gap_radar' ? 'active' : ''}" data-tab="gap_radar" type="button">
                Skill-Gap Radar
              </button>
              <button class="ca-tab ${state.activeTab === 'roadmap' ? 'active' : ''}" data-tab="roadmap" type="button">
                8-Week Roadmap (${progressPct}%)
              </button>
              <button class="ca-tab ${state.activeTab === 'quiz' ? 'active' : ''}" data-tab="quiz" type="button">
                5-Min Diagnostic Quiz
              </button>
            </div>

            ${
              state.activeTab === 'paths'
                ? `
                <section class="ca-card">
                  <div class="ca-card-title">
                    <span>Recommended Tech Career Paths</span>
                    <span style="font-size:12px;color:var(--muted)">Click any role to inspect gaps &amp; roadmap</span>
                  </div>
                  <div class="ca-role-grid">
                    ${rankedPaths
                      .map(
                        rec => `
                      <article class="ca-role-card ${rec.role.id === activeRec.role.id ? 'selected' : ''}" data-role-id="${rec.role.id}">
                        <div class="ca-role-top">
                          <span class="ca-role-title">${escapeHtml(rec.role.title)}</span>
                          <span class="ca-fit">${rec.fitPercent}% fit</span>
                        </div>
                        <p class="ca-role-tag">${escapeHtml(rec.role.tagline)}</p>
                        <div class="ca-comp">${escapeHtml(rec.role.indiaCompBand)} · ${escapeHtml(rec.role.globalCompBand)}</div>
                        <div style="margin-top:8px;font-size:12px;color:#94a3b8">
                          ${
                            rec.topGaps.length > 0
                              ? `Top priority: <strong style="color:#fbbf24">${escapeHtml(rec.topGaps[0].label)}</strong> (+${rec.topGaps[0].deficit})`
                              : 'Ready for capstone & interviews'
                          }
                        </div>
                      </article>
                    `,
                      )
                      .join('')}
                  </div>
                </section>
              `
                : ''
            }

            ${
              state.activeTab === 'gap_radar'
                ? `
                <section class="ca-card">
                  <div class="ca-card-title">
                    <span>Skill-Gap Analysis · ${escapeHtml(activeRec.role.title)} (${activeRec.fitPercent}% Fit)</span>
                    <button class="ca-btn" id="btn-jump-roadmap" type="button">Open 8-Week Plan</button>
                  </div>
                  <div class="ca-radar-layout">
                    <div>
                      ${renderRadarSvg(state.skills, activeRec.role.targetSkills)}
                      <div style="display:flex;justify-content:center;gap:16px;font-size:12px;margin-top:6px">
                        <span style="color:#34d399">● Current Profile</span>
                        <span style="color:#818cf8">--- Target Role</span>
                      </div>
                    </div>
                    <div>
                      ${
                        activeRec.topGaps.length > 0
                          ? activeRec.topGaps
                              .map(gap => {
                                const pct = Math.min(100, Math.round((gap.current / Math.max(0.1, gap.target)) * 100))
                                return `
                                <div class="ca-gap-item">
                                  <div class="ca-gap-head">
                                    <span>${escapeHtml(gap.label)}</span>
                                    <span style="font-family:var(--mono);color:#fbbf24">${gap.current} / ${gap.target} (deficit -${gap.deficit})</span>
                                  </div>
                                  <div class="ca-gap-bar"><div class="ca-gap-fill" style="width:${pct}%"></div></div>
                                  <div class="ca-gap-res">Recommended: ${escapeHtml(gap.recommendedResource)}</div>
                                </div>
                              `
                              })
                              .join('')
                          : `<div class="ca-status">All target dimensions satisfied! Focus on shipping the role capstone.</div>`
                      }
                    </div>
                  </div>
                </section>
              `
                : ''
            }

            ${
              state.activeTab === 'roadmap'
                ? `
                <section class="ca-card">
                  <div class="ca-card-title">
                    <span>8-Week Adaptive Roadmap · ${escapeHtml(activeRec.role.title)} (${state.hoursPerWeek} hrs/wk)</span>
                    <div class="ca-row">
                      <button class="ca-btn secondary" id="btn-copy-md" type="button">Copy Markdown</button>
                      <button class="ca-btn emerald" id="btn-download-md" type="button">Export .md</button>
                    </div>
                  </div>
                  <div class="ca-status" style="margin-bottom:14px">
                    <strong>Capstone Goal:</strong> ${escapeHtml(activeRec.role.capstoneIdea)}
                  </div>
                  <div class="ca-week-list">
                    ${roadmap
                      .map(
                        w => `
                      <div class="ca-week">
                        <div class="ca-week-head">
                          <span class="ca-week-title">Week ${w.week}: ${escapeHtml(w.title)}</span>
                          <span class="ca-pill">${w.hours} hrs · ${escapeHtml(w.deliverable)}</span>
                        </div>
                        ${w.tasks
                          .map((task, idx) => {
                            const key = `${activeRec.role.id}-w${w.week}-t${idx}`
                            const checked = Boolean(state.completedTasks[key])
                            return `
                            <label class="ca-check-label ${checked ? 'done' : ''}">
                              <input type="checkbox" data-task-key="${escapeHtml(key)}" ${checked ? 'checked' : ''} />
                              <span>${escapeHtml(task)}</span>
                            </label>
                          `
                          })
                          .join('')}
                      </div>
                    `,
                      )
                      .join('')}
                  </div>
                </section>
              `
                : ''
            }

            ${
              state.activeTab === 'quiz'
                ? `
                <section class="ca-card">
                  <div class="ca-card-title">
                    <span>Quick Diagnostic Assessment (Auto-Calibrates Profile)</span>
                    <button class="ca-btn emerald" id="btn-apply-quiz" type="button">Apply Quiz Calibration</button>
                  </div>
                  ${DIAGNOSTIC_QUIZ.map(
                    q => `
                    <div class="ca-quiz-q">
                      <h4>${escapeHtml(q.prompt)}</h4>
                      ${q.options
                        .map(
                          opt => `
                        <label class="ca-quiz-opt">
                          <input
                            type="radio"
                            name="quiz-${q.id}"
                            value="${opt.score}"
                            data-quiz-id="${q.id}"
                            ${state.quizAnswers[q.id] === opt.score ? 'checked' : ''}
                          />
                          <span>${escapeHtml(opt.label)}</span>
                        </label>
                      `,
                        )
                        .join('')}
                    </div>
                  `,
                  ).join('')}
                </section>
              `
                : ''
            }
          </main>
        </div>

        ${state.toast ? `<div class="ca-toast">${escapeHtml(state.toast)}</div>` : ''}
      </div>
    `

    root.querySelector('#gh-form')?.addEventListener('submit', e => {
      e.preventDefault()
      const input = root.querySelector<HTMLInputElement>('#gh-username')
      void importGitHubProfile(input?.value ?? 'nitnx')
    })

    root.querySelector('#btn-open-quiz')?.addEventListener('click', () => {
      state.activeTab = 'quiz'
      render()
    })

    root.querySelector('#btn-reset-skills')?.addEventListener('click', () => {
      state.skills = { ...DEFAULT_SKILLS }
      state.githubSummary = null
      showToast('Reset skill profile to 2nd-year CS baseline')
    })

    root.querySelectorAll<HTMLInputElement>('[data-skill]').forEach(slider => {
      slider.addEventListener('input', () => {
        const dom = slider.dataset.skill as SkillDomain
        state.skills[dom] = clampSkill(Number(slider.value))
        const badge = root.querySelector(`#val-${dom}`)
        if (badge) badge.textContent = `${state.skills[dom].toFixed(1)} / 5.0`
      })
      slider.addEventListener('change', () => render())
    })

    const hoursRange = root.querySelector<HTMLInputElement>('#hours-range')
    hoursRange?.addEventListener('input', () => {
      state.hoursPerWeek = Number(hoursRange.value)
      const val = root.querySelector('#val-hours')
      if (val) val.textContent = `${state.hoursPerWeek} hrs/wk`
    })
    hoursRange?.addEventListener('change', () => render())

    root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab as ActiveTab
        render()
      })
    })

    root.querySelectorAll<HTMLElement>('[data-role-id]').forEach(card => {
      card.addEventListener('click', () => {
        state.selectedRoleId = card.dataset.roleId ?? CAREER_ROLES[0].id
        state.activeTab = 'gap_radar'
        render()
      })
    })

    root.querySelector('#btn-jump-roadmap')?.addEventListener('click', () => {
      state.activeTab = 'roadmap'
      render()
    })

    root.querySelectorAll<HTMLInputElement>('[data-task-key]').forEach(cb => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.taskKey!
        state.completedTasks[key] = cb.checked
        saveCompletedTasks(state.completedTasks)
        render()
      })
    })

    root.querySelector('#btn-copy-md')?.addEventListener('click', async () => {
      const md = exportRoadmapMarkdown(activeRec, roadmap, state.hoursPerWeek)
      await navigator.clipboard.writeText(md)
      showToast('Copied 8-week Markdown roadmap to clipboard')
    })

    root.querySelector('#btn-download-md')?.addEventListener('click', () => {
      const md = exportRoadmapMarkdown(activeRec, roadmap, state.hoursPerWeek)
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `careeratlas-${activeRec.role.id}-roadmap.md`
      a.click()
      URL.revokeObjectURL(url)
      showToast(`Exported careeratlas-${activeRec.role.id}-roadmap.md`)
    })

    root.querySelectorAll<HTMLInputElement>('[data-quiz-id]').forEach(radio => {
      radio.addEventListener('change', () => {
        state.quizAnswers[radio.dataset.quizId!] = Number(radio.value)
      })
    })

    root.querySelector('#btn-apply-quiz')?.addEventListener('click', () => {
      let applied = 0
      for (const q of DIAGNOSTIC_QUIZ) {
        const ans = state.quizAnswers[q.id]
        if (typeof ans === 'number') {
          state.skills[q.domain] = clampSkill(ans)
          applied++
        }
      }
      if (applied === 0) {
        showToast('Select at least one answer before applying')
        return
      }
      const ranked = discoverCareerPaths(state.skills)
      state.selectedRoleId = ranked[0].role.id
      state.activeTab = 'gap_radar'
      showToast(`Calibrated ${applied} skill axes from quiz`)
    })
  }

  render()
}
