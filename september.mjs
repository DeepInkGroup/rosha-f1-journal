import { lapGuide } from './jeddah.mjs'

// Drawn in the orientation of the FIA maps linked from the two guides.
export const monza=[
  'M137 634 L157 393 Q157 386 164 389 Q171 390 169 383 C152 319 155 240 245 229 L291 226',
  'M291 226 L350 222 Q355 222 356 214 Q357 209 365 209 L430 187 Q459 178 462 208 L467 268 Q468 274 459 278 L374 326 L286 403',
  'M286 403 L245 439 Q239 445 241 457 Q242 474 226 484 Q222 487 221 496 L195 742 C192 784 126 773 134 696 L137 634'
]
export const madrid=[
  'M418 680 L291 700 Q282 700 283 708 Q284 718 276 718 Q244 727 228 699 L168 606 Q130 531 165 480 L160 473 Q166 461 160 440 L143 400',
  'M143 400 L138 382 Q129 375 140 368 Q151 361 141 345 L134 330 L134 290 Q134 282 149 273 Q164 266 156 242 L147 217 C132 171 207 166 211 217 C214 249 165 290 150 316 Q148 322 158 328 L187 349 Q195 354 193 379 L193 398 Q194 438 239 434 L248 434',
  'M248 434 L264 434 L282 425 Q289 424 315 478 Q320 489 342 484 Q382 477 387 510 L399 585 Q401 595 414 582 L440 580 Q448 578 451 596 L464 661 Q466 674 450 675 L418 680'
]
const italy=[
  [158,390,95,358,'Right','Rettifilo entry','The slipstream changes the speed at the braking boards. Leave enough room to make the left even when attacking down the inside.'],
  [168,388,227,392,'Left','Rettifilo exit','A tight entry can force the car over the second kerb. Watch which driver gets the steering straight first.'],
  [178,267,112,240,'Right','Curva Grande','A long right carries the cars towards the second chicane. A good exit from Turn 2 lets the chasing driver stay close.'],
  [353,220,318,279,'Left','Roggia entry','The braking zone bends slightly. A car that turns too early risks hitting the raised inside kerb.'],
  [359,210,337,153,'Right','Roggia exit','Control the bounce over the second kerb. A sideways landing costs speed into the trees.'],
  [452,190,499,153,'Right','Lesmo One','A precise turn-in keeps the front tyres on line. A slide forces a lift before the short run to the next right.'],
  [467,272,518,315,'Right','Lesmo Two','The exit leads onto a long acceleration zone. A driver can gain more here with an early throttle application than with a late entry.'],
  [241,445,305,458,'Left','Ascari entry','Brake before the first kerb. The car has to settle quickly enough to change direction twice.'],
  [240,469,303,531,'Right','Ascari middle','Watch how little steering the driver uses. Opening this turn gives the car room to accelerate through the last left.'],
  [222,491,163,532,'Left','Ascari exit','The outside kerb opens the line. Running out of room here costs speed all the way to the final bend.'],
  [162,763,245,761,'Right','Curva Alboreto','The radius opens as the car turns. The first moment of full throttle matters on the long run past the pits.']
]
const spain=[
  [284,702,342,754,'Left','First stop','After the pit straight the driver needs a straight braking line. A late dive narrows the angle into the second part.'],
  [280,717,254,780,'Right','Reverse the load','Let the suspension settle after the first kerb. A second bounce can delay acceleration.'],
  [230,703,168,728,'Right','Launch onto the straight','An early apex can force a lift on exit. Watch which car carries speed onto the long run ahead.'],
  [148,536,87,560,'Right','Sweeping approach','The road curves before the next stop. The driver begins to slow while the tyres are still carrying lateral load.'],
  [165,480,221,515,'Left','Change of rhythm','The first kink leads straight into another change of direction. Keep the car balanced through both.'],
  [163,453,231,437,'Left','First timing split','Finish the steering input early to line up the climb. The first sector ends just ahead.'],
  [133,376,75,416,'Left','Place the car','A small error at the first kerb makes it harder to take the blind right that follows.'],
  [146,361,206,377,'Right','Over the rise','Use a reference beside the track. The road beyond the crest comes into view late.'],
  [134,329,72,328,'Right','Straighten the exit','Release the steering smoothly as the road straightens. Too much kerb costs grip.'],
  [134,286,69,246,'Right','A short link','Watch the front tyres change direction. A second correction compromises the approach to Turn 11.'],
  [158,255,217,291,'Left','Prepare for the banking','The car needs to arrive at the banked bend settled. An abrupt lift here transfers load away from the rear.'],
  [173,182,244,171,'Right','La Monumental','The banking supports the car through a long right. Look for the driver opening the steering as the road flattens.'],
  [151,319,254,344,'Left','Back onto level ground','The corner tightens after the banked run. Braking too late pushes the nose wide on exit.'],
  [193,362,285,397,'Right','Back towards the halls','The road bends back towards the exhibition halls. A clean exit sets up the final sector.'],
  [201,420,250,475,'Left','Carry speed','The line opens briefly. Keep the car positioned for the short changes of direction ahead.'],
  [264,434,305,481,'Left','Set up the right','The road kinks left before a much tighter right. A small lift can give the front tyres the grip to turn.'],
  [282,425,351,390,'Right','Turn across the apex','Choose an entry that leaves space to accelerate through the next left.'],
  [322,485,301,554,'Left','Use the road','The car changes direction under power. Watch for a short correction as the rear tyres take the load.'],
  [384,500,439,455,'Right','Commit to the exit','A tidy turn gives the driver a straight approach to the last complex.'],
  [401,590,349,633,'Left','Final sequence','Slow down enough to clear the second change of direction without bouncing across the kerbs.'],
  [444,580,503,540,'Right','Protect the final turn','A rushed exit leaves the car on the wrong side of the road for the last right.'],
  [461,671,520,711,'Right','Back to the line','Open the steering as the car passes the pit entry. The exit determines the run towards Turn 1.']
]
function guide(turns,paths,splits,name,mark){
  const points=turns.map(([x,y,a,b,...rest])=>[x*1.2+32,y*1.2+76,a*1.2+32,b*1.2+76,...rest])
  return lapGuide(points,paths,splits,name,mark,'translate(32 76) scale(1.2)')
}
export const monzaGuide=()=>guide(italy,monza,[3,7],'Monza','<path d="M123 634h28" stroke="white" stroke-width="8"/>')
export const madridGuide=()=>guide(spain,madrid,[6,15],'Madrid','<path d="M416 666l4 28" stroke="white" stroke-width="8"/>')
