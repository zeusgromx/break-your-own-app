import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { once } from 'node:events'
import { pathToFileURL } from 'node:url'

const files = new Map([
  ['index.html','text/html'], ['lab.js','text/javascript'], ['style.css','text/css'],
  ['languages.js','text/javascript'], ['assets/cover.jpg','image/jpeg']
])

export async function serve(port = 0) {
  const server = createServer(async (req,res) => {
    const path = req.url.split('?')[0].slice(1) || 'index.html'
    if (req.method !== 'GET' || !files.has(path)) {
      res.writeHead(404,{'Content-Type':'text/plain'}).end('Not found')
      return
    }
    try {
      const body = await readFile(new URL('../docs/' + path,import.meta.url))
      res.writeHead(200,{'Content-Type':files.get(path) + '; charset=utf-8'}).end(body)
    } catch {
      res.writeHead(500).end()
    }
  })
  server.listen(port,'127.0.0.1')
  await once(server,'listening')
  return { url:'http://127.0.0.1:' + server.address().port, close:() => server.close() }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log((await serve(4173)).url)
}
