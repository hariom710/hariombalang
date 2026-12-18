import { test, expect } from '@playwright/test'
import { spawn } from 'child_process'
import path from 'path'

// Phase 09E focused delivery verification. Spawns its own local delivery-preview
// server on dedicated ports so it never depends on a stale shared preview.
const ENFORCE = 'http://127.0.0.1:4196'

let child
test.beforeAll(() => {
  child = spawn('node', ['tools/delivery-preview.mjs', '--port', '4196'], { stdio: 'ignore' })
})
test.afterAll(() => { if (child) child.kill('SIGTERM') })

async function waitReady(base) {
  for (let i = 0; i < 60; i += 1) {
    try { const r = await fetch(base); if (r.ok) return } catch { /* not ready */ }
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('delivery-preview did not start')
}

test('DV01 fingerprinted assets use immutable caching and brotli/gzip', async ({ request }) => {
  await waitReady(ENFORCE)
  const res = await request.get(ENFORCE + '/assets/index-DTNYftOO.js', { headers: { 'accept-encoding': 'br' } })
  expect(res.status()).toBe(200)
  expect(res.headers()['cache-control']).toContain('immutable')
  expect(res.headers()['cache-control']).toContain('31536000')
  expect(['br', 'gzip']).toContain(res.headers()['content-encoding'])
  expect(res.headers()['vary']).toContain('Accept-Encoding')
})

test('DV02 HTML and unversioned model resources are revalidated, not immutable', async ({ request }) => {
  await waitReady(ENFORCE)
  const html = await request.get(ENFORCE + '/')
  expect(html.headers()['cache-control']).toContain('no-cache')
  const model = await request.get(ENFORCE + '/desktop_pc/scene.gltf')
  expect(model.headers()['cache-control']).toContain('no-cache')
})

test('DV03 HTTP revalidation returns 304 with no body', async ({ request }) => {
  await waitReady(ENFORCE)
  const first = await request.get(ENFORCE + '/assets/index-DTNYftOO.js')
  const etag = first.headers().etag
  expect(etag).toBeTruthy()
  const second = await request.get(ENFORCE + '/assets/index-DTNYftOO.js', { headers: { 'if-none-match': etag } })
  expect(second.status()).toBe(304)
  expect((await second.body()).length).toBe(0)
})

test('DV04 compressed assets decode to correct MIME and nosniff headers', async ({ request }) => {
  await waitReady(ENFORCE)
  const js = await request.get(ENFORCE + '/assets/index-DTNYftOO.js', { headers: { 'accept-encoding': 'br' } })
  expect(js.headers()['content-type']).toContain('javascript')
  expect(js.headers()['x-content-type-options']).toBe('nosniff')
})

test('DV05 served HTML references only current dist bundles (no stale build)', async ({ request }) => {
  await waitReady(ENFORCE)
  const fs = await import('fs')
  const distAssets = fs.readdirSync(path.join(process.cwd(), 'dist', 'assets'))
  const html = await (await request.get(ENFORCE + '/')).text()
  const refs = [...html.matchAll(/(?:src|href)="\.?\/?(?:assets\/)?([A-Za-z0-9_-]+\.(?:js|css))"/g)].map((m) => m[1])
  const stale = refs.filter((f) => /^(index|three|vendor|motion|rolldown-runtime|es)-/.test(f) && !distAssets.includes(f))
  expect(stale).toEqual([])
})
