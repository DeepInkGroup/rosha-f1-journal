const colours={yellow:'#ffda29',red:'#ec302b',green:'#00ad68',blue:'#1679ef',white:'#fafafa',black:'#08090b',code:'#8639c8'}
function flag(type){
  const symbols={
    surface:'<path fill="#ffda29" d="M0 0h120v80H0z"/><path stroke="#e42923" stroke-width="15" d="M22 0v80M52 0v80M82 0v80M112 0v80"/>',
    warning:'<path fill="white" d="M0 0H120L0 80Z"/>',
    repair:'<circle cx="60" cy="40" r="20" fill="#ff781e"/>',
    code:'<circle cx="60" cy="40" r="33" fill="white"/><text x="60" y="54" font-size="40" font-weight="bold" text-anchor="middle">60</text>',
    finish:Array.from({length:48},(_,i)=>((i%8+Math.floor(i/8))%2?'':`<rect x="${i%8*15}" y="${Math.floor(i/8)*80/6}" width="15" height="13.4" fill="white"/>`)).join('')
  }
  return `<svg viewBox="0 0 120 80" aria-hidden="true"><rect width="120" height="80" fill="${colours[type]||colours.black}"/>${symbols[type]||''}</svg>`
}
export const flagCover=`<div class="flag-cover" aria-hidden="true"><div>Race control<strong>F1 flags</strong>Trackside guide</div><div>${['yellow','blue','surface','warning','repair','finish'].map(flag).join('')}</div></div>`

function signal(type,title,action,example,board=''){
  return `<section class="flag-entry"><div class="signals">${type==='double'?flag('yellow').repeat(2):flag(type)}${board?`<b class="${board==='27'?'driver-number':'control-board'}">${board}</b>`:''}</div>
    <div><h3>${title}</h3><p>${action}</p><p class="flag-example">${example}</p></div></section>`
}
const reveal=(question,answer)=>`<details class="flag-question"><summary>${question}</summary><p>${answer}</p></details>`
export const flags={
  title:'F1 flags explained',category:'Race control',ref:'Updated 27 December 2026 · Artin Zomorodian',
  body:`<p class="lead">A white flag means a slow vehicle ahead. A black flag means a driver is out. Put the two colours together and the pattern decides whether a driver has received a warning or the whole field has finished.</p>
  <p>Look at three things as a car passes a marshal post. Which colours are showing? Is there a second flag? Is a car number displayed? Light panels carry many of the same messages around the circuit.</p>
  <h2>Danger and clear track</h2>
  ${signal('yellow','Single yellow','Slow down, do not overtake and be ready to change direction. The hazard is beside the track or partly on it.','A car has stopped on the outside of a bend. The racing line is clear, but passing is still prohibited.')}
  ${signal('double','Double yellow','Reduce speed significantly. Be ready to change direction or stop. The track may be blocked or marshals may be working on or beside it.','A car has spun across the exit of a blind corner. In qualifying, abandon the flying lap.')}
  ${signal('green','Green','The track is clear at this post. A green signal can also mark the start of a session or warm-up lap.','After a local yellow, wait until the green signal before passing. A green flag during a Safety Car restart has separate overtaking rules.')}
  ${signal('red','Red','The session is suspended. Slow down, stop racing, avoid overtaking and follow Race Control’s return instructions.','A damaged barrier needs repair. Even drivers on the other side of the circuit must slow down.')}
  <h2>Grip and traffic</h2>
  ${signal('surface','Yellow with red stripes','Grip has deteriorated ahead. This flag is normally held still.','Oil or standing water can make the usual braking point unsafe. The striped flag alone does not create a no-passing zone.')}
  ${signal('white','White','A much slower vehicle is ahead. Watch the closing speed.','At the end of practice a car may be preparing for a practice start. In F1, white does not signal the final lap.')}
  ${signal('blue','Blue','In a race, a driver about to be lapped must let the faster car through at the earliest opportunity. In practice, it warns of a faster car approaching.','At pit exit, blue warns the driver joining the circuit about approaching traffic. A driver fighting for position on the same lap does not have to yield just because the rival is faster.')}
  <aside>Three ignored blue-flag warnings in a race can lead to a penalty. The driver should make the pass predictable and avoid a sudden change of line.</aside>
  <h2>One driver only</h2>
  <p>Marshals display these three flags with a car number. Here, 27 is an example. The same signal can appear on an electronic panel.</p>
  ${signal('warning','Diagonal black and white','A formal warning about driving conduct. Repeating the behaviour can bring a penalty.','A driver repeatedly exceeds track limits. The diagonal pattern warns that another infringement could cost time.','27')}
  ${signal('repair','Black with an orange disc','The car has a potentially dangerous mechanical problem. Pit at the next opportunity. The driver can return once officials are satisfied with the repair.','A loose front wing endplate could break off in traffic. The FIA specifies a 40 cm orange disc.','27')}
  ${signal('black','Black','The stewards have disqualified the named driver. Return to the pits as directed.','Unlike the orange disc, a plain black flag ends the driver’s participation.','27')}
  <h2>Two real calls</h2>
  <div class="rows"><section><h3>Singapore 2022</h3><p>Kevin Magnussen received the orange-disc flag after contact damaged his front wing. He pitted and eventually finished 12th. <a href="https://www.formula1.com/en/latest/article/magnussen-bemoans-over-the-top-black-and-orange-flag-after-p12-finish-at.3XXZCrpgfspGqNyIPFlQBo">Race account ↗</a></p></section>
  <section><h3>São Paulo 2024</h3><p>Nico Hülkenberg spun at the Senna Esses on lap 27. Marshals helped him rejoin, and the outside assistance led to a black flag. <a href="https://www.formula1.com/en/latest/article/hulkenberg-rues-small-mistake-with-huge-consequence-after-being-black.2gn7X4tpeSKZ2JaxQRlTmD">Driver reaction ↗</a></p></section></div>
  <h2>When a board accompanies yellow</h2>
  ${signal('yellow','Safety Car','Slow down, obey the required time delta and join the queue when instructed. Passing is restricted.','The physical Safety Car gathers the field while marshals recover a stopped car.','SC')}
  ${signal('yellow','Virtual Safety Car','Stay above the minimum time set by the FIA for each monitored section. The dashboard shows the time difference.','Cars slow individually. There is no physical car at the front collecting a queue.','VSC')}
  <h3>Other FIA circuit signals</h3><p>These can appear in other categories at a race weekend. F1 normally uses the SC and VSC procedures above.</p>
  ${signal('yellow','Full Course Yellow','The series sets a common speed limit for the whole circuit.','Check the event rules for the speed. The letters FCY alone do not specify a number.','FCY')}
  ${signal('double','Slow zone','The boards mark a section with a prescribed speed limit.','A recovery crew can work in a restricted zone while racing continues elsewhere.','SLOW')}
  ${signal('code','Code 60','The purple flag sets a 60 km/h limit around the circuit.','At 60 km/h a car travels one kilometre in exactly one minute.')}
  <h2>Start and finish</h2>
  <p>Some circuit races use a national flag to start the field. A normal Formula 1 standing start uses lights. The drivers go when the red lights go out.</p>
  ${signal('finish','Chequered flag','The session or race has ended for a driver crossing the line.','In qualifying a driver who began a timed lap before the clock reached zero can finish it. In a race, a lapped car can take the flag having completed fewer laps than the winner.')}
  <h2>Make the call</h2><p>Choose a situation to reveal the answer.</p>
  ${reveal('A marshal is on the track beyond a blind crest. Which signal?','Double yellow. Slow significantly and be prepared to stop.')}
  ${reveal('The track is clear but oil covers the apex. Which flag?','Yellow with red stripes warns of reduced grip. Look for any additional yellow signals restricting overtaking.')}
  ${reveal('Car 27 has a loose wing. Must it retire?','An orange disc means pit for repairs. If officials approve the fix, car 27 can rejoin.')}
  ${reveal('A blue light flashes as you leave the pits. Have you been lapped?','Not necessarily. At pit exit it warns of traffic on the circuit.')}
  <p class="caption">Further reading · <a href="https://www.formula1.com/en/latest/article/the-beginners-guide-to-formula-1-flags.T5DqOqbWI6S4Va8Y5yMld">Formula 1 flag guide ↗</a> · <a href="https://api.fia.com/system/files/documents/appendix_h_2026_published_19102026.pdf#page=18">FIA Appendix H, section 2.4 ↗</a></p>`
}
