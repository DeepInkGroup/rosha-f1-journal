// Schematic coordinates and timing splits follow the FIA 2025 circuit map.
const corners = [
  [440,722,680,673,'Left','The first braking contest','The inside line shortens the approach, but it also tightens the left turn. Watch how much room the driver leaves for the switch back to the right.'],
  [424,735,609,646,'Right','Finish the chicane','A driver who arrives too fast at Turn 1 has to wait here. A clean change of direction lets the rear tyres take power earlier.'],
  [407,698,541,611,'Left','Build speed','Let the car open its steering through the bend. An abrupt correction here costs speed all the way to the next braking point.'],
  [331,615,479,568,'Left','Brake and turn','The road tightens quickly. A late turn can leave the car out of position for the long sweep that follows.'],
  [299,619,421,520,'Right','Settle the rear','Notice how quickly the driver returns to the throttle. Too much power while the car is still rotating pushes the rear out towards the wall.'],
  [276,575,367,467,'Left','Read the next apex','The barrier limits the view. Drivers use a fixed reference on the approach to start turning before the exit comes into sight.'],
  [246,543,321,408,'Left','A short lift','In its 2021 model, Brembo measured only 0.32 seconds on the brakes here. The small speed change helps point the car towards Turn 8.'],
  [220,539,293,339,'Right','Change direction','The front tyres have to respond as the load moves across the car. A slow response forces more steering at the next left.'],
  [193,498,325,268,'Right','Manage the front tyres','Follow the gap to the inside kerb. If the front slides wide, the driver has less road available to line up Turn 10.'],
  [206,463,248,250,'Left','Reverse the load','A quick steering change transfers the load back across the car. Look for a single smooth steering input as the suspension settles.'],
  [188,429,181,287,'Right','Open the exit','The driver can gradually unwind the wheel here. Any remaining steering angle adds resistance as the car accelerates.'],
  [180,397,113,250,'Left','Run to the split','The first timing line lies ahead, 265 metres before Turn 13. A clean exit carries the benefit of the whole opening sequence to that line.'],
  [56,296,40,261,'Left','Ride the banking','About 12 degrees of banking help the tyres hold a long left arc. The car changes direction through nearly half a circle before heading back down the coast.'],
  [134,363,58,368,'Right','Leave the banking','As the road flattens, the driver loses the support of the banking. Watch how the car settles before the next change of direction.'],
  [153,425,55,446,'Left','Prepare for braking','The car flows left on the approach to Turn 16. The straighter the steering when the brakes come on, the more grip is available for slowing down.'],
  [168,458,54,524,'Right','Trim the speed','This is a brief brake application. The aim is to take off just enough speed to make the next left without a second lift.'],
  [156,493,113,576,'Left','Commit to the exit','The gap to the outside wall closes quickly. An early apex can force the driver to back off on the way out.'],
  [195,546,174,622,'Left','Start the fast run','Watch the wheel as the car accelerates. Small corrections here can reveal how stable the rear is as the aerodynamic load builds.'],
  [256,584,236,674,'Right','Carry momentum','A following car can lose front grip in turbulent air. A wider line through this bend may help the driver keep the throttle open.'],
  [301,638,295,724,'Left','Choose the line','The road bends back towards the long approach to Turn 22. Leave space to set up the next right instead of using every centimetre on exit.'],
  [365,669,353,785,'Right','Cross the second split','The second timing line is 120 metres before Turn 22. Time lost through the fast middle section shows up just before the braking zone.'],
  [417,746,394,853,'Left','Brake at speed','The approach is fast enough that even a short brake application matters. The driver needs the front tyres to slow the car and then change direction.'],
  [441,748,443,920,'Right','Complete the switch','A tidy path through the second half of the chicane lets the driver get back to power without riding too much kerb.'],
  [480,782,506,970,'Right','Start the final run','The road begins to open out. Speed carried from here matters because the next major braking point is the final corner.'],
  [499,869,579,1006,'Left','Build the tow','A driver following closely can gain speed in the slipstream. Watch whether the gap shrinks as the cars sweep towards Turn 26.'],
  [599,941,657,1008,'Left','Measure the closing speed','The speed trap sits 200 metres before Turn 27. A high reading can reflect a tow as well as a low-drag setup.'],
  [728,949,743,1009,'Left','Attack or prepare','Brake late to challenge here, or turn a little later for a straighter exit. The second choice can set up a pass at Turn 1.']
]

export const paths = [
  'M595 812 L448 724 Q440 718 436 728 Q424 746 413 720 Q409 693 397 681 L331 615 Q295 630 280 601 Q276 593 276 575 Q272 555 246 543 Q240 540 226 541 Q219 541 197 509 Q189 497 201 480 Q210 465 202 453 Q191 437 186 418 Q183 395 147 355',
  'M147 355 L94 291 C68 259 36 301 73 322 Q134 344 145 386 Q152 429 163 446 Q174 458 159 480 Q144 504 195 546 Q239 564 256 584 Q286 629 301 638 Q312 645 342 655 Q367 664 389 695',
  'M389 695 Q401 710 410 739 Q413 749 437 747 Q448 746 472 769 Q482 779 484 804 Q489 872 517 894 Q590 974 720 960 Q738 954 724 936 Q655 852 595 812'
]

export function jeddahGuide(){
  return lapGuide(corners,paths,[12,21],'Jeddah Corniche Circuit',`
      <path d="M680 885L649 812L530 730L471 737" fill="none" stroke="#bbb" stroke-width="3" stroke-dasharray="7 6"/>
      <g fill="#ccc" font-family="Plex,monospace" font-size="21"><text x="605" y="730">PIT LANE</text><text x="530" y="855">START / FINISH</text></g>
      <path d="M586 825l18 -26" stroke="white" stroke-width="13"/>
      <path d="M555 781l-11 0 4 11M117 331l5 11-11 1M550 930l12-2-3-11" fill="none" stroke="#111" stroke-width="4"/>`)
}

import { placeLabels } from './labels.mjs'
export function lapGuide(corners,paths,splits,name,details,transform=''){
  const avoid=name==='Jeddah Corniche Circuit'?[[565,670,765,772],[490,795,755,898]]:
    name==='Albert Park Circuit'?[[110,810,370,911],[320,700,503,801]]:[]
  corners=placeLabels(corners,paths,transform,undefined,avoid)
  const buttons = [], notes = [], pins = [], dots = []
  corners.forEach(([x,y,lx,ly,side,title,body],i)=>{
    const n=i+1, sector=n<=splits[0]?1:n<=splits[1]?2:3
    buttons.push(`<button class="apex" type="button" aria-label="Turn ${n}" aria-pressed="${!i}" style="left:${lx/8}%;top:${(ly-200)/8.8}%">${n}</button>`)
    pins.push(`<path class="leader" d="M${x} ${y}L${lx} ${ly}" stroke="#858992" stroke-width="2" ${i?'hidden':''}/>`)
    dots.push(`<circle class="apex-dot" cx="${x}" cy="${y}" r="10" ${i?'hidden':''}/>`)
    notes.push(`<section class="corner-note" ${i?'hidden':''}><div class="corner-meta" style="color:var(--s${sector})">Sector ${sector} &nbsp;/&nbsp; ${side}</div><h3>Turn ${String(n).padStart(2,'0')}</h3><strong>${title}</strong><p>${body}</p></section>`)
  })
  return `<section class="lap-guide jeddah-guide" aria-label="Interactive ${name}">
    <div class="lap-plan"><div class="lap-key">${paths.map((_,i)=>`<span style="--swatch:var(--s${i+1})">Sector ${i+1}</span>`).join('')}</div>
    <div class="lap-map" role="group" aria-label="Select a turn"><svg viewBox="0 200 800 880" aria-hidden="true">
      ${pins.join('')}
      <g transform="${transform}">
      ${paths.map((d,i)=>`<path d="${d}" stroke="var(--s${i+1})" stroke-width="13" vector-effect="non-scaling-stroke" style="stroke-width:1.55cqw" stroke-linejoin="round" fill="none"/>`).join('')}
      ${details}
      </g>
      ${dots.join('')}
    </svg>${buttons.join('')}</div></div>
    <div class="corner-panel"><div aria-live="polite" aria-atomic="true">${notes.join('')}</div><div class="corner-controls"><button type="button" aria-label="Previous turn">←</button><span>Select a turn</span><button type="button" aria-label="Next turn">→</button></div></div>
  </section>`
}
