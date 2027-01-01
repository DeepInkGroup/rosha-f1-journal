import {account} from './accounts.mjs'
import { createServer } from 'node:http'
import { readFileSync, readdirSync } from 'node:fs'
import { extname } from 'node:path'
import { render, renderLibrary, renderBahrain, renderSaudi, renderAustralia, renderJapan, renderChina, renderMiami, renderCanada, renderMonaco, renderPortugal, summerPages } from './layout.mjs'
import { pages, url } from './issue.mjs'

const mime = { '.woff2':'font/woff2', '.css':'text/css', '.js':'text/javascript', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.txt':'text/plain' }
const root = new URL('./public/', import.meta.url)
const assets = new Map()
for (const file of readdirSync(root, {recursive:true})) {
  const type = mime[extname(file)]
  if (type) assets.set('/'+file.replaceAll('\\','/'), {type, body:readFileSync(new URL(file.replaceAll('\\','/'),root))})
}
const documents = new Map(pages.map((_,i) => [url(i + 1),render(i + 1)]))
documents.set('/',renderLibrary())
documents.set('/articles/bahrain',renderBahrain())
documents.set('/articles/saudi-arabian-gp', renderSaudi())
documents.set('/articles/australian-gp', renderAustralia())
documents.set('/articles/japanese-gp', renderJapan())
documents.set('/articles/chinese-gp', renderChina())
documents.set('/articles/miami-gp', renderMiami())
documents.set('/articles/canadian-gp', renderCanada())
documents.set('/articles/monaco-gp', renderMonaco())
documents.set('/articles/portuguese-gp', renderPortugal())
for(const [path,renderGuide] of summerPages) documents.set(path,renderGuide())
export function serve(req, res) {
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('Permissions-Policy','display-capture=()')
  res.setHeader('Content-Security-Policy', "default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'")
  res.setHeader('Cache-Control','private, no-store')
  if(req.url.startsWith('/api/')) return account(req,res)
  if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end()
  const path = req.url.split('?')[0]
  const asset = assets.get(path)
  if (asset) {
    if (!asset.type.startsWith('image/jpeg')) res.setHeader('Cache-Control','private, max-age=300, must-revalidate')
    return res.writeHead(200, {'Content-Type':asset.type}).end(asset.body)
  }
  if (path === '/page/33' || path === '/page/1') {
    return res.writeHead(302, {Location:path === '/page/33'?'/articles/bahrain':url(1)}).end()
  }
  const document = documents.get(path)
  if (!document) return res.writeHead(404).end('Page not found')
  res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'}).end(document)
}
if (import.meta.main) {
  const port = Number(process.env.PORT || 5173)
  createServer(serve).listen(port, process.env.HOST || '127.0.0.1', () => {
    console.log('Rosha F1 Journal · http://127.0.0.1:'+port)
  })
}
