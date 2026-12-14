import { setTimeout as wait } from 'node:timers/promises'

export function target(input) {
  const url = new URL(input)
  if (!['http:','https:'].includes(url.protocol) ||
      !['127.0.0.1','localhost','[::1]'].includes(url.hostname) ||
      url.username || url.password) {
    throw Error('Use a loopback URL without credentials, such as http://localhost:3000')
  }
  return url
}

export function validateFlow(flow) {
  for (const key of ['button','endpoint','success']) {
    if (typeof flow?.[key] !== 'string' || !flow[key].trim()) throw Error('Missing flow field: ' + key)
  }
  if (!/^\/(?!\/)[^?#]*$/.test(flow.endpoint)) throw Error('Expected an endpoint path')
  if (flow.fill !== undefined && (!flow.fill || typeof flow.fill !== 'object' ||
    Array.isArray(flow.fill) || Object.values(flow.fill).some(v => typeof v !== 'string'))) {
    throw Error('fill must map CSS selectors to strings')
  }
  return flow
}

// A fresh browser context per case keeps cookies and storage separate.
export async function visit(page, url, width, exercise, flow, mode) {
  const { call, on, evaluate } = page
  const stats = { writes:0, errors:0, blocked:0 }
  let fault
  let pageStatus
  let active = false
  async function intercept({requestId,request}) {
    const u = new URL(request.url)
    const same = u.origin === url.origin
    if (same && ['GET','HEAD'].includes(request.method)) {
      return call('Fetch.continueRequest',{requestId})
    }
    if (same && active && flow && u.pathname === flow.endpoint &&
        ['POST','PUT','PATCH'].includes(request.method)) {
      stats.writes++
      if (mode === 'offline') return call('Fetch.failRequest',{requestId,errorReason:'InternetDisconnected'})
      if (mode === 'double') await wait(300)
      const ok = mode === 'double'
      return call('Fetch.fulfillRequest',{
        requestId,responseCode:ok ? 201 : 500,
        responseHeaders:[{name:'Content-Type',value:'application/json'}],
        body:Buffer.from(JSON.stringify({ok})).toString('base64')
      })
    }
    stats.blocked++
    await call('Fetch.failRequest',{requestId,errorReason:'BlockedByClient'})
  }
  const off = on((method,params) => {
    if (method === 'Fetch.requestPaused') intercept(params).catch(e => { fault = e })
    if (method === 'Runtime.exceptionThrown') stats.errors++
    if (method === 'Network.responseReceived' && params.type === 'Document' &&
        params.frameId === rootFrame) pageStatus = params.response.status
  })
  const { frameTree } = await call('Page.getFrameTree')
  const rootFrame = frameTree.frame.id
  try {
    await call('Runtime.enable')
    await call('Network.enable')
    await call('Network.setBypassServiceWorker',{bypass:true})
    await call('Fetch.enable',{patterns:[{urlPattern:'*',requestStage:'Request'}]})
    await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false})
    const nav = await call('Page.navigate',{url:url.href})
    if (nav.errorText) throw Error('Navigation failed: ' + nav.errorText)
    let ready = false
    for (let i=0;i<100;i++) {
      await wait(100)
      if (fault) throw fault
      ready = await evaluate(origin => location.origin === origin && document.readyState === 'complete',url.origin)
      if (ready) break
    }
    if (!ready) throw Error('Page did not finish loading')
    if (!pageStatus || pageStatus >= 400) throw Error('Page returned HTTP ' + (pageStatus || 'unknown'))
    await wait(400)
    active = true
    const result = await exercise(stats)
    if (fault) throw fault
    return result
  } finally {
    off()
  }
}

function inspect() {
  const unnamed = [...document.querySelectorAll('button,[role=button]')].filter(el => {
    const label = (el.getAttribute('aria-labelledby') || '').split(/\s+/)
      .map(id => document.getElementById(id)?.textContent || '').join('')
    return el.getClientRects().length && ![label,el.innerText,el.title,el.getAttribute('aria-label'),
      el.querySelector('img[alt]')?.alt].some(v => v?.trim())
  })
  return {
    overflow:Math.max(0,document.documentElement.scrollWidth - document.documentElement.clientWidth),
    images:[...document.images].filter(el => el.currentSrc && el.complete && !el.naturalWidth).length,
    names:unnamed.length
  }
}

function perform({flow,mode}) {
  const one = sel => {
    const nodes = document.querySelectorAll(sel)
    if (nodes.length !== 1) throw Error('Expected one match for ' + sel)
    return nodes[0]
  }
  for (const [selector,value] of Object.entries(flow.fill || {})) {
    const input = one(selector)
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input),'value')?.set
    if (!setter) throw Error('Cannot fill ' + selector)
    setter.call(input,value)
    for (const name of ['input','change']) input.dispatchEvent(new Event(name,{bubbles:true}))
  }
  const button = one(flow.button)
  const visible = () => [...document.querySelectorAll(flow.success)].some(el =>
    el.checkVisibility({opacityProperty:true,visibilityProperty:true}))
  if (visible()) throw Error('Success indicator already visible before submit')
  if (!button.checkVisibility() || button.disabled) throw Error('Submit button unavailable')
  button.click()
  if (mode === 'double') button.click()
}

export async function audit(page, url, flow, lang = 'en') {
  const results = []
  async function record(key, width, run, mode) {
    await page(async browser => {
      await visit(browser,url,width,async stats => {
        const items = await run(browser.evaluate,stats)
        const {data} = await browser.call('Page.captureScreenshot',{format:'jpeg',quality:82})
        for (const [id,count,detail] of items) {
          results.push({id,status:count === null ? 'skip' : count ? 'failed' : 'passed',
            detail,width,blocked:stats.blocked,image:key+'.jpg',data})
        }
      },flow,mode)
    })
  }
  for (const [key,width] of [['desktop',1366],['mobile',375]]) {
    await record(key,width,async (evaluate,stats) => {
      const sample = await evaluate(inspect)
      const items = [[key,sample.overflow,'overflow = ' + sample.overflow + ' px']]
      if (key === 'desktop') {
        for (const id of ['images','names','errors']) {
          const count = id === 'errors' ? stats.errors : sample[id]
          items.push([id,count,'count = ' + count])
        }
      }
      return items
    })
  }
  if (flow) for (const mode of ['rejected','offline','double']) {
    await record(mode,1180,async (evaluate,stats) => {
      await evaluate(perform,{flow,mode})
      await wait(1000)
      const success = await evaluate(selector => [...document.querySelectorAll(selector)]
        .some(el => el.checkVisibility({opacityProperty:true,visibilityProperty:true})),flow.success)
      const fail = mode === 'double' ? stats.writes > 1 : success
      return [[mode,stats.writes ? fail : null,'requests = ' + stats.writes + ' · success = ' + success]]
    },mode)
  }
  return {lang,results}
}
