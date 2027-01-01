const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const main = $('main')
const drawer = $('dialog')
const range = $('.track input')
let toastTimer

function notify(text) {
  window.clearTimeout(toastTimer)
  $('#toast').textContent = text
  $('#toast').classList.add('show')
  toastTimer = window.setTimeout(()=> $('#toast').classList.remove('show'),2200)
}

if (range) {
  const preview = $('output')
  const links = all('#pages a')
  const total = links.length
  let page = Number(main.dataset.number)
  let pending, startTouch
  const key = 'rosha-2027-bookmarks'
  let saved = new Set()
  try { saved = new Set(JSON.parse(localStorage.getItem(key))) } catch {}
  const pad = n => String(n).padStart(2,'0')

  function update() {
    range.value = page
    range.setAttribute('aria-valuetext', 'Page '+page+' of '+total)
    preview.hidden = true
    $('.count b').textContent = pad(page)
    all('.segments i').forEach((el,i)=> el.classList.toggle('read',i<page))
    all('[data-turn]').forEach(btn=> btn.disabled = !links[page-1+Number(btn.dataset.turn)])
    links.forEach((a,i)=> i+1===page ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'))
    $('#mark').setAttribute('aria-pressed',saved.has(page))
    $('#mark').title = saved.has(page)?'Remove bookmark':'Bookmark page'
  }

  async function read(n, push=true) {
    if (!links[n-1]) return
    pending?.abort()
    if (drawer.open) drawer.close()
    const path = links[n-1].pathname
    if (n !== page) {
      pending = new AbortController()
      try {
        const res = await fetch(path, {signal:pending.signal})
        if (!res.ok) throw Error('Unavailable')
        const doc = new DOMParser().parseFromString(await res.text(),'text/html')
        const section = doc.querySelector('main')
        if (Number(section.dataset.number)!==n) throw Error('Invalid page')
        main.replaceChildren(...section.childNodes)
        main.dataset.number = page = n
        document.title = doc.title
        if (push) history.pushState(null,'',path)
        if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
          main.firstElementChild.animate([{opacity:.45},{opacity:1}],{duration:230})
      } catch(e) {
        if (e.name==='AbortError') return
        notify('Page unavailable. Please try again.')
        if (!push) history.replaceState(null,'',links[page-1].pathname)
        update()
        return
      }
    }
    main.scrollTop = 0
    main.focus({preventScroll:true})
    update()
  }
  window.addEventListener('popstate',()=>{
    const index = links.findIndex(link=>link.pathname===location.pathname)
    if (index>=0) read(index+1,false)
  })
  document.addEventListener('click',e=>{
    const link = e.target.closest('a')
    if (!link || link.origin!==location.origin || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return
    const index = links.findIndex(pageLink=>pageLink.pathname===link.pathname)
    if (index<0) return
    e.preventDefault()
    read(index+1)
  })
  all('[data-turn]').forEach(btn=>btn.onclick=()=>read(page+Number(btn.dataset.turn)))
  function hint(n) {
    preview.textContent = pad(n)+'  /  '+links[n-1].querySelector('span').textContent
    preview.hidden = false
    const x = (n-1)/(total-1)*range.clientWidth
    const edge = preview.offsetWidth/2+10-range.getBoundingClientRect().left
    preview.style.left = Math.max(edge,Math.min(x,innerWidth+edge-preview.offsetWidth-20))+'px'
  }
  range.oninput = ()=>hint(+range.value)
  range.onchange = ()=>read(+range.value)
  range.onpointermove = e=>{ if(!e.buttons) hint(1+Math.round(Math.min(1,Math.max(0,e.offsetX/range.clientWidth))*(total-1))) }
  range.onpointerleave = range.onblur = range.onpointerup = ()=>preview.hidden=true
  $('#mark').onclick = ()=>{
    if (saved.has(page)) saved.delete(page)
    else saved.add(page)
    try {
      localStorage.setItem(key, JSON.stringify([...saved]))
      notify(saved.has(page)?'Page '+pad(page)+' bookmarked':'Bookmark removed')
    } catch {
      notify('Bookmarks only last until you reload')
    }
    update()
  }
  function openPanel(id) {
    all('[data-panel]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.panel===id))
    all('dialog nav').forEach(nav=>{nav.hidden=nav.id!==id; nav.scrollTop=0})
    const list = $('#saved')
    list.replaceChildren()
    for (const n of [...saved].sort((a,b)=>a-b)) {
      if (!links[n-1]) continue
      list.append(links[n-1].cloneNode(true))
    }
    if (!list.children.length) list.innerHTML='<p>Use the bookmark icon above a page to save your place on this device.</p>'
    if (!drawer.open) drawer.showModal()
    if (id==='pages') links[page-1].scrollIntoView({block:'nearest'})
  }
  all('[data-open],[data-panel]').forEach(b=>b.onclick=()=>openPanel(b.dataset.open || b.dataset.panel))
  $('#close').onclick = ()=>drawer.close()
  drawer.onclick = e=>{if(e.target===drawer && e.clientX<drawer.getBoundingClientRect().left) drawer.close()}

  main.addEventListener('touchstart',e=>{
    startTouch = e.touches.length===1 && !e.target.closest('a,button,.table') ? e.touches[0] : null
  },{passive:true})
  main.addEventListener('touchend',e=>{
    if (!startTouch || e.touches.length) return
    const dx = startTouch.clientX-e.changedTouches[0].clientX
    const dy = startTouch.clientY-e.changedTouches[0].clientY
    if (Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*1.7) read(page+Math.sign(dx))
    startTouch = null
  })
  document.addEventListener('keydown',e=>{
    if (drawer.open || e.altKey || e.ctrlKey || e.metaKey || e.target===range) return
    if (e.key==='ArrowRight' || e.key==='ArrowLeft') {
      e.preventDefault()
      read(page+(e.key==='ArrowRight'?1:-1))
    }
  })
  update()
  }

const lapGuide = $('.lap-guide')
if (lapGuide) {
  const markers = all('.apex')
  const dots = all('.apex-dot')
  const leaders = all('.lap-map .leader')
  const notes = all('.corner-note')
  const [previous, next] = all('.corner-controls button')
  let active = 0
  function showCorner(index) {
    active = (index + markers.length) % markers.length
    markers.forEach((marker, i) => {
      marker.setAttribute('aria-pressed', i === active)
      dots[i].toggleAttribute('hidden', i !== active)
      leaders[i]?.toggleAttribute('hidden', i !== active)
      notes[i].hidden = i !== active
    })
    const bounds = lapGuide.getBoundingClientRect()
    const viewport = main.getBoundingClientRect()
    if (bounds.bottom > viewport.bottom || bounds.top < viewport.top) {
      const target = bounds.height <= viewport.height ? lapGuide : notes[active]
      target.scrollIntoView({block:'nearest'})
    }
  }
  markers.forEach((marker, i) => {
    marker.onclick = () => showCorner(i)
    marker.onkeydown = event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return
      event.preventDefault()
      showCorner(i + (event.key === 'ArrowLeft' ? -1 : 1))
      markers[active].focus({preventScroll:true})
    }
  })
  previous.onclick = () => showCorner(active - 1)
  next.onclick = () => showCorner(active + 1)
}

const full = $('#full')
const articleMark = $('#articleMark')
for(const model of all('.stint-model')){
  const slider=model.querySelector('input'), original=Number(slider.value)
  const km=Number(model.dataset.km), laps=Number(model.dataset.laps)
  function showStint(){
    const stop=Number(slider.value), remaining=laps-stop, change=original-stop
    model.querySelector('b').textContent=stop
    model.querySelector('.stint-result').textContent=remaining+(remaining===1?' lap':' laps')+' · '+(remaining*km).toFixed(1)+' km · '+
      (change?Math.abs(change*km).toFixed(1)+' km '+(change>0?'longer':'shorter'):'Actual final stint')
    model.querySelector('button').disabled=!change
  }
  slider.oninput=showStint
  model.querySelector('button').onclick=()=>{slider.value=original;showStint()}
  showStint()
}
if (articleMark) {
  const key = 'rosha-'+articleMark.dataset.guide+'-bookmarked'
  let saved = false
  try {
    const value = localStorage.getItem(key)
    saved = value === null
      ? articleMark.dataset.guide === 'bahrain' && new Set(JSON.parse(localStorage.getItem('rosha-2027-bookmarks'))).has(33)
      : value === 'true'
  } catch {}
  function updateArticleBookmark() {
    articleMark.setAttribute('aria-pressed',saved)
    articleMark.title = saved?'Remove bookmark':'Bookmark article'
    articleMark.setAttribute('aria-label',articleMark.title)
  }
  articleMark.onclick = ()=>{
    saved = !saved
    try {
      localStorage.setItem(key,String(saved))
      notify(saved?'Article bookmarked':'Bookmark removed')
    } catch {
      notify('Bookmarks only last until you reload')
    }
    updateArticleBookmark()
  }
  updateArticleBookmark()
}
if (full) {
  full.hidden = !document.fullscreenEnabled
  full.onclick = async ()=>{
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { notify('Full screen is unavailable in this browser') }
  }
  document.onfullscreenchange = ()=>{
    full.title = document.fullscreenElement?'Exit full screen':'Full screen'
    full.setAttribute('aria-label',full.title)
  }
}
function restricted(e) {
  e.preventDefault()
  if (!drawer?.open) notify('This article is for online reading only.')
}
for (const event of ['contextmenu','copy','cut','dragstart']) document.addEventListener(event,restricted)
// Hide the reading surface when capture shortcuts reach the page or focus moves away.
// Operating-system capture tools can bypass browser events.
let revealTimer, focusTimer
function hideForShortcut() {
  document.body.classList.add('shield')
  window.clearTimeout(revealTimer)
  revealTimer = window.setTimeout(()=>document.body.classList.remove('shield'),1600)
}
function shield(e) {
  const capture = e.key==='PrintScreen' || e.code==='PrintScreen' || e.keyCode===44 ||
    ((e.metaKey || e.ctrlKey) && e.shiftKey && e.code==='KeyS') ||
    (e.metaKey && e.shiftKey && ['Digit3','Digit4','Digit5'].includes(e.code))
  // On Windows browsers report the Windows key as Meta (or OS in some engines).
  // Hide at the first key event so Win+Shift+S is covered before its final chord.
  if (e.key==='Meta' || e.key==='OS' || e.code==='MetaLeft' || e.code==='MetaRight' || (e.metaKey && e.shiftKey)) hideForShortcut()
  if (!capture) return
  restricted(e)
  hideForShortcut()
}
function pauseReading() {
  window.clearTimeout(focusTimer)
  document.body.classList.add('inactive')
}
function resumeReading() {
  window.clearTimeout(focusTimer)
  if (document.hidden) return
  focusTimer = window.setTimeout(()=>{
    if (!document.hidden && document.hasFocus()) document.body.classList.remove('inactive')
  },250)
}
window.addEventListener('blur',pauseReading)
window.addEventListener('focus',resumeReading)
document.addEventListener('visibilitychange',()=>{
  if (document.hidden) pauseReading()
  else resumeReading()
})
if (document.hidden) pauseReading()
window.addEventListener('beforeprint',hideForShortcut)
window.addEventListener('afterprint',()=>document.body.classList.remove('shield'))
window.addEventListener('keyup',shield,true)
window.addEventListener('keydown',e=>{
  shield(e)
  if ((e.ctrlKey || e.metaKey) && (['s','p','c'].includes(e.key.toLowerCase()) || e.code==='KeyP')) restricted(e)
},true)
