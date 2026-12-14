import { test } from 'node:test'
import assert from 'node:assert/strict'
import { withBrowser } from '../src/browser.js'
import { serve } from '../src/lab.js'
import { visit, target } from '../src/checks.js'
import '../docs/languages.js'

test('localized lab renders at 375 px and runs all cases', {skip: !process.env.BYOA_E2E}, async t => {
  const site = await serve()
  t.after(site.close)
  await withBrowser(async page => {
    await page(async browser => {
      await visit(browser,target(site.url),375,async stats => {
        const layouts = await browser.evaluate(codes => {
          return codes.map(code => {
            const select = document.querySelector('select')
            select.value = code
            select.dispatchEvent(new Event('change'))
            const root = document.documentElement
            return [root.lang,root.dir,innerWidth,root.scrollWidth - root.clientWidth,document.querySelector('h1').innerText]
          })
        },Object.keys(globalThis.byoaLanguages))
        for (const [code,dir,width,overflow,title] of layouts) {
          assert.equal(dir,code === 'ar' ? 'rtl' : 'ltr')
          assert.equal(title,globalThis.byoaLanguages[code].title)
          assert.equal(width,375,code)
          assert.equal(overflow,0,code)
        }
        for (const i of [0,1,2]) {
          const counts = await browser.evaluate(async index => {
            document.querySelectorAll('#cases button')[index].click()
            document.querySelector('#run').click()
            await new Promise(resolve => setTimeout(resolve,800))
            return [...document.querySelectorAll('.count')].map(el => Number(el.innerText))
          },i)
          assert.deepEqual(counts,i === 1 ? [2,2,1,1] : [1,0,1,0])
        }
        assert.equal(stats.errors,0)
      })
    })
    await assert.rejects(page(browser =>
      visit(browser,target(site.url+'/missing'),375,async () => {})),/HTTP 404/)
  })
})
