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
 ['Rear wing','Variable flap angle','Rear axle','The upper wing generates rear load at speed. Opening the flap reduces drag. Matching that change at the front helps keep the aerodynamic balance predictable as both wings move.']
]
export const carCover='<img class="car-cover" src="/car-cover.jpg" width="1200" height="600" alt="F1 car in red and carbon, viewed from above">'
export const car={
 title:'Inside an F1 car',category:'Engineering',ref:'Updated 1 January 2027 · Artin Zomorodian',
 body:`<p>Follow the air from the front wing to the tail. Drag to rotate the car, then tap a part or choose its name to see what it does.</p>
 <section class="workshop" aria-label="Interactive F1 car">
 <div class="studio"><div id="viewport" role="img" aria-label="Rotatable F1 car. Select parts with the buttons below."></div>
 <span id="part-tag">01 / Front wing</span>
 <div class="angles"><button data-angle="default">3D</button><button data-angle="top">Top</button><button data-angle="side">Side</button><button data-angle="rear">Rear</button></div></div>
 <div class="inspection">
 <div class="parts">${parts.map(([name],i)=>`<button aria-pressed="${!i}"><span>${String(i+1).padStart(2,'0')}</span>${name}</button>`).join('')}</div>
 <div class="readout" aria-live="polite">${parts.map(([name,value,label,copy],i)=>`<section ${i?'hidden':''}><h3>${name}</h3><strong>${value}</strong><small>${label}</small><p>${copy}</p></section>`).join('')}</div>
 </div></section>
 <p class="caption">Illustrative model based on the 2026 rules. Select the engine cover for the power unit. Internal components and exact team geometry are omitted.</p>
 <h2>One corner, three systems</h2>
 <p>Imagine the approach to Bahrain’s first turn. As the wings return to their cornering positions, the driver hits the brakes. The nose dips and the rear rises. That changes the airflow beneath the floor, so suspension settings influence how much rear grip the driver can count on during the stop.</p>
 <p>Near the apex, speed has fallen sharply. At half the speed, a wing produces about a quarter of the load if its angle and the airflow stay the same. Now the tyres and suspension do more of the work. On exit, the driver unwinds the steering before asking the rear tyres to handle full power.</p>
 <p class="caption">Further reading · <a href="https://www.fia.com/news/new-era-competition-fia-showcases-future-focused-formula-1-regulations-2026-and-beyond">FIA guide to the 2026 regulations</a></p>
 <script type="module" src="/car.js"></script>`
}
