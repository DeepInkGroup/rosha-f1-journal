import {lapGuide} from './jeddah.mjs'
// Adapted from bacinger/f1-circuits. See public/circuit-license.txt.
export const interlagos=["M207 806 L249 970 L254 987 L258 997 L268 1013 L273 1017 L281 1020 L288 1020 L297 1018 L301 1016 L314 1004 L327 989 L332 986 L339 983 L346 983 L355 986 L376 999 L392 1005 L405 1009 L416 1010 L426 1011 L441 1009 L452 1006 L466 1001 L480 994 L493 983 L503 972 L512 960 L518 949 L523 937 L543 870 L552 836 L566 779","M566 779 L584 707 L616 588 L627 545 L635 514 L639 500 L640 492 L639 483 L637 478 L633 471 L624 465 L615 461 L601 459 L561 450 L545 449 L535 449 L523 451 L511 454 L501 460 L491 466 L482 474 L473 484 L460 500 L418 556 L394 591 L373 620 L351 650 L339 667 L329 679 L323 686 L316 691 L306 694 L294 696 L278 695 L266 694 L257 691 L250 687 L236 680 L229 674 L225 668 L220 659 L217 647 L213 630 L209 614 L205 585 L204 573 L204 561 L207 552 L212 547 L215 546 L219 544 L224 543 L230 545 L236 547 L253 560 L260 564 L265 566 L270 567 L275 568 L281 567 L289 564 L298 557 L303 549 L306 541 L306 534 L305 525 L302 519 L295 508 L288 502 L266 480 L254 466 L246 455 L240 439 L236 419 L234 407 L232 396 L233 387 L237 381 L240 377 L244 376 L248 375 L253 376 L259 378 L286 410 L310 436 L314 439 L323 446 L332 449 L338 451 L347 453 L354 454 L363 454 L377 452 L388 448 L400 442 L411 432 L417 424 L424 414 L443 385","M443 385 L463 351 L486 314 L487 310 L488 305 L486 300 L484 294 L479 289 L467 283 L449 277 L414 263 L407 261 L398 260 L380 262 L364 265 L330 272 L319 276 L296 285 L285 290 L258 305 L248 312 L239 320 L230 328 L222 337 L216 347 L209 360 L205 374 L197 403 L189 439 L183 473 L174 509 L167 537 L162 555 L160 569 L160 588 L161 610 L163 626 L168 646 L175 673 L196 761 L207 806"]
export const interlagosGuide=()=>lapGuide([
  [281,1020,221,980,"Left","Senna S","The track drops away from the braking zone. An inside move leaves a tight angle into the next right."],
  [346,983,286,1023,"Right","Change of direction","Watch how early the driver releases the brake. Too much kerb here unsettles the rear."],
  [480,994,540,954,"Left","Curva do Sol","Open the steering gradually. Exit speed carries all the way down the Reta Oposta."],
  [637,478,697,518,"Left","Descida do Lago","A car that stayed close through the Senna S can attack under braking on the left."],
  [501,460,561,420,"Left","Climb away","Let the car drift out under acceleration as the gradient changes."],
  [316,691,256,731,"Right","Ferradura","Turn in while the front is settled. A late correction will compromise the next apex."],
  [229,674,169,634,"Right","Second arc","Keep enough road in hand to position the car for the tight right ahead."],
  [215,546,155,586,"Right","Laranjinha","Slow the car before asking it to rotate. The inside front can lock as the gradient changes."],
  [303,549,243,509,"Left","Pinheirinho","Be patient with the throttle. The car still has to turn as it accelerates."],
  [244,376,184,416,"Right","Bico de Pato","The tight right rewards a clean rotation over an ambitious entry speed."],
  [388,448,328,408,"Left","Mergulho","Carry momentum downhill without drifting off the line for the next braking zone."],
  [486,300,546,340,"Left","Junção","The final major braking point feeds the long climb. A small slide here can cost a position at Turn 1."],
  [380,262,320,222,"Left","Start of the climb","Use the full exit to build speed while the engine works against the gradient."],
  [209,360,149,400,"Left","Uphill sweep","The tow begins to matter. Compare the gap here with the gap at Junção."],
  [160,588,100,548,"Left","Back to the line","Watch the chasing car choose a side before the first braking zone."]
],interlagos,[3,11],'interlagos','<path transform="translate(207 806) rotate(75.6)" d="M0 -15v30" stroke="white" stroke-width="8"/>')
export const vegas=["M590 935 L611 911 L616 906 L619 900 L620 894 L617 888 L613 884 L605 881 L597 880 L589 880 L583 882 L567 891 L553 905 L548 909 L536 912 L530 911 L518 908 L512 904 L506 899 L496 886 L492 874 L489 541","M489 541 L491 536 L495 533 L564 534 L585 534 L596 532 L600 528 L612 516 L618 508 L622 500 L625 493 L627 483 L628 472 L628 465 L624 463 L614 462 L610 460 L607 455 L606 448 L607 443 L616 426 L618 421 L622 414 L621 406 L613 401 L598 399 L489 396 L449 390 L435 384 L421 369 L408 343 L389 298 L376 285 L364 276 L350 271 L330 265 L307 260 L304 261 L301 263 L298 271 L296 276 L272 324 L257 352 L249 366","M249 366 L241 379 L227 403 L213 436 L205 460 L197 488 L191 508 L187 528 L184 549 L181 578 L180 596 L179 616 L179 672 L179 704 L179 729 L175 855 L173 920 L173 953 L172 992 L174 995 L177 996 L184 996 L190 998 L202 1010 L212 1016 L226 1019 L286 1020 L365 1019 L430 1019 L462 1019 L488 1015 L515 1010 L523 1007 L528 1003 L533 999 L590 935"]
export const vegasGuide=()=>lapGuide([
  [620,894,680,854,"Left","Opening hairpin","The wide entry invites a move. Leave room to complete the long rotation."],
  [583,882,643,922,"Left","Around the paddock","An early throttle application can push the front wide as the radius changes."],
  [530,911,590,871,"Right","Direction change","The rear needs to settle quickly before the car heads out towards the public roads."],
  [492,874,552,914,"Left","Koval exit","Straighten the steering as early as possible for the long run along Koval Lane."],
  [491,536,551,496,"Right","End of Koval","After a long cooling period the first push on the brakes matters. Watch for a locked front wheel."],
  [612,516,672,556,"Left","Towards the Sphere","A smooth line keeps the car balanced before the slower section."],
  [628,465,688,425,"Left","Sphere approach","Reduce speed in time to keep the front close to the inside."],
  [606,448,666,488,"Right","Tight reversal","Use the kerb sparingly. A bounce can push the car towards the opposite barrier."],
  [621,406,681,366,"Left","Back onto the boulevard","Prioritise the exit onto the next acceleration zone."],
  [435,384,495,424,"Right","Fast sweep","Look for one measured steering input as the road changes direction."],
  [364,276,304,236,"Left","Strip approach","The car needs to be straight before the next major stop."],
  [304,261,244,301,"Left","Onto the Strip","A late apex lets the driver apply power earlier. A rival can exploit even a small slide."],
  [191,508,131,468,"Left","The long bend","The road curves at speed. Watch how long the following car stays in the slipstream."],
  [174,995,114,1035,"Left","Heavy braking","The closing speed after the Strip makes this a prime overtaking point."],
  [190,998,130,958,"Right","Chicane middle","A driver who missed the first apex has little space to recover here."],
  [212,1016,152,1056,"Left","Chicane exit","A clean exit matters more than a big kerb strike on the way in."],
  [528,1003,588,963,"Left","Final sweep","The pit entry comes into view as the car builds speed towards the line."]
],vegas,[4,12],'vegas','<path transform="translate(590 935) rotate(-48.8)" d="M0 -15v30" stroke="white" stroke-width="8"/>')
export const lusail=["M191 720 L111 574 L80 518 L78 507 L79 496 L83 487 L90 481 L99 476 L110 474 L121 476 L200 524 L208 526 L218 526 L229 523 L239 514 L244 505 L245 495 L243 426 L245 417 L247 408 L251 401 L257 394 L370 269 L376 263 L386 261 L395 260 L405 262 L412 267 L446 299 L450 306 L451 315 L451 323 L449 331 L444 338 L370 419","M370 419 L367 425 L367 432 L368 437 L372 441 L377 445 L385 446 L390 444 L396 441 L525 390 L534 389 L544 390 L553 394 L559 401 L564 410 L565 418 L565 426 L563 433 L557 442 L553 446 L543 454 L532 467 L523 480 L515 493 L509 509 L505 520 L501 540 L498 548 L492 555 L487 559 L479 563 L406 581 L399 584 L394 589 L391 596 L390 603 L392 613 L399 624 L413 638 L434 654 L456 666 L478 674 L501 679 L523 681","M523 681 L546 678 L656 666 L666 668 L677 674 L686 681 L694 692 L720 739 L722 747 L722 755 L721 762 L715 772 L676 836 L671 841 L664 844 L656 846 L646 846 L520 820 L511 820 L502 823 L495 828 L490 835 L402 1005 L395 1013 L387 1018 L376 1020 L367 1019 L358 1015 L350 1008 L191 720"]
export const lusailGuide=()=>lapGuide([
  [90,481,30,441,"Right","Main straight","A tow changes the arrival speed. Leave enough room to complete the long right without running wide."],
  [239,514,179,554,"Left","Reverse the load","Wait for the front tyres to respond before committing to the second apex."],
  [251,401,191,361,"Right","Fast approach","A clean steering input helps the car build speed before the linked rights."],
  [395,260,335,300,"Right","First right","Give up a little entry speed to keep the following bend open."],
  [451,323,511,283,"Right","Second right","The car is still loaded as the driver prepares for the slowest section."],
  [368,437,308,477,"Left","Hairpin","This is a rare chance to rotate the car at low speed. Watch rear traction on exit."],
  [564,410,624,370,"Right","Back up to speed","Avoid a second steering input that would take energy out of the tyres through sliding."],
  [532,467,592,507,"Left","Quick change","Position the car for the next bend while keeping the platform level."],
  [492,555,552,515,"Right","Across the kerb","A small bounce here carries into the next braking zone."],
  [391,596,331,636,"Left","Slow the rhythm","Settle the rear under braking. A tidy exit begins a much faster part of the lap."],
  [456,666,516,626,"Left","Build speed","Watch how early the driver commits to the accelerator before the long right sequence."],
  [677,674,737,714,"Right","Triple right entry","Leave space for two more apexes. The left tyres take sustained load from here."],
  [722,747,782,707,"Right","Middle apex","If the nose runs wide the driver may have to lift before the final right."],
  [664,844,724,884,"Right","Release","Let the car move out without losing the line for Turn 15."],
  [495,828,555,788,"Left","Quick reversal","The load transfers across the car just before the final braking point."],
  [376,1020,316,1060,"Right","Onto the straight","Open the wheel early. The next chance to attack is at the far end of the straight."]
],lusail,[5,11],'lusail','<path transform="translate(191 720) rotate(-118.7)" d="M0 -15v30" stroke="white" stroke-width="8"/>')
export const yas=["M396 686 L501 671 L507 670 L511 665 L514 659 L515 653 L513 647 L496 575 L493 567 L489 561 L483 556 L477 553 L447 544 L437 539 L430 534 L423 527 L418 521 L414 516 L410 506 L408 497 L408 488 L410 478 L413 466 L420 438 L423 416 L423 401 L422 388 L414 321 L408 279 L407 274","M407 274 L406 270 L403 266 L398 262 L394 260 L391 260 L387 261 L383 262 L380 265 L379 268 L376 272 L370 292 L364 320 L311 478 L290 539 L279 573 L270 599 L261 632 L242 692 L224 747 L222 752 L222 756 L222 758 L224 761 L229 761 L246 759 L249 759 L252 762 L262 799 L264 805 L270 820 L275 831 L287 848 L301 864 L318 879 L390 935 L406 949 L419 958 L436 969 L451 978 L475 989 L497 999","M497 999 L529 1014 L543 1020 L551 1020 L559 1018 L567 1014 L571 1010 L573 1006 L576 1001 L577 995 L578 990 L578 982 L576 975 L574 970 L570 964 L565 959 L559 955 L552 952 L543 951 L467 945 L458 944 L454 943 L449 941 L409 916 L405 913 L402 909 L399 902 L389 857 L390 854 L392 852 L395 851 L429 846 L433 844 L436 843 L438 840 L441 835 L442 829 L442 798 L439 793 L436 789 L432 788 L425 786 L420 786 L413 785 L405 786 L335 797 L329 797 L321 797 L314 796 L308 794 L305 791 L301 787 L282 752 L272 736 L270 731 L268 724 L268 719 L268 713 L269 708 L272 705 L275 703 L282 702 L396 686"]
export const yasGuide=()=>lapGuide([
  [514,659,574,619,"Left","First corner","The short approach gives little time to sort out positions after the start."],
  [483,556,543,596,"Left","Climbing","Keep the front loaded as the road rises towards the next change of direction."],
  [408,497,468,457,"Right","Over the crest","The exit opens quickly. An early correction can cost speed into the next kink."],
  [423,401,483,441,"Left","Hairpin approach","Position the car for the slow left before the back straight."],
  [391,260,331,220,"Left","The hairpin","A late apex straightens the exit. A rival tucked in behind can gain all the way to Turn 6."],
  [222,758,162,798,"Left","End of the straight","The biggest opportunity to pass can also invite a switchback if the attacker brakes too late."],
  [249,759,189,719,"Right","Chicane exit","A tidy exit can reverse the order again on the second straight."],
  [287,848,227,888,"Left","The kink","Look for the chasing driver to pull out of the tow before the banked left."],
  [577,995,637,955,"Left","Banked turn","The banking supports the car through the long arc. A wide entry can open a faster exit."],
  [409,916,469,956,"Right","Marina approach","Set the car up for the tighter corners around the hotel."],
  [399,902,339,862,"Right","Close to the wall","The short gaps between corners reward small, deliberate steering inputs."],
  [392,852,332,892,"Left","Under the hotel","Watch the inside kerb. A bounce delays the change of direction."],
  [441,835,501,795,"Right","Hotel exit","The car must rotate before the driver can feed in the throttle."],
  [432,788,492,828,"Left","Towards the final sector exit","Avoid pinching the exit as the road opens up."],
  [305,791,245,751,"Right","Penultimate bend","Carry speed while leaving enough room for the last right."],
  [269,708,209,748,"Right","Pit straight","Get the power down early without running beyond the outside line."]
],yas,[4,8],'yas','<path transform="translate(396 686) rotate(-8.1)" d="M0 -15v30" stroke="white" stroke-width="8"/>')

