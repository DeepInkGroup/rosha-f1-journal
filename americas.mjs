import { lapGuide } from './jeddah.mjs'

// Schematic geometry and sector boundaries from the FIA 2025 event maps.
export const miamiPaths = [
  'M200 421 H339 Q350 421 346 433 L341 452 Q338 464 349 474 C368 494 342 545 292 547 L194 550 Q176 551 168 576 Q161 604 133 598 Q103 588 87 610 Q64 639 89 660 Q96 666 106 655 L134 639',
  'M134 639 Q163 631 182 618 L248 575 Q261 565 282 562 Q367 550 406 500 Q487 399 502 357 Q506 347 495 347 H480 C458 347 455 322 476 313 Q493 307 491 295 L491 276 Q491 268 484 272 Q477 276 475 266 L471 246 Q470 236 460 242 L438 254',
  'M438 254 L57 476 Q43 490 65 490 H96 Q105 490 111 479 Q138 422 184 421 H200'
]
export const canadaPaths = [
  'M373 549 Q378 571 372 602 Q370 610 380 613 C397 618 385 638 347 615 L315 593 Q307 589 312 579 Q315 575 306 566 L277 540 Q271 534 271 519',
  'M271 519 L271 485 Q271 476 261 477 C238 481 235 459 233 413 Q230 371 246 324 Q248 317 256 318 Q265 319 267 308 Q281 251 280 218',
  'M280 218 Q280 204 273 177 C270 166 280 164 281 177 Q282 194 288 202 Q315 251 326 307 L355 440 Q357 446 352 447 Q348 448 350 454 L373 549'
]

const miami = [
  [346,424,395,409,'Right','Brake beside the stadium','The pit straight ends in a tight right. Leave a little room on exit to place the car for the quick change of direction.'],
  [341,458,284,461,'Left','Unwind the steering','A wide exit from Turn 1 makes this left tighter. Watch how soon the driver can feed in throttle without sliding the rear.'],
  [355,490,405,471,'Right','Build momentum','The road opens into a fast right. A correction here carries a penalty into the flowing section ahead.'],
  [173,561,195,498,'Left','Enter the fast sequence','A short steering input sets up the next two bends. Using the full exit width too early leaves little space for Turn 5.'],
  [148,598,163,687,'Right','Reverse the load','The outside tyres switch sides. A car that bounces on the kerb takes longer to settle for the next left.'],
  [103,597,100,540,'Left','Pick the entry','Start slowing for the long left while the car is still changing direction. An abrupt brake application can unsettle the rear.'],
  [76,637,34,595,'Left','Hold the arc','The corner keeps turning. Watch for the moment the driver releases the brake and the front tyres begin to run wide.'],
  [98,661,74,719,'Left','Launch onto the straight','A late apex lets the driver straighten the wheel sooner. This exit matters all the way to the braking zone at Turn 11.'],
  [264,567,264,637,'Right','Follow the kink','The road bends gently at speed. A chasing driver can stay in the tow without making a large steering input.'],
  [366,536,372,600,'Left','Set up the stop','The fast left feeds a long approach. Watch the car move right to open up the tight left at Turn 11.'],
  [501,349,545,370,'Left','Make the pass stick','A driver who attacks on the inside can run deep here. The other car can switch sides and challenge again through Turn 12.'],
  [463,329,399,331,'Right','Keep it compact','The radius is tight. Leave space at the exit to keep a clean line into the rising section beneath the flyovers.'],
  [489,304,538,295,'Left','Begin the climb','As the road rises, the next kerbs are hard to see. Drivers rely on a familiar reference to judge the turn-in point.'],
  [490,272,531,213,'Left','Mount the first kerb','The car climbs into a narrow chicane. Taking too much kerb can lift a wheel just before the crest.'],
  [476,270,448,182,'Right','Cross the crest','The car gets light as the ground drops away. A smooth steering change keeps it settled before the last slow left.'],
  [468,241,383,225,'Left','Make the long exit count','This corner opens onto the longest run of the lap. A small delay getting to full power gives a following car time to close.'],
  [51,484,35,418,'Left','The biggest stop','A slipstream raises the approach speed. Watch for an earlier brake application when two cars arrive together.'],
  [102,489,168,463,'Left','Finish the hairpin','A late turn at 17 gives a straighter exit here. The driver who brakes last can still lose the position on acceleration.'],
  [154,427,205,356,'Right','Return to the pits','The final sweep puts the car onto the start straight. Watch the steering open as the driver aims past the pit wall.']
]

const canada = [
  [372,605,433,577,'Left','Brake into the bend','The road curves under braking. A front lock-up here leaves the car poorly placed for the long right immediately after it.'],
  [383,625,399,666,'Right','Wait for traction','The right tightens before the exit. A patient throttle application can prevent wheelspin and protect the rear tyres.'],
  [310,586,282,643,'Right','Cut the first kerb','Turn in early enough to clear the inside kerb. A big bounce leaves little time to settle the car before the left.'],
  [311,573,242,587,'Left','Mind the exit wall','The wall closes in as the car straightens. Watch how the driver trades a little entry speed for a cleaner exit.'],
  [274,536,193,538,'Right','Thread the trees','The fast bend gives the driver a short window to line up the car before the next braking zone.'],
  [269,478,323,499,'Left','Brake for the second complex','A late inside move is possible. Carry too much speed and the other car can take the better line through Turn 7.'],
  [240,470,174,457,'Right','Use the straight','This right leads onto a long acceleration zone. The car needs to absorb the kerb and put power down at the same time.'],
  [249,319,173,307,'Right','Attack the chicane','The first kerb shortens the route but can pitch the car sideways. Leave enough room to change direction.'],
  [263,315,212,372,'Left','Stay clear of the wall','The closer the driver runs to the outside wall, the more steering they can unwind on the run to the hairpin.'],
  [275,169,223,145,'Right','Rotate the car','The inside line can win the braking contest. A wider entry and later apex can win the long acceleration that follows.'],
  [287,201,349,171,'Left','Straighten the exit','The first kink rewards a clean hairpin exit. Look for a driver pulling out of the tow to cool the car or prepare an attack.'],
  [317,278,385,261,'Right','Build closing speed','The road sweeps right as the cars accelerate. The gap at the speed trap helps show how effective the tow has been.'],
  [355,444,425,406,'Right','Brake for the final chicane','A small error in the braking point can force the driver to miss the second kerb. The car needs to change direction immediately.'],
  [350,451,424,486,'Left','The Wall of Champions','The outside wall sits close to the exit. Using the last few centimetres of track opens the steering onto the pit straight.']
]

function map(turns,paths,splits,name,x,y,k,marks){
  const points=turns.map(([a,b,c,d,...rest])=>[a*k+x,b*k+y,c*k+x,d*k+y,...rest])
  return lapGuide(points,paths,splits,name,marks,`translate(${x} ${y}) scale(${k})`)
}
export const miamiGuide=()=>map(miami,miamiPaths,[8,16],'Miami International Autodrome',12,16,1.37,`
  <path d="M200 407v28" stroke="white" stroke-width="8"/>
  <path d="M241 416l7 5-7 5M288 336l-9-1 3-8" stroke="#111" stroke-width="3" fill="none"/>`)
export const canadaGuide=()=>map(canada,canadaPaths,[5,9],'Circuit Gilles Villeneuve',-55,37,1.49,`
  <path d="M360 552l26-6" stroke="white" stroke-width="8"/>
  <path d="M228 400l5-7 5 7M337 361l7 6 3-8" stroke="#111" stroke-width="3" fill="none"/>`)
