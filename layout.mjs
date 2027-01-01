import {car,carCover} from './car.mjs'
import { pages, chapters, url, pad, bahrain, saudi, australia, japan, china, miami, canada, monaco, portugal, british, austrian, belgian, hungarian } from './issue.mjs'
import { poster } from './covers.mjs'
import { italian,spanish,azerbaijan,turkish,singapore,usa,mexico,brazil,lasVegas,qatar,abuDhabi } from './issue.mjs'
import { flags,flagCover } from './flags.mjs'

const paths = {
  list:'M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z',
  expand:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  collapse:'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',
  arrow:'M3 12h18M14 5l7 7-7 7',
  close:'M5 5l14 14M19 5 5 19',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2'
}
function icon(name) {
  return `<svg aria-hidden="true" class="icon ${name}" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`
}
function cover() {
  return `<section class="cover">
    <div class="intro">
      <div class="eyebrow">Special issue <i></i> December 2026</div>
      <h1>Formula 1 <span>2027</span></h1>
      <p>A visual guide to the new regulations, from lights out to the chequered flag.</p>
      <div class="actions"><a href="/page/2" class="cta">Start reading ${icon('arrow')}</a>
        <span>${icon('clock')} 18 min read</span></div>
    </div>
  </section>`
}
function article(p,n) {
  const next = n === pages.length ? 1 : n+1
  return `<article class="regulations ${p.dark?'night':'paper'}"><div class="sheet">
    <div class="folio"><span>${p.category}</span><span>Formula 1 &nbsp;/&nbsp; 2027</span></div>
    <h1>${p.title}</h1>
    ${p.body}
    <div class="sources">${p.ref}</div>
    <div class="byline">Updated 24 December 2026 · Artin Zomorodian</div>
    <a class="continue" href="${url(next)}"><span>${next===1?'Back to cover':'Up next &nbsp; / &nbsp; '+pad(next)}</span><b>${pages[next-1].title}</b> ${icon('arrow')}</a>
  </div></article>`
}
function directory() {
  return `<dialog aria-label="Issue navigation">
    <div class="drawerHead"><h2>Formula 1 <em>2027</em></h2><button id="close" aria-label="Close">${icon('close')}</button></div>
    <div class="tabs"><button data-panel="contents">Contents</button><button data-panel="pages">All pages</button><button data-panel="saved">Bookmarks</button></div>
    <nav id="contents" aria-label="Chapters">${chapters.map(([n,name,details])=>`<a href="${url(n)}"><small>${pad(n)}</small><div>${name}<span>${details}</span></div>${icon('arrow')}</a>`).join('')}</nav>
    <nav id="pages" aria-label="All pages">${pages.map((p,i)=>`<a href="${url(i+1)}"><div class="mini ${p.dark?'night':'paper'}"><small>${pad(i+1)}</small>${i===0?'<strong>Formula 1<br><em>2027</em></strong>':`<strong>${p.title}</strong>`}</div><span>${p.category}</span></a>`).join('')}</nav>
    <nav id="saved" aria-label="Bookmarked pages"></nav>
  </dialog>`
}
function fullButton() {
  return `<button id="full" title="Full screen" aria-label="Full screen">${icon('expand')}${icon('collapse')}</button>`
}
function document(title,content,controls,footer,extra='',preloadCover=false,number='') {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#0c0d0e">
  <meta name="description" content="Rosha F1 Journal. An illustrated English guide to the 2027 Formula 1 regulations, race strategy and technology.">
  <title>${title} | Rosha F1 Journal</title>
  <link rel="icon" href="/mark.svg">
  <link rel="preload" href="/fonts/anton-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  ${preloadCover?'<link rel="preload" href="/cover.jpg" as="image">':''}
  <link rel="stylesheet" href="/style.css?v=16">
  <script defer src="/profile.js?v=5"></script>
  <script defer src="/reader.js?v=7"></script>
</head>
<body>
  <div class="cover-backdrop" aria-hidden="true"><div class="photo"></div></div>
  <header>
    <a href="/" class="brand" aria-label="Rosha F1 Journal home"><img src="/mark.svg" alt="">Rosha<span>F1 Journal</span></a>
    <div class="tools">${controls}${title==='Articles'?'<button id="account">Profile</button>':''}</div>
  </header>
  <main tabindex="-1" ${number!==''?`data-number="${number}"`:'class="journal-scroll"'}>${content}${number===''?footer:''}</main>
  ${number!==''?footer:''}
  ${extra}
  <div id="toast" role="status"></div>
  <div id="privacyNotice" role="status">Reading paused<span>Return to the reader to continue.</span></div>
</body></html>`
}
const homeLink = `<a href="/" class="home-link" aria-label="All articles">${icon('grid')}<span>All articles</span></a>`
export function render(n) {
  const p = pages[n-1]
  const controls = `<a href="/" class="home-link header-home" aria-label="All articles" title="All articles">${icon('grid')}<span>All articles</span></a>
    <button data-open="contents" aria-label="Contents">${icon('list')}<span>Contents</span></button>
    <div class="divider"></div>
    <button id="mark" title="Bookmark page" aria-label="Bookmark page">${icon('bookmark')}</button>
    ${fullButton()}`
  const footer = `<footer class="reader-footer">
    <button data-open="pages" aria-label="All pages">${icon('grid')}<span>All pages</span></button>
    <div class="track">
      <input type="range" aria-label="Go to page" min="1" max="${pages.length}" value="${n}">
      <div class="segments">${pages.map((_,i)=>`<i class="${i<n?'read':''}"></i>`).join('')}</div>
      <output hidden></output>
    </div>
    <span class="count"><b>${pad(n)}</b> / ${pages.length}</span>
    <div class="turn">${[-1,1].map(d=>`<button aria-label="${d===1?'Next':'Previous'} page" data-turn="${d}" ${pages[n+d-1]?'':'disabled'}>${icon('arrow')}</button>`).join('')}</div>
    <small class="reader-credit">Updated 24 December 2026 · Artin Zomorodian</small>
  </footer>`
  return document(p.title,n===1?cover():article(p,n),controls,footer,directory(),n===1,n)
}

export function renderLibrary() {
  return document('Articles',`<section class="library">
    <div class="library-heading"><h1>The journal</h1><p>Formula 1 regulations, circuits and race strategy.</p></div>
    <section id="nextRace" hidden></section><a hidden id="favoriteLink"></a>
    <div id="browse" hidden>
      <input type="search" aria-label="Search articles" placeholder="Search articles or circuits">
      <select aria-label="Category"><option>All categories</option><option>Circuit guide</option><option>Regulations</option><option>Race control</option><option>Bookmarked</option><option>Engineering</option></select>
      <span role="status"></span>
    </div><div class="article-grid">
      <a class="article-card regulation-card" href="${url(1)}">
        <div class="card-art"><span>Formula 1<br><em>2027</em></span></div>
        <div class="card-info"><div><small>Regulations · 32 pages</small><h2>Formula 1 2027</h2><p>New rules, race mechanics and the full season explored in detail.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card" href="/articles/f1-car">
        ${carCover}
        <div class="card-info"><div><small>Engineering · Interactive 3D</small><h2>Inside an F1 car</h2><p>Rotate the car and explore how its parts work together, from front wing to diffuser.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card" href="/articles/f1-flags">
        ${flagCover}
        <div class="card-info"><div><small>Race control · 5 min read</small><h2>F1 flags explained</h2><p>Read the flags, follow five real race calls and try eight trackside scenarios.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card bahrain-card" href="/articles/bahrain">
        ${poster('bahrain')}
        <div class="card-info"><div><small>Circuit guide · 7 min read</small><h2>${bahrain.title}</h2><p>Explore all 15 corners, then see how a lap 32 tyre gamble shaped the 2025 podium.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card jeddah-card" href="/articles/saudi-arabian-gp">
        ${poster('jeddah')}
        <div class="card-info"><div><small>Circuit guide · 6 min read</small><h2>${saudi.title}</h2><p>How ten milliseconds decided pole and a fight at Turn 1 changed the race.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card melbourne-card" href="/articles/australian-gp">
        ${poster('melbourne')}
        <div class="card-info"><div><small>Circuit guide · 6 min read</small><h2>${australia.title}</h2><p>How a wider Turn 6 changed the run along the lake, and two laps in the rain decided the race.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card suzuka-card" href="/articles/japanese-gp">
        ${poster('suzuka')}
        <div class="card-info"><div><small>Circuit guide · 5 min read</small><h2>${japan.title}</h2><p>Follow Suzuka’s figure of eight and the 0.012 seconds that put Verstappen on pole.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card shanghai-card" href="/articles/chinese-gp">
        ${poster('shanghai')}
        <div class="card-info"><div><small>Circuit guide · 6 min read</small><h2>${china.title}</h2><p>Three seconds faster on fresh asphalt. What changed for Shanghai’s front tyres?</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card miami-card" href="/articles/miami-gp">
        ${poster('miami')}
        <div class="card-info"><div><small>Circuit guide · 5 min read</small><h2>${miami.title}</h2><p>How George Russell spent longer in the pit lane and still took third place.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card canada-card" href="/articles/canadian-gp">
        ${poster('canada')}
        <div class="card-info"><div><small>Circuit guide · 5 min read</small><h2>${canada.title}</h2><p>Two very different braking challenges between the hairpin and the Wall of Champions.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card monaco-card" href="/articles/monaco-gp">
        ${poster('monaco')}
        <div class="card-info"><div><small>Circuit guide · 5 min read</small><h2>${monaco.title}</h2><p>Why the driver leading with two laps to go still had to give up first place.</p></div>${icon('arrow')}</div>
      </a>
      <a class="article-card portugal-card" href="/articles/portuguese-gp">
        ${poster('portugal')}
        <div class="card-info"><div><small>Circuit guide · 5 min read</small><h2>${portugal.title}</h2><p>Follow Portimão’s blind crests and the fight for pole decided by 0.007 seconds.</p></div>${icon('arrow')}</div>
      </a>
      ${summerArticles.map(([slug,guide,,intro])=>`<a class="article-card ${slug}-card" href="/articles/${slug}-gp">
        ${poster(slug)}
        <div class="card-info"><div><small>Circuit guide · 5 min read</small><h2>${guide.title}</h2><p>${intro}</p></div>${icon('arrow')}</div>
      </a>`).join('')}
    </div>
  </section>`,'',`<footer class="library-footer"><span>Rosha F1 Journal</span><span>Updated 1 January 2027 · Artin Zomorodian</span></footer>`)
}

const summerArticles = [
  ['british',british,'Great Britain · Silverstone','Three pit stops in three laps set up a home win and a first podium at Silverstone.'],
  ['austrian',austrian,'Austria · Spielberg','How Norris lost the lead at Turn 3 and took it back before Turn 4.'],
  ['belgian',belgian,'Belgium · Spa','One extra lap on intermediates meant seven more kilometres on a drying track.'],
  ['hungarian',hungarian,'Hungary · Hungaroring','One stop against two. Just 0.698 seconds separated the McLarens at the flag.'],
  ['italian',italian,'Italy · Monza','How a slow pit stop switched the McLarens and why exit speed matters at Monza.'],
  ['spanish',spanish,'Spain · Madrid','Explore La Monumental and the Virtual Safety Car that changed Madrid’s first race.'],
  ['azerbaijan',azerbaijan,'Azerbaijan · Baku','From the castle walls to the waterfront, follow the 20 turns that shaped a Grand Slam.'],
  ['turkish',turkish,'Turkey · Istanbul Park','Four apexes at Turn 8 and the tyre decision that shaped a damp race.'],
  ['singapore',singapore,'Singapore · Marina Bay','Seven laps of tyre age and a fight for second under the lights.'],
  ['united-states',usa,'United States · Austin','Why the battle for Turn 12 begins at the hairpin on the other side of the circuit.'],
  ['mexico',mexico,'Mexico · Mexico City','How a six-lap tyre advantage turned into a chase for second place.'],
  ['brazil',brazil,'Brazil · Interlagos','From the pit lane to within 0.362 seconds of second place.'],
  ['las-vegas',lasVegas,'USA · Nevada','The long run down the Strip and a 48-lap stint on the way to the podium.'],
  ['qatar',qatar,'Qatar · Lusail','Why lap seven opened a window for two stints of exactly 25 laps.'],
  ['abu-dhabi',abuDhabi,'UAE · Yas Marina','Three different pit strategies and a title settled by two points.']
]
export const summerPages = summerArticles.map(([slug,guide,location])=>['/articles/'+slug+'-gp',()=>renderCircuit(guide,slug,location)])
summerPages.push(['/articles/f1-car',()=>renderCircuit(car,'f1-car','Interactive model')])
summerPages.push(['/articles/f1-flags',()=>renderCircuit(flags,'flags','Trackside guide')])

export const renderBahrain = () => renderCircuit(bahrain,'bahrain','2027 &nbsp;/&nbsp; Sakhir')
export const renderSaudi = () => renderCircuit(saudi,'saudi','Jeddah Corniche Circuit')
export const renderAustralia = () => renderCircuit(australia,'australia','Melbourne · Albert Park')
export const renderJapan = () => renderCircuit(japan,'japan','Japan · Suzuka')
export const renderChina = () => renderCircuit(china,'china','China · Shanghai')
export const renderMiami = () => renderCircuit(miami,'miami','USA · Miami Gardens')
export const renderCanada = () => renderCircuit(canada,'canada','Canada · Montréal')
export const renderMonaco = () => renderCircuit(monaco,'monaco','Monaco · Monte Carlo')
export const renderPortugal = () => renderCircuit(portugal,'portugal','Portugal · Portimão')
function renderCircuit(guide,slug,location) {
  const content = `<article class="night bahrain-article"><div class="sheet">
    <div class="folio"><span>${guide.category}</span><span>${location}</span></div>
    <h1>${guide.title}</h1>
    ${guide.body}
  </div></article>`
  const bookmark = `<button id="articleMark" data-guide="${slug}" aria-label="Bookmark article" title="Bookmark article">${icon('bookmark')}</button>`
  return document(guide.title,content,homeLink+bookmark+fullButton(),`<footer class="article-footer">${homeLink}<span>${guide.ref}</span></footer>`)
}
