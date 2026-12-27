import { lapGuide } from './jeddah.mjs'

// Schematic centre lines in the orientation of the FIA event maps.
export const silverstone=[
  'M151 401 L194 339 Q199 331 214 333 Q242 343 260 323 L277 306 Q283 300 288 312 L300 327 Q311 334 314 302 Q316 292 305 284 L229 216',
  'M229 216 L208 201 Q190 194 190 218 Q188 237 172 228 Q161 222 179 190 Q192 167 212 166 L295 156 Q307 155 315 173 Q329 207 328 257 Q328 267 337 277 Q344 283 337 298 Q329 315 341 326 Q352 340 330 351 Q317 359 309 375',
  'M309 375 L251 494 Q232 524 214 500 L172 441 Q168 435 160 445 Q153 455 141 434 Q134 421 141 415 L151 401'
]
export const spielberg=[
  'M336 364 L217 398 Q211 399 206 391 Q158 333 126 255 Q116 237 91 214',
  'M91 214 L60 182 Q53 172 69 173 Q111 168 150 178 L227 192 L279 193 Q303 194 277 222 Q262 240 236 237 L182 230 Q149 229 162 264 L174 285',
  'M174 285 L184 303 Q201 321 220 298 Q232 277 262 277 L390 274 Q403 274 407 292 L418 327 Q423 342 383 351 L336 364'
]
export const spa=[
  'M219 226 L173 154 Q169 145 179 150 Q228 167 246 193 L283 233 Q286 237 301 244 Q312 249 314 269 Q315 278 321 287 L353 335 Q362 349 401 477',
  'M401 477 L413 509 Q415 515 405 521 Q397 527 404 544 Q412 559 402 565 L348 606 C335 615 324 596 337 588 L360 571 Q368 566 359 548 Q348 518 338 465 C334 435 283 439 273 465 L248 535 Q244 552 219 540 Q203 531 193 548 L174 582 Q169 592 155 582 L145 574',
  'M145 574 Q112 560 144 512 Q161 483 211 459 Q236 448 245 422 L255 392 Q260 382 251 366 Q229 320 230 302 L226 269 Q225 263 234 264 Q243 265 237 255 L219 226'
]
export const hungaroring=[
  'M237 518 L78 390 Q63 374 83 371 Q120 368 149 390 L201 434 Q217 448 228 427 Q232 418 215 392 Q204 377 215 362 L268 261',
  'M268 261 L285 238 Q291 232 285 218 L275 176 Q275 138 318 161 L360 209 Q369 214 358 225 L368 273 Q369 285 389 287 L411 291 Q422 294 417 313 L411 358 Q409 370 427 395 Q448 419 427 439 L409 457',
  'M409 457 L354 517 Q345 528 332 514 L297 481 C278 460 261 487 279 501 L311 528 C332 548 301 579 274 552 L237 518'
]

const uk=[
  [200,334,155,304,'Right','Abbey','Commit to the first right before the pit wall ends. A small lift follows the car all the way to Village.'],
  [244,336,223,377,'Left','Farm','Straighten the wheel as the road bends left to prepare for the first heavy stop.'],
  [284,304,265,264,'Right','Village','The speed falls sharply. Late braking leaves a tight entry to the left that follows.'],
  [303,329,280,373,'Left','The Loop','A patient turn lets the car point down the exit before the driver asks for power.'],
  [314,296,357,247,'Left','Aintree','Carry speed onto Wellington Straight. Watch the gap to the car ahead grow or shrink from here.'],
  [194,203,140,161,'Left','Brooklands','The inside line invites a pass, but the other car can fight back at Luffield.'],
  [177,230,125,231,'Right','Luffield','Hold a long right arc. A late apex gives a cleaner run onto the old pit straight.'],
  [202,168,222,125,'Right','Woodcote','A small steering input is enough if the driver got Luffield right.'],
  [304,157,331,121,'Right','Copse','Look for a clean turn towards the inside kerb. A front slide quickly eats up the exit.'],
  [328,265,301,215,'Left','Maggotts entry','The first flick sets the line through the entire sequence.'],
  [340,283,402,273,'Right','Maggotts','Watch how quickly the front responds when the load changes sides.'],
  [334,307,389,320,'Left','Becketts entry','A slight speed reduction gives the car room to make the tightening right.'],
  [345,338,386,364,'Right','Becketts','An early apex here can force a lift at Chapel.'],
  [313,366,346,408,'Left','Chapel','Open the steering early for the long acceleration along Hangar Straight.'],
  [231,507,249,550,'Right','Stowe','A following car may arrive faster in the tow. Leave enough grip to turn while braking.'],
  [172,441,213,417,'Left','Vale','A sharp left breaks the rhythm. Keep the car settled for the change of direction.'],
  [155,447,136,497,'Right','Club entry','Too much inside kerb can delay the return to power.'],
  [137,420,84,421,'Right','Club exit','Let the car run out towards the pit straight while keeping the rear tyres hooked up.']
]
const at=[
  [211,397,192,453,'Right','The opening climb','Use the exit kerb carefully. A bounce interrupts acceleration just as the road rises.'],
  [118,241,65,279,'Left','The uphill kink','Look beyond the bend for the braking boards at the summit.'],
  [59,177,40,117,'Right','The hairpin','Braking uphill helps slow the car. Getting the power down over the crest is harder.'],
  [290,202,346,162,'Right','Downhill braking','The slope makes it easy to miss the apex. A late move can invite a cutback.'],
  [249,236,276,299,'Right','The short link','Let the car settle before transferring the load to the other side.'],
  [159,248,176,190,'Left','The first long left','The right tyres have to hold the car through a sustained arc after a series of short turns.'],
  [198,310,157,361,'Left','The second left','Keep a little road in reserve so the car is ready to turn right.'],
  [245,279,230,334,'Right','Return uphill','The earlier the driver straightens the wheel, the faster the approach to Turn 9.'],
  [402,279,417,217,'Right','The plunge','The road drops away. Watch how carefully the driver uses the outside kerb.'],
  [417,335,442,391,'Right','The final corner','The quickest line runs close to the white line. An extra correction costs speed across the finish.']
]
const be=[
  [173,150,120,153,'Right','La Source','Wait for the car to rotate. The downhill run rewards a clean exit more than a late dive.'],
  [286,236,234,192,'Left','Eau Rouge','The suspension compresses at the bottom of the hill. Line up the right before the climb starts.'],
  [311,255,348,203,'Right','Raidillon','The road rises sharply. A small steering error here changes the angle at the blind crest.'],
  [317,278,383,265,'Left','The crest','Unwind the steering for Kemmel. A lift here gives a following driver a long chance to close.'],
  [413,512,448,470,'Right','Les Combes','After the tow, brake early enough to leave a line through the left.'],
  [401,530,346,498,'Left','The switch','Avoid a heavy kerb strike while the tyres are changing load.'],
  [405,560,450,588,'Right','Malmedy','Use the width on exit to build speed down to Bruxelles.'],
  [336,606,309,646,'Right','Bruxelles','The downhill right seems to last forever. Carrying too much speed pushes the front wide.'],
  [364,565,302,554,'Left','No Name','A tidy exit gives the driver room to prepare for Pouhon.'],
  [329,451,390,407,'Left','Pouhon entry','Commit to the first apex without using all the road on exit.'],
  [276,459,306,395,'Left','Pouhon exit','As the radius opens, feed in power while the right tyres are still heavily loaded.'],
  [244,541,264,598,'Right','Fagnes entry','Slow the car before the first kerb to keep the second change of direction clean.'],
  [205,537,202,477,'Left','Fagnes exit','Keep the rear stable as the car accelerates towards the next right.'],
  [166,587,159,641,'Right','Campus','Use a late apex to prepare for the long run towards the finish.'],
  [130,555,70,544,'Right','Stavelot','A clean exit is worth time all the way through the fast final sector.'],
  [232,442,163,416,'Left','Blanchimont approach','Small steering movements preserve speed and keep the car balanced.'],
  [257,383,195,355,'Left','Blanchimont','The road bends at high speed. Leave room to get straight before the final braking zone.'],
  [226,266,165,277,'Right','Bus Stop entry','The braking point comes quickly after a long fast run. Avoid locking the unloaded front tyre.'],
  [239,261,286,311,'Left','Bus Stop exit','A patient throttle application protects traction onto the pit straight.']
]
const hu=[
  [74,380,40,326,'Right','The main passing zone','A late apex gives the car a straighter run towards the downhill left.'],
  [228,423,267,470,'Left','Downhill and tightening','Let the speed come off gradually. Too much steering heats the front tyres.'],
  [210,375,157,341,'Right','Climb to the crest','The exit matters because the car accelerates uphill towards a blind left.'],
  [288,232,221,214,'Left','The blind left','Use a fixed reference before the crest. By the time the exit appears, the line is set.'],
  [291,153,344,129,'Right','The long right','The outside tyres stay loaded. Leave room to reposition for the chicane.'],
  [364,215,413,176,'Right','Chicane entry','Brake with the car straight before the first raised kerb.'],
  [358,226,313,273,'Left','Chicane exit','If the car bounces, the driver must wait for the tyres to regain contact before accelerating.'],
  [371,280,426,240,'Left','Start the rhythm section','A conservative entry here can buy a better angle for the next right.'],
  [418,302,467,322,'Right','Reverse the load','Watch the hands as the driver changes direction. A second input hints at front tyre slip.'],
  [411,362,353,347,'Left','The short kink','Use the full width to open up the fast right ahead.'],
  [436,422,476,461,'Right','The fast right','Get back to power early enough to carry speed to the second timing line.'],
  [343,522,377,574,'Right','The late stop','A short straight ends in a tight corner. Brake too late and the exit leads straight into trouble.'],
  [272,487,204,462,'Left','The long left','The driver holds steering lock while preparing to switch back for the last corner.'],
  [305,560,274,605,'Right','Back to the straight','Throttle timing here decides whether a rival is close enough to attack at Turn 1.']
]
function guide(name,paths,turns,splits,k,x,y,line){
  const points=turns.map(([a,b,c,d,...rest])=>[a*k+x,b*k+y,c*k+x,d*k+y,...rest])
  return lapGuide(points,paths,splits,name,`<path d="${line}" stroke="white" stroke-width="7"/>`,`translate(${x} ${y}) scale(${k})`)
}
export const britishGuide=()=>guide('Silverstone',silverstone,uk,[5,14],1.8,-28,45,'M141 394l20 14')
export const austrianGuide=()=>guide('Red Bull Ring',spielberg,at,[2,6],1.62,10,176,'M333 352l6 24')
export const belgianGuide=()=>guide('Spa-Francorchamps',spa,be,[4,14],1.53,-12,60,'M209 233l20-14')
export const hungarianGuide=()=>guide('Hungaroring',hungaroring,hu,[3,11],1.65,-20,47,'M229 528l16-20')
