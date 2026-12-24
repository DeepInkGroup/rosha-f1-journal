import { lapGuide } from './jeddah.mjs'

// Schematic based on the 2025 FIA Albert Park event map.
export const melbournePaths = [
  'M364 832 L249 726 Q240 719 249 705 Q270 669 238 642 C170 583 136 544 85 453 Q74 436 95 433 L131 426 Q148 424 147 405 L144 334 Q143 320 158 308 Q213 262 254 252',
  'M254 252 L296 232 Q308 224 321 236 Q335 251 365 250 Q443 251 462 315 C512 479 360 550 490 688',
  'M490 688 L538 727 Q546 734 560 731 L591 726 Q602 723 611 733 L691 799 Q719 823 744 976 Q746 985 734 986 L651 1009 Q631 1015 620 997 L579 930 Q570 917 558 931 L539 952 Q519 975 494 954 L364 832'
]
const turns = [
  [246,720,151,729,'Right','Leave room for the left','Brake on the straight and turn across the first kerb. Taking too much kerb unsettles the car just when the driver needs to change direction.'],
  [258,675,344,661,'Left','Build the run to Turn 3','Watch the throttle on exit. A small lift here follows the driver down the straight and gives a chasing car a chance to draw alongside.'],
  [84,442,44,522,'Right','Pick a braking point','The road tightens sharply. An attacker on the inside has less space to slow down and must still make the left that follows.'],
  [146,421,232,426,'Left','Get the car straight','The faster the driver can unwind the wheel, the sooner the rear tyres can put power down on the short run to Turn 5.'],
  [146,323,69,298,'Right','Look beyond the wall','A quick right leads towards the first timing line. A second steering input on exit often signals that the front tyres have started to slide.'],
  [310,231,324,326,'Right','Carry speed over the crest','The approach opens into a fast right. A smooth release of brake pressure helps the front tyres turn without upsetting the rear.'],
  [355,250,404,231,'Left','Set up the long sweep','Keep the change of direction small. The goal is to arrive at the next right with enough road to open the steering.'],
  [465,327,552,321,'Right','Follow the lake','The fast run along Lakeside Drive begins here. A clean exit lets the driver build speed through the long bends before Turn 9.'],
  [548,731,482,809,'Left','Commit to the first apex','Approach from the right and look through the left. Too much speed on entry leaves little room to change direction for Turn 10.'],
  [603,728,630,641,'Right','Protect the exit','A car that bounces over the kerb takes longer to settle. Watch the gap to the car ahead as the straight begins.'],
  [744,981,752,893,'Right','Brake for the slow right','A long acceleration ends in a major stop. Brembo’s 2026 simulation puts the speed loss here at 150 km/h.'],
  [638,1011,682,1048,'Right','Keep the front engaged','After the heavy stop, the car must rotate right again. Running wide makes the approach to the next left awkward.'],
  [570,925,586,846,'Left','Make a late apex','The tight left rewards patience. Turning too soon sends the car towards the wrong side of the road for the final corner.'],
  [517,966,466,1024,'Right','Start the next lap','The steering opens onto the pit straight. A driver who can apply full throttle first has a head start in the race to Turn 1.']
]
export const melbourneGuide = () => lapGuide(turns,melbournePaths,[5,8],'Albert Park Circuit',`
  <path d="M552 944L487 910L296 730L255 698" fill="none" stroke="#bbb" stroke-width="3" stroke-dasharray="8 6"/>
  <path d="M350 846l28-28" stroke="white" stroke-width="13"/>
  <g fill="#ccc" font-family="Plex,monospace" font-size="22"><text x="151" y="870">START / FINISH</text><text x="362" y="760">PIT LANE</text></g>
  <path d="M308 793l-3-15 16 2M178 587l-1-14 14 2M445 528l-10 12-6-14" fill="none" stroke="#101215" stroke-width="4"/>`)
