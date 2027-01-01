import {test, after} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'node:http'
import {Window} from 'happy-dom'
import {serve} from './server.mjs'
import {pages, url} from './issue.mjs'

const server = createServer(serve)
await new Promise(resolve=>server.listen(0, '127.0.0.1', resolve))
const origin = 'http://127.0.0.1:'+server.address().port
const window = new Window({url:origin+url(1), settings:{
  disableCSSFileLoading:true,disableJavaScriptFileLoading:true,disableIframePageLoading:true
}})
const {document:doc} = window
const $ = s=>doc.querySelector(s)
after(async()=>{await window.happyDOM.close();server.close()})

test('the source file and server-side content are private',async()=>{
  for (const path of ['/Formula1-2027-Rosha-FA.pdf','/issue.mjs','/server.mjs','/tmp/pdfs/1.txt','/page/0','/page/34','/public/../issue.mjs']){
    assert.equal((await fetch(origin+path)).status,404,path)
  }
  for(const file of ['cover.jpg','pit.jpg','style.css','reader.js','mark.svg','fonts/anton-latin-400-normal.woff2']){
    assert.equal((await fetch(origin+'/'+file)).status,200,file)
  }
})
test('32 regulation pages, 24 circuit calculations and 10 Sprints',async()=>{
  assert.equal(pages.length,32)
  let old=0, current=0, sprints=0, rounds=0
  for(let n=1;n<=pages.length;n++) {
    const res=await fetch(origin+url(n))
    assert.equal(res.status,200)
    assert.match(res.headers.get('Cache-Control'),/no-store/)
    const html=await res.text()
    assert.doesNotMatch(html,/undefined|NaN|[\u0600-\u06ff]|Formula1-2027-Rosha| download=/)
    const d = new window.DOMParser().parseFromString(html,'text/html')
    assert.equal(d.querySelectorAll('main h1').length,1)
    assert.equal(d.querySelectorAll('#pages a').length,pages.length)
    assert.equal(d.querySelector('main').dataset.number,String(n))
    if (n===4||n===5) {
      for(const row of d.querySelectorAll('tbody tr')) {
        const cells = Array.from(row.querySelectorAll('td'),el=>el.textContent)
        old+=Number(cells[4]);current+=Number(cells[6])
        rounds++; if(cells[1].includes('●')) sprints++
      }
    }
  }
  assert.deepEqual({old,current,sprints,rounds},{old:1426,current:1362,sprints:10,rounds:24})
})
test('the library links to independent articles',async()=>{
  const library = await (await fetch(origin+'/')).text()
  const index = new window.DOMParser().parseFromString(library,'text/html')
  assert.equal(index.querySelectorAll('.article-card').length,27)
  const circuits=[...index.querySelectorAll('.article-card')].filter(a=>a.querySelector('.circuit-poster'))
  assert.equal(circuits.length,24)
  for(const a of circuits){
    const html=await (await fetch(origin+a.getAttribute('href'))).text()
    const rows=new window.DOMParser().parseFromString(html,'text/html').querySelectorAll('.compounds .pit-row')
    assert.equal(rows.length,3)
    for(const row of rows){
      const bars=row.querySelectorAll('b')
      assert.ok(bars.length>=2)
      for(const b of bars)assert.match(b.className,/^rubber-[SMHIW]$/)
    }
  }
  const detail = await (await fetch(origin+'/articles/bahrain')).text()
  const d = new window.DOMParser().parseFromString(detail,'text/html')
  assert.equal(d.querySelector('main h1').textContent,'Bahrain after dark')
  assert.equal(d.querySelector('.track'),null)
  assert.equal(d.querySelector('#pages'),null)
  assert.match(d.querySelector('main').textContent,/2027 race weekend/)
  assert.equal((await fetch(origin+'/page/33',{redirect:'manual'})).headers.get('Location'),'/articles/bahrain')
})
test('reader interactions and protection shortcuts',async()=>{
  doc.write(await (await fetch(origin+url(1))).text())
  const fetchLocal = (path,options)=>fetch(origin+path,options)
  const init = new Function('window','document','history','location','localStorage','fetch','DOMParser','matchMedia',
    readFileSync('public/reader.js','utf8'))
  init(window,doc,window.history,window.location,window.localStorage,fetchLocal,window.DOMParser,()=>({matches:true}))
  async function checkPage(number) {
    for(let i=0;i<100 && $('main').dataset.number!==String(number);i++) await new Promise(resolve=>setTimeout(resolve,10))
    assert.equal($('main').dataset.number,String(number))
    assert.equal(window.location.pathname,url(number))
    assert.equal($('.count b').textContent,String(number).padStart(2,'0'))
  }
  await checkPage(1)
  assert.equal($('[data-turn="-1"]').disabled,true)
  $('.cta').click()
  await checkPage(2)
  $('.jump').click()
  await checkPage(3)
  $('#mark').click()
  assert.equal($('#mark').getAttribute('aria-pressed'),'true')
  assert.equal(window.localStorage.getItem('rosha-2027-bookmarks'),'[3]')
  doc.dispatchEvent(new window.KeyboardEvent('keydown',{key:'ArrowRight'}))
  await checkPage(4)
  $('[data-open="contents"]').click()
  assert.equal($('dialog').open,true)
  $('[data-panel="saved"]').click()
  $('#saved a').click()
  await checkPage(3)
  assert.equal($('dialog').open,false)
  $('[data-open="pages"]').click()
  $('#pages a:last-child').click()
  await checkPage(32)
  assert.match($('main h1').textContent,/Sources and methodology/)
  assert.equal($('[data-turn="1"]').disabled,true)
  $('.continue').click()
  await checkPage(1)
  for(const key of ['p','s','c']) assert.equal(doc.dispatchEvent(new window.KeyboardEvent('keydown',{key,ctrlKey:true,cancelable:true})),false)
  for(const type of ['copy','dragstart','contextmenu']) assert.equal(doc.dispatchEvent(new window.Event(type,{cancelable:true})),false)
  doc.dispatchEvent(new window.KeyboardEvent('keydown',{key:'PrintScreen',cancelable:true}))
  assert.equal(doc.body.classList.contains('shield'),true)
  window.dispatchEvent(new window.Event('blur'))
  assert.equal(doc.body.classList.contains('inactive'),true)
  assert.match(readFileSync('public/style.css','utf8'),/@media print\{body\{display:none/)
})
