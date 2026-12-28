const pirelli = 'https://press.pirelli.com/'
const early = '2025-compounds-something-new-for-jeddah/'
const summer = 'both-new-and-familiar-for-spielberg-to-budapest/'
const street = 'from-monaco-to-montreal-all-the-compounds-in-play/'
const engineeringSources = {
  australia:'https://www-staging.mclaren.com/racing/formula-1/2025/australian-grand-prix/the-australian-gp-briefing-powered-by-google-cloud/',
  canada:'https://www.mclaren.com/racing/formula-1/2025/canadian-grand-prix/the-canadian-gp-briefing-powered-by-google-cloud/',
  miami:'https://www.mclaren.com/racing/formula-1/2025/miami-grand-prix/the-2025-miami-grand-prix-preview/',
  'great-britain':'https://www.mclaren.com/racing/formula-1/2025/british-grand-prix/the-british-gp-briefing-powered-by-google-cloud/',
  hungary:'https://www.formula1.com/en/latest/article/tech-weekly-how-f1-teams-balanced-cooling-and-downforce-in-hungary-and-where.1bznjKX1Zo44viZhMKc9Oj.1bznjKX1Zo44viZhMKc9Oj'
}
// Tyre nominations are tied to an event year. Setup notes describe the
// engineering trade-offs, rather than a prescribed setting for every car.
export const technicalData = {
  bahrain: [2025,[1,2,3],15,57,early,
    'Permanent circuit; abrasive asphalt and sand can alter grip.',
    'Balance straight-line drag against rear stability in the middle sector.',
    'Thermal degradation, especially when the rear tyres slide on exit.',
    'Repeated heavy stops; Turn 1 is the main brake-energy event.',
    'Prioritise traction out of Turns 1, 10 and 15.',
    'Turns 1 and 4; a strong final-corner exit starts the attack.'],
  'saudi-arabia': [2025,[3,4,5],27,50,early,
    'Fast street circuit with walls close to the racing line.',
    'Aerodynamic efficiency through fast changes of direction and long flat-out sections.',
    'Sustained lateral loading through the fast first sector.',
    'Big speed reductions at Turns 1 and 27 interrupt otherwise fast running.',
    'A settled rear through direction changes; clean traction out of Turn 27.',
    'Turns 1 and 27; closing speed and corner exit both matter.'],
  australia: [2025,[3,4,5],14,58,early,
    'Temporary parkland circuit; grip builds as the racing line cleans up.',
    'Medium to high speed support balanced against straight-line vulnerability.',
    'Graining and a changing front-to-rear balance as temperatures rise.',
    'Turn 3 offers a major stop after the opening acceleration zones.',
    'Keep the aerodynamic platform stable through the fast Turns 9 and 10.',
    'Turns 3 and 11; avoid sacrificing exit speed to a late braking attempt.'],
  japan: [2025,[1,2,3],18,53,early,
    'Permanent figure-of-eight circuit; both directions of cornering load the tyres.',
    'Fast-corner stability and precise front response through the Esses.',
    'High lateral energy through the Esses, Spoon and 130R.',
    'The hairpin and final chicane require low-speed control after fast approaches.',
    'Direction-change balance through Turns 3–7 and traction out of Spoon.',
    'Turn 1 and the final chicane; following through the fast corners is the challenge.'],
  china: [2025,[2,3,4],16,56,early,
    'Permanent circuit; the 2025 race used the recently resurfaced track.',
    'Trade back-straight drag against load through Turns 7 and 8.',
    'The long opening right stresses the left front; graining can change over the weekend.',
    'Turn 14 combines the long back straight with a slow hairpin.',
    'Protect the front through Turns 1–3 and accelerate cleanly out of Turn 13.',
    'Turns 6 and 14; the hairpin also offers a switchback on exit.'],
  miami: [2025,[3,4,5],19,57,'pirelli-on-the-soft-side-for-miami-and-imola/',
    'Temporary circuit with a fast opening sequence and tight middle section.',
    'Reduce drag on the long straights while keeping enough load for Turns 4–8.',
    'Heat management and traction through the slow complex.',
    'Turns 11 and 17 follow long acceleration zones.',
    'Kerb compliance at Turns 14–15 competes with a stable fast-corner platform.',
    'Turns 1, 11 and 17; the Turn 16 exit sets up the longest approach.'],
  canada: [2025,[4,5,6],14,70,street,
    'Semi-permanent island circuit with chicanes and relatively little sustained cornering.',
    'Straight-line efficiency with sufficient support under braking.',
    'Traction and tyre warm-up can matter more than continuous lateral loading.',
    'High brake energy and repeated slow corners make cooling capacity important.',
    'Ride the chicane kerbs without destabilising the rear at the final exit.',
    'The hairpin and final chicane; a good Turn 10 exit carries down the straight.'],
  monaco: [2025,[4,5,6],19,78,street,
    'Narrow street circuit with very low average speed and little run-off.',
    'High downforce and mechanical grip; straight-line drag carries a smaller penalty.',
    'Low degradation and warm-up sensitivity favour track position.',
    'Low-speed braking precision; limited cooling airflow can still matter.',
    'Steering range at the hairpin and compliance over bumps and kerbs.',
    'Sainte Dévote and the Nouvelle Chicane offer limited opportunities.'],
  portugal: [2021,[1,2,3],15,66,'2021-portugal-grand-prix--preview/',
    'Permanent circuit with elevation changes, crests and variable grip.',
    'Maintain fast-corner support as vertical load changes over the hills.',
    'The 2021 surface made grip and tyre warm-up major considerations.',
    'Turns 1 and 5 offer distinct heavy-braking opportunities.',
    'Control wheelspin over crests and keep the car balanced in the final right.',
    'Turns 1 and 5; the long final corner determines the main-straight approach.'],
  'great-britain': [2025,[2,3,4],18,52,summer,
    'Permanent airfield circuit exposed to changes in wind direction.',
    'Medium downforce is a starting point; raceability can favour less drag.',
    'High lateral stress through Copse, Maggotts and Becketts.',
    'Long intervals between stops can make brake temperature important in cold rain.',
    'A stable platform and accurate front response through the fast direction changes.',
    'Village, Brooklands and Stowe; Chapel exit speed is critical on Hangar Straight.'],
  austria: [2025,[3,4,5],10,71,summer,
    'Short permanent circuit with steep climbs, descents and long straights.',
    'Balance drag on the straights against support through the final two corners.',
    'Traction and repeated braking dominate a lap with relatively few corners.',
    'Turn 3 is uphill; Turn 4 is downhill and changes the locking risk.',
    'Rear traction at the crest and predictable behaviour across the exit kerbs.',
    'Turns 1, 3 and 4; the next straight makes counter-attacks possible.'],
  belgium: [2025,[1,3,4],19,44,summer,
    'Long permanent circuit; grip and rainfall can differ between sectors.',
    'Trade load in the middle sector against speed on Kemmel and towards Blanchimont.',
    'Large lateral loads and compressions; the nominated slick range skips C2.',
    'La Source and the Bus Stop are the main low-speed braking events.',
    'Manage compression at Eau Rouge and reduced vertical load at the Raidillon crest.',
    'Les Combes and the Bus Stop; an effective tow begins with a good Raidillon exit.'],
  hungary: [2025,[3,4,5],14,70,summer,
    'Permanent circuit with closely linked corners and little straight-line relief.',
    'High downforce; preserving balance matters more than maximum straight-line speed.',
    'Long corners and summer heat make sliding and temperature control important.',
    'Turn 1 is the principal stop; short recovery intervals put emphasis on cooling.',
    'Kerb control at Turns 6–7 and front grip through the long final right.',
    'Turns 1 and 2; following closely through Turn 14 is often the limiting factor.'],
  italy: [2025,[3,4,5],11,53,'changes-and-status-quo-when-it-comes-to-compound-choices-for-the-rest-of-the-season0/',
    'Permanent circuit; resurfaced ahead of the 2024 Grand Prix.',
    'Very low downforce; aerodynamic efficiency is central to the lap.',
    'Control degradation while extending stints to avoid an expensive additional stop.',
    'The first and second chicanes demand large speed reductions.',
    'Kerb compliance through the chicanes and traction out of the second Lesmo.',
    'Turns 1 and 4; a tow can offset a small difference in outright engine performance.'],
  spain: [2026,[2,3,4],22,57,'tyre-compounds-selected-for-zandvoort-monza-and-madrid/',
    'Semi-permanent Madrid circuit with elevation changes and a long banked corner.',
    'Balance banked-corner support against drag on the straights.',
    'Pirelli anticipated high loads and selected its middle range for heat protection.',
    'Slow corners following the acceleration zones require stable deceleration.',
    'Keep the car settled as the banking transitions back towards flat road.',
    'The opening corner and Turn 5 approaches depend strongly on the preceding exit.']
}

export function technicalProfile(slug,km,{table,caption,external}) {
  const [year,compounds,turns,laps,source,...details]=technicalData[slug]
  const labels=['Track character','Aerodynamic priorities','Tyre limitation','Braking demand','Mechanical setup','Passing opportunities']
  return '<section class="technical-detail" aria-label="Extended technical profile">'+
    '<h3>Setup and tyre reference</h3>'+
    '<p class="caption">'+year+' event reference · Setup notes describe circuit demands. Teams adapt the settings to their car and conditions.</p>'+
    '<div class="tyre-reference">'+compounds.map((c,i)=>'<div><span class="tyre-dot tyre-'+i+'" aria-hidden="true"></span><strong>C'+c+'</strong><span>'+['Hard','Medium','Soft'][i]+'</span></div>').join('')+'</div>'+
    caption('Compounds are the published '+year+' nomination, separate from the 2027 schedule. Compound codes describe that season’s range. '+external(pirelli+source,'Pirelli tyre nomination'))+
    table('Engineering parameter|Circuit reference',[
      ...labels.map((label,i)=>label+'|'+details[i]),
      'Corner density|'+(turns/km).toFixed(2)+' numbered turns per km',
      'Scheduled corner passages|'+(turns*laps).toLocaleString('en-GB')+' over '+laps+' scheduled laps'
    ])+
    caption('Density is numbered turns divided by the published lap length. Corner passages are turns multiplied by scheduled laps, excluding formation laps. These compare layout frequency and repetition; they do not measure corner severity. See the FIA map and circuit profile above for layout references.'+(engineeringSources[slug]?' '+external(engineeringSources[slug],'Engineering background'):''))+
    '</section>'
}
