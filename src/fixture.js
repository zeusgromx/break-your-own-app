import { createServer } from 'node:http'
import { once } from 'node:events'

export const example = {
  button:'#save',endpoint:'/api/profile',success:'#saved',fill:{'#name':'Ada'}
}

// A real fetch, with a mock response supplied by the runner. Unexpected writes
// reach a read-only server so the integration test can detect them.
export async function fixture() {
  let writes = 0
  const server = createServer((req,res) => {
    if (req.method !== 'GET') {
      writes++
      res.writeHead(405).end()
      return
    }
    const fixed = req.url === '/fixed'
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(`<!doctype html>
    <html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Profile · Break Your Own App</title>
    <style>body{background:#f5f5f0;font:18px system-ui;color:#16181a}
    main{max-width:520px;margin:12vh auto;background:white;border:1px solid #ddd;padding:30px;border-radius:16px}
    input,button{padding:12px;font:inherit;border-radius:6px;border:1px solid #aaa;display:block;margin:12px 0}
    button{background:#ff642d;border:0;font-weight:bold}#saved{color:#067149}#failed{color:#a12e16}</style>
    <main><small>BREAK YOUR OWN APP &nbsp; / &nbsp; ${fixed ? 'FIXED' : 'BROKEN'}</small>
    <h1>Profile</h1><label>Name<input id="name"></label><button id="save">Save</button>
    <p id="saved" hidden>✓ Saved</p><p id="failed" hidden>Could not save. Try again.</p></main>
    <script>
    const button = document.querySelector('#save')
    button.onclick = async () => {
      if (${fixed}) button.disabled = true
      let ok = false
      try {
        const response = await fetch('/api/profile',{method:'POST',body:document.querySelector('#name').value})
        ok = response.ok
      } catch {}
      const success = ${!fixed} || ok
      document.querySelector('#saved').hidden = !success
      document.querySelector('#failed').hidden = success
      button.disabled = false
    }
    </script></html>`)
  })
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  return {url:'http://127.0.0.1:' + server.address().port, close:() => server.close(), writes:() => writes}
}
