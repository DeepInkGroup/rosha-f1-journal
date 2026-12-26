import { lapGuide } from './jeddah.mjs'

// Schematic geometry from the FIA event maps linked in each article.
export const monacoPaths = [
  'M87 590 Q82 552 99 476 Q100 464 111 462 L267 434 Q300 422 315 413 L365 405 Q422 395 404 344 C395 320 367 321 382 292 L426 230',
  'M426 230 L449 201 Q467 190 470 218 Q470 228 489 257 C499 267 506 253 492 243 L481 226 Q475 217 485 213 L509 202 Q533 195 530 211 L525 281 Q507 369 461 392 Q365 440 296 448 Q288 449 291 458 Q292 470 271 461 Q265 456 253 461 L141 475 Q122 477 115 522',
  'M115 522 Q109 566 120 570 L128 574 Q134 576 143 652 Q144 660 134 661 Q122 662 141 704 Q150 727 180 741 Q208 759 176 764 L148 768 Q140 768 140 757 Q140 747 129 730 Q95 681 87 590'
]
export const portugalPaths = [
  'M290 540 L205 260 Q201 252 209 246 L253 213 Q260 208 269 211 L319 222 Q339 228 322 240 L296 254 Q277 264 282 285 L317 408',
  'M317 408 L346 502 Q352 521 361 504 L369 426 Q371 408 362 391 L332 335 Q323 319 334 306 L359 278 Q377 263 382 287 L400 409 Q403 431 421 441 L484 473 Q496 479 502 502 Q510 520 491 523 L468 530',
  'M468 530 L431 541 Q408 548 405 576 L398 627 Q399 654 420 638 L462 591 C484 569 510 614 490 639 L444 694 C414 729 342 717 328 674 L290 540'
]

const harbour = [
  [102,467,51,403,'Right','Sainte Dévote','The road climbs sharply after the first right. An early apex can leave the car fighting the outside wall instead of accelerating up the hill.'],
  [310,415,282,342,'Left','Beau Rivage','The road bends left as it rises. A car that lost traction at Sainte Dévote can spend the whole climb losing time.'],
  [407,366,344,365,'Left','Massenet','The long left wraps around the casino gardens. Keep room on the exit for the immediate change of direction.'],
  [378,305,315,281,'Right','Casino Square','The road drops away beyond the square. Watch the driver position the car for the downhill braking zone before Mirabeau.'],
  [457,198,405,160,'Right','Mirabeau Haute','The downhill approach loads the front tyres. A locked inside wheel can send the car straight towards the escape road.'],
  [496,258,448,302,'Left','Grand Hotel hairpin','The car needs an unusually large steering angle here. Watch the driver move one hand around the wheel to complete the turn.'],
  [481,219,486,164,'Right','Mirabeau Bas','The steering has to come back from almost full left lock to a sharp right. The rear tyres need time to settle.'],
  [529,205,590,200,'Right','Portier','A clean exit pays all the way through the tunnel. Too much throttle too soon pushes the car towards the outside barrier.'],
  [469,387,541,367,'Right','The tunnel','The road sweeps right under the hotel. The driver must pick out braking references as the car returns to daylight.'],
  [292,451,349,499,'Left','Nouvelle Chicane entry','This is one of the few places to challenge under braking. An inside move still needs enough space to clear the next kerb.'],
  [269,460,250,534,'Right','Nouvelle Chicane exit','A heavy kerb strike can leave the rear tyres bouncing. Watch how quickly the driver gets back to full power.'],
  [136,478,183,410,'Left','Tabac','The left arrives quickly. A precise turn-in gives the driver room to run out towards the harbour wall.'],
  [115,566,47,518,'Left','Swimming Pool entry','A quick left starts the first pair of bends. Using too much kerb unsettles the car before it changes direction.'],
  [130,576,195,571,'Right','Swimming Pool exit','The steering reverses almost immediately. Watch the outside front tyre pass close to the barrier.'],
  [143,655,222,645,'Right','Second swimming pool chicane','The second pair is much slower. Brake with the car straight before committing to the inside kerb.'],
  [130,665,54,672,'Left','Land the car','The car can leave the ground over the kerb. It has to land straight enough to accelerate towards Rascasse.'],
  [151,721,239,700,'Left','Set up La Rascasse','This small bend follows the Swimming Pool. The driver has to get the car straight enough to brake for the tight right ahead.'],
  [192,754,232,802,'Right','La Rascasse','A long, tight right brings the car back towards the pits. An early turn forces a second steering correction on exit.'],
  [139,754,92,785,'Right','Antony Noghès','The final change of direction opens onto the straight. Wheelspin costs speed all the way to Sainte Dévote.']
]
const algarve = [
  [205,251,147,196,'Right','Downhill braking','The road falls away at the end of the main straight. A driver who brakes a fraction too late can run out of road on the exit.'],
  [263,210,253,151,'Right','Keep the car settled','This quick bend links two very different braking zones. Watch the driver straighten the wheel before the slow right.'],
  [328,230,371,177,'Right','Lagos','The tight right asks the front tyres to turn while the car is still shedding speed. Patience here opens the next left.'],
  [282,278,257,337,'Left','Climb over the crest','The exit disappears over the rise. The earlier the driver can accelerate, the better the run to the hairpin.'],
  [353,511,337,586,'Left','Torre Vip','The long approach makes this a passing opportunity. A rival who turns later can cut back underneath on exit.'],
  [368,411,432,374,'Left','Return uphill','The road bends as the car climbs away from the hairpin. Watch for wheelspin as the steering unwinds.'],
  [329,318,334,378,'Right','Set up the double right','Speed through the first right matters less if it leaves the car on the wrong line for the tighter second part.'],
  [372,273,435,247,'Right','Blind exit','The road rises towards the exit. A sudden throttle input as the car goes light can start a slide.'],
  [405,423,487,407,'Left','Use the compression','Grip builds as the car compresses into the dip. The driver can carry speed here but must prepare for the climb that follows.'],
  [489,476,555,450,'Right','Turn before the summit','The crest obscures the next apex. Look for the first steering input before the whole corner comes into view.'],
  [503,512,555,554,'Right','Hold the second apex','Stay patient through the tightening right. Running wide makes the change of direction into Turn 12 harder.'],
  [406,563,451,501,'Left','Follow the descent','The car heads downhill towards a much slower left. The driver needs a stable platform to start braking.'],
  [405,641,360,699,'Left','Rotate the car','The corner turns back on itself. A late apex helps the driver get power down before the next climb.'],
  [479,586,543,646,'Right','Prepare for Galp','Leave some track on the outside. The next right leads onto the longest acceleration of the lap.'],
  [397,716,425,777,'Right','Galp','This long right drops towards the pit straight. A small lift at the exit costs speed long after the steering is straight.']
]
function map(turns,paths,splits,name,mark){
  const points=turns.map(([x,y,a,b,...row])=>[x*1.24+22,y*1.24+45,a*1.24+22,b*1.24+45,...row])
  return lapGuide(points,paths,splits,name,mark,'translate(22 45) scale(1.24)')
}
export const monacoGuide=()=>map(harbour,monacoPaths,[4,12],'Circuit de Monaco',`
  <path d="M74 590h26" stroke="white" stroke-width="8"/>
  <path d="M81 549l5-7 5 7M353 434l-7 7 9 3" fill="none" stroke="#111" stroke-width="3"/>`)
export const portugalGuide=()=>map(algarve,portugalPaths,[4,11],'Algarve International Circuit',`
  <path d="M278 544l24-8" stroke="white" stroke-width="8"/>
  <path d="M264 478l3-8 7 5M300 368l7 5 3-8" fill="none" stroke="#111" stroke-width="3"/>`)
