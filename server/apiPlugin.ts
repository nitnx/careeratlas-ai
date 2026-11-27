import dns from 'node:dns'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { DEFAULT_SKILLS } from '../src/core/catalog.ts'
import { clampSkill } from '../src/core/engine.ts'
import type { GitHubSkillSummary, SkillVector } from '../src/core/types.ts'

dns.setDefaultResultOrder('ipv4first')

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(payload))
}

interface GhRepoRaw {
  name?: string
  language?: string | null
  description?: string | null
  topics?: string[]
  stargazers_count?: number
}

function inferSkillsFromRepos(username: string, repos: GhRepoRaw[]): GitHubSkillSummary {
  const langCounts = new Map<string, number>()
  const skills: SkillVector = { ...DEFAULT_SKILLS }
  const highlights: string[] = []

  let textBlob = ''
  for (const r of repos) {
    if (r.language) {
      langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1)
    }
    textBlob += ` ${r.name ?? ''} ${r.description ?? ''} ${(r.topics ?? []).join(' ')}`
  }

  const tsCount = (langCounts.get('TypeScript') ?? 0) + (langCounts.get('JavaScript') ?? 0)
  const pyCount = langCounts.get('Python') ?? 0
  const sysCount = (langCounts.get('Go') ?? 0) + (langCounts.get('Rust') ?? 0) + (langCounts.get('C++') ?? 0)

  if (tsCount > 0) skills.typescript_web = clampSkill(2.6 + tsCount * 0.45)
  if (pyCount > 0) skills.python_ai = clampSkill(2.5 + pyCount * 0.45)
  if (sysCount > 0) skills.dsa = clampSkill(2.8 + sysCount * 0.4)

  if (/\b(api|express|fastapi|server|rest|graphql|backend)\b/i.test(textBlob)) {
    skills.backend_apis = clampSkill(skills.backend_apis + 0.9)
    highlights.push('Detected backend API & server architecture repositories')
  }
  if (/\b(ai|ml|llm|rag|nlp|agent|pytorch|transformer|eval)\b/i.test(textBlob)) {
    skills.python_ai = clampSkill(skills.python_ai + 1.1)
    highlights.push('Detected AI/ML/LLM agent repositories')
  }
  if (/\b(sql|postgres|redis|mongo|database|sqlite)\b/i.test(textBlob)) {
    skills.databases = clampSkill(skills.databases + 1.0)
    highlights.push('Detected database / storage engineering work')
  }
  if (/\b(docker|kubernetes|ci|actions|deploy|cloud|terraform|linux)\b/i.test(textBlob)) {
    skills.cloud_devops = clampSkill(skills.cloud_devops + 1.0)
    highlights.push('Detected DevOps / container / CI workflows')
  }
  if (/\b(auth|security|oauth|jwt|crypto|scan|ctf)\b/i.test(textBlob)) {
    skills.security = clampSkill(skills.security + 1.0)
    highlights.push('Detected security / authentication engineering')
  }
  if (repos.length >= 2) {
    skills.system_design = clampSkill(skills.system_design + 0.7)
  }

  const topLanguages = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([lang, count]) => ({ lang, count }))

  return {
    username,
    reposAnalyzed: repos.length,
    topLanguages,
    inferredSkills: skills,
    highlights: highlights.length > 0 ? highlights : [`Analyzed ${repos.length} public repositories for ${username}`],
  }
}

async function handleGithubProfile(reqUrl: string, res: ServerResponse): Promise<void> {
  const parsed = new URL(reqUrl, 'http://localhost')
  const username = (parsed.searchParams.get('username') ?? 'nitnx').trim().replace(/[^a-zA-Z0-9-]/g, '')
  if (!username) {
    sendJson(res, 400, { error: 'username required' })
    return
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 6000)
  try {
    const resp = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=15&sort=updated`,
      {
        headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'CareerAtlas-AI' },
        signal: controller.signal,
      },
    )
    if (!resp.ok) throw new Error(`GitHub HTTP ${resp.status}`)
    const repos = (await resp.json()) as GhRepoRaw[]
    sendJson(res, 200, { live: true, ...inferSkillsFromRepos(username, repos) })
  } catch (err) {
    sendJson(res, 200, {
      live: false,
      error: err instanceof Error ? err.message : String(err),
      ...inferSkillsFromRepos(username, [
        { name: 'pulselens-g2', language: 'TypeScript', description: 'AI decision HUD and live API server' },
        { name: 'claimlens-ai', language: 'TypeScript', description: 'Neuro-symbolic NLP evaluator and REST API' },
      ]),
    })
  } finally {
    clearTimeout(timer)
  }
}

function attachRoutes(middlewares: {
  use: (fn: (req: IncomingMessage, res: ServerResponse, next: () => void) => void) => void
}): void {
  middlewares.use((req, res, next) => {
    const url = req.url ?? ''
    if (url.startsWith('/api/health')) {
      sendJson(res, 200, { ok: true, service: 'careeratlas-ai', ts: new Date().toISOString() })
      return
    }
    if (url.startsWith('/api/github-profile')) {
      void handleGithubProfile(url, res)
      return
    }
    next()
  })
}

export function careerAtlasApiPlugin(): Plugin {
  return {
    name: 'careeratlas-api-plugin',
    configureServer(server) {
      attachRoutes(server.middlewares)
    },
    configurePreviewServer(server) {
      attachRoutes(server.middlewares)
    },
  }
}
