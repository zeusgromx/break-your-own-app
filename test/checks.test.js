import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { target,validateFlow,audit } from '../src/checks.js'
import { withBrowser } from '../src/browser.js'
import { example,fixture } from '../src/fixture.js'
import { serve } from '../src/lab.js'
import '../docs/languages.js'

test('only accepts local targets without credentials', () => {
  for (const url of ['https://example.com','file:///etc','http://localhost.example.com','http://user@localhost']) {
    assert.throws(() => target(url))
  }
  for (const host of ['localhost','127.0.0.1','[::1]']) assert.equal(target('http://'+host).hostname,host)
})
test('flow schema matches sample', async () => {
  assert.deepEqual(validateFlow(JSON.parse(await readFile('example.json','utf8'))), example)
  for (const endpoint of ['','https://example.com','//example.com','/api?x=y']) {
    assert.throws(() => validateFlow({...example,endpoint}))
  }
})
test('translations have consistent non-empty values', () => {
  const all = Object.values(globalThis.byoaLanguages)
  assert.equal(all.length,10)
  for (const lang of all) {
    assert.deepEqual(Object.keys(lang),Object.keys(all[0]))
    assert.ok(Object.values(lang).every(v => v.trim()))
  }
})
test('lab serves only bundled UI files', async t => {
  const site = await serve()
  t.after(site.close)
  for (const path of ['/','/style.css','/languages.js','/lab.js']) {
    assert.equal((await fetch(site.url + path)).status,200)
  }
  assert.equal((await fetch(site.url + '/package.json')).status,404)
})

test('browser catches three defects and verifies the fix', {skip: !process.env.BYOA_E2E}, async t => {
  const site = await fixture()
  t.after(site.close)
  await withBrowser(async page => {
    for (const path of ['/','/fixed']) {
      const {results} = await audit(page,target(site.url+path),example)
      assert.equal(results.length,8)
      assert.deepEqual(results.filter(r => r.status !== 'passed').map(r => r.id),
        path === '/' ? ['rejected','offline','double'] : [])
      assert.ok(results.every(r => r.data.length > 100))
    }
  })
  assert.equal(site.writes(),0)
})
