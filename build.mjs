import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import { render, renderLibrary, renderBahrain, renderSaudi, renderAustralia, renderJapan, renderChina, renderMiami, renderCanada, renderMonaco, renderPortugal, summerPages } from './layout.mjs'
import { pages, url } from './issue.mjs'

// GITHUB_REPOSITORY makes project links work under /repository-name/.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const prefix = repository && !repository.endsWith('.github.io') ? '/' + repository : ''
const output = 'dist'
mkdirSync(output, { recursive: true })

function publishedPath(path) {
  if (path === '/') return prefix + '/'
  const isArticle = path.startsWith('/articles/') || path.startsWith('/page/')
  return prefix + path + (isArticle ? '.html' : '')
}

function writeDocument(path, content) {
  const target = path === '/' ? 'index.html' : path.slice(1) + '.html'
  const destination = join(output, target)
  mkdirSync(dirname(destination), { recursive: true })
  const html = content.replace('<html lang="en">','<html lang="en" data-device>').replace(/(href|src)="(\/[^"]*)"/g, (_, attribute, value) =>
    attribute + '="' + publishedPath(value) + '"')
  writeFileSync(destination, html)
}

writeDocument('/', renderLibrary())
writeDocument('/articles/bahrain', renderBahrain())
writeDocument('/articles/saudi-arabian-gp', renderSaudi())
writeDocument('/articles/australian-gp', renderAustralia())
writeDocument('/articles/japanese-gp', renderJapan())
writeDocument('/articles/chinese-gp', renderChina())
writeDocument('/articles/miami-gp', renderMiami())
writeDocument('/articles/canadian-gp', renderCanada())
writeDocument('/articles/monaco-gp', renderMonaco())
writeDocument('/articles/portuguese-gp', renderPortugal())
for(const [path,renderGuide] of summerPages) writeDocument(path,renderGuide())
pages.forEach((_, index) => writeDocument(url(index + 1), render(index + 1)))

const allowed = new Set(['.woff2', '.css', '.js', '.jpg', '.svg', '.txt'])
for (const file of readdirSync('public', { recursive: true })) {
  if (!allowed.has(extname(file))) continue
  const destination = join(output, file)
  mkdirSync(dirname(destination), { recursive: true })
  const source = readFileSync(join('public', file))
  const content = extname(file) === '.css'
    ? source.toString().replace(/url\(\//g, 'url(' + prefix + '/')
    : source
  writeFileSync(destination, content)
}
writeFileSync(join(output, '.nojekyll'), '')
console.log('Static site built at dist' + (prefix ? ' for ' + prefix + '/' : '/'))
