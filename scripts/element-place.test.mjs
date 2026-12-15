// Samples of the door GET/DELETE /vectors/elements/<id> (node step 978): exit code 1 on any miss.
// A real store in a temporary folder, a fake `embeddings` and a fake auth element on one local port; vectors are sent ready, so no
// model is called. Fake element ids only: `zfake978` (cleared), `zkeep978` (its neighbour — the negative control), and the node's own.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const DIMS = 384
const fake = createServer((req, res) => {
  res.setHeader('content-type', 'application/json')
  if (req.url === '/api/embed-status') return res.end(JSON.stringify({ model: 'fake-978', dims: DIMS, ready: true, status: 'ready' }))
  res.statusCode = 401
  res.end('{}')
})
await new Promise((ok) => fake.listen(0, '127.0.0.1', ok))
const fakeUrl = `http://127.0.0.1:${fake.address().port}`

const dir = mkdtempSync(join(tmpdir(), 'vectors-978-'))
Object.assign(process.env, {
  ELEMENT_DIR: dir, VECTORS_DB_PATH: 'data/vectors.db', EMBEDDINGS_URL: fakeUrl, AUTH_SERVICE_URL: fakeUrl,
  DATA_SECRET: 'node-secret-978', FRACTERA_ENV_FILE: join(dir, 'no.env'), NODE_ENV: 'test', FRACTERA_IP_NODOMAIN_MODE: 'false',
})
const { handle } = await import('../lib/data-store/app.mjs')
const { elementKeyOf } = await import('../lib/data-store/element-key.mjs')

const NODE = { 'X-Data-Secret': process.env.DATA_SECRET }
const as = (id) => ({ 'X-Element-Key': elementKeyOf(id, process.env.DATA_SECRET) })
const call = async (method, path, headers = {}, body) => {
  const r = await handle(new Request(`http://127.0.0.1${path}`, {
    method, headers: { ...headers, ...(body ? { 'content-type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined,
  }))
  return { status: r.status, json: await r.json().catch(() => null) }
}
const vec = (x) => Array.from({ length: DIMS }, (_, i) => (i === x ? 1 : 0.01))
const put = (headers, collection, id, x) => call('POST', '/vectors', headers, { id, collection, text: `text ${id}`, embedding: vec(x) })

let passed = 0
const t = async (name, fn) => {
  try { await fn(); passed += 1; console.log(`  ✓ ${name}`) } catch (e) { console.error(`  ✗ ${name}\n    ${e.message}`); process.exitCode = 1 }
}

try {
  for (const [h, c, id, x] of [[as('zfake978'), 'faq', 'a', 1], [as('zfake978'), 'faq', 'b', 2], [as('zfake978'), 'notes', 'c', 3],
    [as('zkeep978'), 'faq', 'a', 4], [NODE, 'memory', 'n1', 5]]) {
    const r = await put(h, c, id, x)
    assert.equal(r.status, 200, JSON.stringify(r.json))
  }

  await t('GET: what the store holds of the element, nothing changed', async () => {
    const r = await call('GET', '/vectors/elements/zfake978', NODE)
    assert.equal(r.status, 200)
    assert.equal(r.json.ok, true)
    assert.equal(r.json.element, 'zfake978')
    assert.equal(r.json.held.count, 3)
    assert.ok(r.json.held.bytes > 3 * DIMS * 4, `bytes ${r.json.held.bytes}`)
    assert.equal((await call('GET', '/vectors/elements/zfake978', NODE)).json.held.count, 3)
  })

  await t('the element key → 403, no key → 401, a session-less wrong key → 401', async () => {
    assert.equal((await call('GET', '/vectors/elements/zfake978', as('zfake978'))).status, 403)
    assert.equal((await call('DELETE', '/vectors/elements/zfake978', as('zfake978'))).status, 403)
    assert.equal((await call('DELETE', '/vectors/elements/zfake978')).status, 401)
    assert.equal((await call('DELETE', '/vectors/elements/zfake978', { 'X-Data-Secret': 'wrong' })).status, 401)
  })

  await t('a bad id → 400 (short, upper case, a slash, the node)', async () => {
    for (const bad of ['abc', 'Zfake978', 'el%2Fzkeep978', '1fake978', 'node', 'a'.repeat(25)]) {
      assert.equal((await call('DELETE', `/vectors/elements/${bad}`, NODE)).status, 400, bad)
    }
  })

  await t('DELETE: everything of the element gone — held turns zero', async () => {
    const r = await call('DELETE', '/vectors/elements/zfake978', NODE)
    assert.equal(r.status, 200)
    assert.equal(r.json.element, 'zfake978')
    assert.equal(r.json.removed.count, 3)
    assert.ok(r.json.removed.bytes > 0)
    const after = await call('GET', '/vectors/elements/zfake978', NODE)
    assert.deepEqual(after.json.held, { count: 0, bytes: 0 })
    const s = await call('POST', '/vectors/search', as('zfake978'), { embedding: vec(1), k: 10 })
    assert.equal(s.json.results.length, 0)
  })

  await t('negative control: the neighbour and the node keep every record', async () => {
    assert.equal((await call('GET', '/vectors/elements/zkeep978', NODE)).json.held.count, 1)
    const own = await call('POST', '/vectors/search', as('zkeep978'), { collection: 'faq', embedding: vec(4), k: 5 })
    assert.equal(own.json.results[0]?.id, 'a')
    const node = await call('POST', '/vectors/search', NODE, { collection: 'memory', embedding: vec(5), k: 5 })
    assert.equal(node.json.results[0]?.id, 'n1')
    assert.equal((await call('GET', '/vectors/status', NODE)).json.count, 2)
  })

  await t('an element with nothing → the same 200 with zeros', async () => {
    const r = await call('DELETE', '/vectors/elements/zfake978', NODE)
    assert.equal(r.status, 200)
    assert.deepEqual(r.json, { ok: true, element: 'zfake978', removed: { count: 0, bytes: 0 } })
  })
} finally {
  fake.close()
  rmSync(dir, { recursive: true, force: true })
}

console.log(process.exitCode ? `===ELEMENT_PLACE_TEST_FAILED=== ${passed} passed` : `===ELEMENT_PLACE_TEST_OK=== ${passed} passed`)
