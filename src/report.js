import { mkdir,writeFile,mkdtemp } from 'node:fs/promises'
import { join,resolve } from 'node:path'
import '../docs/languages.js'

export async function report({lang,results}) {
  const t = globalThis.byoaLanguages[lang]
  const root = resolve('byoa-reports')
  await mkdir(root,{recursive:true})
  const dir = await mkdtemp(join(root,'run-'))
  const images = new Set()
  const rows = []
  const summary = []
  for (const {data,...item} of results) {
    summary.push(item)
    if (!images.has(item.image)) {
      await writeFile(join(dir,item.image),Buffer.from(data,'base64'))
      images.add(item.image)
    }
    const label = t[item.id] + ' · ' + t[item.status]
    console.log(label + '  ' + item.detail)
    const tip = {rejected:t.check,offline:t.retain,double:t.lock}[item.id]
    rows.push('<article><strong class="' + item.status + '">' + t[item.status] + '</strong>' +
      '<div><a href="' + item.image + '">' + t[item.id] + ' ↗</a>' +
      '<code dir="ltr">' + item.width + 'px · ' + item.detail + ' · blocked = ' + item.blocked + '</code>' +
      (tip && item.status === 'failed' ? '<p>' + tip + '</p>' : '') + '</div></article>')
  }
  const html = `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t.report} · Break Your Own App</title>
  <style>body{font:16px/1.5 system-ui;color:#1b2024;background:#f6f6f3;max-width:820px;margin:5vh auto;padding:12px}
  b{border-inline-start:6px solid #ff591d;padding-inline-start:10px}article{display:flex;align-items:baseline;gap:4%;background:white;padding:18px;margin:5px 0}
  strong{width:23%;overflow-wrap:anywhere}.passed{color:#066949}.failed{color:#b62b1c}.skip{color:#8e5304}
  a{color:inherit;font-weight:650}code{display:block;color:#505b64;margin-top:5px}p{margin-bottom:0}</style>
  <b>Break Your Own App</b><h1>${t.report}</h1>${rows.join('')}</html>`
  await writeFile(join(dir,'index.html'),html)
  await writeFile(join(dir,'report.json'),JSON.stringify({lang,results:summary},null,2)+'\n')
  console.log(join(dir,'index.html'))
}
