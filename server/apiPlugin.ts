import dns from 'node:dns'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { fetchGithubSkillSummary } from '../src/core/github.ts'

dns.setDefaultResultOrder('ipv4first')

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(payload))
}

async function handleGithubProfile(reqUrl: string, res: ServerResponse): Promise<void> {
  const parsed = new URL(reqUrl, 'http://localhost')
  const username = (parsed.searchParams.get('username') ?? 'nitnx').trim().replace(/[^a-zA-Z0-9-]/g, '')
  if (!username) {
    sendJson(res, 400, { error: 'username required' })
    return
  }
  const summary = await fetchGithubSkillSummary(username)
  sendJson(res, 200, summary)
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
