/** @jest-environment node */
const fs = require('fs')
const os = require('os')
const path = require('path')
const http = require('http')
const { createApp } = require('../app')

const startTestServer = (distDir) => new Promise((resolve) => {
  const app = createApp({ distDir })
  const server = http.createServer(app)
  server.listen(0, '127.0.0.1', () => {
    const { port } = server.address()
    resolve({
      server,
      baseUrl: `http://127.0.0.1:${port}`
    })
  })
})

const stopTestServer = (server) => new Promise((resolve) => {
  server.close(resolve)
})

describe('Express server', () => {
  let tempDistDir
  let server
  let baseUrl

  beforeEach(async () => {
    tempDistDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fso-cicd-dist-'))
    fs.writeFileSync(path.join(tempDistDir, 'index.html'), '<!DOCTYPE html><html><body><div id="app">ok</div></body></html>')
    const started = await startTestServer(tempDistDir)
    server = started.server
    baseUrl = started.baseUrl
  })

  afterEach(async () => {
    if (server) {
      await stopTestServer(server)
    }
    if (tempDistDir) {
      fs.rmSync(tempDistDir, { recursive: true, force: true })
    }
  })

  it('responds ok on /health and sets basic security headers without x-powered-by', async () => {
    const response = await fetch(`${baseUrl}/health`)
    const body = await response.text()

    expect(response.status).toBe(200)
    expect(body).toBe('ok')
    expect(response.headers.get('x-powered-by')).toBeNull()
    expect(response.headers.get('x-content-type-options')).toBe('nosniff')
    expect(response.headers.get('x-frame-options')).toBe('SAMEORIGIN')
    expect(response.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin')
  })

  it('serves SPA index.html for client-side routes', async () => {
    const response = await fetch(`${baseUrl}/pokemon/ivysaur`)
    const body = await response.text()

    expect(response.status).toBe(200)
    expect(body).toContain('<div id="app">ok</div>')
  })

  it('returns 404 JSON for unknown /api routes', async () => {
    const response = await fetch(`${baseUrl}/api/unknown`)
    const body = await response.json()

    expect(response.status).toBe(404)
    expect(body).toEqual({ error: 'Not found' })
  })

  it('returns 404 when dist/index.html is missing', async () => {
    fs.rmSync(path.join(tempDistDir, 'index.html'))
    const response = await fetch(`${baseUrl}/pokemon/ivysaur`)

    expect(response.status).toBe(404)
  })
})
