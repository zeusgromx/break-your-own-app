#!/usr/bin/env node
import { parseArgs } from 'node:util'
import { readFile } from 'node:fs/promises'
import { withBrowser } from './browser.js'
import { target, validateFlow, audit } from './checks.js'
import { fixture, example } from './fixture.js'
import { report } from './report.js'

const usage = `Break Your Own App  0.1.0
  node src/cli.js --demo [--fixed] [--lang tr]
  node src/cli.js http://localhost:3000 [--flow example.json] [--lang en]
  npm run lab

Local test apps only. Use synthetic data. Screenshots stay in byoa-reports/.
Languages: en tr de es fr pt ru ja zh ar
Exit: 0 clean, 1 findings or skipped checks, 2 setup or execution error.`

async function main() {
  const {values,positionals} = parseArgs({allowPositionals:true,options:{
    demo:{type:'boolean'},fixed:{type:'boolean'},lang:{type:'string',default:'en'},
    flow:{type:'string'},help:{type:'boolean',short:'h'}
  }})
  if (values.help || process.argv.length === 2) return console.log(usage)
  if (!Object.hasOwn(globalThis.byoaLanguages,values.lang)) throw Error('Unknown language.\n' + usage)
  if (values.demo ? positionals.length || values.flow : positionals.length !== 1 || values.fixed) {
    throw Error(usage)
  }
  const flow = values.flow ? validateFlow(JSON.parse(await readFile(values.flow,'utf8'))) : undefined
  const demo = values.demo && await fixture()
  try {
    const url = target(demo ? demo.url + (values.fixed ? '/fixed' : '/') : positionals[0])
    const result = await withBrowser(page => audit(page,url,demo ? example : flow,values.lang))
    await report(result)
    if (result.results.some(item => item.status !== 'passed')) process.exitCode = 1
  } finally {
    if (demo) demo.close()
  }
}
main().catch(e => {
  console.error(e.message)
  process.exitCode = 2
})
