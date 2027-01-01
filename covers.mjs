import { sectors } from './sakhir.mjs'
import { paths } from './jeddah.mjs'
import { melbournePaths } from './melbourne.mjs'
import { suzuka, shanghai } from './asia.mjs'
import { miamiPaths, canadaPaths } from './americas.mjs'
import { monacoPaths, portugalPaths } from './europe.mjs'
import { silverstone, spielberg, spa, hungaroring } from './summer.mjs'
import { monza,madrid } from './september.mjs'

import {baku} from './baku.mjs'
import {istanbul,marina} from './october.mjs'
import {austin,mexicoCity} from './north-america.mjs'
import {interlagos,vegas,lusail,yas} from './final-rounds.mjs'
const covers = {
  brazil:['21','Brazil','Interlagos','4.309',15,'#fae26b','#126b4f',interlagos,'translate(475 158) scale(.34) translate(-400 -640)'],
  'las-vegas':['22','Las Vegas','Nevada','6.201',17,'#ff93cb','#762a81',vegas,'translate(475 158) rotate(12) scale(.33) translate(-400 -640)'],
  qatar:['23','Qatar','Lusail','5.419',16,'#ffb0ca','#8d214b',lusail,'translate(475 158) scale(.34) translate(-400 -640)'],
  'abu-dhabi':['24','Abu Dhabi','Yas Marina','5.281',16,'#6be8f5','#18578a',yas,'translate(475 158) rotate(16) scale(.34) translate(-400 -640)'],
  'united-states':['19','Austin','United States','5.513',20,'#82b9ff','#284c8b',austin,'translate(475 158) scale(.4) translate(-400 -640)'],
  mexico:['20','Mexico','Mexico City','4.304',17,'#5eebaf','#14614b',mexicoCity,'translate(475 158) scale(.4) translate(-400 -640)'],
  turkish:['17','Istanbul','Turkey','5.338',14,'#ff8368','#9c2538',istanbul,'translate(475 158) scale(.4) translate(-400 -640)'],
  singapore:['18','Singapore','Marina Bay','4.927',19,'#d7adff','#572d9c',marina,'translate(475 158) scale(.4) translate(-400 -640)'],
  azerbaijan:['16','Baku','Azerbaijan','6.003',20,'#69dfed','#115c86',baku,'translate(475 157) rotate(-35) scale(.31) translate(-370 -648)'],
  italian:['14','Monza','Italy','5.793',11,'#ff735b','#98231d',monza,'translate(470 160) rotate(18) scale(.51) translate(-300 -475)'],
  spanish:['15','Madrid','Spain','5.414',22,'#ffc650','#a34020',madrid,'translate(480 160) rotate(-7) scale(.45) translate(-300 -449)'],
  british:['10','British GP','Silverstone','5.891',18,'#aab7ff','#39488a',silverstone,'translate(480 159) rotate(18) scale(.72) translate(-240 -332)'],
  austrian:['11','Austria','Spielberg','4.326',10,'#ff9988','#8b3942',spielberg,'translate(480 159) rotate(-9) scale(.68) translate(-240 -282)'],
  belgian:['12','Belgium','Spa-Francorchamps','7.004',19,'#f5ce78','#785424',spa,'translate(478 158) rotate(-16) scale(.51) translate(-274 -382)'],
  hungarian:['13','Hungary','Hungaroring','4.381',14,'#78e6ca','#206459',hungaroring,'translate(480 157) rotate(-8) scale(.58) translate(-257 -355)'],
  monaco:['08','Monaco','Monte Carlo','3.337',19,'#dbb6ff','#55387b',monacoPaths,'translate(470 160) rotate(10) scale(.49) translate(-310 -480)'],
  portugal:['09','Portimão','Portugal','4.653',15,'#c3e889','#395d32',portugalPaths,'translate(474 160) rotate(-19) scale(.48) translate(-355 -460)'],
  miami:['06','Miami','Miami Gardens','5.412',19,'#56e3fa','#156289',miamiPaths,'translate(466 155) rotate(8) scale(.53) translate(-277 -451)'],
  canada:['07','Montréal','Canada','4.361',14,'#ff746f','#90222a',canadaPaths,'translate(470 157) rotate(-35) scale(.54) translate(-307 -400)'],
  suzuka:['04','Suzuka','Japan','5.807',18,'#ffacc4','#8e2846',suzuka,'translate(470 159) rotate(-13) scale(.71) translate(-292 -418)'],
  shanghai:['05','Shanghai','China','5.451',16,'#ffcd68','#865018',shanghai,'translate(473 159) rotate(-9) scale(.50) translate(-292 -422)'],
  bahrain:['01','Bahrain','Sakhir','5.412',15,'#ff8053','#893323',sectors,'translate(469 157) rotate(-12) scale(.37) translate(-375 -267)'],
  jeddah:['02','Jeddah','Corniche','6.175',27,'#55e4bf','#11665f',paths,'translate(467 158) rotate(-6) scale(.33) translate(-390 -620)'],
  melbourne:['03','Melbourne','Albert Park','5.278',14,'#87c6ff','#214c93',melbournePaths,'translate(478 158) rotate(-8) scale(.296) translate(-410 -615)']
}

export function poster(id){
  const [round,city,venue,km,turns,ink,shade,track,transform]=covers[id]
  return `<svg class="circuit-poster" viewBox="0 0 640 320" role="img" aria-label="${city}, ${venue}, ${km} kilometres, ${turns} turns">
    <defs>
      <radialGradient id="sky-${id}" cx="77%" cy="47%" r="74%"><stop stop-color="${shade}"/><stop offset="1" stop-color="#101217"/></radialGradient>
      <pattern id="grid-${id}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#ffffff38"/></pattern>
      <path id="line-${id}" d="${track.join(' ')}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    </defs>
    <rect width="640" height="320" fill="url(#sky-${id})"/>
    <rect width="640" height="320" fill="url(#grid-${id})"/>
    <g transform="${transform}">
      ${Array.from({length:13},(_,i)=>`<use href="#line-${id}" transform="translate(${i*9} ${i*14})" stroke="${ink}" stroke-opacity="${.32-i*.022}" stroke-width="3"/>`).join('')}
      <use href="#line-${id}" stroke="#0a1119" stroke-width="32"/>
      <use href="#line-${id}" stroke="#fff9ee" stroke-width="15"/>
    </g>
    <g font-family="Plex, monospace" font-size="17" letter-spacing="2" fill="${ink}">
      <path d="M30 30h39l-6 15H24z" fill="${ink}"/>
      <text x="82" y="44">2027 / RD ${round}</text>
      <text x="28" y="207">${venue.toUpperCase()}</text>
      <text x="28" y="291" fill="#fff">${km} KM<tspan fill="${ink}">  /  </tspan>${turns} TURNS</text>
    </g>
    <text x="25" y="173" font-family="Anton,Impact,sans-serif" font-size="${city.length>7?59:78}" fill="#fff9ee">${city.toUpperCase()}</text>
    <path d="M28 257H290" stroke="${ink}" stroke-opacity=".6"/>
  </svg>`
}
