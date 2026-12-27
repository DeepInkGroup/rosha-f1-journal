// Schematic based on the bh-2002 centreline from Tomislav Bacinger's f1-circuits.
// See public/circuit-license.txt. The lap runs clockwise, with north to the left.
export const sectors = [
  'M357 473 L56 463 Q43 462 54 447 L79 423 Q85 416 81 409 L67 366 Q65 356 67 346 L121 66 Q126 40 150 54 Q158 58 170 77 Q195 111 230 144',
  'M230 144 Q236 150 267 162 Q285 171 282 189 L277 220 Q274 241 290 252 L369 314 C383 326 376 341 350 336 L205 313 Q182 308 169 320 L146 345 Q141 354 151 355 Q216 365 265 366 L513 377 Q540 378 540 352 Q542 298 496 279 L461 266 C421 250 407 209 428 167 L450 123 Q453 117 460 111',
  'M460 111 Q487 83 509 120 L695 451 Q704 466 694 471 L663 486 Q659 488 627 487 L498 483 L357 473'
]

// The first coordinate pair marks the bend, the second places its number off the racing line.
import { placeLabels } from './labels.mjs'
const turns = placeLabels([
  [51,455,46,512,'Right','Heavy braking','The 1,090 m pit straight ends at a tight right-hander. A late move down the inside can win the apex but leave the other car better placed for Turn 2.'],
  [82,416,141,415,'Left','Switchback','Watch how quickly the driver changes direction. A wide exit from Turn 1 leaves less room to open up this left and get back on the throttle.'],
  [66,355,20,332,'Right','Building speed','This gentle kink takes the car onto the climb towards Turn 4. A small slide here costs speed all the way up the straight.'],
  [135,50,89,20,'Right','Uphill braking','The track widens at the end of the climb. A driver defending the inside has to turn more sharply and may lose momentum on exit.'],
  [230,144,247,86,'Left','Into the esses','The first timing split comes at this left kink. The driver needs to move the car across the track quickly for the tighter right that follows.'],
  [282,181,330,134,'Right','Changing direction','The right-hander in the middle of the sequence dictates the line through Turn 7. Too much speed pushes the car wide and pinches the next entry.'],
  [283,244,228,240,'Left','Unwinding the wheel','A clean change of direction lets the driver straighten the car before the hard braking zone at Turn 8.'],
  [376,329,433,319,'Right','Hairpin exit','The slow hairpin puts the rear tyres to work. Watch for a steering correction as the driver feeds in power and heads downhill.'],
  [181,313,147,266,'Left','Braking on a bend','The car is already turning left when braking begins for Turn 10. Weight shifts to the right, leaving less load on the left-front tyre.'],
  [145,349,209,401,'Left','Downhill braking','The road falls away through this tight left. A puff of smoke from the inside front often signals a lock-up. Missing the apex delays acceleration onto the back straight.'],
  [538,361,593,375,'Left','Uphill sweep','The back straight leads into a climbing left. Watch the car rotate at the apex and then use the full width of the exit as speed builds.'],
  [419,205,362,225,'Right','High-speed balance','This sweeping right loads the outside tyres. A lift or an extra steering input here can reveal a loss of confidence as the tyres wear.'],
  [485,98,493,40,'Right','Exit speed','The final sector begins just before this right-hander. Getting the car straight early pays off on the long run to the last braking zone.'],
  [697,462,740,420,'Right','Final braking zone','Drivers arrive after a long straight. Braking too late can carry the car past the ideal turning point and compromise both corners of the final pair.'],
  [655,487,631,534,'Right','Onto the straight','The last bend blends into the pit straight. Compare the gap here with the gap at Turn 1 to see how much a clean exit can be worth.']
],sectors,'',[-14,-14,790,590],[[263,370,451,459],[224,470,490,558]])

export function circuitOutline() {
  return `<svg aria-hidden="true" viewBox="-14 -14 790 590" class="sakhir-outline">
    <g fill="none" stroke-width="12" stroke-linejoin="round">
      ${sectors.map((path,i)=>`<path d="${path}" stroke="var(--s${i+1})"/>`).join('')}
    </g>
  </svg>`
}

export function circuitGuide() {
  const markers = turns.map(([x,y,labelX,labelY],i)=>`
    <button class="apex" type="button" aria-label="Turn ${i+1}" aria-pressed="${i===0}"
      style="left:${(labelX+14)/790*100}%;top:${(labelY+14)/590*100}%">${i+1}</button>`)
  const leaders = turns.map(([x,y,labelX,labelY])=>
    `<path d="M${x} ${y} L${labelX} ${labelY}"/>`)
  const notes = turns.map(([,,,,direction,heading,description],i)=>{
    const sector = i<4 ? 1 : i<12 ? 2 : 3
    return `<section class="corner-note" ${i?'hidden':''}>
      <div class="corner-meta" style="color:var(--s${sector})">Sector ${sector} &nbsp;/&nbsp; ${direction}</div>
      <h3>Turn ${String(i+1).padStart(2,'0')}</h3>
      <strong>${heading}</strong>
      <p>${description}</p>
    </section>`
  })
  return `<section class="lap-guide" aria-label="Interactive Bahrain Grand Prix circuit">
    <div class="lap-plan">
      <div class="lap-key">${sectors.map((_,i)=>`<span style="--swatch:var(--s${i+1})">Sector ${i+1}</span>`).join('')}</div>
      <div class="lap-map" role="group" aria-label="Select a turn">
        ${circuitOutline()}
        <svg aria-hidden="true" viewBox="-14 -14 790 590">
          <defs>
            <path id="heading-arrow" d="M-7 -7 L2 0 -7 7" stroke="#101214" stroke-width="4" fill="none"/>
            <pattern id="checks" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill="white"/>
              <path d="M0 0h6v6H0zM6 6h6v6H6z" fill="#111"/>
            </pattern>
          </defs>
          <g fill="none" stroke="#92969e" stroke-width="1.5">${leaders.join('')}</g>
          <path d="M595 486 L550 444 L200 430 Q148 426 82 416" stroke="#a1a6ac" stroke-width="3" stroke-dasharray="7 6" fill="none"/>
          <g text-anchor="middle" font-family="Plex,monospace" font-size="21" fill="#bec1c6">
            <text x="356" y="424">PIT LANE</text>
            <text x="357" y="521">START / FINISH</text>
          </g>
          <rect x="348" y="454" width="18" height="38" fill="url(#checks)"/>
          <use href="#heading-arrow" transform="translate(215 468) rotate(182)"/>
          <use href="#heading-arrow" transform="translate(94 205) rotate(-79)"/>
          <use href="#heading-arrow" transform="translate(331 284) rotate(38)"/>
          <use href="#heading-arrow" transform="translate(417 374) rotate(2)"/>
          <use href="#heading-arrow" transform="translate(608 296) rotate(61)"/>
          ${turns.map(([x,y],i)=>`<circle class="apex-dot" cx="${x}" cy="${y}" r="10" ${i?'hidden':''}/>`).join('')}
        </svg>
        ${markers.join('')}
      </div>
    </div>
    <div class="corner-panel">
      <div aria-live="polite" aria-atomic="true">${notes.join('')}</div>
      <div class="corner-controls">
        <button type="button" aria-label="Previous turn">←</button>
        <span>Select a turn</span>
        <button type="button" aria-label="Next turn">→</button>
      </div>
    </div>
  </section>`
}
