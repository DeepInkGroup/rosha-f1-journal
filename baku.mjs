import {lapGuide} from './jeddah.mjs'
// Adapted from bacinger/f1-circuits, az-2016. See public/circuit-license.txt.
export const baku=["M503 957 L526 1010 L528 1013 L531 1015 L535 1015 L539 1014 L570 1000 L603 985 L638 970 L640 967 L640 964 L620 913 L595 850 L557 764 L523 690 L519 683 L512 682 L444 710 L440 709 L431 690 L416 653 L400 628","M400 628 L391 614 L384 608 L376 608 L366 611 L362 610 L357 605 L320 557 L294 523 L284 509 L280 504 L280 500 L284 496 L337 478 L346 475 L347 472 L345 467 L349 461 L351 456 L350 447 L351 442 L353 439 L359 438 L369 434 L374 431 L374 425 L366 404 L358 385 L338 342 L319 311 L314 303 L305 299 L276 290 L242 281 L236 280 L165 284 L158 284 L155 286 L117 358 L111 370 L104 384","M104 384 L100 394 L101 399 L108 403 L125 413 L144 423 L162 432 L166 435 L213 487 L220 494 L230 499 L266 505 L274 506 L280 511 L286 519 L341 590 L351 603 L355 611 L366 635 L387 685 L408 733 L429 781 L445 818 L480 902 L503 957"]
const notes=[
[3,'Left','End of the tow','A slipstream brings extra speed to the braking boards. Allow for it before turning towards the inside wall.'],
[9,'Left','Second launch','Watch the rear tyres as the driver accelerates onto the next long straight. Wheelspin here leaves the car exposed at Turn 3.'],
[15,'Left','Another chance','A driver who missed the pass at Turn 1 can try again here. A lock-up sends the car towards the escape road.'],
[18,'Right','Into the city','The first right of the lap puts the left tyres to work after three lefts.'],
[23,'Right','Set up the chicane','Leave space for the car to change direction. The quickest entry can force a slow exit.'],
[26,'Left','Back on power','Unwind the steering as the car straightens for the run to Turn 7.'],
[32,'Right','The approach','Finish braking before rotating the car towards the old city. Look for a driver taking a late apex to improve traction.'],
[36,'Left','Castle entrance','The walls close in abruptly. A front lock-up here can block the route for everyone behind.'],
[38,'Right','Climbing','The car has barely cleared the first wall before the driver must point it uphill.'],
[40,'Left','Between the walls','A small correction uses up the narrow margin to the outside barrier.'],
[42,'Right','Over the crest','As the gradient eases, the front tyres can feel light. Leave room to set up the next left.'],
[45,'Left','Release','The corner opens onto a much faster section. Watch when the driver can commit to full throttle.'],
[51,'Left','Fast sweep','An efficient car carries speed here without needing a large rear wing.'],
[55,'Left','Across the top','The road bends again before the downhill braking zone. Move into position early.'],
[58,'Left','Downhill','The road falls away and the outside wall waits on exit. A late brake release can push the nose wide.'],
[63,'Left','The decisive exit','This is the last substantial braking point. A small lift on exit gives a pursuing car time to close all the way to Turn 1.'],
[68,'Right','Building speed','Keep the line smooth as the car accelerates towards the waterfront.'],
[70,'Right','First kink','A short steering input sets the car up for the immediate change of direction.'],
[74,'Left','Through the kink','Follow the opening road. Extra steering here scrubs speed before the longest run of the lap.'],
[78,'Right','To the line','Watch the gap in the mirrors. The car behind can stay in the tow well beyond the timing line.']]
export const bakuGuide=()=>lapGuide(notes.map(([i,...rest])=>{
 const [x,y]=[[503,957],[526,1010],[528,1013],[531,1015],[535,1015],[539,1014],[570,1000],[603,985],[638,970],[640,967],[640,964],[620,913],[595,850],[557,764],[523,690],[519,683],[512,682],[444,710],[440,709],[431,690],[416,653],[400,628],[391,614],[384,608],[376,608],[366,611],[362,610],[357,605],[320,557],[294,523],[284,509],[280,504],[280,500],[284,496],[337,478],[346,475],[347,472],[345,467],[349,461],[351,456],[350,447],[351,442],[353,439],[359,438],[369,434],[374,431],[374,425],[366,404],[358,385],[338,342],[319,311],[314,303],[305,299],[276,290],[242,281],[236,280],[165,284],[158,284],[155,286],[117,358],[111,370],[104,384],[100,394],[101,399],[108,403],[125,413],[144,423],[162,432],[166,435],[213,487],[220,494],[230,499],[266,505],[274,506],[280,511],[286,519],[341,590],[351,603],[355,611],[366,635],[387,685],[408,733],[429,781],[445,818],[480,902],[503,957]][i]
 return [x,y,x+(i%2?70:-70),y-30,...rest]
}),baku,[4,15],'Baku City Circuit','<path d="M491 963l24 -12" stroke="white" stroke-width="7"/>')
