const parts=[
 ['Front wing','Active aerodynamics','Front axle','The first wing meets clean air. Its flaps change angle to trade cornering load for lower drag on straights. Too little load at the front and the car runs wide even as the driver adds steering.'],
 ['Nose','Impact structure','Front crash test','The taper leaves space for air to pass beneath the chassis. Inside, a sacrificial structure absorbs energy in a frontal impact before it reaches the survival cell.'],
 ['Wheels & tyres','18 inches','Rim diameter','The tyre has to share grip between braking and turning. Watch a driver ease off the brake as steering lock increases. That gradual release gives the front tyres room to change direction.'],
 ['Suspension','Double wishbones','Wheel location','The arms guide each wheel as it moves over a kerb. A stiff platform keeps the floor at a predictable height, but too much stiffness can make a tyre skip over bumps.'],
 ['Cockpit & halo','Titanium','Halo structure','The curved hoop directs impact loads into three mounts on the survival cell. A single central pillar leaves the driver a view down either side towards the apex.'],
 ['Sidepods','Heat exchange','Radiator airflow','Air enters beside the cockpit and passes through radiators. Larger cooling exits help on hot days, but the escaping air changes the flow reaching the rear of the car.'],
 ['Floor','Pressure difference','Underbody load','Air accelerates through the gap beneath the car. Lower pressure underneath lets the higher pressure above push the car down. Ride height changes that gap every time the driver brakes.'],
 ['Power unit','350 kW','MGU-K maximum power','Under the engine cover, a turbocharged V6 works with an electric motor-generator. The motor recovers energy under braking. Deploying it early boosts acceleration but leaves less energy for the end of a long straight.'],
 ['Airbox','Above the driver','Intake location','The high opening catches air above the helmet. Ducts feed the engine intake and can split off cooling air for auxiliary systems. The roll structure beneath the skin protects the driver if the car overturns.'],
 ['Diffuser','Expanding channel','Rear floor exit','The rising floor lets the air slow down and recover pressure. Make the ramp too steep and the flow can separate, reducing rear grip just when the driver needs stability.'],
 ['Rear wing','Variable flap angle','Rear axle','The upper wing generates rear load at speed. Opening the flap reduces drag. Matching that change at the front helps keep the aerodynamic balance predictable as both wings move.'],
 ['Steering wheel','Differential settings','Corner entry and exit','The driver can change how strongly the differential resists a speed difference between the rear wheels. More locking under power can limit inside wheelspin, but it can also make the car reluctant to turn.'],
 ['Brakes','325–345 mm','Front disc diameter','With the wheels removed, look for the caliper wrapped around the disc. Hydraulic pressure squeezes pads against both faces. Friction converts motion into heat, and internal passages carry cooling air through the disc.'],
 ['Transmission','8 forward ratios','Gearbox and final drive','After the gearbox multiplies torque, the differential splits it between two driveshafts. Follow the shafts to the rear hubs. In a corner the outside tyre travels farther and needs to turn faster.']
]
const details=[
 ['Setup change','More flap angle can sharpen turn-in while costing straight-line speed.'],
 ['Air path','Look between the front wheels. The raised underside leaves a route towards the leading edge of the floor.'],
 ['2026 tread widths','Compared with 2025, the fronts are 25 mm narrower and the rears 30 mm narrower.'],
 ['Two jobs','Wishbones locate the hub. A separate rod transmits movement to an inboard rocker, spring and damper.'],
 ['Load path','The halo feeds forces into a carbon-fibre survival cell surrounding the driver. The headrest absorbs energy closer to the helmet.'],
 ['External flow','The hollow below the inlet guides air along the floor edge. Air entering the inlet takes a separate route through the car.'],
 ['Ride height','Too small a gap can restrict flow or let the floor strike the track. A bump can upset both balance and grip.'],
 ['Engine layout','Two banks of three cylinders sit 90° apart. Two intake and two exhaust valves per cylinder give 24 valves.'],
 ['Pressure loss','A tight bend in an intake can disturb the flow. A smoother passage costs space under the engine cover.'],
 ['Viewing tip','Look from below the rear axle. The vertical fences help keep sideways flow from disrupting neighbouring channels.'],
 ['Active aero','Switch between corner and straight modes above. Watch the upper flaps flatten in the low-drag setting.'],
 ['Brake balance','Drivers can also shift the share of braking force towards the front or rear as fuel load and grip change.'],
 ['Rear discs','260–280 mm in diameter. Both axles have a 34 mm maximum disc thickness.'],
 ['Ratio choice','Short gearing gives greater wheel torque at the same engine torque. A taller ratio allows more road speed at the same engine speed.']
]
export const carCover='<img class="car-cover" src="/car-studio.jpg" width="1774" height="887" alt="Scarlet Formula 1 concept car with exposed carbon wings under studio lights">'
export const car={
 title:'Inside an F1 car',category:'Engineering',ref:'Updated 1 January 2027 · Artin Zomorodian',
 body:`<p>What happens between a driver pressing the brake pedal and the car turning into a corner? Explore 14 systems on a 2026 Formula 1 car, from the wing flaps to the rear driveshafts.</p>
 <p class="caption">Drag to rotate. Select a part on the car or in the list, then choose Close-up. Switch aero modes to compare the wing angles.</p>
 <section class="workshop" aria-label="Interactive F1 car">
 <div class="studio"><div id="viewport" role="img" aria-label="Rotatable F1 car. Select parts with the buttons below."></div>
 <span id="part-tag">01 / Front wing</span><button id="flaps" aria-pressed="false" title="Change wing angles">Corner mode</button>
 <div class="angles"><button data-angle="default">3D</button><button data-angle="top">Top</button><button data-angle="side">Side</button><button data-angle="rear">Rear</button><button id="close-look" aria-pressed="false">Close-up</button></div></div>
 <div class="inspection">
 <div class="parts">${parts.map(([name],i)=>`<button aria-pressed="${!i}"><span>${String(i+1).padStart(2,'0')}</span>${name}</button>`).join('')}</div>
 <div class="readout" aria-live="polite">${parts.map(([name,value,label,copy],i)=>`<section ${i?'hidden':''}><h3>${name}</h3><strong>${value}</strong><small>${label}</small><p>${copy}</p><small>${details[i][0]}</small><p>${details[i][1]}</p></section>`).join('')}</div>
 </div></section>
 <p class="caption">Original study model. The bodywork and wing angles are illustrative. Select the engine cover for the power unit or Brakes to remove the wheels.</p>
 <h2>Under the bodywork</h2>
 <p>The 2026 car fits a shorter, narrower envelope. Every millimetre given to a cooling duct is space the designer cannot use for suspension hardware or bodywork. These figures come from the FIA’s 2026 technical regulations, issue 19.</p>
 <dl class="spec-book">${[
   ['3,400 mm','Maximum wheelbase','Measured between the front and rear axle planes.'],
   ['1,900 mm','Width envelope','The basic limit is 950 mm either side of the centreline at legality setup, subject to the FIA’s exceptions.'],
   ['1.6 litres','Turbocharged V6','The permitted displacement range is 1,590 to 1,600 cubic centimetres.'],
   ['350 kW','ERS-K electrical limit','A ceiling on DC power in either direction. Deployment also depends on speed and operating conditions.'],
   ['8 speeds','Forward gears','Fixed gear pairs let the driver match engine speed to road speed.'],
   ['2.5 mm','Minimum brake cooling hole diameter','Larger holes can carry more air but leave less disc material to store heat.']
 ].map(([value,name,note])=>`<div><dt>${name}</dt><dd><strong>${value}</strong>${note}</dd></div>`).join('')}</dl>
 <h2>Where the energy goes</h2>
 <p>As the driver brakes, the rear wheels turn the motor-generator through the drivetrain. It resists rotation and converts part of the car’s kinetic energy into electricity. The rear brake controller adjusts hydraulic pressure as that resistance changes, helping the driver get a consistent response at the pedal.</p>
 <p>On exit the energy flows the other way. Power tells us how quickly the battery is supplying energy. At a constant 350 kW, two seconds would use 700 kJ of electrical energy. Some of it becomes heat before it reaches the wheels.</p>
 <figure class="energy-study"><figcaption>Energy at a constant 350 kW</figcaption>
 <label for="deployment">Deployment time <output id="seconds" for="deployment">2.0 s</output></label>
 <input id="deployment" type="range" min="0" max="8" value="2" step=".1">
 <output id="energy" for="deployment">0.70 MJ</output>
 <p>Move the slider to vary the duration. This example holds power constant and ignores losses, battery limits and speed-dependent restrictions.</p></figure>
 <h2>One corner, three systems</h2>
 <p>Imagine the approach to Bahrain’s first turn. As the wings return to their cornering positions, the driver hits the brakes. The nose dips and the rear rises. That changes the airflow beneath the floor, so suspension settings influence how much rear grip the driver can count on during the stop.</p>
 <p>Near the apex, speed has fallen sharply. At half the speed, a wing produces about a quarter of the load if its angle and the airflow stay the same. Now the tyres and suspension do more of the work. On exit, the driver unwinds the steering before asking the rear tyres to handle full power.</p>
 <figure>${carCover}<figcaption class="caption">Studio illustration · Look for the gap beneath the sidepod inlet and the separate elements of the front wing.</figcaption></figure>
 <h2>Reading the rulebook</h2>
 <p class="caption"><a href="https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_c_technical_-_iss_19_-_2026-06-25.pdf">FIA 2026 Technical Regulations, issue 19</a> · See C2 for dimensions, C5 for the power unit, C9 for the transmission and C11 for brakes.</p>
 <p class="caption"><a href="https://press.pirelli.com/pirelli-testing-in-budapest/">Pirelli’s tyre comparison</a> · <a href="https://www.formula1.com/en/latest/article/2026-power-unit-regulations-explained.7IAt0auc32UkCEFE5ypkTB">Formula 1’s guide to active aerodynamics</a></p>
 <script type="module" src="/car.js?v=2"></script>`
}
