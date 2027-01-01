import { circuitGuide } from './sakhir.mjs'
import { jeddahGuide } from './jeddah.mjs'
import { melbourneGuide } from './melbourne.mjs'
import { japanGuide, chinaGuide } from './asia.mjs'
import { miamiGuide, canadaGuide } from './americas.mjs'
import { monacoGuide, portugalGuide } from './europe.mjs'
import { britishGuide, austrianGuide, belgianGuide, hungarianGuide } from './summer.mjs'
import { monzaGuide,madridGuide } from './september.mjs'
import { technicalProfile } from './technical.mjs'

export const pad = n => String(n).padStart(2,'0')
export const url = n => n===1 ? '/articles/2027-regulations' : '/page/'+n
export const chapters = [
  [1,'Cover','Formula 1 2027'],
  [2,'Field notes','A guide to this issue'],
  [3,'Race distance & calendar','Lap counts at all 24 circuits'],
  [6,'The race weekend','Qualifying, points and tyres'],
  [10,'Power & energy','Fuel, batteries and overtaking'],
  [14,'Car design','Wings, chassis and safety'],
  [17,'Parts & development','Engine quotas, upgrades and testing'],
  [20,'Race control','Flags and penalties'],
  [21,'Inside the factory','Wind tunnels, spending and audits'],
  [24,'The rulebook in practice','Ties, starts and technical checks'],
  [28,'Season outlook','Where 2027 ends and 2028 begins'],
  [29,'Reference & sources','The six FIA rulebooks']
]
export const pages = []
const add = (category,title,body,ref='',dark=false) => pages.push({category,title,body,ref,dark})
const lead = t => '<p class="lead">'+t+'</p>'
const note = t => '<aside>'+t+'</aside>'
const caption = t => '<p class="caption">'+t+'</p>'
const rows = (...items) => '<div class="rows">'+items.map(([h,t])=>'<section><h3>'+h+'</h3><p>'+t+'</p></section>').join('')+'</div>'
const stats = (...items) => '<div class="stats">'+items.map(([n,t])=>'<div><strong>'+n+'</strong>'+t+'</div>').join('')+'</div>'
const bars = (max,...items) => '<div class="bars">'+items.map(([label,n,accent])=>'<div><span>'+label+'</span><i><b style="width:'+n/max*100+'%" class="'+(accent?'accent':'')+'"></b></i><strong>'+n+'</strong></div>').join('')+'</div>'
function table(head, data) {
  const cells = (r,t) => '<tr>'+r.map(v=>'<'+t+'>'+v+'</'+t+'>').join('')+'</tr>'
  return '<div class="table" tabindex="0"><table><thead>'+cells(head.split('|'),'th')+'</thead><tbody>'+data.map(r=>cells(Array.isArray(r)?r:r.split('|'),'td')).join('')+'</tbody></table></div>'
}
const external = (href,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+label+' ↗</a>'
const calendar = 'https://www.formula1.com/en/racing/2027'
const circuits = [
  ['Bahrain','14 Mar',5.412,'bahrain'],['Jeddah','21 Mar',6.175,'saudi-arabia'],
  ['Melbourne','04 Apr',5.278,'australia'],['Suzuka','11 Apr',5.807,'japan'],
  ['Shanghai','18 Apr',5.451,'china'],['Miami','02 May',5.412,'miami'],
  ['Montréal','23 May',4.361,'canada'],['Monaco','06 Jun',3.337,'monaco'],
  ['Portimão','20 Jun',4.653,'portugal'],['Silverstone','04 Jul',5.891,'great-britain'],
  ['Spielberg','11 Jul',4.326,'austria'],['Spa','25 Jul',7.004,'belgium'],
  ['Hungaroring','01 Aug',4.381,'hungary'],['Monza','05 Sep',5.793,'italy'],
  ['Madrid','12 Sep',5.414,'spain'],['Baku','26 Sep',6.003,'azerbaijan'],
  ['Istanbul','03 Oct',5.338,'turkey'],['Singapore','10 Oct',4.927,'singapore'],
  ['Austin','24 Oct',5.513,'united-states'],['Mexico City','31 Oct',4.304,'mexico'],
  ['São Paulo','07 Nov',4.309,'brazil'],['Las Vegas','21 Nov',6.201,'las-vegas'],
  ['Lusail','05 Dec',5.419,'qatar'],['Abu Dhabi','12 Dec',5.281,'united-arab-emirates']
]
function index(start) {
  return caption('<em>●</em> Sprint host &nbsp; / &nbsp; Local race dates and estimated laps')+
    table('Rd|Circuit|Race|Km|Old|Change|New',circuits.slice(start,start+12).map(([name,date,km,slug],i)=>{
      const n = i+start+1
      const laps = limit=>Math.floor((n===8?260:limit)/km)+1
      const sprint = [1,3,4,7,8,10,14,21,23,24].includes(n)
      return [pad(n), (sprint?'<em>●</em> ':'')+external(calendar+'/'+slug,name), date,km.toFixed(3),laps(305),laps(290)-laps(305),laps(290)]
    }))
}

add('Cover','Formula 1 2027','', '',true)
add('Field notes','15 km shorter, four more Sprints',
  lead('In Bahrain, the final three laps could give a driver on fresh tyres just enough time to catch a rival. This year the flag could fall on lap 54 instead of 57. The same circuit gets its first Sprint.')+
  '<div class="chapterList">'+chapters.slice(2).map(([n,title,detail])=>'<a class="jump" href="'+url(n)+'"><em>'+pad(n)+'</em><b>'+title+'</b><span>'+detail+'</span>↗</a>').join('')+'</div>'+
  caption('23 December 2026 · This edition draws on six FIA volumes dated 10 December. Models and examples illustrate how the rules could play out.'),
  'FIA B2.5.2 / C5.2 / F1 calendar')
add('Race distance','Where does the race end?',
  '<div class="bigstat">305 <span>→</span> <em>290</em> <small>km</small></div>'+
  lead('The race ends after the fewest whole laps that take the field beyond 290 km. Exactly 290 km means one more lap. Monaco keeps its 260 km threshold.')+
  table('Bahrain model|Laps|Distance|Result',['One lap short|53|286.836 km|Keep racing','New rule|54|292.248 km|Finish','Old rule|57|308.484 km|3 extra laps'])+
  caption('At 5.412 km per lap, the difference is 16.236 km. The threshold itself falls by 4.92%.')+
  rows(['Against the clock','The two-hour limit runs from the start. Each event also has a cut-off time. When either limit is reached, the flag comes at the end of the following lap, up to the scheduled distance.'],
  ['Unusual starts','For formation laps behind the safety car, subtract the number of those laps minus one. Each separate extra formation lap also shortens the race by one lap.']),
  'B2.5.2–3 / B5.9–10 / App. B1',true)
add('Circuit index / 01','From Bahrain to Spa',index(0)+
  note('At Silverstone, 49 laps cover only 288.659 km. That makes lap 50 essential. At Spa, cutting two laps saves 14.008 km.')+
  caption('Both columns use the same 2027 track lengths. Divide the threshold by the lap length, discard the fraction and add one. Monaco uses 260 km in both columns.'),
  'Model / B2.5.2 / Formula 1 calendar')
add('Circuit index / 02','From Hungary to Abu Dhabi',index(12)+
  note('Across 24 Grands Prix, the model drops from 1,426 to 1,362 laps. Eighteen tracks lose three laps, five lose two and Monaco stays level. That saves roughly 338 km.')+
  caption('These are estimates. The model leaves out start-line offsets, circuit changes, stoppages and Sprint laps.'),
  'Model / B2.5.2 / Formula 1 calendar')
add('Weekend format','One hour to set up the car',
  lead('Ten of the 24 weekends include a Sprint. That gives teams one hour of practice to settle ride height, wing balance and tyre behaviour before the first qualifying session.')+
  table('Format|Day one|Day two|Day three',['Standard|FP1 and FP2|FP3 and qualifying|Grand Prix','Sprint|FP1 and Sprint qualifying|Sprint and qualifying|Grand Prix'])+
  table('Qualifying|Q1|Q2|Q3',['Grand Prix|18 min|15 min|13 min','Sprint|12 min|10 min|8 min','Cars in session|22|16|10'])+
  caption('With 22 entries, six cars drop out after each of the first two sessions. Seven minutes separate sessions. Dry Sprint qualifying starts on new mediums in SQ1 and SQ2, then switches to softs.')+
  rows(['The 107% rule','If the fastest Q1 time is 90 seconds, the cut-off is 96.3. An eliminated driver outside that limit in the dry needs permission from the stewards to race.'],
  ['Two setup freezes','Parc fermé runs from the first Sprint qualifying outing to the Sprint start, then from main qualifying to the Grand Prix. Between them, teams can use Sprint data to adjust the car.'])+
  note('A normal Sprint exceeds 100 km. It has a one-hour time limit, or 90 minutes including suspensions.'),'B1.7.3 / B2.1–4 / B3.5 / B6.3.9')
add('Points system','How many points are in play?',
  stats(['680','Maximum for a driver who wins all 24 Grands Prix and 10 Sprints at full points. Four additional Sprints raise the ceiling by 32.'])+
  table('Place|Under 25%|25%+|50%+|75%+|Sprint',[
    '1|6|13|19|25|8','2|4|10|14|18|7','3|3|8|12|15|6','4|2|6|10|12|5','5|1|5|8|10|4','6|–|4|6|8|3','7|–|3|4|6|2','8|–|2|3|4|1','9|–|1|2|2|–','10|–|–|1|1|–'])+
  caption('For a shortened Grand Prix, use the highest distance threshold the leader reached. Sprints require at least half distance.')+
  rows(['Green laps','The leader must complete at least two full consecutive laps without a safety car or virtual safety car for points to count.'],
  ['Classification','Take 90% of the winner’s laps and round down. If the winner completes 54 laps, a driver needs 48 to be classified. Points still depend on position.']),
  'A2.1–2 / B2.3.5 / B2.5.5 / F1 calendar',true)
add('Tyre allocation','Two compounds, one decision',
  '<img class="pit" alt="The pit crew changes a slick tyre on a red car" src="/pit.jpg">'+
  table('Sets per driver|Hard|Medium|Soft|Inter|Wet',['Standard|2|3|8|5|2','Sprint|2|4|6|6|2','Standard with tyre test|2|3|7|5|2'])+
  caption('The base allocation excludes dedicated test tyres and conditional extras.')+
  rows(['Dry races','A driver who never uses intermediates or wets must run at least two slick compounds, including one mandatory race specification. The penalty is disqualification, or 30 seconds if the race stops and never restarts.'],
  ['Wheel rims','From the start of each race’s parc fermé period to the finish, teams use one front rim specification and one rear. They can still change wheels and tyre compounds.']),'B6.2.4 / B6.3.6–9 / B8.3 / C10.7')
add('Strategy model','Is a second stop worth it?',
  lead('Imagine switching from mediums to hards at the end of lap 22 in Bahrain. The second set now has to last 32 laps instead of 35. The three laps that disappear are the hardest on the tyres.')+
  '<div class="stints">'+[35,32].map((h,i)=>'<div><span>'+(i?290:305)+' km</span><b>22 M</b><b style="flex:'+h+'">'+h+' H</b></div>').join('')+'</div>'+
  caption('One-stop strategies. Yellow shows the medium stint, white the hard. The pit stop comes at the end of lap 22.')+
  rows(['Pitting on lap 42','A second stop costs 21 seconds in this example. At the old distance the driver has 15 laps to recover that time. The shorter race leaves only 12.'])+
  stats(['1.40 s','Gain per lap with 15 laps left'],['1.75 s','Gain per lap with 12 laps left'],['+25%','Increase in the required gain'])+
  caption('These gains only break even. Traffic, tyre warm-up, uneven wear and safety cars could all change the answer.'),
  'Model / Bahrain / B2.5.2 / B6.3.6',true)
add('Fuel energy flow','More energy for the V6',
  lead('The 1.6-litre, 90-degree V6 stays. The change is how much chemical energy the fuel may carry into the engine each hour. The peak rises 5%, from 3,000 to 3,150 MJ/h.')+
  '<figure class="fuel"><svg viewBox="0 0 480 172" role="img" aria-label="Fuel energy limit rises with RPM and levels off at 10,500"><path d="M42 12V145H468M42 30H468M42 68H468M42 106H468M375 12V145" fill="none" stroke="currentColor" opacity=".25"/><path d="M42 143 375 30H468" stroke="#85898b" stroke-width="3" fill="none"/><path d="M42 137 375 19H468" stroke="currentColor" stroke-width="3" fill="none"/><g font-size="11" fill="currentColor"><text x="2" y="34">3000</text><text x="2" y="72">2500</text><text x="2" y="110">2000</text><text x="42" y="164">5000</text><text x="269" y="164">9000</text><text x="353" y="164">10500</text><text x="428" y="164">12000</text><text x="414" y="12">2027</text><text x="414" y="47" fill="#777">2026</text></g></svg></figure>'+
  caption('Fuel energy in MJ/h against engine speed in rpm, before partial-load limits. Below 10,500 rpm, multiply rpm by 0.284 and add 168. The 2026 figures were 0.27 and 165.')+
  rows(['At 9,000 rpm','The limit climbs from 2,595 to 2,724 MJ/h. At peak flow the extra 150 MJ/h represents 41.7 kW of chemical power. How much reaches the wheels depends on efficiency.'],
  ['Turbo pressure','Absolute intake pressure must stay below 5 bar, up from 4.8. The maximum geometric compression ratio is 16, checked at 130°C with a 1.2 deduction for specified sealed volumes.'])+
  note('Advanced sustainable fuel rules remain in force. The car must be able to supply a 0.7-litre sample throughout the event. Normal flow per cylinder is capped at 550 MJ/h.'),'C5.1–4 / C6.5.2 / C16 / 2026 C5.2')
add('ERS-K / Power','One motor, three power limits',
  lead('The kinetic energy recovery system can handle up to 375 kW of DC power. When the driver accelerates, a different set of limits determines what the motor can deliver.')+
  bars(375,['System ceiling',375],['Overtake mode',350,true],['Normal racing',300],['Restricted zones',250])+
  caption('Power in kW. The qualifying limit is 300 kW during restricted periods. Selected sections in races and Sprints can impose a 250 kW limit.')+
  stats(['+50 kW','The possible gap in electric power between a chasing car and a defending car outside restricted sections.'])+
  rows(['The 2026 baseline','The previous absolute limit was 350 kW. Ordinary deployment could also reach 350 kW before speed-dependent reductions. The new system can recover faster while normal deployment falls.'],
  ['At the end of the straight','Speed curves for normal and low-grip conditions appear in a separate FIA document. Track layout, battery charge and drag still determine how fast each car arrives.']),'C5.2.7–9 / C5.12 / B7.2 / FIA-F1-DOC-111',true)
add('Energy budget','How much charge per lap?',
  lead('The permitted swing between the battery’s highest and lowest charge grows from 4 to 4.5 MJ. A driver can draw energy and recover it several times on a single lap.')+
  bars(10,['2026 charge window',4],['2027 charge window',4.5,true],['Base recovery per lap',8.5],['Special laps',10])+
  caption('All values in megajoules. The first pair measures stored energy. The second pair measures total input over a lap.')+
  rows(['Track limits','On low-recovery circuits the base ceiling can drop to 7 MJ. In qualifying the FIA can lower it to 4 MJ under specific conditions. A reduction is possible at up to 12 events, with only four below 5 MJ.'],
  ['The 10 MJ laps','These include reconnaissance, formation and safety car laps, plus qualifying out-laps and slow laps identified by the control unit. Behind the safety car in low grip, the recovery cap falls away.'],
  ['Overtake allowance','An eligible driver may recover up to 0.5 MJ extra per lap. The car still has to harvest that energy.'])+
  note('In an ideal system, 0.5 MJ would sustain a 50 kW advantage for ten seconds. Losses and speed limits change the result.'),'C5.2.9–12 / B7.2.1')
add('Overtake mode','Where is the gap measured?',
  lead('A driver who catches the car ahead just beyond the yellow line may already have missed the chance to use overtake mode. The timing loop and the activation line do two different jobs.')+
  '<div class="trackDiagram"><span>01 &nbsp; Detection</span><span>02 &nbsp; Activation</span><svg aria-hidden="true" viewBox="0 0 540 108"><defs><g id="car"><path fill="currentColor" d="M0 0h5v6h12l4-3h11l12 5 10 1V1h5v26h-5v-9l-13 2-10 4H17v-3H5v6H0z"/><path fill="#151617" d="M7 0h10v8H7zm0 20h10v8H7zM43 0h9v8h-9zm0 20h9v8h-9z"/><ellipse cx="32" cy="14" rx="6" ry="4" fill="#151617"/></g></defs><g color="#ff382b"><use href="#car" x="53" y="12"/><use href="#car" x="338" y="12"/></g><g color="#f8f5ea"><use href="#car" x="142" y="66"/><use href="#car" x="418" y="66"/></g></svg></div>'+
  rows(['01 / Detection','During a race or Sprint, the time gap at the detection line must be below the event threshold. The driver then needs confirmation from the control system before using the mode at the activation line.'],
  ['02 / Restarts','At the start or restart, the leader must first cross the detection line. A safety car disables the system until everyone crosses the control line after it enters the pit lane.'],
  ['03 / Low grip','In officially declared low grip, overtake mode switches off. Boost may only prevent a reduction in maximum requested power.'])+
  caption('The FIA sets the threshold and line positions at least four weeks before each event, subject to exceptional safety changes. When enabled in practice and qualifying, the mode has no following-distance requirement.'),'B7.2.1–4 / C5.2.8 / C5.12.4–7',true)
add('Active aero','A quicker change of angle',
  stats(['300 ms','The front wing and rear flap have a quarter less time to move between positions. The clock starts with the command and stops when the position sensor confirms the change.'])+
  '<div class="wings">'+['Corner','Straight'].map((s,i)=>'<figure>'+s+'<svg viewBox="0 0 225 90" aria-hidden="true"><path d="M14 75Q5 65 111 60Q12 86 14 75" fill="currentColor"/><g fill="#df2b20" transform="rotate('+(i?0:-19)+' 110 60)"><path d="M109 60Q106 54 165 49Q110 70 109 60M163 49Q163 42 213 36Q168 56 163 49"/></g></svg></figure>').join('')+'</div>'+
  caption('Schematic wing profile. Red marks the moving elements.')+
  rows(['Full activation','In a permitted zone, the driver switches both wings to their low-drag setting. Both return for the corner. The gap to another car plays no part.'],
  ['Partial activation','In low grip, designated zones allow only the front wing to change. The rear flap holds its corner position to keep more load over the rear axle.'])+
  note('At 300 km/h, a car travels 25 metres in 300 milliseconds. That is 8.3 metres less than during the old 400 ms window.'),'C3.10.10 / C3.11.6 / C3.18 / B7.1')
add('Chassis / Gearbox','Measuring the car',
  stats(['3,400','Maximum wheelbase in mm'],['950','Bodywork limit in mm from the centreline on each side'],['82','Minimum driver reference mass in kg including ballast'])+
  caption('The width limit excludes tyres, rims and specified fittings in the official measurement configuration.')+
  table('Minimum mass|Base|Add',['Both qualifying sessions|726 kg|Nominal tyre mass','Other sessions|724 kg|Nominal tyre mass'])+
  rows(['Heat adjustments','The supplier samples tyres to determine nominal mass. A heat hazard adds 5 kg to the affected Grand Prix or Sprint. Timed sessions and the other race at the same event can carry a 2 kg increase.'],
  ['Eight speeds','Teams can change the forward ratio set once in 2027. A return to the original ratios locks them in for the season. Continuously variable transmission remains banned.'],
  ['Floor and brakes','A new plank measures 10 ± 0.2 mm and must retain at least 8 mm at inspection points. Each wheel gets one brake disc up to 34 mm thick. ABS and liquid brake cooling are prohibited.'])+
  caption('Customers must have access to a new gearbox by the sixth event counting its race debut, or before the next season starts, whichever comes first.'),'C2.3 / C3.6 / C4 / C9.4–6 / C10–11')
add('Safety systems','Three tethers per wheel',
  lead('Suspension arms can break in a heavy crash. Three independent tethers must keep each wheel attached to the car. Each must absorb at least 3 kJ and together they must absorb at least 15 kJ.')+
  '<svg class="wheel" viewBox="0 0 440 116" role="img" aria-label="Three independent tethers, each rated at 3 kilojoules or more"><circle cx="75" cy="58" r="46" fill="none" stroke="#393c40" stroke-width="20"/><circle cx="75" cy="58" r="30" fill="none" stroke="#95999b" stroke-dasharray="12 3" stroke-width="12"/><circle cx="75" cy="58" r="13" fill="#858a8e"/>'+[15,58,101].map((y,i)=>'<path d="M75 58L310 '+y+'" stroke="#ff392a" stroke-width="2"/><text x="325" y="'+(y+5)+'" fill="currentColor">0'+(i+1)+' / ≥ 3 kJ</text>').join('')+'</svg>'+
  caption('Three tethers at the individual minimum would total just 9 kJ. The system has to absorb another 6 kJ.')+
  rows(['Beyond tensile strength','With 40% elongation and the secondary roll structure in place, each tether alone must keep the wheel away from the driver’s head. Failure at one attachment must leave the others intact.'])+
  stats(['7 s','Driver exit including steering wheel removal'],['12 s','Total time to exit and refit the wheel'],['70 kN','Pull requirement per attachment within the test cone'])+
  caption('The driver starts fully equipped and belted. The steering wheel must work once refitted. Separate tests cover frontal impact, side loads, roll protection, steering column and rims.'),'C12.5.1 / C13.2–10 / C14.4 / C15',true)

add('Power unit pool','What does engine five cost?',
  lead('The base allocation tells only part of the story. For 2026 through 2028, the next clause adds one unit per category for each driver.')+
  table('Component|Base|Extra|2027',['Combustion engine|3|1|4','Turbocharger|3|1|4','Exhaust set|3|1|4','Energy store|2|1|3','Control electronics, each type|2|1|3','MGU-K|2|1|3'])+
  stats(['10 + 5','The first excess component in each group costs ten Grand Prix grid places. Each further unit in that group costs five more.'])+
  rows(['One weekend','A fifth engine and fifth turbo together cost 20 places. A total above 15 sends the driver behind the other classified drivers.'],
  ['Carry-over','A replacement driver inherits the remaining pool. The four parts of an exhaust set count separately. A new supplier should also check the special provision in the third clause.']),'B8.2.2–6 / B2.5.4 / App. C4')
add('ADUO / Test bench','Room to catch up',
  lead('The FIA compares each manufacturer’s combustion engine performance index with the best of the same period. A deficit can unlock development upgrades, more bench time and financial adjustments.')+
  stats(['01–06','First review window'],['07–12','Second review window'],['13–18','Third review window'])+
  table('Index gap|Upgrades now|Next season|Extra hours',['Under 2%|0|0|0','2 to under 4%|1|1|70','4 to under 6%|2|2|110','6 to under 8%|2|2|150'])+
  caption('Selected examples. A 9% gap gives 190 hours and an 11% gap gives 230 per period. The index measures engine performance, independent of lap time.')+
  rows(['What adds up','Technical upgrade allowances do not accumulate during the season. Additional hours do, and a manufacturer may declare how to split them across two seasons.'],
  ['Less base time','The combustion engine running allowance falls from 860 hours to 785, a cut of about 8.7%. Running time and bench occupancy are separate measures.'])+
  caption('A major calendar change can reset the windows. The technical appendix allows for review of the thresholds and index precision.'),'App. C5 §4 / F5.2.7 / E4.1.1(t)')
add('Testing programme','Four days to try the new car',
  stats(['24–27','February 2027 in Bahrain. Each team can run one car per day at the public pre-season test. The supplier may request one day for wet tyres.'])+
  rows(['Older machinery','Teams get up to 20 days a year with one previous car per day. Entered or intended championship drivers share 1,000 km over at most four days. Testing at a circuit stops 60 days before its race.'],
  ['New circuits','A longer restriction applies at venues absent for two years or substantially changed in the FIA’s view. The calendar approval date matters here.'],
  ['Tyres and rookies','Tyre testing outside race weekends has a combined limit of 40 single-car days. At the one-day end-of-season test each team runs two cars, one for next year’s tyres and one for young drivers.'],
  ['Practice seats','Twice per car, a suitably licensed driver with at most two Grand Prix starts must take part in FP1 or FP2.'],
  ['Track staff','The normal limit is 60 operational staff, with an exception near the start. Exemptions for the three curfew periods drop from six, five and four to five, four and three.'],
  ['Factory breaks','The summer shutdown lasts 14 consecutive days in July or August, or 13 in a 17-day gap between events. Another nine days start on 24 December.']),'B1.7.3 / B9.2–5 / B11.2–3 / F3.1')
add('Race control','From yellow flags to penalties',
  lead('The white line defines the track. As long as some part of the car touches it, the car is in bounds. The painted kerb beyond it is outside. A driver must rejoin safely without gaining a lasting advantage.')+
  rows(['Yellow flags','One yellow requires a clear reduction in speed and readiness to change direction. Double yellows mean slow significantly and be prepared to stop. In practice and qualifying that lap time is deleted.'],
  ['Safety car','Under a virtual safety car, drivers observe minimum sector times. Behind a physical safety car, the field forms a queue. Both procedures allow passing only in specified circumstances.'],
  ['Red flag','Passing stops, pit exit closes and cars return slowly to the pits. The race director selects a standing or rolling restart.'])+
  table('Penalty|During the race|After the finish',['5 or 10 seconds|Stop with no work on the car|+5 or 10 s','Drive-through|Pass through the pits|+20 s','Stop and go|Separate 10-second stop|+30 s'])+
  caption('The usual pit speed is 80 km/h, subject to the race director. Fuel cannot be added or removed between leaving for reconnaissance and the end signal. The FIA can announce a reconnaissance lap cap at least four weeks in advance.'),'B1.6.3 / B1.8–9 / B5.1–2 / B5.12–15')
add('Wind tunnel / ATR','The champion gets 144 fewer runs',
  lead('The leading constructor gets 70% of the baseline aerodynamic testing allowance. Teams in tenth or lower and newcomers get 115%. The same scale affects both wind tunnel work and computer simulation.')+
  '<div class="columns">'+Array.from({length:10},(_,i)=>'<div><b>'+(224+16*i)+'</b><i style="height:'+(56+8*i)+'px"></i>P'+(i+1)+(i===9?'+':'')+'</div>').join('')+'</div>'+
  caption('Wind tunnel runs per testing period. Each position adds five percentage points to a base of 320 runs.')+
  table('Resource per period|P1|P7|P10+',['Wind-on hours|56|80|92','Tunnel occupancy hours|280|400|460','New 3D geometries|1,400|2,000|2,300'])+
  rows(['Which standings?','The previous season’s final order sets the first three periods. For the next three, use the standings at the close of the third period.'],
  ['Counting runs','At four hours, if air speed still exceeds 5 m/s, another run starts immediately. Broader testing revisions arrive in 2028.']),'F4.1 / F4.2.2 / F4.6.1 / App. F2',true)
add('Cost cap / USD','Two caps, two accounts',
  lead('The team building the car and the manufacturer building the power unit report their spending separately, even when the same name appears on both buildings.')+
  stats(['$215 M','Team baseline for up to 24 events'],['$190 M','Power unit maker from its first season'],['$148.5 M','Annual manufacturer baseline for the three years before entry'])+
  caption('US dollars before indexing, adjustments and exclusions. A Sprint does not add an event to the team cap formula.')+
  rows(['Exclusions','Direct marketing and F1 driver compensation appear in the company accounts but the cost cap calculation excludes them.'],
  ['Engine adjustments','Technical upgrades have a $3 million downward adjustment across 2026 and 2027 combined, plus another $3 million across 2027 and 2028. The declared allocation determines each year’s share.'],
  ['Material overspend','For teams the dividing line between minor and material overspending is 2%. For power unit manufacturers it is 5%. Even a minor overspend is a breach.'])+
  note('At the unadjusted team cap, 2% equals $4.3 million. A finding of material overspend requires a constructors’ points deduction and a financial penalty.'),'D4–6 / D10.3 / E2.3 / E4.1.1(v) / E8.3–4')
add('Access / Audit','Who can see the data?',
  lead('Imagine an engineering company making parts for a Formula 1 team and a road car. If both groups can open each other’s drawings, how can an auditor tell which project paid for the work?')+
  stats(['3×','Where the separation rule applies, a team that fails to comply must add three times the affected staff’s annual compensation to its relevant costs.'])+
  rows(['Workspace','Restricted areas for F1 work and other projects stay separate. Teams keep a rolling three-year record of permissions and access to shared restricted spaces where required.'],
  ['Digital access','From 1 January, restricted systems need an audit trail. The technology chief, finance chief and team principal sign an IT separation document for each applicable period.'],
  ['Staff moves','Teams report relevant transfers quarterly. A new employee must leave the former employer’s data behind. The component category determines which designs and technical knowledge may transfer.'])+
  note('For an affected employee earning $200,000 a year, the adjustment would add $600,000 to the cap calculation.'),'A5.7 / A6–8 / C17–18 / D5–6 / F6.1–4')
add('Championship','When points are level',
  lead('Two drivers finish the year level on points. One has more Sprint wins. The other has more Grand Prix victories. The Grand Prix count comes first.')+
  table('Example|Points|GP wins|Seconds|Result',['Driver A|380|6|4|Champion','Driver B|380|6|3|Runner-up'])+
  caption('After wins come second places, thirds and so on. If the tie holds, repeat the comparison with qualifying results. Both cars contribute to a constructor’s total.')+
  rows(['Entries','The championship spans eight to 24 events. Each team enters two cars, with a maximum field of 24. A team can normally race up to four drivers in Grands Prix over the season.'],
  ['Driver numbers','The range is 1 to 99 excluding 17. The champion may use 1. Drivers must request changes in writing before the entry list appears. The forward-facing number must be at least 160 mm high with a 25 mm stroke.'],
  ['Spot the teammate','Both cars and both sides must look substantially alike. Paintwork must preserve the body shape. One car carries a predominantly fluorescent yellow camera above the roll structure.'])+
  caption('When no points are awarded, the podium ceremony is cancelled. Scheduled television interviews still go ahead.'),'A2.1–4 / A3–4 / B1.7 / B10.2')
add('Start procedure','Before the five lights go out',
  '<div class="lights">'+[0,1,2,3,4].map(i=>'<span><i></i>+'+i+' s</span>').join('')+'</div>'+
  caption('The first red light starts the sequence. The others illuminate a second apart. After the fifth, the starter decides when all five go dark.')+
  table('To formation lap|On the grid',['40 min|Grand Prix pit exit opens for ten minutes.','30 min|Sprint pit exit opens for five minutes and one reconnaissance lap.','10 min|Only drivers, officials and technical staff remain.','5 min|Wheels fitted and tyre blankets disconnected.','3 min|Up to 16 people per team remain.','1 min|Teams start the engines and clear equipment.','15 sec|Crew contact or attached equipment means a pit-lane start.'])+
  rows(['Blue to red','Once all cars return and stop on the grid, blue lights flash for five seconds before the red sequence. Practice starts are forbidden on the formation lap.'],
  ['Electric assistance','The motor generally joins a standing start from 50 km/h. Exceptions cover FIA minimum acceleration commands and stall prevention after the start signal.'])+
  note('Unauthorised setup changes in parc fermé also require a pit-lane start. Sporting Appendix 2 lists permitted work.'),'B3.5 / B5.2–11 / C5.2.11–12',true)
add('Load / Deflection','How far can the wing flex?',
  lead('An active wing moves on command. A flexible wing bends under load. To measure that second movement, inspectors apply a downward force and measure the change relative to the survival cell.')+
  bars(20,['Symmetric · 2026',15],['Symmetric · 2027',10,true],['One side · 2026',20],['One side · 2027',15,true])+
  caption('Maximum movement in millimetres. One test applies 1,000 N to each side simultaneously. The other applies 1,000 N to one side alone.')+
  note('The symmetric limit drops by a third. With a linear response, minimum effective stiffness at the test point rises from 66.7 to 100 N/mm. Track downforce depends on other factors too.')+
  rows(['Materials','The revised wording specifies magnesium alloys with aluminium and zinc for rims and permitted aluminium for brake calipers. Dampers must respond to motion at their ends, independent of inputs such as body acceleration.'],
  ['Front and rear','Tyre mounting widths are 315 mm at the front and 401.3 mm at the rear, both within 0.5 mm. Front brake discs measure 325–345 mm in diameter against 260–280 mm at the rear.']),'C3.18.2 / C10.4–7 / C11.3 / C15.3 / 2026 C3.18.2')
add('Technical scrutiny','From fuel samples to design files',
  lead('After a race, scrutineers can ask three questions. Does the fuel match the approved sample? Did data travel through the permitted channels? Does the team have the right to use the design?')+
  table('Fuel property|Minimum|Maximum|Unit',['Research octane number|95|102|RON','Lower heating value|38|41|MJ/kg','Density at 15°C|720|785|kg/m³','Oxygen by mass|6.70|7.10|%'])+
  caption('Selected specifications from Article 16. The official result depends on the prescribed method and corrections in the table notes.')+
  rows(['Telemetry','The car sends data through the designated FIA system. The reverse direction is limited to authorised signalling and exchanges needed to establish communications. Tyre pressure and temperature sensors use a designated supplier.'],
  ['Design ownership','Teams develop the conceptual design of their listed components. Outsourcing has separate conditions. Standard, transferable, open-source and prescribed components each follow their own rules.'],
  ['Investigations','General Appendix 3 covers access to devices and challenges to FIA requests. During an objection, preserving or copying a device is distinct from examining its contents. Confidentiality rules govern disclosure.']),'C6–8 / C10.7.4 / C16–18 / A5.7 / A8.2 / App. A3')
add('Season outlook','One year at a time',
  lead('Look near the end of the 2027 sporting rules and you may find the old 305 km figure. Check the appendix date. That page covers the following season.')+
  table('Measure|2026|2027|2028 plan',['Grand Prix threshold · km|305|290|305','Fuel energy · MJ/h|3,000|3,150|3,400','Electric ceiling · kW|350|375|400','Charge window · MJ|4|4.5|5','Intake limit · bar|4.8|5|5.5'])+
  rows(['Across the calendar','Cut 15 km from 23 ordinary races and you lose 345 km. Add four Sprints at roughly 100 km each and the net change is about 55 km more. This comparison keeps the calendar fixed and ignores rounding to whole laps.'],
  ['At the first race','Watch the gap at detection, the tyres and the point where electric power tails off. A driver may qualify for overtake mode but run low on charge before the end of the straight.'])+
  note('The 2027 car keeps its hybrid V6. The V8 belongs to the 2030 framework, with detailed rules to follow.'),'B App. 5 / C App. 7 / F App. 2 / WMSC 10.12.2026',true)

const books = [
  ['General provisions','a_general_provisions','01',88],
  ['Sporting regulations','b_sporting','02',95],
  ['Technical regulations','c_technical','05',285],
  ['Team finances','d_financial_-_f1_teams','01',67],
  ['Power unit finances','e_financial_-_pu_manufacturers','01',61],
  ['Operational regulations','f_operational','02',71]
]
function source(letter) {
  const [,name,issue] = books[letter.charCodeAt(0)-65]
  return 'https://www.fia.com/system/files/documents/fia_2027_f1_regulations_-_section_'+name+'_-_iss_'+issue+'_-_2026-12-10.pdf'
}
function refs(letter, list, start=1) {
  return '<section><h3>'+books[letter.charCodeAt(0)-65][0]+'</h3>'+list.map(([p,t],i)=>'<a target="_blank" rel="noopener noreferrer" class="jump" href="'+source(letter)+'#page='+p+'"><em>'+letter+(i+start)+'</em><b>'+t+'</b><small>'+pad(p)+' ↗</small></a>').join('')+'</section>'
}
const explanation = caption('Choose a heading to open the corresponding FIA rulebook. The number on the right is the page in that volume.')
add('Reference / A + B','Championship and racing',explanation+
  '<div class="refs">'+refs('A',[[5,'General principles'],[9,'Championship and points'],[13,'Entries and licences'],[17,'Sporting integrity'],[19,'Roles and responsibilities'],[27,'Investigations and reporting'],[31,'Hearings and penalties'],[39,'Confidentiality and privacy'],[42,'Enforcement and interpretation']])+
  refs('B',[[4,'Event organisation and officials'],[17,'Format and timing'],[25,'Scrutineering and parc fermé'],[31,'Timed sessions'],[33,'Sprint and Grand Prix'],[54,'Tyre restrictions'],[61,'Movable wings and energy'],[65,'Cars and component pools'],[69,'Personnel limits'],[72,'Media and ceremonies'],[76,'Testing outside events']])+'</div>'+
  note('For permitted parc fermé work and podium protocol, see pages 86 and 91 of the sporting rules. Power unit, fuel and oil supply requirements start on page 75 of the general provisions.'),'FIA 2027 / A issue 01 / B issue 02')
add('Reference / C','The technical rulebook',explanation+
  '<div class="refs">'+refs('C',[[8,'Compliance principles'],[11,'Coordinates and dimensions'],[14,'Aerodynamic components'],[66,'Mass and ballast'],[69,'Power unit and energy'],[94,'Fuel system'],[98,'Oil, cooling and intake'],[99,'Sensors and telemetry'],[109,'Transmission']])+
  refs('C',[[118,'Suspension, steering and wheels'],[130,'Brakes'],[132,'Survival cell'],[143,'Safety structures and approval'],[167,'Safety equipment'],[172,'Materials and construction'],[185,'Fuel and engine oil'],[192,'Car component classes'],[202,'Power unit component classes']],10)+'</div>'+
  '<h3>Selected appendices</h3>'+[[226,'C2','Bodywork reference volumes'],[247,'C4','Power unit supply perimeter'],[259,'C5','Approval and upgrades'],[280,'C7','Changes for future seasons']].map(([p,c,t])=>'<a class="jump" target="_blank" rel="noopener noreferrer" href="'+source('C')+'#page='+p+'"><em>'+c+'</em><b>'+t+'</b><small>'+p+' ↗</small></a>').join(''),
  'FIA 2027 / C issue 05 / Appendices C1–7')
add('Reference / D + E + F','Spending, testing and oversight',explanation+
  '<div class="refs">'+refs('D',[[4,'General principles'],[6,'Team duties'],[7,'Staff duties'],[8,'Cost cap'],[10,'Exclusions'],[15,'Adjustments'],[22,'Reporting'],[23,'Cap administration'],[29,'Adjudication panel'],[35,'Team breaches'],[38,'Staff breaches'],[39,'Team penalties'],[41,'Staff penalties'],[42,'New entrants']])+
  '<div>'+refs('E',[[3,'General principles'],[5,'Obligations and cap'],[8,'Exclusions'],[12,'Adjustments'],[21,'Reporting'],[23,'Cap administration'],[29,'Adjudication panel'],[33,'Types of breach'],[36,'Penalties']])+
  refs('F',[[3,'Reserved article'],[4,'Environmental standards'],[5,'Factory shutdowns'],[8,'Aerodynamic testing'],[19,'Power unit test benches'],[30,'Workspace and IT separation']])+'</div></div>'+
  caption('The operational volume reserves its first article. The 2028 aerodynamic testing changes begin on page 47.'),'FIA 2027 / D issue 01 / E issue 01 / F issue 02')
add('Sources / 2027','Sources and methodology',
  lead('This English edition adapts the Rosha guide of 23 December 2026. It draws on six FIA volumes dated 10 December 2026, covering 667 pages.')+
  table('FIA|Regulations|Issue|Pages',books.map(([title,,issue,num],i)=>{
    const id = 'ABCDEF'[i]
    return [id,external(source(id),title),issue,num]
  }))+
  rows(['Further reading',[
    external('https://www.fia.com/regulation/category/110','FIA regulations archive'),
    external(calendar,'2027 calendar and circuit data'),
    external('https://www.formula1.com/en/latest/article/formula-1-reveals-calendar-for-2027-season-with-10-sprint-events.5J8ePLyjRuMyWEIDNUKgY4','Formula 1 Sprint announcement'),
    external('https://www.fia.com/news/rally-super-licences-and-new-era-v8s-formula-1-confirmed-final-fia-world-motor-sport-council','World Motor Sport Council decisions')
  ].join('<br>')],
  ['Method','The comparison uses the 2026 sporting rules, issue 9, and technical rules, issue 21. It excludes deleted text and separates future amendments. Lap counts use published track lengths.'],
  ['Credits','Original Persian edition by Artin Zomorodian. The cover and pit-stop illustrations were generated with AI for the original issue. English typography uses Anton, Barlow and IBM Plex Mono.'])+
  note('This independent guide summarises the regulations. For an official interpretation, consult the latest FIA text and event notices.'),'Formula 1 / 2027 · End of regulation guide',true)

const podium = [['Piastri',14],['Russell',13],['Norris',10]]
const compounds = [['Soft',295,'#ff584a'],['Medium',517,'#f8cd52'],['Hard',316,'#eef1f5']]
const totalLaps = compounds.reduce((sum,[,laps])=>sum+laps,0)

const paceData = {
 brazil:[1273,4.309,'Norris',69.511,'Albon',72.400,59,'Norris took pole by 0.174 seconds. Albon edged Verstappen by just 0.047 seconds for the fastest race lap.'],
 'las-vegas':[1274,6.201,'Norris',107.934,'Verstappen',93.365,50,'Rain made qualifying much slower than the dry race. Verstappen set the fastest lap as he took the chequered flag.'],
 qatar:[1275,5.419,'Piastri',79.387,'Piastri',82.996,44,'Piastri beat Norris to pole by 0.108 seconds. He set the fastest race lap two laps after his last stop.'],
 'united-arab-emirates':[1276,5.281,'Verstappen',82.207,'Leclerc',86.725,45,'Leclerc set the fastest lap one lap after Piastri recorded his own best time. Only 0.040 seconds separated them.'],
 'united-states':[1271,5.513,'Verstappen',92.510,'Antonelli',97.577,33,'Verstappen beat Norris by 0.291 seconds in Q3. Antonelli set the fastest race lap two laps before Norris came within 0.043 seconds of it.'],
 mexico:[1272,4.304,'Norris',75.586,'Russell',80.052,50,'Norris qualified 0.262 seconds ahead of Leclerc. Russell took the fastest race lap by just 0.046 seconds from Carlos Sainz.'],
  turkey:[1078,5.338,'Bottas',82.998,'Bottas',90.432,58,'Lewis Hamilton qualified fastest in 1:22.868. A ten-place grid penalty put Bottas on pole. The table uses Bottas’s Q3 time. His fastest race lap came on intermediates at the flag.',2021],
  singapore:[1270,4.927,'Russell',89.158,'Hamilton',93.808,48,'Russell beat Verstappen by 0.182 seconds in Q3. Lewis Hamilton set the fastest race lap with 14 laps left.'],
  azerbaijan:[1269,6.003,'Verstappen',101.117,'Verstappen',103.388,50,'Verstappen set his fastest race lap with one lap remaining. Russell came closest, 0.366 seconds behind on his best lap.'],
  italy:[1268,5.793,'Verstappen',78.792,'Norris',80.901,53,'Norris set the race lap record on the very last lap. Even that lap was 2.109 seconds slower than the pole time Verstappen set on Saturday.'],
  spain:[1294,5.414,'Norris',91.824,'Russell',95.587,49,'Norris edged Antonelli by 0.011 seconds in qualifying. On race day George Russell set the benchmark eight laps from the finish.',2026],
  'great-britain':[1277,5.891,'Verstappen',84.892,'Piastri',89.337,51,'Verstappen and Piastri both set 1:25.316 in Q2. In the final session Verstappen found another 0.424 seconds and beat Piastri by 0.103.'],
  austria:[1264,4.326,'Norris',63.971,'Piastri',67.924,59,'Norris was the only driver under 64 seconds in Q3. Charles Leclerc was second, 0.521 seconds behind on one of the shortest laps of the year.'],
  belgium:[1265,7.004,'Norris',100.562,'Antonelli',104.861,32,'Norris beat Piastri to pole by 0.085 seconds over seven kilometres. In the race, Antonelli’s fastest lap came within 0.160 seconds of the circuit record.'],
  hungary:[1266,4.381,'Leclerc',75.372,'Russell',79.409,45,'Leclerc, Piastri, Norris and Russell qualified within 0.053 seconds of one another. Russell beat Piastri to the fastest race lap by just 0.003 seconds.'],
  monaco:[1261,3.337,'Norris',69.954,'Norris',73.221,78,'Norris broke the 70-second barrier in qualifying. With clear road ahead on the last lap of the race, he also set the fastest lap of the afternoon.'],
  portugal:[1066,4.653,'Bottas',78.348,'Bottas',79.865,65,'Bottas won pole by seven thousandths of a second. His fastest race lap came on fresh tyres with only one lap left.',2021],
  miami:[1259,5.412,'Verstappen',86.204,'Norris',89.746,36,'Norris set his fastest lap seven laps after his stop. He was just 0.038 seconds outside Max Verstappen’s 2023 race lap record.'],
  canada:[1263,4.361,'Russell',70.899,'Russell',74.119,63,'Russell set the fastest lap 21 laps into his final stint. He was still finding time as the fuel load fell, even on a well-used set of tyres.'],
  bahrain:[1257,5.412,'Piastri',89.841,'Piastri',95.140,36,'Piastri set both benchmarks. His fastest race lap came four laps after his second stop.'],
  'saudi-arabia':[1258,6.174,'Verstappen',87.294,'Norris',91.778,41,'Norris set the fastest race lap on his way from tenth on the grid to fourth. The 2025 times use the 6.174 km layout.'],
  australia:[1254,5.278,'Norris',75.096,'Norris',82.167,43,'Norris set his best race time just one lap before switching back to intermediates. Changing grip made the dry qualifying pace a distant target.'],
  japan:[1256,5.807,'Verstappen',86.983,'Antonelli',90.965,50,'Antonelli set the race lap record with three laps left. Verstappen’s pole lap was nearly four seconds quicker. Only race laps count towards the record.'],
  china:[1255,5.451,'Piastri',90.641,'Norris',95.454,53,'Norris had already completed 37 laps since his stop when he began his fastest lap. Lower fuel weight helped offset the mileage on his tyres.']
}
function raceResults(slug){
  const [id,,,,,,,,year=2025]=paceData[slug]
  return 'https://www.formula1.com/en/results/'+year+'/races/'+id+'/'+(slug==='turkey'?'tbc':slug==='united-arab-emirates'?'abu-dhabi':slug)+'/'
}
// Winner, classified laps, last stop, and a circuit-specific comparison.
const finishes={
 brazil:['Norris',71,50,'Compare lap 47 for Antonelli with lap 54 for Verstappen. The seven extra laps on the Mercedes tyres amounted to more than 30 km.'],
 'las-vegas':['Verstappen',50,25,'Try lap 2 for Antonelli. His final set covered almost the entire race, while the winner split the distance evenly.'],
 qatar:['Verstappen',57,32,'Each set could cover at most 25 laps in 2025. Lap 32 was the earliest possible final stop with a fresh set. Compare lap 42 for Piastri.'],
 'united-arab-emirates':['Verstappen',58,23,'Move the stop to lap 41 for Piastri. His final stint was less than half the length of the winning run.'],
 bahrain:['Piastri',57,32,'Russell and Norris also stopped on lap 32. With equal distances left, compare how quickly each driver found grip after the stop.'],
 'saudi-arabia':['Piastri',50,19,'Move the stop to lap 29, when Leclerc pitted. That ten-lap difference is more than 60 km on the Jeddah layout.'],
 australia:['Norris',57,44,'Verstappen stayed out until lap 46 as rain returned. In those two laps the choice of tread mattered more than the age of the tyres.'],
 japan:['Verstappen',53,21,'Norris stopped on the same lap. With both cars on the same timetable, the pit exit became part of the fight for the lead.'],
 china:['Piastri',56,14,'Three quarters of the race remained. Move the stop to lap 15 to compare the distance Norris faced on his final set.'],
 miami:['Piastri',57,29,'All three podium finishers stopped on lap 29. Moving the stop by one lap changes the distance by the same amount as in Bahrain.'],
 canada:['Russell',70,42,'Antonelli made his last stop on lap 38. Compare how much farther his set had to travel before the flag.'],
 monaco:['Norris',78,50,'The short lap makes tyre age in laps look deceptive. Compare the distance of this run with 28 laps at Spa.'],
 portugal:['Hamilton',66,37,'Bottas stopped again on lap 64. Set the slider there to see how little running remained for a fastest-lap attempt.'],
 'great-britain':['Norris',52,44,'Hülkenberg switched two laps earlier. On a drying track those extra kilometres can either warm a slick tyre or cost time on wet patches.'],
 austria:['Norris',70,52,'An extra formation lap cut the race to 70 laps. Piastri stopped one lap later and had one fewer trip through the hairpin on his final set.'],
 belgium:['Piastri',44,12,'Norris waited one lap longer. At Spa the price of waiting was another seven kilometres on intermediates.'],
 hungary:['Norris',70,31,'Move the slider to lap 45 for Piastri. The distance between the two stops shows the tyre advantage he carried into the closing laps.'],
 italy:['Verstappen',53,37,'Norris waited until lap 46. Compare the length of his last sprint with the distance the leader had to defend.'],
 spain:['Antonelli',57,14,'A stop on lap 14 left more than 230 km to cover. Move the stop forward five laps to see how much distance that would save on the last set.'],
 azerbaijan:['Verstappen',51,40,'Try lap 27 for Sainz. Each extra lap adds another run through the castle and a full acceleration out of Turn 16.'],
 turkey:['Bottas',58,37,'Verstappen stopped one lap earlier. The winner still found his quickest time at the very end of this run on intermediates.'],
 singapore:['Russell',62,25,'Compare lap 19 for Verstappen with lap 26 for Norris. Seven extra laps meant another 133 numbered corners.'],
 'united-states':['Verstappen',56,33,'Try lap 22 for Leclerc. His tyres had to negotiate the long right around the tower eleven more times.'],
 mexico:['Norris',71,34,'The winner stopped exactly halfway between Leclerc on lap 31 and Verstappen on lap 37. Compare the distances on either side.']
}
function stintModel(slug,km,year){
 const [driver,laps,stop,idea]=finishes[slug]
 return `<section class="stint-model" data-km="${km}" data-laps="${laps}">
 <small>${year} · ${driver} · ${laps} race laps</small>
 <h3>When would you make the final stop?</h3>
 <p>${idea}</p>
 <label>Stop at the end of lap <b>${stop}</b><input type="range" min="${slug==='qatar'?32:1}" max="${laps-1}" value="${stop}"></label>
 <div class="stint-result" aria-live="polite"></div>
 <button type="button">Use race stop · Lap ${stop}</button>
 </section>`+caption('Estimated distance uses full laps at the published circuit length. Pit lane routing, tyre wear and time lost in traffic are excluded. '+external(raceResults(slug)+'pit-stop-summary','Pit stop data'))
}
function paceProfile(slug){
  const [id,km,pole,q,fastest,r,lap,story,year=2025]=paceData[slug]
  const base=raceResults(slug)
  const time=s=>'1:'+(s-60).toFixed(3).padStart(6,'0')
  const speed=s=>(km*3600/s).toFixed(2)+' km/h'
  return technicalProfile(slug,km,{table,caption,external})+stintModel(slug,km,year)+'<h3>Qualifying and race pace · '+year+'</h3>'+
    table('Session|Driver|Lap time|Mean speed',[
      'Pole position|'+pole+'|'+time(q)+'|'+speed(q),
      'Race lap '+lap+'|'+fastest+'|'+time(r)+'|'+speed(r)
    ])+
    '<p>'+story+'</p>'+
    caption('The gap was '+(r-q).toFixed(3)+' seconds, or '+((r/q-1)*100).toFixed(1)+'% of the pole time. Mean speeds use the published lap length. '+external(base+'qualifying','Qualifying')+' · '+external(base+'fastest-laps','Fastest laps'))
}

export const bahrain = {
  title: 'Bahrain after dark',
  category: 'Circuit guide',
  body:
    lead('A pass at Turn 1 often starts at Turn 15. Follow the clockwise lap of Bahrain International Circuit to see where drivers gain time and where they give it back.')+
    '<h2>One lap of Sakhir</h2><p>Watch how early a driver can straighten the steering through Turn 15. Every extra kilometre per hour carried onto the pit straight helps for the next 1,090 metres. Select a corner to follow the lap.</p>'+
    circuitGuide()+
    caption('Grand Prix layout · 5.412 km. The timing splits sit at Turn 5 and 48 m before Turn 13. The pit lane and start/finish marker are schematic. '+external('https://www.fia.com/system/files/decision-document/2025_sakhir_event_-_circuit_map_v4_-_bahrain_2025_0.pdf#page=2','FIA circuit map')+' · '+external('https://github.com/bacinger/f1-circuits/blob/master/circuits/bh-2002.geojson','Track data by Tomislav Bacinger'))+
    stats(['5.412 km','Grand Prix layout'],['15','Corners · 9 right, 6 left'],['1:31.447','Race lap record · Pedro de la Rosa, 2005'])+
    '<h2>Technical profile</h2>'+
    table('Circuit specification|Grand Prix configuration',[
      'Location|Sakhir, Bahrain',
      'Opened|2004',
      'Designer|Hermann Tilke',
      'Driving direction|Clockwise',
      'Pit straight|1,090 m',
      'Other straights|555 m / 680 m / 750 m',
      'Elevation difference|18 m',
      'Maximum gradients|3.60% uphill / 5.60% downhill',
      'Traditional race distance|308.238 km / 57 laps'
    ])+
    caption('The published historic race distance includes the start-line offset. Circuit length multiplied by laps gives a slightly different distance. '+external('https://www.bahraingp.com/corporate-sales/track-hire/','Circuit specifications')+' · '+external('https://www.formula1.com/en/information/bahrain-bahrain-international-circuit-sakhir.2CaIdaOTCgQ3Yfnb37NmSS','Official F1 circuit profile'))+
    paceProfile('bahrain')+
    '<h2>Braking into Turn 1</h2>'+
    '<p>The first corner combines the circuit’s longest straight with a tight exit. Brembo’s 2025 analysis gives a useful reference for the scale of the braking demand.</p>'+
    stats(['313 → 66','Entry and exit speeds · km/h'],['2.89 s','Braking time'],['4.2 g','Reported deceleration'])+
    table('Braking measure|2025 reference',[
      'Circuit brake difficulty|4 out of 5',
      'Time on brakes per lap|15.8 seconds',
      'Braking share|Approximately 18% of lap time',
      'Turn 1 brake pedal load|133 kg-force / approximately 1.30 kN'
    ])+
    caption('Figures describe Brembo’s 2025 reference conditions. Car specification, fuel load, tyres and track grip change the braking trace. '+external('https://www.brembo.com/it/motorsport/formula1/2025/facts-formula1-gp-bahrein','Brembo Bahrain technical analysis'))+
    '<h2>Timing and performance</h2>'+
    table('Measurement|Value|Interpretation',[
      'First intermediate|At Turn 5|Separates the opening section from the technical middle sector',
      'Second intermediate|48 m before Turn 13|Begins the final timed sector',
      'Speed trap|158 m before Turn 1|Measures speed near the end of the pit straight',
      'Record-lap mean speed|213.05 km/h|5.412 km divided by 91.447 seconds',
      'Four published straights|3,075 m combined|About 56.8% of the nominal lap length'
    ])+
    caption('Mean speed and straight-length share are calculated from the circuit specifications. Straight length does not determine full-throttle time. Timing locations follow the 2025 FIA map. '+external('https://www.fia.com/system/files/decision-document/2025_sakhir_event_-_circuit_map_v4_-_bahrain_2025_0.pdf#page=2','FIA timing reference'))+
    '<h2>The gamble on lap 32</h2>'+
    '<p>At the 2025 Bahrain Grand Prix, Lando Norris made his first stop four laps before Oscar Piastri. When the Safety Car came out, all three eventual podium finishers pitted on lap 32. Their different opening strategies had led to the same problem. How hard could they push for the remaining 25 laps?</p>'+
    `<figure class="race-graphic"><figcaption>2025 podium · laps per stint</figcaption>
      ${podium.map(([name,first])=>`<div class="pit-row"><span>${name}</span><div>${[first,32-first,25].map(n=>`<b style="flex:${n}">${n}</b>`).join('')}</div></div>`).join('')}
    </figure>`+
    caption('Each colour marks a stint in race order. The numbers include laps behind the Safety Car. '+external('https://www.formula1.com/en/results/2025/races/1257/bahrain/pit-stop-summary','F1 pit stop summary'))+
    '<p>George Russell took soft tyres for the run to the flag. The gamble was whether he could keep enough grip to defend second place. As Norris closed in, Russell had to protect his exits while managing a brake system problem. He held on by just <strong>0.774 seconds</strong>. Piastri finished 15.499 seconds up the road.</p>'+
    caption(external('https://www.formula1.com/en/latest/article/what-the-teams-said-race-day-in-bahrain-2025.6hmWOxPeTgdGYgSMFu7hSN.6hmWOxPeTgdGYgSMFu7hSN','Race day interviews')+' · '+external('https://www.formula1.com/en/results/2025/races/1257/bahrain/race-result','Official classification'))+
    '<h2>What the field ran</h2>'+
    '<p>Fifteen of the 20 drivers started on soft tyres. Yet the soft covered the fewest laps of any compound. The medium did most of the work, accounting for almost half of all laps across the field.</p>'+
    `<figure class="race-graphic"><figcaption>Share of all 1,128 driver laps · 2025</figcaption><div class="tyre-grid">
      ${compounds.map(([name,laps,color])=>{
        const share = (100* laps/totalLaps).toFixed(1)
        return `<div><b style="--rubber:${color};--share:${share}%">${share}%</b>${name}<small>${laps} laps</small></div>`
      }).join('')}
    </div></figure>`+
    caption('Each lap by each driver counts once. Percentages are rounded. '+external('https://press.pirelli.com/piastris-clean-sweep-in-mclarens-second-home-race/','Pirelli race analysis'))+
    '<h2>Engineering the race</h2>'+
    rows(
      ['Traction and degradation','A car that repeatedly slides its rear tyres under acceleration generates excess heat and can lose pace late in a stint. Drivers must balance aggressive corner exits with tyre preservation.'],
      ['Aerodynamics and energy','Sakhir demands a compromise between straight-line efficiency and cornering load. Frequent acceleration zones also create opportunities to recover and deploy hybrid energy. Actual deployment depends on the regulations, battery state and race control instructions.'],
      ['The undercut','Fresh tyres may deliver enough extra pace to pass a rival through pit timing. Traffic after the stop, pit-lane time loss and the tyre warm-up phase can erase that advantage.'],
      ['Changing conditions','Sand and wind can affect the racing surface. Practice and qualifying may occur at different temperatures from the race, so teams must interpret long-run pace in context.']
    )+
    caption('The 2025 weekend illustrated the importance of temperature and compound selection. Pirelli reported substantial thermal degradation during Friday running. '+external('https://www.formula1.com/en/latest/article/practice-debrief-are-mclaren-really-on-another-planet-in-the-bahrain-desert.557RxJ1Efir0tseGjKv0O1','2025 practice analysis'))+
    '<h2>Three versions of Sakhir</h2>'+
    '<p>In 2010, the Endurance layout added nine corners to the Grand Prix lap. The Outer layout used for the 2020 Sakhir Grand Prix took a shortcut across the circuit, bypassing much of the technical middle section. Compare the lengths and the race records for each route below.</p>'+
    table('Layout|Length|Turns|F1 use',[
      'Grand Prix|5.412 km|15|Standard Bahrain venue',
      'Endurance|6.299 km|24|2010 Bahrain GP',
      'Outer|3.543 km|11|2020 Sakhir GP'
    ])+
    bars(6.299,['Grand Prix · km',5.412,true],['Endurance · km',6.299],['Outer · km',3.543])+
    caption('Fernando Alonso set the Endurance race record at 1:58.287 in 2010. George Russell covered the Outer lap in 55.404 seconds in 2020. '+external('https://www.bahraingp.com/blog/events/bahrain-gp-history/','BIC layout maps and records'))+
    '<h2>2027 race weekend</h2>'+
    '<p>Pre-season testing is scheduled for 24–27 February. Formula 1 returns on 12–14 March for Round 1 and the circuit’s debut Sprint. Published local start times are below (Arabia Standard Time, UTC+3).</p>'+
    table('Date|Session|Local start',[
      '12 Mar|Practice 1|14:30',
      '12 Mar|Sprint qualifying|18:30',
      '13 Mar|Sprint|15:00',
      '13 Mar|Grand Prix qualifying|19:00',
      '14 Mar|Grand Prix|18:00'
    ])+
    stats(['54 laps','Estimated 2027 Grand Prix distance'],['19 laps','Estimated 100 km Sprint distance'])+
    note('Distance model: 53 × 5.412 = 286.836 km, while 54 × 5.412 = 292.248 km. A 19-lap Sprint covers approximately 102.828 km. Both estimates use the whole-lap threshold and omit the start-line offset. The official 2027 event page has yet to publish a Grand Prix lap count.')+
    caption('Schedule announced before the event and subject to change. '+external('https://corp.formula1.com/2027-calendar-announced-with-10-sprint-events/','2027 calendar announcement')+' · '+external('https://www.formula1.com/en/latest/article/official-grand-prix-start-times-for-2027-f1-season-confirmed.1rQfmyNMmlfKoSXqRXuP6G.1rQfmyNMmlfKoSXqRXuP6G','Local start times')+' · '+external('https://www.formula1.com/en/racing/2027/bahrain','Official event page'))+
    '<h2>Milestones</h2>'+
    rows(
      ['2004','The circuit staged the region’s first Formula 1 Grand Prix on 4 April. Michael Schumacher won for Ferrari, with teammate Rubens Barrichello second.'],
      ['2014','The Grand Prix moved to an evening race, marking a decade since the inaugural event.'],
      ['2020','Sakhir staged consecutive Formula 1 weekends, with the second using the shorter Outer configuration.'],
      ['2025','Oscar Piastri secured McLaren’s first Grand Prix victory at Sakhir, ahead of George Russell and Lando Norris.'],
      ['2026','The Bahrain Grand Prix was held at Sepang in Malaysia. Its results belong to that circuit’s configuration.']
    )+
    caption(external('https://www.bahraingp.com/blog/events/bahrain-gp-history/','Circuit history')+' · '+external('https://www.formula1.com/en/results/2004/races/755/bahrain/race-result','2004 race results')+' · '+external('https://www.formula1.com/en/results/2025/races/1257/bahrain/race-result','2025 race results')+' · '+external('https://www.formula1.com/en/results/2026/races/1308/bahrain/race-result','2026 race results'))+
    note('Watch Turn 1 overtaking, front-wheel locking into Turn 10 and the pace difference between early and late stints. Together, these reveal how well a car balances braking, traction and tyre life at Bahrain.'),
  ref: 'Updated 1 January 2027 · Artin Zomorodian'
}

const ausResults = 'https://www.formula1.com/en/results/2025/races/1254/australia/'
export const australia = {
  title:'Australian Grand Prix',
  category:'Circuit guide',
  body:lead('On lap 44 in Melbourne, Lando Norris turned into the pits for intermediate tyres. Max Verstappen stayed out. For two laps, the lead of the Australian Grand Prix depended on how much rain would fall on the far side of the lake.')+
    '<h2>One lap of Albert Park</h2>'+
    '<p>Start at Turn 6 and follow the road along the lake. The old chicane has gone, so a mistake here costs time all the way to the fast left at Turn 9. Select a corner to follow the lap from the cockpit.</p>'+
    melbourneGuide()+
    caption('Albert Park · Melbourne, Australia. The map shows the 2025 sector boundaries and a schematic pit lane. '+external('https://www.fia.com/system/files/decision-document/2025_australian_grand_prix_-_event_notes_-_circuit_map_pit_lane_and_quarantine_zone.pdf#page=2','FIA circuit map')+' · '+external('https://program.grandprix.com.au/issue-0-formula-1/track-guide/','Australian GP corner guide'))+
    stats(['5.278 km','Lap length'],['14','Corners · clockwise'],['1:19.813','Race lap record · Charles Leclerc, 2024'])+
    '<h2>Technical profile</h2>'+
    table('Circuit specification|Grand Prix configuration',[
      'Location|Albert Park Lake, Melbourne, Victoria','First Melbourne Grand Prix|1996','Circuit type|Temporary street circuit','Key roads|Aughtie Drive and Lakeside Drive','2025 scheduled distance|58 laps · 306.124 km','2025 completed distance|57 laps'
    ])+
    caption('The 2025 classification covers one lap fewer than the scheduled distance. '+external('https://www.formula1.com/en/racing/2025/australia','F1 circuit profile')+' · '+external(ausResults+'race-result','Race classification'))+
    paceProfile('australia')+
    '<h2>How the lake road got faster</h2>'+
    '<p>Crews widened Turn 6 by 7.5 metres before Formula 1 returned to Melbourne in 2022. The extra space let drivers take a much broader arc, carrying more speed through the right and into the sweep beside the lake.</p>'+
    `<figure class="race-graphic"><figcaption>Turn 6 · minimum speed in km/h</figcaption>${bars(240,['Old layout',149],['Revised layout',219,true])}</figure>`+
    '<p>That is a 70 km/h increase, about 47%. The old chicane further down Lakeside Drive disappeared too. From Turn 8, drivers can now stay on full throttle for more than 1.3 kilometres before turning left at Turn 9. That stretch alone covers roughly a quarter of the lap.</p>'+
    table('Corner|Extra width|What changed',['Turn 1|2.5 m|More space for two cars to enter together.','Turn 6|7.5 m|A wider arc through the fast right.','Turn 13|3.5 m|More room for an inside move before the final corner.'])+
    caption('The speed figures compare the layouts in the '+external('https://program.grandprix.com.au/issue-0-formula-1/track-guide/','Australian Grand Prix track guide')+'. Individual speeds vary with the car, fuel and weather.')+
    '<h2>Braking into Turn 11</h2>'+
    '<p>Turn 11 offers a chance to pass, but the move starts two corners earlier. A driver who rides too much kerb at Turn 9 may have to lift through Turn 10. By the time the braking boards come into view, the car ahead can already be out of reach.</p>'+
    stats(['288 → 138','Entry and exit · km/h'],['2.16 s','Braking time'],['116 m','Braking distance'])+
    table('Braking measure|Brembo 2026 simulation',['Circuit difficulty|2 out of 5','Braking zones per lap|4','Time on brakes|Less than 8 seconds per lap','Turn 11 pedal load|About 88 kg-force','Peak braking power|1,187 kW'])+
    caption('Brembo modelled the 2026 cars. The figures describe a dry braking reference and cannot be applied directly to the wet 2025 race. '+external('https://www.brembo.com/en/motorsport/formula1/2026/facts-2026-australia','Brembo engineering analysis'))+
    '<h2>Timing and performance</h2>'+
    table('FIA timing point|2025 location|What to watch',['Speed trap|120 m before Turn 1|A strong exit from Turn 14 helps build speed down the straight.','First split|120 m before Turn 6|A wide exit at Turn 3 can compromise both bends that follow.','Second split|140 m before Turn 9|The second sector rewards speed along the lake.'])+
    '<p>In dry qualifying, Norris averaged 253.0 km/h around the lap. Oscar Piastri missed pole by just 0.084 seconds. Both McLarens were more than three tenths clear of the second row.</p>'+
    table('Driver|2025 qualifying|Gap to pole',['Lando Norris|1:15.096|Pole','Oscar Piastri|1:15.180|+0.084 s','Max Verstappen|1:15.481|+0.385 s','George Russell|1:15.546|+0.450 s'])+
    caption('Average speed uses the 5.278 km lap and the pole time of 75.096 seconds. '+external(ausResults+'qualifying','Official qualifying times'))+
    '<h2>Two laps in the rain</h2>'+
    '<p>When Fernando Alonso crashed on lap 34, the Safety Car gave the leaders a cheaper opportunity to switch from intermediates to slicks. All three eventual podium finishers took it. Ten laps later, rain returned and the same three drivers faced a harder choice.</p>'+
    `<figure class="race-graphic melbourne-stints"><figcaption>2025 podium · laps on each tyre type</figcaption>
      ${[['Norris',44],['Verstappen',46],['Russell',44]].map(([name,stop])=>`<div class="pit-row"><span>${name}</span><div><b style="flex:34">34</b><b style="flex:${stop-34}">${stop-34}</b><b style="flex:${57-stop}">${57-stop}</b></div></div>`).join('')}
      <div class="tyre-key"><span>Intermediates</span><span>Slicks</span></div>
    </figure>`+
    caption('Each row covers 57 laps, including Safety Car running. The colours track tyre type, so early passages through the pit lane are grouped together. '+external(ausResults+'pit-stop-summary','F1 pit stop summary'))+
    '<p>Norris and Russell came in on lap 44. Verstappen inherited the lead and had two laps to see whether the shower would pass. It grew heavier. By the time he switched back to intermediates, the advantage had gone.</p>'+
    '<p>Another Safety Car brought the field together for a final sprint. Verstappen finished just 0.895 seconds behind Norris. That margin tells us how close the restart was, but it cannot tell us how much time those extra laps on slicks cost.</p>'+
    caption(external('https://www.formula1.com/en/latest/article/norris-beats-verstappen-to-victory-in-dramatic-australian-gp-opener-amid.5rKGxQHJoDl1P8stMSHlIN.html','Formula 1 race report')+' · '+external(ausResults+'race-result','Final results'))+
    '<h2>Engineering the race</h2>'+
    rows(['Changing grip','The public roads start the weekend with little racing rubber. Comparing Friday lap times without considering when each run took place can make a later setup look more effective than it was.'],['Kerbs and bumps','A stiff car can respond quickly in the change of direction at Turns 9 and 10. Too much stiffness can make a tyre skip over a bump, delaying the moment the driver can accelerate.'],['The tyre decision','A slick needs enough dry road to stay warm. An intermediate sheds water but overheats as the surface dries. In 2024 the usual dry strategy was medium, hard, hard. A year later, the leaders spent most of the race on intermediates.'])+
    caption(external('https://press.pirelli.com/melbourne-writes-the-first-chapter-of-the-new-f1-season/','Pirelli on Melbourne tyre strategy'))+
    '<h2>2027 race weekend</h2>'+
    '<p>Melbourne hosts a Sprint weekend with just one practice session. The clocks go back an hour early on Sunday. The times below are local to the circuit.</p>'+
    table('Date|Session|Local start',['2 Apr|Practice 1|12:30 AEDT','2 Apr|Sprint qualifying|16:30 AEDT','3 Apr|Sprint|12:00 AEDT','3 Apr|Grand Prix qualifying|16:00 AEDT','4 Apr|Grand Prix|15:00 AEST'])+
    caption('AEDT is UTC+11 and AEST is UTC+10. Times are subject to change. '+external('https://www.formula1.com/en/racing/2027/australia','Official 2027 schedule'))+
    '<h2>Milestones</h2>'+
    rows(['1996','Melbourne took over from Adelaide, bringing Formula 1 to the roads around Albert Park Lake.'],['2022','A revised lap removed the old chicane on Lakeside Drive. Turn 1 was widened by 2.5 metres, giving drivers more room to race side by side.'],['2024','Charles Leclerc set the race lap record in a Ferrari.'],['2025','Norris won a rain-affected season opener ahead of Verstappen and Russell.'])+
    note('During the Sprint, follow a pair of cars from Turn 9 through Turn 11. Watch the gap at the exit of Turn 10, then see how much of it the chasing driver can recover under braking.'),
  ref:'Updated 1 January 2027 · Artin Zomorodian'
}

const results = 'https://www.formula1.com/en/results/2025/races/1258/saudi-arabia/'
export const saudi = {
  title:'Saudi Arabian Grand Prix',
  category:'Circuit guide',
  body: lead('Ten milliseconds separated Max Verstappen and Oscar Piastri over a lap of Jeddah in 2025. At the average speed of the pole lap, that gap works out to about 71 centimetres. By the first corner on Sunday, the two cars were side by side.')+
    '<h2>One lap of Jeddah</h2><p>Start at the final left, Turn 27. A driver can risk a pass here or take a wider entry to get back on the throttle sooner. Follow the run to Turn 1, then select any corner to see how it shapes the next one.</p>'+
    jeddahGuide()+
    caption('Jeddah Corniche Circuit · 2025 layout. Sector boundaries, pit lane and line positions are schematic. '+external('https://www.fia.com/system/files/decision-document/2025_saudi_arabian_grand_prix_-_event_notes_-_circuit_map_pit_lane_and_quarantine_zone.pdf#page=2','FIA circuit map'))+
    stats(['6.174 km','Lap length · 2025'],['27','Corners · 16 left, 11 right'],['1:30.734','Race lap record in 2025 · Lewis Hamilton, 2021'])+
    '<h2>Technical profile</h2>'+
    table('Circuit specification|Grand Prix configuration',[
      'Location|Jeddah Corniche, Red Sea coast, Saudi Arabia','First Grand Prix|2021','Circuit type|Street circuit with permanent sections','Driving direction|Anticlockwise','Turn 13 banking|Approximately 12 degrees','2025 race distance|308.450 km over 50 laps'
    ])+
    caption(external('https://jeddahcircuit.com/en','Circuit guide and banking')+' · '+external('https://www.formula1.com/en/racing/2025/saudi-arabia','F1 2025 circuit specifications'))+
    paceProfile('saudi-arabia')+
    '<h2>Braking into Turn 1</h2>'+
    '<p>In Brembo’s model for the first Saudi Arabian Grand Prix, a driver shed 211 km/h in just 114 metres at Turn 1. Turn 27 needed another 13 metres of road, even though the speed loss was slightly smaller.</p>'+
    stats(['313 → 102','Turn 1 · km/h'],['2.31 s','Time on the brakes'],['4.5 g','Peak deceleration'])+
    table('Turn|Speed · km/h|Distance|Time|Peak load',[
      '1|313 → 102|114 m|2.31 s|4.5 g','4|281 → 194|71 m|1.14 s|4.0 g','7|259 → 237|22 m|0.32 s|2.2 g','13|296 → 142|112 m|1.98 s|4.1 g','16|295 → 244|40 m|0.56 s|3.7 g','22|308 → 246|55 m|0.71 s|3.3 g','27|317 → 110|127 m|2.60 s|4.3 g'
    ])+
    caption('Brembo identified seven braking zones in 2021. The figures describe that car generation and layout. '+external('https://www.mediakit.brembo.com/component/phocadownload/category/359-english?download=1762%3Agp-saudi-arabia-jeddah-corniche-circuit','Brembo technical sheet'))+
    '<h2>Timing and performance</h2>'+
    table('Measurement|2025 reference|What to watch',[
      'First split|265 m before Turn 13|The first sector ends before the banked left.','Second split|120 m before Turn 22|The final sector includes the fast chicane.','Speed trap|200 m before Turn 27|A slipstream can lift the reading before the final braking zone.','Pole lap average|254.6 km/h|Even the two slow ends of the circuit are included.'
    ])+
    '<h2>Ten milliseconds for pole</h2>'+
    table('Driver|Final qualifying lap|Gap',[
      'Max Verstappen|1:27.294|Pole','Oscar Piastri|1:27.304|+0.010 s','George Russell|1:27.407|+0.113 s','Charles Leclerc|1:27.670|+0.376 s'
    ])+
    caption('The pole lap took 87.294 seconds over 6,174 metres. At 70.73 metres per second, a hundredth of a second covers 0.707 metres. The drivers set their times on separate runs. '+external(results+'qualifying','Official qualifying times'))+
    '<h2>The lead changes in the pits</h2>'+
    '<p>Piastri drew alongside on the inside of Turn 1. Verstappen went off the track and came back ahead. The stewards gave him a five-second penalty for gaining an advantage. He served it at his stop on lap 21, two laps after Piastri had pitted. When Verstappen rejoined, the McLaren was ahead.</p>'+
    `<figure class="race-graphic jeddah-stints"><figcaption>2025 podium · laps before and after each stop</figcaption>
      ${[['Piastri',19],['Verstappen',21],['Leclerc',29]].map(([driver,lap])=>`<div class="pit-row"><span>${driver}</span><div><b style="flex:${lap}">${lap}</b><b style="flex:${50-lap}">${50-lap}</b></div></div>`).join('')}
    </figure>`+
    '<p>Charles Leclerc stayed out until lap 29. That left him with just 21 laps to cover on his second set of tyres. George Russell, who had started one place ahead of him, had already spent nine laps on his. Leclerc caught and passed Russell to take third, then held off Lando Norris by 1.092 seconds.</p>'+
    '<p>Piastri won by 2.843 seconds. It is tempting to subtract the penalty and declare Verstappen the winner. That calculation misses what track position bought Piastri. He could choose his line in clean air while Verstappen had to close the gap and find a way past.</p>'+
    caption(external(results+'pit-stop-summary','Pit stops')+' · '+external(results+'race-result','Race classification')+' · '+external('https://www.formula1.com/en/latest/article/piastri-clinches-victory-in-saudi-arabia-from-verstappen-and-leclerc-as.1XBezBwUfLfjOayPSKNs41','F1 race report'))+
    '<h2>What changed on tyres</h2>'+
    '<p>Pirelli moved the entire dry range one step softer for 2025. The same C3 rubber that carried a yellow stripe as the medium in 2024 returned with a white stripe as the hard. Comparing tyre colours alone can hide that change.</p>'+
    `<figure class="race-graphic"><figcaption>2025 dry tyre allocation · 13 sets per driver</figcaption><div class="tyre-grid">
      ${[['Soft',5,8,'#ff584a'],['Medium',4,3,'#f8cd52'],['Hard',3,2,'#eef1f5']].map(([name,c,n,color])=>`<div><b style="--rubber:${color};--share:${100*n/13}%">C${c}</b>${name}<small>${n} sets</small></div>`).join('')}
    </div></figure>`+
    caption('The rings show the share of sets available at the start of the weekend. '+external('https://press.pirelli.com/2025-compounds-something-new-for-jeddah/','Pirelli compound selection')+' · '+external('https://www.formula1.com/en/latest/article/what-tyres-will-the-teams-and-drivers-have-for-the-2025-saudi-arabian-grand.51lzVd1cvHKJoZ7S6VLGQr','F1 tyre allocation'))+
    '<h2>Engineering the race</h2>'+
    rows(
      ['Wing level','A smaller rear wing helps a car accelerate down the straight. Watch the first sector for the cost. If the driver needs a lift through a fast bend, the loss can carry through several corners.'],
      ['Following another car','The tow helps on the run to Turn 27. In the linked bends, disturbed air reduces front grip. A driver may drop back slightly through the middle sector to keep the front tyres cool enough for an attack.'],
      ['The pit window','Stopping early buys a chance to use fresh tyres in clear air. Rejoin behind a slower car and that advantage can disappear before the rival stops. The alternative is to extend the first stint, as Leclerc did in 2025.']
    )+
    '<h2>2027 race weekend</h2>'+
    '<p>Jeddah hosts the second round on 19–21 March. All times are local to Saudi Arabia (UTC+3). The second practice session starts closest to Sunday’s race time, making it a useful session for comparing long runs under the lights.</p>'+
    table('Date|Session|Local start',['19 Mar|Practice 1|16:30','19 Mar|Practice 2|20:00','20 Mar|Practice 3|16:30','20 Mar|Qualifying|20:00','21 Mar|Grand Prix|21:00'])+
    caption('Formula 1 lists 6.175 km for 2027, one metre longer than the 2025 FIA map used above. Session times are subject to change. '+external('https://www.formula1.com/en/racing/2027/saudi-arabia','Official 2027 event page'))+
    '<h2>Milestones</h2>'+
    rows(['2021','The inaugural Grand Prix gave Jeddah its race lap benchmark. Lewis Hamilton set a time of 1:30.734.'],['2024','Eighteen of the 20 starters chose the medium. An early neutralisation prompted 14 of them to switch to hards and run to the flag.'],['2025','Piastri beat Verstappen by 2.843 seconds and left Jeddah leading the championship.'])+
    caption(external('https://www.formula1.com/en/racing/2025/saudi-arabia','Circuit history')+' · '+external('https://press.pirelli.com/2025-compounds-something-new-for-jeddah/','2024 tyre strategy')+' · '+external(results+'race-result','2025 results'))+
    note('On the next onboard lap, watch where the driver first straightens the wheel out of Turn 27. Then follow the gap to the car ahead all the way to the braking boards at Turn 1.'),
  ref:'Updated 1 January 2027 · Artin Zomorodian'
}

function podiumStints(slug,laps,drivers){
  const base=raceResults(slug)
  return `<figure class="race-graphic jeddah-stints"><figcaption>${paceData[slug][8]??2025} podium · laps per stint</figcaption>
    ${drivers.map(([driver,...stops])=>{
      const lengths=[...stops,laps].map((end,i)=>end-(stops[i-1]||0))
      return `<div class="pit-row"><span>${driver}</span><div>${lengths.map(n=>`<b style="flex:${n}">${n}</b>`).join('')}</div></div>`
    }).join('')}
  </figure>`+caption('Drivers appear in finishing order. Each bar covers the full '+laps+' laps. '+external(base+'pit-stop-summary','Pit stops')+' · '+external(base+'race-result','Race results'))
}
function summerGuide({slug,title,venue,map,source,opening,lap,record,turns,first,distance,timing,braking,race,stints,laps,engineering,dates,watch}){
  const uk=slug==='great-britain'
  const [fri,sat,sun]=dates
  const year=paceData[slug][8]??2025
  const sessions=(uk||slug==='italy')?['Practice 1|12:30','Sprint qualifying|16:30','Sprint|12:00','Grand Prix qualifying|16:00','Grand Prix|15:00']:
    ['Practice 1|13:30','Practice 2|17:00','Practice 3|12:30','Qualifying|16:00','Grand Prix|15:00']
  return {title,category:'Circuit guide',ref:'Updated 1 January 2027 · Artin Zomorodian',
    body:lead(opening)+'<h2>One lap of '+venue+'</h2><p>'+lap+'</p>'+map()+
    caption('Select a numbered turn for driving notes. The white stripe marks the control line on this schematic. '+external(source,source.includes('fia.com')?'FIA circuit map':'Formula 1 circuit map'))+
    stats([paceData[slug][1].toFixed(3)+' km','Lap length'],[String(turns),'Corners'],[record[0],'Race lap record · '+record[1]])+
    '<h2>Technical profile</h2>'+
    table(venue+'|Grand Prix configuration',['First championship race here|'+first,year+' scheduled distance|'+distance,'First split|'+timing[0],'Second split|'+timing[1],'Speed trap|'+timing[2]])+
    caption(external('https://www.formula1.com/en/racing/'+year+'/'+slug,'Formula 1 circuit profile'))+paceProfile(slug)+braking+
    '<h2>'+race[0]+'</h2><p>'+race[1]+'</p>'+podiumStints(slug,laps,stints)+'<p>'+race[2]+'</p>'+caption(external(race[3],year+' race analysis'))+
    '<h2>Engineering the race</h2>'+rows(...engineering)+
    '<h2>2027 race weekend</h2>'+table('Date|Session|Local start',sessions.map((s,i)=>[fri,fri,sat,sat,sun][i]+'|'+s))+
    caption((uk?'British Summer Time · UTC+1. ':'Central European Summer Time · UTC+2. ')+external(calendar+'/'+slug,'Official 2027 schedule'))+note(watch)}
}
import {bakuGuide} from './baku.mjs'
import {istanbulGuide,marinaGuide} from './october.mjs'
function octoberGuide(slug,title,opening,venue,map,source,turns,laps,distance,story,drivers,analysis,dates){
 const year=paceData[slug][8]||2025
 return {title,category:'Circuit guide',ref:'Updated 1 January 2027 · Artin Zomorodian',body:
 lead(opening)+'<h2>One lap of '+venue+'</h2><p>Select a turn to follow the lap and see where a driver can gain time.</p>'+map()+
 caption(external(source,source.includes('fia.com')?'FIA circuit map':'Formula 1 circuit map')+' · '+external('https://github.com/bacinger/f1-circuits','Track data by Tomislav Bacinger'))+
 stats([paceData[slug][1]+' km','Lap length'],[String(turns),'Corners'],[String(laps),year+' race laps'])+
 '<h2>Technical profile</h2>'+table('Circuit data|'+year+' Grand Prix',['Direction|'+(['mexico','qatar'].includes(slug)?'Clockwise':'Anticlockwise'),'Race distance|'+distance+' km','Race winner|'+drivers[0][0]])+
 caption(external('https://www.formula1.com/en/racing/'+year+'/'+slug,'Formula 1 circuit profile'))+paceProfile(slug)+story+
 podiumStints(slug,laps,drivers)+analysis+
 '<h2>2027 race weekend</h2>'+table('Local date|Session|Start',dates)+caption('Circuit local time · '+external(calendar+'/'+slug,'Official schedule'))}
}
import {austinGuide,mexicoCityGuide} from './north-america.mjs'
import {interlagosGuide,vegasGuide,lusailGuide,yasGuide} from './final-rounds.mjs'
export const brazil=octoberGuide('brazil','Brazilian Grand Prix',
 'Max Verstappen started the 2025 São Paulo Grand Prix from the pit lane. By the last lap, the only thing between him and second place was Kimi Antonelli’s Mercedes. The margin at the line was 0.362 seconds.',
 'Interlagos',interlagosGuide,'https://www.formula1.com/en/racing/2025/brazil',15,71,'305.879',
 '<h2>Two chances in four corners</h2>'+rows(
 ['Junção to the line','Watch how early the driver opens the steering at Turn 12. The road climbs for much of the run back to the pits, so a car that leaves Junção with more speed can keep gaining before the slipstream takes effect.'],
 ['The Senna S','The inside line into Turn 1 becomes the outside line at Turn 2. A driver who gives up the first apex can still get a better run through Curva do Sol and attack again at Turn 4.'])+
 '<h2>How the gap closed</h2><p>Norris waited until lap 30 for his first stop. By then Verstappen had already been in once and Antonelli had made his first change on lap 21. Their last stops put the two drivers chasing Norris on different tyre ages.</p>',
 [['Norris',30,50],['Antonelli',21,47],['Verstappen',7,34,54]],
 '<p>Antonelli had 24 laps to run after his last stop. Verstappen had 17. Even with the shorter final stint, the Red Bull finished 10.750 seconds behind Norris against 10.388 for Antonelli.</p>'+
 caption(external('https://www.formula1.com/en/latest/article/official-grid-whos-where-in-brazil-as-verstappen-and-ocon-start-from-pit.4dXDGoZXY229RWs7XwUcVT','Starting grid')),
 ['6 Nov|Sprint|11:00','6 Nov|Qualifying|15:00','7 Nov|Grand Prix|14:00'])
export const lasVegas=octoberGuide('las-vegas','Las Vegas Grand Prix',
 'Max Verstappen divided his 2025 race into two equal parts. Kimi Antonelli made his only stop after just two laps. Both strategies ended on the podium.',
 'the Las Vegas Strip Circuit',vegasGuide,'https://www.formula1.com/en/racing/2025/las-vegas',17,50,'309.958',
 '<h2>From the Strip to the chicane</h2><p>The most useful place to watch a pass into Turn 14 is the exit of Turn 12. If the car behind is already gaining before it reaches the bend on the Strip, the driver has more freedom to choose when to pull out of the tow.</p>'+
 rows(['Brake temperature','The long straight gives the discs time to cool. The first squeeze on the pedal tells the driver how much bite is available for the chicane.'],['Tyre temperature','A front tyre that has cooled on the straight can slide under braking. The cost of the lock-up may appear several laps later as a vibration.'])+
 '<h2>Nearly 300 km on one set</h2><p>Antonelli’s second stint lasted 48 laps. At the published lap length that is 297.648 km, excluding the difference between the pit lane and the racing line.</p>',
 [['Verstappen',25],['Russell',17],['Antonelli',2]],
 '<p>The final classification changed after inspection. Both McLarens were disqualified for excessive skid wear, promoting Russell to second and Antonelli to third.</p>'+
 caption(external('https://www.formula1.com/en/latest/article/norris-and-piastri-disqualified-from-las-vegas-gp-as-mclarens-fail-post-race.10uHwsN6mLfCNoZ6nKQvPy','Post-race inspection')),
 ['19 Nov|Qualifying|20:00','20 Nov|Saturday Grand Prix|20:00'])
export const qatar=octoberGuide('qatar','Qatar Grand Prix',
 'Seven laps into the 2025 Qatar Grand Prix, the Safety Car gave teams a choice. Stop immediately and 50 laps would remain. At Lusail that number mattered because two fresh sets could cover exactly 50 laps.',
 'Lusail International Circuit',lusailGuide,'https://www.fia.com/system/files/decision-document/2025_qatar_grand_prix_-_event_notes_-_circuit_map._pit_lane_drawing_emergency_exits_map_ers_battery_containment_area_red_zones_map.pdf#page=2',16,57,'308.611',
 '<h2>The left tyres through Turns 12–14</h2><p>The driver passes three right-hand apexes with little time to unload the left tyres. An early slide forces the driver to carry extra steering into the next part of the bend. Watch the front wheels as the car reaches the middle apex.</p>'+
 '<h2>Why lap seven mattered</h2><p>Pirelli limited each set to 25 laps across the 2025 weekend. Previous running counted towards the allowance. With fresh tyres available, a stop on lap 7 followed by one on lap 32 left exactly 25 laps to the finish.</p>'+
 caption(external('https://press.pirelli.com/a-maximum-of-25-laps-per-tyre-set-in-qatar/','Pirelli tyre limits')),
 [['Verstappen',7,32],['Piastri',24,42],['Sainz',7,32]],
 '<p>Verstappen and Sainz took that route. Piastri stayed out and split the race into runs of 24, 18 and 15 laps. He set the fastest lap of the race but finished 7.995 seconds behind Verstappen.</p>'+
 caption(external('https://www.formula1.com/en/latest/article/what-the-teams-said-race-day-in-qatar-2025.5YOtPlFnoG66V0rN5oqXxj','Team reactions')),
 ['4 Dec|Sprint|17:00','4 Dec|Qualifying|21:00','5 Dec|Grand Prix|19:00'])
export const abuDhabi=octoberGuide('united-arab-emirates','Abu Dhabi Grand Prix',
 'Max Verstappen won the 2025 finale. Lando Norris finished third and took the championship by two points. Between them on the road was Oscar Piastri, who waited 41 laps before making his only stop.',
 'Yas Marina Circuit',yasGuide,'https://www.fia.com/system/files/decision-document/2025_yas_marina_event_-_circuit_map_-_yas_marina_2025.pdf#page=2',16,58,'306.183',
 '<h2>Two straights, one decision</h2>'+rows(['Turn 5','A driver who gets the hairpin exit right can stay in the tow down the first straight. Watch the gap before either car reaches the braking boards.'],['Turns 6 and 7','The driver defending the inside can win the first apex and still lose the position. A narrow exit leaves the other car room to accelerate alongside on the second straight.'],['Turn 9','The banking supports the car through the long left. The second timing split sits 100 metres before the turn, so the exit shows up in the final sector.'])+
 '<h2>Three routes to the podium</h2><p>Verstappen made one stop on lap 23. Piastri left his until lap 41. Norris had already made both of his stops by then.</p>',
 [['Verstappen',23],['Piastri',41],['Norris',16,40]],
 '<p>For all the differences in their opening stints, the McLarens began their final runs just one lap apart. Piastri finished 3.978 seconds ahead of Norris. Third place gave Norris enough points for his first title.</p>'+
 caption(external('https://www.formula1.com/en/latest/article/norris-secures-maiden-f1-title-in-abu-dhabi-with-podium-finish-behind.EMJtmvRA0uzmzUC4MZgmw','Championship report')),
 ['11 Dec|Sprint|14:00','11 Dec|Qualifying|18:00','12 Dec|Grand Prix|17:00'])
export const usa=octoberGuide('united-states','United States Grand Prix',
 'The broad climb into Turn 1 gives Austin its most recognisable view. To see how a pass develops, watch the opposite end of the circuit. A driver can win the braking contest at Turn 12 by getting on the power first at Turn 11.','the Circuit of the Americas',austinGuide,
 'https://www.fia.com/system/files/decision-document/2025_united_states_grand_prix_-_event_notes_-_circuit_map_pit_lane_drawing_emergency_exits_map_quarantine_zone_map_red_zones_map.pdf#page=2',20,56,'308.405',
 '<h2>A lap in three parts</h2>'+rows(['The first split','The clock stops 55 metres before Turn 7. A driver who clips the first kerb too hard can spend the next three corners correcting the line. Look at the hands on the wheel through Turns 3–6.'],['The back straight','Compare the gap at the hairpin with the speed trap before Turn 12. A high trap speed can come from the tow. A gap that opens straight out of Turn 11 points to traction.'],['The tower','The second split sits 65 metres before Turn 13. The long right at Turns 16–18 lies entirely in the final sector. Here the driver needs the cornering grip that a smaller rear wing can cost.'])+
 '<h2>Ten laps apart</h2><p>Charles Leclerc stopped on lap 22 in 2025. Norris stayed out until lap 32 and Verstappen went one lap further. That gave each of the three podium finishers a different distance to cover on the final set.</p>',
 [['Verstappen',33],['Norris',32],['Leclerc',22]],
 '<p>Leclerc had 34 laps left, nearly 61 km more running than Verstappen on the final set. Norris finished second, 7.959 seconds behind the winner. The 2025 hard was the C1, two steps away from the C3 medium. That gap made the choice between durability and immediate grip especially interesting.</p>',
 ['23 Oct|Qualifying|16:00','24 Oct|Grand Prix|15:00'])
export const mexico=octoberGuide('mexico','Mexico City Grand Prix',
 'Lando Norris won by more than half a minute in 2025. Behind him, Charles Leclerc and Max Verstappen finished just 0.725 seconds apart. Their fight for second tells a different story about the same afternoon.','the Autódromo Hermanos Rodríguez',mexicoCityGuide,
 'https://www.fia.com/system/files/decision-document/2025_mexico_city_grand_prix_-_event_notes_-_circuit_map_pit_lane_drawing_emergency_exits_map_and_quarantine_zone_area.pdf#page=2',17,71,'305.354',
 '<h2>What thin air changes</h2><p>A large rear wing and a high top speed can coexist in Mexico City. At altitude the air is less dense. At a given speed that reduces both aerodynamic drag and the force pushing the car into the road. It also leaves less air mass flowing through the cooling ducts.</p>'+
 rows(['First split','The timing line is 136 metres before Turn 4. A driver who sacrifices the first apex for a cleaner Turn 3 exit can recover the time before this split.'],['Second split','The next line sits 242 metres before Turn 12. Look here for the effect of a strong front end through the Esses. The stadium demands a different skill, getting the rear tyres to grip at low speed.'])+
 '<h2>A six-lap difference</h2><p>Leclerc changed tyres on lap 31. Verstappen waited until lap 37. By the time the Red Bull left the pits, the Ferrari had already covered about 26 km on its second set.</p>',
 [['Norris',34],['Leclerc',31],['Verstappen',37]],
 '<p>Leclerc held on. His gap to Norris was 30.324 seconds, compared with 31.049 for Verstappen. The timing sheet also shows how much the cars slowed in race conditions. Even the quickest race lap was more than four seconds off pole.</p>',
 ['30 Oct|Qualifying|15:00','31 Oct|Grand Prix|14:00'])
export const turkish=octoberGuide('turkey','Turkish Grand Prix',
 'At Istanbul Park, a driver can reach the first apex of Turn 8 with plenty of grip and still run out of road at the fourth. The problem starts several seconds before the exit.','Istanbul Park',istanbulGuide,
 'https://www.fia.com/sites/default/files/decision-document/2021%20Turkish%20Grand%20Prix%20-%20Race%20Directors%27%20Event%20Notes%20Version%202.pdf#page=10',14,58,'309.396',
 '<h2>One corner, four apexes</h2><p>Pirelli measures Turn 8 at 640 metres. That puts roughly one eighth of a lap inside a single left turn. In the dry, peak loads can exceed 5 g. The right front carries much of the work as the car follows the curve.</p>'+
 caption(external('https://press.pirelli.com/2021-turkish-grand-prix---preview/','Pirelli circuit analysis'))+
 '<p>Watch the gap at the first apex and again at the braking point for Turn 9. A driver who asks too much of the front tyres at the start has to wait longer to accelerate at the end.</p>'+
 '<h2>When the track stayed damp</h2><p>The 2021 podium finishers faced a different question. Would the racing line dry enough to justify waiting for slicks? Verstappen stopped for fresh intermediates first. Bottas and Pérez followed one lap later.</p>',
 [['Bottas',37],['Verstappen',36],['Pérez',37]],
 '<p>Bottas finished 14.584 seconds ahead of Verstappen. His last set had already covered 20 laps when he began the fastest lap of the race. A worn intermediate could still be quick on the drying line, while leaving that line to pass carried a risk.</p>'+
 caption(external('https://www.formula1.com/en/latest/article/bottas-holds-off-verstappen-and-perez-to-claim-first-win-of-2021-in-damp.1tbLAnjh7AKP9ZGslpC7gT','Race report')),
 ['2 Oct|Qualifying|16:00','3 Oct|Grand Prix|15:00'])
export const singapore=octoberGuide('singapore','Singapore Grand Prix',
 'Seven laps separated Max Verstappen’s pit stop from Lando Norris’s in 2025. At the finish, just 0.636 seconds separated their cars. The streets of Marina Bay explain why the last few metres proved so difficult to find.','Marina Bay',marinaGuide,
 'https://www.fia.com/system/files/decision-document/2025_singapore_grand_prix_-_event_notes_-_circuit_map_pit_lane_emergency_exits_map_and_quarantine_zone.pdf#page=3',19,62,'305.337',
 '<h2>Where a pass begins</h2>'+rows(['Turn 5 to Turn 7','Watch the leading car’s rear wheels as the road opens. Wheelspin at Turn 5 lets the following driver close through the fast kink at Turn 6. The braking zone at Turn 7 is where that advantage becomes visible.'],['Turn 13 to Turn 14','At the hairpin the following car can take a wider entry, straighten earlier and accelerate towards the next right. A driver who simply follows the leader to the apex has less room to try a different exit.'],['Cooling in traffic','The car behind gets disturbed air through its cooling ducts. Dropping back briefly can help control temperatures, but it also means having to close the gap all over again.'])+
 '<h2>Seven laps of tyre age</h2><p>Verstappen stopped on lap 19. Russell waited until lap 25 and Norris came in on lap 26. The difference left Norris with the shorter final stint and a chance to attack for second.</p>',
 [['Russell',25],['Verstappen',19],['Norris',26]],
 '<p>Russell won by 5.430 seconds. Norris finished 6.066 seconds behind the winner. Subtract those gaps and you get the margin Verstappen held over Norris after 62 laps.</p>'+
 caption(external('https://www.formula1.com/en/results/2025/races/1270/singapore/race-result','Official classification')),
 ['9 Oct|Qualifying|21:00','10 Oct|Grand Prix|20:00'])
export const azerbaijan={
 title:'Azerbaijan Grand Prix',category:'Circuit guide',ref:'Updated 1 January 2027 · Artin Zomorodian',
 body:lead('At Turn 8, the quickest way through Baku is to leave a few centimetres between the wheel and the castle wall. Eight corners later, the challenge is to keep a rival out of the slipstream for more than two kilometres.')+
 '<h2>One lap of Baku</h2><p>Follow the numbered turns from the seafront into the old city and back. The circuit runs anticlockwise. It first hosted Formula 1 in 2016 under the European Grand Prix name.</p>'+bakuGuide()+
 caption(external('https://www.fia.com/system/files/decision-document/2025_baku_event_-_circuit_map_-_baku_2025.pdf#page=2','FIA circuit map')+' · '+external('https://github.com/bacinger/f1-circuits/blob/master/circuits/az-2016.geojson','Track data by Tomislav Bacinger'))+
 stats(['6.003 km','Lap length'],['20','Numbered turns'],['1:43.009','Race lap record · Charles Leclerc, 2019'])+
 '<h2>Technical profile</h2>'+table('Baku City Circuit|Grand Prix configuration',['2025 distance|306.049 km · 51 laps','First split|46 m before Turn 5','Second split|56 m before Turn 16','Speed trap|210 m after Turn 20'])+
 caption(external('https://www.formula1.com/en/information/azerbaijan-baku-city-circuit-baku.5KEzWNQG1x2nLSpfg5xBZh','Formula 1 circuit profile'))+paceProfile('azerbaijan')+
 '<h2>Why the stopwatch can mislead</h2><p>The second split comes just before Turn 16. A car that brakes late may look quick at that split, then run wide and lose time through every kink on the waterfront. Compare the gap there with the gap at the finish line. The final sector tells you how well the driver converted braking into acceleration.</p>'+
 rows(['Front brakes','The long run to Turn 1 gives the brakes time to cool. A driver arriving in a tow needs to account for both the extra speed and the initial bite of the brakes.'],['Rear wing','Less drag helps a car defend down the straight. The cost can appear at the downhill Turn 15, where confidence in the rear matters as the driver releases the brake.'])+
 '<h2>Two approaches to one stop</h2><p>In 2025, Carlos Sainz stopped on lap 27. Max Verstappen waited another 13 laps. That left Sainz with more than twice as many laps to cover on his final set as the race winner.</p>'+
 podiumStints('azerbaijan',51,[['Verstappen',40],['Russell',39],['Sainz',27]])+
 '<p>Verstappen led all 51 laps from pole and set the fastest lap. Together with the win, that gave him his sixth Grand Slam. Sainz finished third for Williams.</p>'+caption(external('https://press.pirelli.com/a-grand-slam-for-verstappen-in-baku/','Pirelli race analysis'))+
 '<h2>2027 race weekend</h2>'+table('Date|Session|Baku time',['25 Sep|Qualifying|16:00','26 Sep|Grand Prix|15:00'])+caption('AZT · UTC+4 · '+external(calendar+'/azerbaijan','Official schedule'))
}
export const italian=summerGuide({
  slug:'italy',title:'Italian Grand Prix',venue:'Monza',map:monzaGuide,source:'https://www.fia.com/system/files/decision-document/2025_monza_event_-_circuit_map_-_monza_2025_0.pdf#page=2',
  opening:'Max Verstappen covered a lap of Monza in 78.792 seconds to take pole in 2025. That works out to almost 265 km/h, even with two tight chicanes. The quickest way to understand that number is to watch where the driver first gets back on the throttle.',
  lap:'Start at the second Lesmo and follow the descent towards Ascari. The car runs straight for long enough that a small advantage at the exit of the right-hander can become an overtaking opportunity at the next left.',
  record:['1:20.901','Lando Norris, 2025'],turns:11,first:1950,distance:'306.720 km · 53 laps',timing:['233 m before Turn 4','215 m before Turn 8','212 m before Turn 1'],
  braking:'<h2>The first 135 metres</h2><p>In Brembo’s 2021 reference lap, a driver arriving at the first chicane lost 265 km/h in less than three seconds. By the second chicane the car was almost as fast again. This time the driver had to turn left first.</p>'+
    stats(['353 → 88','Rettifilo · km/h'],['2.66 s','Braking time'],['5.5 g','Peak deceleration'])+
    table('2021 reference|Rettifilo|Roggia',['Approach speed|353 km/h|338 km/h','Exit speed|88 km/h|119 km/h','Braking distance|135 m|120 m','Pedal load|195 kg-force|135 kg-force'])+
    caption('These figures describe an earlier generation of cars. '+external('https://www.mediakit.brembo.com/component/phocadownload/category/359-english?download=1666%3Agp-italy-autodromo-nazionale-monza','Brembo Monza data')),
  race:['The stop that switched the McLarens','Verstappen stopped on lap 37. McLaren waited until lap 45 for Oscar Piastri and brought Norris in a lap later. Piastri spent 23.602 seconds in the pit lane. Norris took 27.498 seconds. The difference of 3.896 seconds was enough to reverse their order.','McLaren asked Piastri to give second place back to Norris after the delayed stop. Norris finished 19.207 seconds behind Verstappen, with Piastri another 2.144 seconds back. The pit lane figures include the drive through the lane as well as the tyre change.','https://www.formula1.com/en/latest/article/what-the-teams-said-race-day-in-italy-2025.2lj5NmrwbAdbZekiI39SLL'],
  stints:[['Verstappen',37],['Norris',46],['Piastri',45]],laps:53,
  engineering:[['The tow','A car ahead can reduce drag along the main straight. It also changes the airflow over the front wing. The driver arrives faster and may need to start braking earlier.'],['Wing angle','Trimming the rear wing helps on the straights. Watch the price through Ascari, where the driver needs the rear to stay planted through three quick changes of direction.'],['Kerb height','A compliant car can ride the chicanes without bouncing sideways. If the rear tyres leave the surface, the driver has to wait before applying power.']],
  dates:['3 Sep','4 Sep','5 Sep'],watch:'During Sprint qualifying, compare two laps at the speed trap and again at the first split. A driver can set the higher top speed and still lose the sector through the first chicane.'
})
export const spanish=summerGuide({
  slug:'spain',title:'Spanish Grand Prix',venue:'Madring',map:madridGuide,source:'https://www.fia.com/system/files/decision-document/2026_madrid_event_-_circuit_map_-_madrid_2026.pdf#page=2',
  opening:'The winning move in Madrid’s first Grand Prix at Madring came while the field was slowing down. Kimi Antonelli reached the pits on lap 14. Lando Norris came in a lap later and emerged behind two cars.',
  lap:'Follow the climb from Turn 8 towards La Monumental. The long right at Turn 12 wraps around the inside of the circuit. As the banking falls away, the driver has to reset the car for a much tighter left.',
  record:['1:35.587','George Russell, 2026'],turns:22,first:2026,distance:'308.399 km · 57 laps',timing:['85 m before Turn 7','40 m before Turn 16','160 m before Turn 5'],
  braking:'<h2>What 24% banking means</h2><p>La Monumental stretches for roughly half a kilometre. A 24% bank means that for every metre measured horizontally across the slope the road rises 24 centimetres. That is an angle of about 13.5 degrees. The inward tilt helps the tyres hold a long, fast arc.</p>'+
    caption(external('https://www.formula1.com/en/latest/article/why-madrids-la-monumental-corner-lives-up-to-its-name.2tbqkIagDDXxFRR48YH4Ih','Inside La Monumental'))+
    '<h2>Braking into Turn 1</h2><p>Brembo identified eight braking zones in its 2026 simulation. Five qualified as heavy stops. The first corner alone takes 157 km/h out of the car in just 99 metres.</p>'+
    stats(['294 → 137','Turn 1 · km/h'],['1.80 s','Braking time'],['4.3 g','Peak deceleration'])+
    table('Measure|Brembo reference',['Circuit difficulty|4 out of 5','Time on brakes|14.2 seconds per lap','Turn 1 pedal load|135 kg-force','Braking power|1,782 kW'])+
    caption('The lap calculations use the FIA timing map length of 5.414 km. '+external('https://www.brembo.com/en/motorsport/formula1/2026/facts-madrid-2026','Brembo Madrid simulations')),
  race:['The opening at Turn 20','Lance Stroll stopped at Turn 20 and Race Control called a Virtual Safety Car. Antonelli and Max Verstappen pitted on lap 14 while the field was running slowly. Norris missed that opportunity and lost more time during his stop.','The official pit lane times were 31.843 seconds for Antonelli, 31.067 for Verstappen and 35.134 for Norris. Those numbers capture only part of the loss. The cars on track could cover more ground once racing resumed. Antonelli won by 4.351 seconds, with Norris just 0.738 seconds behind Verstappen.','https://www.formula1.com/en/latest/article/antonelli-clinches-victory-over-verstappen-and-norris-in-spanish-gp.644ZZfPzRPEaUh2JBHcB9'],
  stints:[['Antonelli',14],['Verstappen',14],['Norris',15]],laps:57,
  engineering:[['Sector one','The speed trap sits before Turn 5. Look at the exit of Turn 3 to see how much of a speed advantage came from traction.'],['Banking','The road supports the car through Turn 12. As it flattens, the tyres have to provide more of the turning force themselves. A late correction can compromise Turn 13.'],['The last complex','The short changes of direction near the finish reward a stable rear. A driver who avoids bouncing over the first kerb can accelerate earlier out of Turn 22.']],
  dates:['10 Sep','11 Sep','12 Sep'],watch:'The FIA splits the lap into 1.839 km, 2.049 km and 1.526 km. The middle sector is the longest. Compare its time with the speed trap to see who gains through the bends.'
})
export const british=summerGuide({
  slug:'great-britain',title:'British Grand Prix',venue:'Silverstone',map:britishGuide,source:'https://www.fia.com/system/files/decision-document/2025_british_grand_prix_-_event_notes_-_circuit_map_pit_lane_emergency_exits_quarantine_zone_and_red_zones_.pdf#page=2',
  opening:'Nico Hülkenberg made his last stop at Silverstone a lap before Oscar Piastri and two before Lando Norris. In a race that kept switching between rain and sunshine, those three stops set up a home win and a first podium 239 Grands Prix in the making.',
  lap:'Start at Copse and follow the line through Maggotts, Becketts and Chapel. At the first change of direction the driver is already deciding how much road will be left for the last one.',
  record:['1:27.097','Max Verstappen, 2020'],turns:18,first:1950,distance:'306.198 km · 52 laps',timing:['110 m before Turn 6','50 m after Turn 14','140 m before Turn 15'],
  braking:'<h2>When brakes get too cold</h2><p>Silverstone gives the brakes a long rest between some of its biggest stops. In cold rain, carbon discs and pads can fall below their best operating temperature. The first push on the pedal after a long straight can then deliver less bite than the driver expects.</p>'+
    stats(['320 → 125','Village · km/h'],['2.37 s','Braking time'],['4.8 g','Peak deceleration'])+
    table('2020 reference|Speed · km/h|Distance|Time',['Village|320 → 125|130 m|2.37 s','The Loop|174 → 90|56 m|1.66 s','Brooklands|328 → 167|149 m|2.36 s'])+
    caption('Brembo’s 2020 figures illustrate how different the three stops are. Current cars and wet conditions change the braking points. '+external('https://www.mediakit.brembo.com/component/phocadownload/category/340-english?download=1469%3Agp-great-britain-silverstone-round-1','Brembo Silverstone data')),
  race:['Three stops in three laps','Hülkenberg stopped on lap 42, Piastri on 43 and Norris on 44. Piastri had a ten-second penalty to serve. His second passage through the pit lane took 40.280 seconds against 28.214 for Norris. The McLarens emerged with Norris in front.','Piastri set the fastest lap on lap 51, but Norris won by 6.812 seconds. Hülkenberg held third for his first Formula 1 podium. His opening stop on lap nine had also come two laps before either McLaren.','https://press.pirelli.com/mclaren-back-on-top-in-silverstone/'],
  stints:[['Norris',11,44],['Piastri',11,43],['Hülkenberg',9,42]],laps:52,
  engineering:[['Wind at Copse','A headwind adds aerodynamic load at a given road speed. A sudden tailwind takes some away, so a line that worked on the previous lap can carry the car wide.'],['The front tyres','A slide through Maggotts heats the front tyres before they have to change direction again. Look for a second steering input as the car turns into Becketts.'],['Choosing slicks','A dry line on the straight can be misleading. At the faster corners a driver needs enough dry width to turn in, clip the kerb and open the steering again.']],
  dates:['2 Jul','3 Jul','4 Jul'],watch:'On the Sprint weekend, compare the gap between two cars at the Chapel timing split and again at the Stowe speed trap. The first tells you about the exit. The second includes the benefit of the tow.'
})
export const austrian=summerGuide({
  slug:'austria',title:'Austrian Grand Prix',venue:'the Red Bull Ring',map:austrianGuide,source:'https://www.fia.com/system/files/decision-document/2025_spielberg_event_-_circuit_map_-_spielberg_2025.pdf#page=2',
  opening:'Oscar Piastri passed Lando Norris at the top of the hill on lap 11 in 2025. By the next corner Norris was back in front. At Spielberg, the best place to watch an overtake is often the exit of the corner where it started.',
  lap:'The short climb from Turn 1 takes in a kink before the hairpin. That kink is officially Turn 2, which is why the second big braking point on the lap is called Turn 3.',
  record:['1:07.924','Oscar Piastri, 2025'],turns:10,first:1970,distance:'307.018 km · 71 laps',timing:['170 m before Turn 3','60 m before Turn 7','170 m before Turn 4'],
  braking:'<h2>The braking point moved uphill</h2><p>Brembo’s comparison shows a curious change at Turn 3. The 2026 car sheds 12 km/h less speed, yet the driver needs another 23 metres to do it. The lower peak deceleration helps explain the longer stop.</p>'+
    table('Turn 3|2025|2026',['Speed reduction|228 km/h|216 km/h','Braking distance|112 m|135 m','Braking time|2.58 s|3.00 s','Peak deceleration|4.6 g|3.8 g','Pedal load|142 kg-force|110 kg-force'])+
    '<p>Turn 1 is shorter but especially demanding. The driver has less than two seconds to shed 157 km/h and point the car up the hill.</p>'+
    stats(['306 → 149','Turn 1 · km/h'],['1.93 s','Braking time'],['109 m','Distance'])+
    caption('Simulated braking figures from '+external('https://www.brembo.com/en/motorsport/formula1/2026/facts-austria-2026','Brembo’s Austrian GP analysis')+'.'),
  race:['The switchback at Turn 3','Piastri locked a front tyre as he moved into the lead at the hairpin. Norris turned underneath and accelerated past on the descent. Nine laps later Piastri locked up again at Turn 4. Norris pitted that lap. Piastri stayed out for four more.','The extra formation lap after an aborted start reduced the race to 70 laps. Piastri started his final stint one lap later than Norris and set a lap record on lap 59. Norris held on by 2.695 seconds.','https://www.formula1.com/en/latest/article/norris-fends-off-piastri-for-austrian-gp-victory-in-thrilling-race-long.2CH71wVvRP1FaU8s04Tj7f'],
  stints:[['Norris',20,52],['Piastri',24,53],['Leclerc',25,49]],laps:70,
  engineering:[['Braking on a slope','Gravity helps the car slow on the climb to Turn 3. The run to Turn 4 goes downhill. The same pedal pressure produces a different result.'],['Traction','At the crest the rear tyres briefly carry less load. Applying power too soon can spin them just when a rival is lining up a pass.'],['The last two rights','The outside kerb gives the driver room to straighten the exit. A car that skips across it can lose time on the whole start straight.']],
  dates:['9 Jul','10 Jul','11 Jul'],watch:'Watch a replay of the Turn 3 battle from the car behind. The first sign of a possible switchback is the leading car running past the apex with its front wheels still turned.'
})
export const belgian=summerGuide({
  slug:'belgium',title:'Belgian Grand Prix',venue:'Spa-Francorchamps',map:belgianGuide,source:'https://www.fia.com/system/files/decision-document/2025_belgian_grand_prix_-_event_notes_-_circuit_map_pit_lane_emergency_exits_quarantine_zone_and_red_zones.pdf#page=2',
  opening:'When Oscar Piastri took the lead at Spa in 2025, the pass was complete before either McLaren reached the braking zone. The decisive part of the move had already happened at the bottom of the hill.',
  lap:'Follow the downhill run from La Source to the left at Eau Rouge. The steep right and blind left above it form Raidillon. The exit speed at the crest carries onto the Kemmel Straight.',
  record:['1:44.701','Sergio Pérez, 2024'],turns:19,first:1950,distance:'308.052 km · 44 laps',timing:['145 m before Turn 5','48 m before Turn 15','30 m after Turn 4'],
  braking:'<h2>Two ends of a seven-kilometre lap</h2><p>The Bus Stop chicane takes more speed out of the car, but Brembo ranks La Source as the toughest stop for the brakes. The opening hairpin demands a heavier push on the pedal and higher peak deceleration.</p>'+
    stats(['285 → 86','La Source · km/h'],['3.32 s','Braking time'],['145 m','Distance'])+
    table('2026 simulation|La Source|Bus Stop',['Speed reduction|199 km/h|212 km/h','Pedal load|111 kg-force|96 kg-force','Peak deceleration|3.6 g|3.3 g'])+
    caption(external('https://www.brembo.com/en/motorsport/formula1/2026/facts-belgium-2026','Brembo Spa analysis')),
  race:['A lap too long on intermediates','Piastri followed Norris closely up Raidillon and passed him on Kemmel. That gave him first choice of pit stop as the track dried. He switched to medium slicks on lap 12. Norris drove one more 7.004 km lap on intermediates before taking hard tyres.','A delay fitting the left front added to the cost for Norris. Once up to speed he was 9.1 seconds behind. He closed to 3.415 seconds by the flag, but Piastri made his medium tyres last all 32 remaining laps.','https://www.formula1.com/en/latest/article/piastri-wins-wet-dry-belgian-gp-after-late-pressure-from-title-rival-and.7QmPcUP90MvR5iX0w3j91'],
  stints:[['Piastri',12],['Norris',13],['Leclerc',12]],laps:44,
  engineering:[['The compression','At Eau Rouge the suspension compresses as the road turns uphill. At the crest the car gets lighter. The driver has to make the final left just as the tyres lose some of that support.'],['Wing level','Extra wing helps in the long double left at Pouhon. It also adds drag along Kemmel and on the run to Blanchimont. Compare the middle sector with the two outer sectors to see the compromise.'],['Local rain','One end of the lap can be wet while the other is drying. A driver who stays out has a long way to travel before getting another chance to change tyres.']],
  dates:['23 Jul','24 Jul','25 Jul'],watch:'The speed trap sits just 30 metres beyond Turn 4. Use it to judge the climb through Raidillon. The tow has much more time to work after that point.'
})
export const hungarian=summerGuide({
  slug:'hungary',title:'Hungarian Grand Prix',venue:'the Hungaroring',map:hungarianGuide,source:'https://www.fia.com/system/files/decision-document/2025_hungarian_grand_prix_-_event_notes_-_circuit_map_pit_lane_emergency_exits_map_quarantine_zone_and_red_zones.pdf#page=2',
  opening:'Lando Norris had to make one set of tyres last 39 laps to win in Hungary in 2025. Oscar Piastri had fresher rubber, the fastest car through much of the closing stint and one stubborn problem. He needed a place to pass.',
  lap:'Start at Turn 4. From the blind left on the hill to the second timing split after Turn 11, there is barely time to straighten the wheel. A poor line through one bend can compromise the next three.',
  record:['1:16.627','Lewis Hamilton, 2020'],turns:14,first:1986,distance:'306.630 km · 70 laps',timing:['85 m before Turn 4','100 m after Turn 11','310 m before Turn 1'],
  braking:'<h2>The best chance to pass</h2><p>The pit straight ends with the biggest braking event on the circuit. In Brembo’s 2026 simulation the car loses 233 km/h on the approach to Turn 1. A chasing driver has to get close through the long final right before that braking zone becomes useful.</p>'+
    stats(['332 → 99','Turn 1 · km/h'],['3.58 s','Braking time'],['172 m','Distance'])+
    table('Braking measure|2026 reference',['Difficulty|4 out of 5','Applications per lap|8, including 3 heavy stops','Time on brakes|16.7 seconds per lap','Turn 1 pedal load|119 kg-force','Turn 1 peak deceleration|4 g'])+
    caption(external('https://www.brembo.com/en/motorsport/formula1/2026/facts-hungary-2026','Brembo Hungaroring analysis')),
  race:['Fourteen laps of tyre life','Norris stayed out until lap 31. Piastri had already stopped on lap 18 and returned to the pits on lap 45. At that point the tyres on Norris’s car were 14 laps older, but he had track position and no more scheduled stops.','Piastri covered his final 25 laps quickly enough to finish just 0.698 seconds behind. George Russell also stopped twice and took third. Across the field, Pirelli counted ten drivers who stopped once and nine who stopped twice.','https://press.pirelli.com/200-up-for-mclaren-in-budapest/'],
  stints:[['Norris',31],['Piastri',18,45],['Russell',19,43]],laps:70,
  engineering:[['Cooling','Short gaps between braking zones leave little time to cool the discs. A car running close behind another gets less clean air through its ducts.'],['Kerb control','The raised kerbs at Turns 6 and 7 can throw the rear off line. A driver who takes less kerb may get back to full throttle sooner.'],['Following closely','A chasing car can lose front grip in turbulent air through the final bend. Even with fresher tyres it can reach the straight too far behind to attack.']],
  dates:['30 Jul','31 Jul','1 Aug'],watch:'Watch the gap through the final right before looking at the speed trap. The car with the higher top speed may still have lost ground on corner exit.'
})

export const monaco = {
  title:'Monaco Grand Prix',category:'Circuit guide',
  body:lead('Max Verstappen led the 2025 Monaco Grand Prix with two laps to go. Lando Norris was close behind, with no obvious way past. The decisive number was on the pit wall. Norris had stopped twice. Verstappen had stopped once.')+
    '<h2>One lap of Monte Carlo</h2><p>Start at Portier, the right turn before the tunnel. A driver who gets on the throttle early here has a chance to draw alongside another car before the harbour chicane. Miss that opportunity and the road narrows again at Tabac.</p>'+
    monacoGuide()+
    caption('Select a numbered corner for the driving line. The white stripe marks the control line on this schematic. '+external('https://www.fia.com/system/files/decision-document/2025_monaco_grand_prix_-_race_directors_event_notes_-_circuit_map_pit_lane_map_ers_battery_containment_area_red_zones.pdf#page=2','FIA circuit map')+' · '+external('https://www.formula1.com/en/latest/article/explained-how-every-monaco-corner-got-its-name.5ClYqWmfpeUpsRJA6mDNaX','The stories behind the corner names'))+
    stats(['3.337 km','Lap length'],['19','Corners'],['1:12.909','Race lap record · Lewis Hamilton, 2021'])+
    '<h2>Technical profile</h2>'+
    table('Circuit de Monaco|Grand Prix configuration',['First World Championship race|1950','2025 race distance|260.286 km · 78 laps','First split|60 m before Turn 5','Second split|67 m before Turn 13','Speed trap|188 m before Turn 10'])+
    caption(external('https://www.formula1.com/en/racing/2025/monaco','Formula 1 circuit profile'))+
    paceProfile('monaco')+
    '<h2>Two stops, two different problems</h2><p>At Sainte Dévote, the driver has to slow down and turn uphill in a very short space. Brembo’s 2026 simulation puts the peak deceleration at 4 g. The car loses 144 km/h before it starts the climb towards the casino.</p>'+
    stats(['276 → 132','Turn 1 · km/h'],['1.67 s','Braking time'],['91 m','Braking distance'])+
    '<p>At the Nouvelle Chicane, the challenge changed significantly between car generations. In Brembo’s comparison, the driver needed another 45 metres to shed roughly the same speed after the tunnel. Peak deceleration fell by a third.</p>'+
    table('Tunnel exit|2025|2026',['Braking distance|91 m|136 m','Braking time|2.06 s|2.87 s','Peak deceleration|4.5 g|3.0 g','Pedal load|145 kg-force|86 kg-force'])+
    caption('Brembo’s 2026 model includes nine braking events and about 16.3 seconds on the brakes per lap. '+external('https://www.brembo.com/en/motorsport/formula1/2026/facts-monaco-2026','Technical analysis'))+
    '<h2>The leader who still had to pit</h2><p>Monaco required two stops in 2025. The three eventual podium finishers had completed both by lap 50. Charles Leclerc stayed out three laps longer than Norris on the opening stint, then made his second stop one lap earlier. Neither move changed their order.</p>'+
    podiumStints('monaco',78,[['Norris',19,50],['Leclerc',22,49],['Piastri',20,48]])+
    '<p>Verstappen took a different route. He stopped on lap 28 and stayed out until lap 77. A late interruption might have reduced the cost of his remaining stop. Instead, he had to give up the lead under green flags. Norris took the win by 3.131 seconds. Only 0.527 seconds separated Leclerc and Oscar Piastri.</p>'+
    caption(external('https://www.formula1.com/en/latest/article/norris-takes-victory-over-leclerc-and-piastri-in-gripping-monaco-grand-prix.4B7frXOoDY8UvKMu25Daoa','2025 race report'))+
    '<h2>Engineering the race</h2>'+
    rows(['Steering lock','At the Grand Hotel hairpin, watch the driver’s hands. The steering has to turn the front wheels far enough to trace a tight arc without forcing the car into the outside barrier.'],['Suspension','A car that rides the Swimming Pool kerbs cleanly can take a shorter route. If it bounces sideways on landing, the wall leaves almost no space to correct the slide.'],['Finding a gap','An early stop for fresh tyres only helps if the driver can use them. A slower car ahead can erase the entire advantage before the rival makes a stop.'])+
    '<h2>2027 race weekend</h2><p>The Sprint format leaves just one practice session. Drivers have 60 minutes to work up to the barriers before the first competitive laps on Friday afternoon.</p>'+
    table('Date|Session|Local start',['4 Jun|Practice 1|12:30','4 Jun|Sprint qualifying|16:30','5 Jun|Sprint|12:00','5 Jun|Grand Prix qualifying|16:00','6 Jun|Grand Prix|15:00'])+
    caption('Central European Summer Time · UTC+2. '+external(calendar+'/monaco','Official 2027 schedule'))+
    '<h2>Milestones</h2>'+rows(['1929','Antony Noghès organised the first Monaco Grand Prix. The last corner now bears his name.'],['1950','Monaco featured in the inaugural Formula 1 World Championship.'],['2025','Norris took pole with a 1:09.954, beating Leclerc by 0.109 seconds.'])+
    note('When the leader pits, look at the first car behind the gap they are aiming for. In Monaco, that car can decide how much of the new tyres’ pace the leader gets to use.'),
  ref:'Updated 1 January 2027 · Artin Zomorodian'
}

export const portugal = {
  title:'Portuguese Grand Prix',category:'Circuit guide',
  body:lead('At Portimão, a driver can be looking at the sky just when they need to choose a line. The hills hide the exits, change how much grip the tyres have and turn the final corner into a long downhill run towards the pits.')+
    '<h2>One lap of the Algarve</h2><p>Start at Turn 15, Galp. The road drops as the car accelerates through the right. Watch the driver unwind the steering, then follow the run down to Turn 1, where Lewis Hamilton took the lead in 2021.</p>'+
    portugalGuide()+
    caption('The interactive map follows the 2021 Formula 1 layout. The white stripe marks the control line. '+external('https://www.fia.com/sites/default/files/doc_7_-_2021_portuguese_grand_prix_-_race_directors_event_notes_version_2.pdf#page=7','FIA circuit map'))+
    stats(['4.653 km','Lap length'],['15','Corners'],['1:18.750','Race lap record · Lewis Hamilton, 2020'])+
    '<h2>Technical profile</h2>'+
    table('Autódromo Internacional do Algarve|Grand Prix configuration',['Location|Near Portimão, Portugal','Opened|2008','First Grand Prix at Portimão|2020','2021 race distance|306.826 km · 66 laps','First split|270 m before Turn 5','Second split|80 m after Turn 11','Speed trap|210 m before Turn 1'])+
    caption('The race analysis uses the 2021 event. '+external('https://www.formula1.com/en/racing/2021/portugal','Formula 1 circuit profile'))+
    paceProfile('portugal')+
    '<h2>Why Turn 5 takes longer</h2><p>Turn 1 has the faster approach, but the driver can carry considerable speed through it. The hairpin at Turn 5 requires a much larger speed reduction. In Brembo’s reference data, the driver sheds 234 km/h before turning left.</p>'+
    stats(['318 → 84','Turn 5 · km/h'],['2.72 s','Braking time'],['5.1 g','Peak deceleration'])+
    table('Turn|Speed · km/h|Distance|Time',['1|343 → 205|91 m|1.22 s','3|277 → 89|108 m|2.47 s','5|318 → 84|122 m|2.72 s','8|273 → 116|100 m|1.95 s'])+
    caption('Historical braking figures for the Algarve circuit. The 2027 cars may use different braking points. '+external('https://www.mediakit.brembo.com/component/phocadownload/category/359-english?download=1603%3Agp-portugal-autodromo-internacional-do-algarve','Brembo circuit data'))+
    '<h2>Seven thousandths on Saturday</h2><p>Hamilton’s 1:17.968 in the second part of qualifying was quicker than any lap in the final session. Times reset between sessions. In the one that decided pole, Valtteri Bottas edged his teammate by 0.007 seconds.</p>'+
    table('Driver|Q2|Q3',['Valtteri Bottas|1:18.458|1:18.348','Lewis Hamilton|1:17.968|1:18.355','Max Verstappen|1:18.650|1:18.746'])+
    caption(external(raceResults('portugal')+'qualifying','Official qualifying classification'))+
    '<h2>Three stops in three laps</h2><p>Hamilton passed Bottas at Turn 1 on lap 20. The next contest came behind him. Max Verstappen stopped first for hard tyres, giving him a lap to warm them before Bottas came out of the pits. Bottas initially stayed ahead, but Verstappen got the better exit from Turn 4 and passed him on the run to the hairpin.</p>'+
    podiumStints('portugal',66,[['Hamilton',37],['Verstappen',35,64],['Bottas',36,63]])+
    '<p>The short final stints tell a second story. Bottas and Verstappen both took fresh tyres to chase the fastest-lap bonus point available in 2021. Verstappen went quicker but lost the time for exceeding track limits. Bottas kept the point with a 1:19.865.</p>'+
    caption('The chart groups the early Safety Car passages through the pit lane into the opening stint. '+external('https://www.formula1.com/en/latest/article/hamilton-takes-victory-in-portugal-after-crucial-overtakes-on-verstappen-and.5jxpjolcJnFSJ38iarOgg6','2021 race report'))+
    '<h2>Engineering the race</h2>'+
    rows(['Crests','As the car goes over a rise, the tyres briefly carry less vertical load. A throttle input that worked at the bottom of the hill can start wheelspin at the top.'],['Compressions','At the bottom of a dip, the suspension compresses. Engineers need enough clearance to keep the floor from striking the track, especially through the fast section before Turn 10.'],['Blind exits','When the driver cannot see the apex, a fixed reference beside the road helps set the turning point. Watch how early the steering moves at Turn 8.'])+
    '<h2>2027 race weekend</h2><p>Portimão returns with three practice sessions. Friday’s second session starts an hour later in the afternoon than Saturday qualifying.</p>'+
    table('Date|Session|Local start',['18 Jun|Practice 1|13:30','18 Jun|Practice 2|17:00','19 Jun|Practice 3|12:30','19 Jun|Qualifying|16:00','20 Jun|Grand Prix|15:00'])+
    caption('Western European Summer Time · UTC+1. '+external(calendar+'/portugal','Official 2027 schedule'))+
    '<h2>Milestones</h2>'+rows(['2008','The Algarve circuit opened after seven months of construction.'],['2020','Portimão hosted its first Formula 1 Grand Prix. Hamilton set the race lap record.'],['2021','Hamilton won over 66 laps. Verstappen and Bottas completed the podium.'])+
    note('Watch the first few seconds after Turn 4. A driver who can commit to the throttle before the crest has the whole straight to turn that advantage into a move at Turn 5.'),
  ref:'Updated 1 January 2027 · Artin Zomorodian'
}

export const miami = {
  title:'Miami Grand Prix',category:'Circuit guide',
  body:lead('George Russell spent 1.756 seconds longer in the pit lane than Max Verstappen in Miami in 2025. He still came out ahead. The explanation lies in what the cars on the track were doing during those stops.')+
    '<h2>One lap of Miami Gardens</h2><p>Designers simulated 36 layouts before choosing this route around Hard Rock Stadium. Start at the crest of Turn 14 beneath the highway ramps. In just three corners the driver goes from balancing a car over a kerb to braking from 320 km/h.</p>'+
    miamiGuide()+
    caption('Select a turn for a closer look. The white stripe marks the control line on this schematic. '+external('https://www.fia.com/system/files/decision-document/2025_miami_grand_prix_-_event_notes_-_circuit_map_pit_lane_quarantine_zone_emergency_exits_and_red_zones_.pdf#page=2','FIA circuit map'))+
    stats(['5.412 km','Lap length'],['19','Corners'],['1:29.708','Race lap record · Max Verstappen, 2023'])+
    '<h2>Technical profile</h2>'+
    table('Miami International Autodrome|Grand Prix configuration',['Location|Miami Gardens, Florida, USA','First Grand Prix|2022','2025 race distance|308.326 km · 57 laps','First split|110 m after Turn 8','Second split|70 m after Turn 16','Speed trap|150 m before Turn 17'])+
    caption(external('https://www.formula1.com/en/racing/2025/miami','Formula 1 circuit profile'))+
    paceProfile('miami')+
    '<h2>The stop at Turn 17</h2><p>Miami and Bahrain share a lap length down to the metre. At Miami, the most demanding stop comes near the end. Brembo calculated a speed loss of 242 km/h at Turn 17, with a peak deceleration of 4 g.</p>'+
    stats(['320 → 78','Speed · km/h'],['3.66 s','Braking time'],['165 m','Braking distance'])+
    '<p>The road stayed the same length, but the braking points moved with the new generation of cars. At Turn 1, Brembo’s figures show a 19-metre increase in braking distance even as the driver needed less force on the pedal.</p>'+
    table('Turn 1|2025|2026',['Braking distance|117 m|136 m','Time on brakes|2.60 s|2.94 s','Pedal load|169 kg-force|120 kg-force','Braking power|2,426 kW|1,660 kW'])+
    caption('Brembo simulations. The Turn 17 figures above refer to 2026. '+external('https://www.brembo.com/en/motorsport/formula1/2026/facts-miami-2026','Full brake analysis'))+
    '<h2>What changed on lap 29</h2><p>Oscar Piastri took the lead on lap 14 when Verstappen ran wide under braking. Verstappen pitted on lap 26. Three laps later, Ollie Bearman stopped on track, triggering a Virtual Safety Car. McLaren brought both cars in, one after the other. Russell stopped on the same lap.</p>'+
    podiumStints('miami',57,[['Piastri',29],['Norris',29],['Russell',29]])+
    table('Driver|Stop lap|Pit lane time',['Verstappen|26|22.501 s','Piastri|29|22.106 s','Norris|29|22.044 s','Russell|29|24.257 s'])+
    '<p>Under a Virtual Safety Car, drivers on the circuit must slow down. A car in the pit lane already has a speed limit. So while Russell spent longer in the lane, his rivals covered less ground during his stop. He rejoined ahead of Verstappen and finished third.</p>'+
    caption('Pit lane times include travel and service. '+external('https://www.formula1.com/en/latest/article/piastri-wins-from-norris-and-russell-as-mclaren-seal-commanding-1-2-in-miami.6Vfaf5zEMOKmPHzHdkGdof','2025 race report'))+
    '<h2>Engineering the race</h2>'+
    rows(['Ride height','The climb into Turns 14 and 15 ends in a crest. A car set too low can strike the ground and lose grip as it lands. Look for the driver avoiding the tallest part of the kerb.'],['Rear traction','Turn 16 rewards patience. A burst of wheelspin here costs speed for the entire straight and makes the car vulnerable at Turn 17.'],['Wing choice','Less drag helps on the straights. The cost is easiest to spot through Turns 4 to 8, where the driver may have to lift to keep the front tyres on line.'])+
    '<h2>2027 race weekend</h2><p>Miami has three practice sessions. Saturday qualifying and Sunday’s race both begin at 16:00, making the afternoon track conditions especially useful for setup work.</p>'+
    table('Date|Session|Local start',['30 Apr|Practice 1|13:30','30 Apr|Practice 2|17:00','1 May|Practice 3|12:30','1 May|Qualifying|16:00','2 May|Grand Prix|16:00'])+
    caption('Eastern Daylight Time · UTC−4. '+external(calendar+'/miami','Official 2027 schedule'))+
    '<h2>Milestones</h2>'+rows(['2022','Formula 1 arrived at the stadium circuit in Miami Gardens.'],['2023','Verstappen set the race lap record that Norris came within four hundredths of matching in 2025.'],['2025','Piastri beat Norris by 4.630 seconds. Russell finished 37.644 seconds behind the winner.'])+
    note('During the next Virtual Safety Car, watch the gap between a driver leaving the pits and the nearest car on track. The pit lane clock alone tells only half the story.'),
  ref:'Updated 1 January 2027 · Artin Zomorodian'
}

export const canada = {
  title:'Canadian Grand Prix',category:'Circuit guide',
  body:lead('The longest stop in Montréal and the hardest one are two different corners. At the hairpin the driver spends nearly four seconds on the brakes. At the final chicane there is less than half that time to slow down and aim between the kerbs.')+
    '<h2>One lap of Île Notre-Dame</h2><p>Montréal built this island in the St Lawrence River for Expo 67. Eleven years later its roads hosted a Grand Prix. Follow the run from the Turn 10 hairpin to the Wall of Champions, where the drivers have to thread a narrow right-left at the end of the lap.</p>'+
    canadaGuide()+
    caption('Select any corner to follow the lap. The white stripe marks the control line on this schematic. '+external('https://www.fia.com/system/files/decision-document/2025_canadian_grand_prix_-_event_notes_-_circuit_map_pit_lane_emergency_exits_map_ers_battery_containment_area_red_zones.pdf#page=3','FIA circuit map'))+
    stats(['4.361 km','Lap length'],['14','Corners'],['1:13.078','Race lap record · Valtteri Bottas, 2019'])+
    '<h2>Technical profile</h2>'+
    table('Circuit Gilles Villeneuve|Grand Prix configuration',['Location|Montréal, Québec, Canada','First Montréal Grand Prix|1978','2025 race distance|305.270 km · 70 laps','First split|145 m before Turn 6','Second split|190 m before Turn 10','Speed trap|250 m before Turn 13'])+
    caption(external('https://www.formula1.com/en/racing/2025/canada','Formula 1 circuit profile'))+
    paceProfile('canada')+
    '<h2>Two ways to slow down</h2><p>Brembo rates Montréal four out of five for brake demand. Six heavy braking zones take up more than 14 seconds per lap. The final chicane is the most demanding in the 2026 simulation, even though the hairpin takes more road.</p>'+
    stats(['306 → 147','Turn 13 · km/h'],['1.93 s','Braking time'],['114 m','Braking distance'])+
    table('2026 simulation|Turn 10|Turn 13',['Distance|158 m|114 m','Time|3.94 s|1.93 s','Pedal load|87 kg-force|101 kg-force','Deceleration|3.1 g|3.7 g'])+
    '<p>At the hairpin, the car must slow enough to turn back on itself. At Turn 13 the driver sheds 159 km/h in under two seconds, then immediately changes direction. A car that pitches forward too sharply under braking can be difficult to place over the first kerb.</p>'+
    caption(external('https://www.brembo.com/en/motorsport/formula1/2026/facts-canada-2026','Brembo Montréal simulations'))+
    '<h2>Five laps in hand</h2><p>In 2025, Verstappen made his second stop on lap 37. Kimi Antonelli followed a lap later. Russell stayed out until lap 42. That left him 28 laps to run on his final set, five fewer than Verstappen.</p>'+
    podiumStints('canada',70,[['Russell',13,42],['Verstappen',12,37],['Antonelli',14,38]])+
    '<p>Russell set the fastest lap on lap 63. Then the two McLarens collided and the race ended behind the Safety Car. The official gap of 0.228 seconds between Russell and Verstappen reflects the bunched field at the flag. Antonelli finished third for his first Formula 1 podium.</p>'+
    caption(external('https://www.formula1.com/en/latest/article/russell-takes-solid-victory-as-piastri-and-norris-collide-late-on-in.2cri9oFCALqhfsbvpqDfBq','2025 Canadian Grand Prix report'))+
    '<h2>Engineering the race</h2>'+
    rows(['Brake cooling','Following another car limits the clean airflow reaching the brake ducts. A driver may pull out of the slipstream before the braking zone to help control temperatures.'],['Kerb compliance','A softer suspension can help the tyres stay in contact over the chicanes. Watch how quickly the driver can return to full throttle after the second kerb.'],['The hairpin exit','The shortest route around Turn 10 can leave the car pointing across the track. A slightly later turn lets the driver straighten the wheel sooner and put more power down.'])+
    '<h2>2027 race weekend</h2><p>Montréal hosts a Sprint weekend. With only one practice session, teams have to choose how much of Friday to spend measuring brake temperatures in traffic before preparing for Sprint qualifying.</p>'+
    table('Date|Session|Local start',['21 May|Practice 1|12:30','21 May|Sprint qualifying|16:30','22 May|Sprint|12:00','22 May|Grand Prix qualifying|16:00','23 May|Grand Prix|15:00'])+
    caption('Eastern Daylight Time · UTC−4. '+external(calendar+'/canada','Official 2027 schedule'))+
    '<h2>Milestones</h2>'+rows(['1978','Montréal hosted its first Canadian Grand Prix. Gilles Villeneuve won on home soil.'],['1999','Damon Hill, Michael Schumacher and Jacques Villeneuve all hit the wall at the final chicane. The name Wall of Champions stuck.'],['2019','Bottas set the race lap record at 1:13.078.'])+
    note('Watch the car as it lands after Turn 14. The driver needs the rear tyres to settle almost immediately, with the wall on one side and the entire pit straight ahead.'),
  ref:'Updated 1 January 2027 · Artin Zomorodian'
}

export const japan = {
  title:'Japanese Grand Prix',category:'Circuit guide',
  body:lead('Twelve thousandths of a second separated Max Verstappen and Lando Norris in qualifying at Suzuka in 2025. On Sunday they came into the pits together and left in the same order. The best chance to win may have come a day earlier.')+
    '<h2>One lap of Suzuka</h2><p>Trace the figure of eight from the Esses to Spoon. At Turn 9 the cars dive under a bridge. Six corners later they reach 130R after crossing the very same bridge from above.</p>'+
    japanGuide()+
    caption('Select a turn for a driver’s view. The white stripe marks the timing line on this schematic. '+external('https://api.fia.com/sites/default/files/f1_gulf_air_bahrain_grand_prix_2025_media_kit_09042025_final.pdf#page=30','FIA Suzuka map'))+
    stats(['5.807 km','Lap length'],['18','Corners'],['1:30.965','Race lap record · Kimi Antonelli, 2025'])+
    '<h2>Technical profile</h2>'+
    table('Circuit specification|Grand Prix configuration',['Location|Suzuka, Mie Prefecture, Japan','First Suzuka Grand Prix|1987','Layout|Permanent circuit with a figure-eight crossover','2025 race distance|307.471 km · 53 laps','First split|105 m before Turn 8','Second split|270 m before Turn 15','Speed trap|70 m after Turn 15'])+
    caption(external('https://www.formula1.com/en/racing/2025/japan','Formula 1 circuit profile'))+
    paceProfile('japan')+
    '<h2>Braking after 130R</h2><p>Suzuka asks a lot of the tyres through its long bends but gives the brakes time to cool. Brembo rated it just one out of five for brake demand in 2026. The exception comes at Turn 16, where the driver has to shed 179 km/h for the chicane.</p>'+
    stats(['283 → 104','Speed · km/h'],['2.81 s','Braking time'],['135 m','Distance'])+
    table('2026 simulation|Turn 16',['Pedal load|99 kg-force','Deceleration|3.7 g','Braking power|1,413 kW','Time on brakes across the lap|Just over 9 seconds'])+
    caption(external('https://www.brembo.com/en/motorsport/formula1/2026/facts-2026-japan','Brembo braking analysis'))+
    '<h2>One lap to make a difference</h2><p>Oscar Piastri stopped on lap 20. Both cars ahead of him stayed out for one more lap. That gave Piastri a brief chance to gain ground on fresh hard tyres, but he also had to bring them up to temperature.</p>'+
    podiumStints('japan',53,[['Verstappen',21],['Norris',21],['Piastri',20]])+
    '<p>The pit lane nearly changed the order. Formula 1 recorded 24.397 seconds for Verstappen and 23.222 for Norris, a gain of 1.175 seconds for the McLaren. Those times include travel through the lane. Verstappen stayed ahead and won by 1.423 seconds. Piastri finished another 0.706 seconds behind Norris.</p>'+
    '<h2>Engineering the race</h2>'+
    rows(['The Esses','If the car slides wide in Turn 3, it arrives at Turn 4 from a tighter angle. The driver has to slow down or add steering, heating the front tyres. A small mistake can last half a sector.'],['Spoon and the straight','A driver who saves some road at the first left can accelerate earlier through the second. Look at the gap between two cars before Spoon and again on the bridge.'],['Tyre life','All three podium finishers switched from medium to hard. The cool conditions let the hard compound hold its pace over more than 30 laps, leaving little incentive to give up track position for another stop.'])+
    caption(external('https://press.pirelli.com/the-suzuka-challenge-with-the-hardest-trio-in-the-range/','Pirelli tyre analysis'))+
    '<h2>2027 race weekend</h2><p>Suzuka hosts a Sprint weekend. With only one practice session, teams have to balance a qualifying simulation against a longer run to check how the front tyres cope through the Esses.</p>'+
    table('Date|Session|Local start',['9 Apr|Practice 1|11:30','9 Apr|Sprint qualifying|15:30','10 Apr|Sprint|11:00','10 Apr|Grand Prix qualifying|15:00','11 Apr|Grand Prix|15:00'])+
    caption('Japan Standard Time · UTC+9. '+external(calendar+'/japan','Official 2027 schedule'))+
    '<h2>Milestones</h2>'+rows(['1962','Suzuka opened as a Honda test track. The bridge allowed the designers to fit two intersecting loops into the site.'],['1987','Suzuka hosted the Japanese Grand Prix for the first time.'],['2025','Verstappen took pole in 1:26.983. Norris and Piastri were both within 0.044 seconds.'])+
    note('Watch Turn 14 on a qualifying lap. The driver who gets back to full throttle first can carry that advantage over the bridge, through 130R and all the way to the final chicane.'),
  ref:'Updated 1 January 2027 · Artin Zomorodian'
}

export const china = {
  title:'Chinese Grand Prix',category:'Circuit guide',
  body:lead('Shanghai gives drivers two very different ways to lose time. Turn 1 tightens long after the driver starts turning. At the other end of the lap, a slow exit from Turn 13 gives a rival 1.2 kilometres to catch up.')+
    '<h2>One lap of Shanghai</h2><p>Follow the opening spiral through Turns 1 to 4, then compare it with the banked right at Turn 13. The first asks the driver to keep reducing speed. The second rewards getting back to full power as soon as the road opens.</p>'+
    chinaGuide()+
    caption('Select a turn to explore the lap. The white stripe marks the control line. '+external('https://www.fia.com/system/files/decision-document/2025_chinese_grand_prix_-_event_notes_-_circuit_map_pit_lane_and_quarantine_zone.pdf#page=2','FIA circuit map'))+
    stats(['5.451 km','Lap length'],['16','Corners'],['1:32.238','Race lap record · Michael Schumacher, 2004'])+
    '<h2>Technical profile</h2>'+
    table('Circuit specification|Grand Prix configuration',['Location|Jiading District, Shanghai, China','First Grand Prix|2004','Driving direction|Clockwise','2025 race distance|305.066 km · 56 laps','Back straight|1.2 km · Turns 13 to 14','First split|150 m before Turn 6','Second split|143 m before Turn 11','Speed trap|240 m before Turn 14'])+
    caption(external('https://www.formula1.com/en/racing/2025/china','Formula 1 circuit profile'))+
    paceProfile('china')+
    '<h2>Three seconds on fresh asphalt</h2>'+
    '<p>Shanghai resurfaced the entire circuit in August 2024. The following spring, Oscar Piastri took pole 3.019 seconds faster than Max Verstappen had a year earlier. The extra grip came with a problem that showed up most clearly in Saturday’s Sprint.</p>'+
    table('Grand Prix qualifying|Pole time|Average speed',['2024 · Verstappen|1:33.660|'+(5.451*3600/93.66).toFixed(1)+' km/h','2025 · Piastri|1:30.641|'+(5.451*3600/90.641).toFixed(1)+' km/h'])+
    '<p>On the smooth new surface, the front tyres were prone to graining. When a tyre slides, small ridges of rubber can form across its tread. Those ridges interrupt contact with the road. In the opening spiral, the first clue is often a driver adding steering while the car still drifts wide.</p>'+
    '<p>By Sunday the racing line had picked up more rubber and Pirelli saw less graining. That helps explain why a 19-lap Sprint could make the front tyres look vulnerable, yet the Grand Prix leaders managed more than 40 laps on their second sets.</p>'+
    caption('Cars and conditions also changed between seasons, so the pole-time gain cannot be attributed entirely to the asphalt. '+external('https://www.formula1.com/en/results/2024/races/1233/china/qualifying','2024 qualifying')+' · '+external('https://www.formula1.com/en/results/2025/races/1255/china/sprint-results','2025 Sprint')+' · '+external('https://press.pirelli.com/the-first-sprint-of-the-season-in-shanghai/','Pirelli surface analysis'))+
    '<h2>How much is a good exit worth?</h2>'+
    '<p>Imagine two cars covering the 1.2 km back straight at constant speeds. At 300 km/h the run takes 14.40 seconds. At 305 km/h it takes 14.16. That quarter of a second is enough to put a chasing car roughly 20 metres closer before the hairpin.</p>'+
    caption('A simplified illustration. Real cars accelerate, gain speed in the tow and begin braking before the corner.')+
    '<h2>Braking into Turn 14</h2><p>The speed trap sits 240 metres before the hairpin. A driver in a slipstream can arrive faster than on a solo lap, just as the car has to slow down for one of the tightest corners on the circuit.</p>'+
    stats(['314 → 77','Speed · km/h'],['3.51 s','Braking time'],['158 m','Distance'])+
    table('2026 simulation|Brembo reference',['Circuit brake difficulty|3 out of 5','Braking zones per lap|7 · three classified as hard','Total braking time|16.3 seconds per lap','Turn 14 pedal load|105 kg-force','Deceleration|3.9 g','Braking power|1,665 kW'])+
    caption(external('https://www.brembo.com/en/motorsport/formula1/2026/facts-2026-china','Brembo braking analysis'))+
    '<h2>Forty-two laps on one set</h2><p>Oscar Piastri and George Russell both pitted on lap 14 in 2025. With three quarters of the race still to run, each had to make one set of tyres last 42 laps. Lando Norris stopped a lap later.</p>'+
    podiumStints('china',56,[['Piastri',14],['Norris',15],['Russell',14]])+
    '<p>Pirelli found that the hard compound resisted graining and stayed consistent over long runs. No driver used the soft in the Grand Prix. Piastri won by 9.748 seconds, while only 1.349 seconds separated Norris and Russell at the flag.</p>'+
    caption(external('https://press.pirelli.com/the-first-sprint-of-the-season-in-shanghai/','Pirelli race analysis'))+
    '<h2>Engineering the race</h2>'+
    rows(['Front tyre load','The long opening right loads the left front. If it begins to slide, adding steering can scrub the surface and make the grip problem worse. A slightly slower entry can save time through the following left.'],['Wing choice','Reducing drag helps on the back straight. Watch the trade-off at Turns 7 and 8, where the car needs enough downforce to change direction without a lift.'],['Passing at the hairpin','A driver who brakes too late at Turn 14 can reach the apex first and still lose the position. The other car can turn underneath and accelerate earlier towards the final left.'])+
    '<h2>2027 race weekend</h2><p>Shanghai returns to three practice sessions. Friday afternoon gives teams time to compare longer runs before deciding how much straight-line speed to trade for cornering grip.</p>'+
    table('Date|Session|Local start',['16 Apr|Practice 1|13:30','16 Apr|Practice 2|17:00','17 Apr|Practice 3|12:30','17 Apr|Grand Prix qualifying|16:00','18 Apr|Grand Prix|15:00'])+
    caption('China Standard Time · UTC+8. '+external(calendar+'/china','Official 2027 schedule'))+
    '<h2>Milestones</h2>'+rows(['2004','Rubens Barrichello won the inaugural race. His Ferrari teammate Michael Schumacher set the race lap record.'],['2024','The Chinese Grand Prix returned for the first time since 2019.'],['2025','Piastri took pole by 0.082 seconds over Russell and led McLaren to a one-two finish.'])+
    note('Compare the gap at the exit of Turn 13 with the gap at the speed trap. That tells you how much ground the chasing car gained before either driver touched the brakes.'),
  ref:'Updated 1 January 2027 · Artin Zomorodian'
}

