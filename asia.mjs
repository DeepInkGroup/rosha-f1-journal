import { lapGuide } from './jeddah.mjs'

// Drawn from the 2025 FIA maps linked in the articles.
export const suzuka = [
  'M408 395 L485 490 Q494 500 485 517 Q476 535 465 516 L448 493 Q445 487 430 486 Q419 485 416 467 Q413 450 396 450 Q368 451 377 427 Q389 401 363 394 Q331 379 305 412',
  'M305 412 L292 428 L262 431 Q256 431 255 425 L247 371 Q246 363 255 343 Q257 333 248 340 L229 368 Q215 387 171 372 Q147 366 138 342 L128 319 Q125 310 105 316 Q81 324 110 346 Q143 372 201 395',
  'M201 395 L253 413 Q277 420 300 397 L330 371 Q334 367 340 373 Q344 377 351 370 Q373 354 395 380 L408 395'
]
export const shanghai = [
  'M332 548 L146 589 C83 604 83 517 125 530 C146 535 119 568 139 570 Q154 575 160 550 Q166 535 151 521 L86 446 Q79 439 71 410',
  'M71 410 L54 355 Q50 335 71 348 Q92 363 112 405 L137 447 C157 473 204 472 220 438 L236 406 C251 383 285 386 295 412 L306 435 Q313 450 326 435 L342 416 Q347 410 338 398 L281 302',
  'M281 302 L253 254 Q247 243 235 260 Q221 276 208 256 C185 207 251 177 281 226 L536 629 Q540 643 504 619 L447 532 Q443 524 432 526 L332 548'
]

const japanTurns = [
  [490,502,515,456,'Right','Brake with steering lock','The car is already turning when the driver slows for the tighter second part. Watch the front tyres as the load builds.'],
  [478,523,472,577,'Right','Finish the long right','A patient exit leaves the car on the right side of the road for the first left of the Esses.'],
  [443,489,412,539,'Left','Start the Esses','A small gain at this apex can cost more at the next three. Follow the line across the road into Turn 4.'],
  [418,478,356,507,'Right','Catch the weight transfer','The loaded tyres switch sides. A second steering correction here can spoil the approach to the next left.'],
  [402,451,306,469,'Left','Hold the rhythm','Look for a short, smooth steering movement. Too much speed pushes the nose wide and delays the next turn.'],
  [375,435,337,427,'Right','Prepare for Dunlop','A controlled exit gives the driver room to accelerate uphill through the long left.'],
  [368,396,395,324,'Left','Climb through Dunlop','The corner keeps tightening the load on the right tyres. A lift near the exit shows up just before the first split.'],
  [292,428,270,500,'Right','Degner One','The first right is fast. Too much inside kerb can leave the car unsettled for the short braking zone that follows.'],
  [256,430,210,469,'Right','Degner Two','This right is much slower. Look for the car to straighten before it passes beneath the bridge.'],
  [247,366,302,325,'Right','Approach the hairpin','A gentle kink comes just before heavy braking. The driver needs the car settled to avoid locking an unloaded front tyre.'],
  [252,338,242,277,'Left','The hairpin','The tight radius rewards a late turn. Getting the steering straight early helps the rear tyres deliver power.'],
  [181,375,150,428,'Right','Build speed to Spoon','The long right loads the left tyres. A following driver must judge how much front grip remains in turbulent air.'],
  [125,315,144,256,'Left','Enter Spoon','The first apex opens briefly. Leave some room on the right so the car can turn again for the second apex.'],
  [95,328,62,377,'Left','Exit Spoon','This exit sets the speed along the back straight. An early throttle lift can cost time all the way across the bridge.'],
  [269,414,88,460,'Left','130R','The fast left comes after the crossover. Watch the steering settle before the driver brakes for the chicane.'],
  [333,369,320,262,'Right','Brake for the chicane','The largest speed change of the lap comes here. A late move must leave enough road to make the left.'],
  [345,374,371,253,'Left','Clear the second kerb','Using too much kerb can lift a driven wheel just as the driver asks for power.'],
  [381,368,431,268,'Right','Run downhill','The road sweeps towards the start line. Follow the gap between two cars from here to the braking point at Turn 1.']
]
const chinaTurns = [
  [105,581,56,618,'Right','Enter the spiral','The first right tightens for much longer than it appears to. Speed comes off progressively as the steering angle increases.'],
  [120,529,63,508,'Right','Find the tightest point','Stay patient with the throttle. A wide line late in this turn leaves little space for the switch to the left.'],
  [140,570,166,638,'Left','Reverse direction','The front tyres change roles quickly. A driver who kept the car tight at Turn 2 can open this corner earlier.'],
  [160,538,218,510,'Left','Unwind the steering','This is the exit that matters for the run towards the first timing split. Watch how soon the driver can use full power.'],
  [84,443,41,441,'Right','Line up the approach','The road bends gently right. Finish the steering input before braking for the hairpin.'],
  [56,346,45,282,'Right','Attack the hairpin','The inside is inviting under braking. A rival can cut back if the attacking driver runs deep on exit.'],
  [178,465,149,395,'Left','Sustain the load','The long left pushes the car onto its right tyres. A small lift can help the front hold the line.'],
  [265,391,243,336,'Right','Change sides','The fast right puts the load back on the left tyres. Watch how quickly the car settles as the driver turns in.'],
  [316,442,307,501,'Left','Slow the sequence','Braking while changing direction can unload the inside front. A lock-up here compromises the second left.'],
  [344,411,375,470,'Left','Open the exit','A clean exit matters on the short straight towards the second split. The driver moves right to set up Turn 11.'],
  [247,250,284,182,'Left','Control the entry','A late braking move can win the apex but leave the car on the wrong side for the long right that follows.'],
  [218,266,155,308,'Right','Start the climb','The corner starts tight. Gradually opening the steering lets the driver add throttle as the banking builds.'],
  [235,204,205,142,'Right','Launch onto the straight','The radius opens. Every extra kilometre per hour on exit helps for the next 1.2 kilometres.'],
  [536,633,554,698,'Right','Stop for the hairpin','The slipstream can make the approach faster than expected. The driver must adjust the braking point before turning sharply right.'],
  [503,618,457,671,'Right','Catch the exit','The road continues to curve after the hairpin. A driver who turned late at Turn 14 can get the car straight sooner here.'],
  [440,526,414,584,'Left','Commit to the final left','An early apex can send the car beyond the outside line. Exit speed carries past the pits and into the opening spiral.']
]
function guide(turns,paths,splits,name,x,y,k,details){
  return lapGuide(turns.map(([a,b,c,d,...rest])=>[a*k+x,b*k+y,c*k+x,d*k+y,...rest]),paths,splits,name,details,`translate(${x} ${y}) scale(${k})`)
}
export const japanGuide=()=>guide(japanTurns,suzuka,[7,14],'Suzuka',-39,-8,1.53,`
  <path d="M239 408L260 415" stroke="#101215" stroke-width="15"/>
  <path d="M236 407L253 413Q265 417 277 412" stroke="var(--s3)" stroke-width="8" fill="none"/>
  <path d="M398 404l20-18" stroke="white" stroke-width="7"/>
  <path d="M436 427l1 7-7-2" stroke="#111" stroke-width="3" fill="none"/>`)
export const chinaGuide=()=>guide(chinaTurns,shanghai,[5,10],'Shanghai',12,99,1.32,`
  <path d="M329 535l6 27" stroke="white" stroke-width="8"/>
  <path d="M272 555l-6 7 9 3M405 421l8 3-1-8" stroke="#111" stroke-width="3" fill="none"/>`)
