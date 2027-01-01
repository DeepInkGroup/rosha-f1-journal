import * as T from './three.js'
import {installPowertrain} from './powertrain.js'

// Metres, nose towards -X. Every surface belongs to an inspection group.
const V=T.Vector3, pi=Math.PI, tau=2*pi
const {cos,sin,abs,pow}=Math
const sides=[-1,1]
const signed=(a,n)=>Math.sign(a)*pow(abs(a),n)
function texture(w,h,draw){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  draw(c.getContext('2d'))
  const t=new T.CanvasTexture(c)
  t.colorSpace=T.SRGBColorSpace
  return t
}

export function buildCar(scene){
  // Studio strips reflect along the flanks and the trailing edges.
  const env=texture(1024,512,c=>{
    c.fillStyle='#0c0d12';c.fillRect(0,0,1024,512)
    for(const [x,y,w,h,tint] of [[0,85,1024,55,'#babfce'],[50,155,400,11,'white'],[552,165,350,18,'white'],[0,215,220,16,'#bac8dd'],[275,228,228,5,'white'],[626,237,366,4,'#e0e5ff'],[340,266,280,6,'#ed4b32'],[0,315,1024,197,'#333640']]){
      c.fillStyle=tint;c.fillRect(x,y,w,h)
    }
  })
  env.mapping=T.EquirectangularReflectionMapping
  scene.environment=env
  const mat=(color,roughness=.38,metalness=.35,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide,envMapIntensity:2.5,...extra})
  const red=mat(0xb7030d,.17,.48),black=mat(0x101115,.36,.33),carbon=mat(0x1b1c21,.54,.24,{envMapIntensity:.74})
  const weave=texture(64,64,c=>{
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){
      c.fillStyle=(i+j)%4<2?'#191a1e':'#232427'
      c.fillRect(i*8,j*8,8,8)
    }
  })
  weave.wrapS=weave.wrapT=T.RepeatWrapping
  weave.repeat.set(28,28);weave.rotation=.5
  const composite=mat(0xffffff,.65,.1,{envMapIntensity:.36,map:weave})
  const silver=mat(0x999ba1,.23,.87),gold=mat(0xae7938,.28,.8),ink=mat(0x050506,.86,0)
  const white=mat(0xffefd7,.25),rubber=mat(0x18181b,.73,.02),led=mat(0xff1010,.32,0,{emissive:0xff1500})
  const parts=[],flaps=[],shadows=[]
  function add(id,geo,material,x=0,y=0,z=0){
    const m=new T.Mesh(geo,material)
    m.position.set(x,y,z)
    m.userData.id=id
    scene.add(m)
    parts.push(m)
    return m
  }
  function box(id,mat,x,y,z,l,h,w){
    return add(id,new T.BoxGeometry(l,h,w),mat,x,y,z)
  }
  function rod(id,mat,a,b,r=.012,squash=1){
    const p=new V(...a),d=new V(...b).sub(p)
    const m=add(id,new T.CylinderGeometry(r,r,d.length(),12),mat)
    m.position.copy(p).addScaledVector(d,.5)
    m.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize())
    m.scale.z=squash
    return m
  }
  function sweep(id,mat,points,r){
    const path=new T.CatmullRomCurve3(points.map(p=>new V(...p)))
    return add(id,new T.TubeGeometry(path,points.length*5,r,10,false),mat)
  }
  function panel(id,mat,path,z,d=.009,bevel=.004){
    const shape=new T.Shape(path.map(p=>new T.Vector2(...p)))
    return add(id,new T.ExtrudeGeometry(shape,{depth:d,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3}),mat,0,0,z-d/2)
  }
  // Sweep a closed, varying cross section along a parametric rail.
  function skin(id,mat,rows,cols,fn){
    const pos=[],uv=[],idx=[]
    for(let i=0;i<=rows;i++)for(let j=0;j<cols;j++){
      const u=i/rows,v=j/cols,k=pos.length/3,l=j===cols-1?k-j:k+1
      pos.push(...fn(u,v*tau));uv.push(u,v)
      if(i)idx.push(k-cols,l-cols,k,k,l-cols,l)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(idx);g.computeVertexNormals()
    return add(id,g,mat)
  }
  // Cubic interpolation between body stations: x, height, radii, offset, undercut.
  function loft(id,mat,rings,n=.68){
    let last,section
    return skin(id,mat,(rings.length-1)*6,48,(u,a)=>{
      if(u!==last){
        const f=u*(rings.length-1),i=Math.min(rings.length-2,Math.floor(f)),t=f-i
        section=rings[i].map((b,j)=>{
          const a=rings[Math.max(i-1,0)][j],c=rings[i+1][j],d=rings[Math.min(i+2,rings.length-1)][j]
          return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
        })
        last=u
      }
      const [x,y,h,w,z=0,s=0]=section,k=signed(cos(a),n)
      return [x,y+h*k,z+w*signed(sin(a),n)+s*k]
    })
  }
  // Body graphics are projected onto the actual curved panels in local coordinates.
  function livery(mesh,canvas,x,y,w,h,top=false,mirror=true){
    canvas.anisotropy=8
    const {position:p,uv}=mesh.geometry.attributes
    for(let i=0;i<p.count;i++){
      const u=(p.getX(i)-x)/w
      uv.setXY(i,mirror&&!top&&p.getZ(i)<0?1-u:u,((top?p.getZ(i):p.getY(i))-y)/h)
    }
    mesh.material=mat(0xffffff,.18,.47,{map:canvas})
  }
  // Cambered, tapered airfoils with rounded leading edges and thin trailing edges.
  function wing(id,mat,x,y,span,chord,rise,angle,moving=false){
    const mesh=skin(id,mat,72,36,(u,a)=>{
      const s=2*u-1,t=(1-cos(a))/2,front=id===0
      const lift=front?.069*pow(s,2)+.023*sin(2*pi*s*s):.038*s*s
      return [(front?.115:.04)*s*s+chord*t*(1-.18*s*s),lift+rise*t*t+sin(a)*(.016-.011*t),span*s]
    })
    mesh.position.set(x,y,0);mesh.rotation.z=angle
    if(moving)flaps.push([mesh,angle])
  }
  wing(0,carbon,-2.61,.066,.896,.215,.025,.014)
  wing(0,black,-2.418,.102,.89,.158,.024,.15,true)
  wing(0,carbon,-2.277,.157,.89,.119,.021,.36,true)
  wing(10,black,1.922,.726,.553,.226,.041,.15)
  wing(10,carbon,2.112,.825,.553,.156,.014,.61,true)
  wing(10,black,2.24,.91,.553,.109,.012,.6,true)
  for(const s of sides){
    panel(0,red,[[-2.52,.11],[-2.47,.18],[-2.3,.304],[-2.11,.316],[-2.078,.09],[-2.485,.072]],s*.89)
    panel(0,black,[[-2.51,.083],[-2.485,.069],[-2.05,.069],[-2.08,.098]],s*.888,.055)
    for(const z of [.266,.57,.765]){
      const x=-2.426+.135*z*z,y=.095+.115*z*z
      panel(0,carbon,[[x,y],[x+.025,y+.07],[x+.2,y+.136],[x+.232,y+.1],[x+.115,y+.038]],z*s,.004,.002)
    }
    panel(10,red,[[1.909,.664],[2.014,.79],[2.159,.848],[2.337,.889],[2.33,.565],[2.252,.53],[2.06,.53]],s*.553)
    panel(10,black,[[1.917,.712],[1.999,.804],[2.18,.896],[2.292,1.003],[2.36,1.00],[2.33,.859],[2.096,.766]],s*.554,.015)
    panel(10,black,[[1.82,.33],[1.938,.729],[2.054,.76],[1.993,.64],[1.945,.361]],s*.106,.024)
    rod(10,carbon,[2.08,.79,.315*s],[2.286,.935,.315*s],.009)
  }
  // Tapered crash box, raised chassis and modest cockpit shoulders.
  const nose=loft(1,red,[[-2.558,.139,0,0],[-2.546,.144,.034,.058],[-2.51,.147,.05,.087],[-2.36,.171,.064,.106],[-2,.276,.082,.141],[-1.62,.36,.117,.17],[-1.215,.408,.148,.207],[-.857,.423,.172,.252],[-.604,.405,.21,.286],[-.47,.381,.192,.287]],.64)
  livery(nose,texture(1024,256,c=>{
    c.fillStyle='#b7030d';c.fillRect(0,0,1024,256)
    c.fillStyle='#fff4e0';c.font='italic 900 110px Arial';c.textAlign='center'
    c.translate(347,128);c.rotate(pi/2);c.fillText('27',0,39)
  }),-2.33,-.26,2.1,.52,true)
  box(1,black,-2.474,.102,0,.115,.056,.127)
  loft(1,black,[[-2.53,.1,0,0],[-2.36,.122,.021,.092],[-1.91,.191,.059,.13],[-1.4,.225,.093,.162],[-.9,.215,.096,.234],[-.56,.227,.162,.269]],.72)
  for(const s of sides){
    box(1,carbon,-1.92,.336,.146*s,.126,.041,.109)
    rod(1,silver,[-1.033,.578,s*.075],[-1.068,.683,s*.075],.003)
    sweep(1,black,[[-1.245,.424,.202*s],[-1.245,.52,.18*s],[-1.245,.552,.125*s],[-1.245,.553,0]],.0022)
  }
  loft(4,red,[[-.725,.36,.202,.236],[-.506,.343,.239,.295],[-.245,.346,.225,.327],[.153,.359,.245,.35],[.261,.38,.28,.317],[.295,.38,.272,.315]],.56)
  loft(4,composite,[[.287,.38,.278,.317],[.305,.38,.28,.317],[.318,.38,.257,.293],[.326,.372,.006,.02]],.56)
  loft(4,ink,[[-.506,.58,.008,.047],[-.425,.574,.026,.172],[-.155,.562,.032,.217],[.131,.587,.035,.217],[.275,.623,.037,.149],[.305,.642,.012,0]],.63)
  loft(4,black,[[.025,.606,.012,.123],[.13,.651,.058,.167],[.23,.687,.084,.172],[.314,.709,.063,.149]],.68)
  panel(4,black,[[-.309,.596],[-.391,.57],[-.478,.59],[-.338,.652]],0,.056)
  for(const s of sides){
    sweep(4,red,[[-.493,.592,0],[-.453,.598,.17*s],[-.288,.612,.23*s],[.004,.63,.24*s],[.192,.657,.214*s],[.26,.66,.121*s]],.026)
    sweep(4,black,[[.048,.62,.186*s],[.155,.672,.193*s],[.257,.693,.128*s],[.26,.683,0]],.039)
    sweep(4,red,[[-.443,.836,0],[-.405,.842,.128*s],[-.289,.837,.221*s],[-.016,.826,.271*s],[.16,.756,.288*s],[.252,.617,.286*s]],.027)
    sweep(4,black,[[-.433,.853,0],[-.384,.86,.134*s],[-.264,.858,.216*s],[.034,.829,.27*s],[.209,.722,.281*s]],.01)
    sweep(4,carbon,[[-.541,.477,.194*s],[-.536,.511,.313*s],[-.524,.547,.413*s],[-.469,.621,.505*s]],.011)
    loft(4,red,[[-.533,.642,0,0,.52*s],[-.518,.642,.033,.081,.52*s],[-.449,.642,.036,.088,.52*s],[-.445,.642,0,0,.52*s]],.55)
    box(4,silver,-.441,.642,.52*s,.008,.055,.147)
  }
  sweep(4,red,[[-.526,.57,0],[-.499,.672,0],[-.455,.787,0],[-.414,.84,0]],.024)
  box(11,black,-.304,.645,0,.053,.138,.26).rotation.z=-.22
  const display=texture(256,128,c=>{
    c.fillStyle='#101317';c.fillRect(0,0,256,128)
    c.fillStyle='#83edc0';c.font='bold 27px monospace';c.fillText('N   +0.000',21,33)
    c.fillStyle='#ffffff';c.font='bold 48px monospace';c.fillText('0 km/h',25,87)
    c.fillStyle='#ff4930';c.fillRect(22,102,211,7)
  })
  add(11,new T.PlaneGeometry(.136,.076),new T.MeshBasicMaterial({map:display}),-.255,.658,0).rotateY(pi/2)
  box(11,black,-.265,.658,0,.018,.082,.143)
  for(let i=0;i<13;i++)box(11,i<8?led:white,-.279,.709,.009*(i-6),.007,.006,.007)
  for(const s of sides){
    sweep(11,rubber,[[-.301,.704,s*.12],[-.287,.69,s*.144],[-.289,.576,s*.144],[-.318,.56,.11*s]],.018)
    for(let i=0;i<3;i++)rod(11,[white,red,gold][i],[-.29,.6+.04*i,s*.097],[-.254,.6+.04*i,s*.097],.011)
  }

  // Each panel moves as one piece during the cutaway.
  const panels=[]
  function removable(start,side){
    for(const mesh of parts.slice(start)){
      panels.push({mesh,origin:mesh.position.clone(),travel:side?new V(.08,.47,side*1.45):new V(.4,1.58,0)})
    }
  }
  // Shoulder intakes, steep undercuts and a narrowing coke-bottle tail.
  for(const s of sides){
    const podStart=parts.length
    const stations=rings=>rings.map(([x,y,h,w,z,k])=>[x,y,h,w,z*s,k*s])
    const pod=loft(5,red,stations([
      [-.392,.475,.065,.201,.551,.004],[-.418,.47,.087,.226,.551,.011],
      [-.35,.453,.123,.253,.54,.028],[-.148,.39,.194,.29,.507,.078],
      [.117,.343,.208,.299,.486,.095],[.445,.295,.191,.267,.45,.085],
      [.829,.233,.145,.198,.393,.05],[1.194,.161,.071,.107,.342,.019],
      [1.341,.123,.032,.039,.317,0],[1.38,.118,0,0,.313,0]
    ]),.65)
    livery(pod,texture(1024,512,c=>{
      c.fillStyle='#b7030d';c.fillRect(0,0,1024,512)
      c.save()
      if(s<0){c.translate(1024,0);c.scale(-1,1)}
      c.beginPath();c.moveTo(0,240);c.bezierCurveTo(530,193,650,349,1024,340)
      c.lineTo(1024,512);c.lineTo(0,512);c.closePath()
      c.fillStyle='#111217';c.fill()
      c.lineWidth=13;c.strokeStyle='#ffedce';c.stroke()
      c.restore()
      c.font='italic 900 64px Arial';c.fillStyle='#ffedce'
      c.fillText('ROSHA',s>0?168:607,174+(s<0?6:0))
    }),-.5,0,2,.66)
    loft(5,black,stations([[-.536,.111,.008,.02,.205,0],[-.49,.117,.037,.086,.238,0],[-.353,.197,.133,.137,.318,.054],
      [-.076,.221,.142,.209,.356,.049],[.264,.201,.133,.235,.358,.057],
      [.71,.171,.097,.196,.342,.041],[1.235,.12,.046,.103,.293,.014],[1.4,.09,.016,.03,.277,0]]),.55)
    loft(5,carbon,stations([[-.424,.465,.081,.217,.551,.009],[-.377,.456,.067,.201,.538,.015],[-.254,.431,.073,.165,.519,.019]]),.66)
    loft(5,ink,stations([[-.322,.443,0,0,.53,0],[-.318,.442,.075,.198,.529,.01]]),.65)
    for(let i=-6;i<=6;i++){
      const z=.534+.025*i,r=.068-.0008*i*i
      rod(5,black,[-.337,.445-r,z*s],[-.337,.445+r,z*s],.004)
    }
    rod(5,carbon,[-.426,.389,.535*s],[-.438,.55,.568*s],.006)
    sweep(5,red,[[-.431,.536,.334*s],[-.438,.555,.537*s],[-.421,.532,.735*s],[-.35,.49,.79*s],[-.226,.466,.791*s]],.011)
    sweep(5,carbon,[[-.396,.386,.301*s],[-.472,.387,.494*s],[-.425,.39,.704*s],[-.299,.447,.796*s]],.013)
    sweep(5,black,[[-.397,.374,.363*s],[-.451,.369,.539*s],[-.404,.379,.726*s]],.008)
    for(let i=0;i<9;i++){
      const x=.004+.061*i,y=.578-.0115*i
      sweep(5,ink,[[x,y-.012,.494*s],[x+.035,y-.009,.593*s],[x+.071,y-.024-i*.002,.686*s]],.011)
      sweep(5,red,[[x+.014,y-.007,.501*s],[x+.047,y-.004,.594*s],[x+.082,y-.021-i*.002,.68*s]],.006)
    }
    removable(podStart,s)
  }
  const coverStart=parts.length
  const engine=loft(7,red,[[.15,.442,.214,.296],[.296,.473,.284,.342],[.445,.49,.332,.369],[.73,.468,.331,.338],[1.104,.418,.259,.267],[1.49,.355,.195,.202],[1.779,.316,.145,.16],[1.88,.313,.105,.127],[1.888,.313,0,0]],.77)
  livery(engine,texture(1024,512,c=>{
    c.fillStyle='#b7030d';c.fillRect(0,0,1024,512)
    c.beginPath();c.moveTo(132,244);c.bezierCurveTo(470,4,581,261,980,299)
    c.bezierCurveTo(590,270,427,56,132,244)
    c.fillStyle='#ffedce';c.fill()
  }),0,0,2,1,false,false)
  loft(8,red,[[.219,.734,.025,.085],[.278,.774,.112,.112],[.425,.806,.141,.15],[.751,.741,.136,.154],[1.185,.607,.123,.119],[1.63,.456,.067,.097],[1.762,.433,.056,.069]],.72)
  loft(8,red,[[.229,.921,.022,.05],[.241,.924,.103,.15],[.333,.918,.118,.165],[.575,.881,.136,.147],[.97,.758,.126,.112],[1.416,.6,.095,.082],[1.768,.48,.071,.072],[1.865,.453,.006,.02]],.78)
  loft(8,ink,[[.216,.923,0,0],[.218,.923,.092,.14],[.244,.923,.097,.14],[.258,.923,.07,.131]],.78)
  rod(8,carbon,[.212,.83,0],[.211,1.016,0],.009)
  rod(8,black,[.363,.995,0],[.38,1.119,0],.027)
  loft(8,black,[[.31,1.117,0,0],[.33,1.117,.021,.167],[.421,1.117,.018,.167],[.447,1.117,0,0]],.48)
  panel(7,red,[[.473,.927],[.497,1.012],[1.703,.683],[1.687,.474],[1.11,.563]],0,.009)
  removable(coverStart,0)
  for(const s of sides){
    rod(13,silver,[1.69,.351,s*.136],[1.69,.35,s*.764],.026)
    rod(13,black,[1.69,.351,s*.134],[1.69,.351,s*.27],.049)
  }
  loft(13,carbon,[[1.138,.256,.159,.18],[1.53,.245,.164,.143],[1.7,.264,.17,.139],[2.107,.197,.082,.084],[2.188,.192,.066,.074]],.53)
  for(let i=0;i<6;i++)box(13,led,2.191,.148+i*.019,0,.013,.012,.102)
  rod(7,silver,[1.735,.41,0],[2.11,.41,0],.066)
  rod(7,ink,[2.105,.41,0],[2.113,.41,0],.058)
  // Undertray and diffuser. Thin fences divide the exit channels.
  const floor=new T.Shape([[-1.42,0],[-1.293,.517],[-1.143,.853],[.935,.84],[1.289,.759],[1.363,.517],[1.471,.484],[1.471,-.484],[1.363,-.517],[1.289,-.759],[.935,-.84],[-1.143,-.853],[-1.293,-.517]].map(p=>new T.Vector2(...p)))
  add(6,new T.ExtrudeGeometry(floor,{depth:.038,bevelSegments:2,bevelSize:.006,bevelThickness:.006}),composite,0,.085,0).rotateX(pi/2)
  loft(6,black,[[-1.271,.131,.048,.095],[-1.019,.169,.092,.17],[-.49,.189,.112,.29],[.419,.202,.125,.32],[1.318,.16,.085,.133]],.61)
  box(6,black,.046,.039,0,2.817,.015,.301)
  for(const s of sides){
    sweep(6,black,[[-1.23,.085,.653*s],[-1.083,.116,.844*s],[-.826,.107,.836*s],[.63,.105,.834*s],[1.125,.095,.775*s]],.014)
    for(let j=0;j<4;j++){
      const z=s*(.451+.107*j)
      panel(6,black,[[-1.218,.081],[-1.161,.17],[-1.063,.192],[-.739,.091]],z,.006)
    }
    panel(6,carbon,[[-1.246,.077],[-1.22,.304],[-1.12,.374],[-1.056,.368],[-1.062,.083]],.78*s,.015)
  }
  panel(9,carbon,[[1.349,.051],[1.5,.058],[1.896,.149],[2.234,.252],[2.234,.275],[1.322,.082]],0,1.052)
  for(let j=-3;j<=3;j++)panel(9,black,[[1.535,.074],[2.226,.264],[2.232,.057],[2.1,.051]],j*.174,.008)

  // Lathed tyre shoulders, branded sidewalls and recessed wheel centres.
  const wallTexture=texture(1024,1024,c=>{
    c.translate(512,512)
    c.fillStyle='#242426';c.fillRect(-512,-512,1024,1024)
    for(const [r,w,col] of [[504,2,'#414145'],[493,3,'#151518'],[459,12,'#fc2024'],[385,3,'#545456'],[378,1,'#151518']]){
      c.beginPath();c.arc(0,0,r,0,tau);c.lineWidth=w;c.strokeStyle=col;c.stroke()
    }
    c.font='italic 900 48px Arial';c.fillStyle='#ff4137';c.textAlign='center'
    for(let k=0;k<2;k++){
      c.save();c.rotate(k*pi-.35)
      for(const ch of 'ROSHA'){c.fillText(ch,0,-404);c.rotate(.177)}
      c.restore()
    }
  })
  const wall=mat(0xffffff,.69,.07,{map:wallTexture})
  for(const s of sides)for(const x of [-1.7,1.7]){
    const front=x<0,w=front?.28:.35,h=w/2,z=(.95-h)*s,y=.352
    const tyreProfile=[[.231,-h],[.29,-h],[.322,-h+.006],[.343,-h+.018],[.351,-h+.036],[.352,0],[.351,h-.036],[.343,h-.018],[.322,h-.006],[.29,h],[.231,h]]
    add(2,new T.LatheGeometry(tyreProfile.map(p=>new T.Vector2(...p)),80),rubber,x,y,z).rotation.x=pi/2
    const at=(id,g,m,d)=>add(id,g,m,x,y,z+d*s)
    const ring=(m,r,d,t)=>at(2,new T.TorusGeometry(r,t,8,72),m,d)
    const disc=(id,m,r,d,t)=>at(id,new T.CylinderGeometry(r,r,t,64),m,d).rotateX(pi/2)
    const face=at(2,new T.RingGeometry(.24,.321,96),wall,h+.0007)
    face.rotation.y=s===1?0:pi
    ring(black,.233,h,.008)
    ring(silver,.228,h,.002)
    ring(black,.211,h-.009,.008)
    at(2,new T.CylinderGeometry(.231,.231,w,64,1,true),black,0).rotateX(pi/2)
    disc(2,ink,.218,h-.05,.008)
    disc(2,carbon,.085,h-.011,.021)
    for(let j=0;j<16;j++){
      const a=j*pi/8
      box(2,carbon,x+.145*cos(a),y+.145*sin(a),z+s*(h-.018),.146,.014,.025).rotation.z=a
    }
    ring(silver,.075,h,.002)
    disc(2,black,.063,h,.012)
    at(2,new T.CylinderGeometry(.041,.045,.02,6),gold,h+.014).rotateX(pi/2)
    disc(2,ink,.026,h+.025,.008)
    // Show the brake assembly on its own when selected.
    const r=front?.168:.135
    disc(12,mat(0x474549,.49,.5),r,0,.032)
    disc(12,black,.083,0,.05)
    disc(12,silver,.047,0,.059)
    disc(12,ink,.028,0,.064)
    for(let i=0;i<6;i++)at(12,new T.TorusGeometry(r-.012-i*.007,.0008,6,64),carbon,.016)
    for(let i=0;i<10;i++){
      const a=i*pi/5
      rod(12,silver,[x+.067*cos(a),y+.067*sin(a),z],[x+.067*cos(a),y+.067*sin(a),z+s*.028],.006)
    }
    for(let i=0;i<24;i++){
      const a=tau*i/24
      rod(12,ink,[x+r*cos(a),y+r*sin(a),z],[x+(r+.001)*cos(a),y+(r+.001)*sin(a),z],.005)
    }
    const edge=x-r
    panel(12,gold,[[edge-.028,y-.051],[edge+.012,y-.116],[edge+.078,y-.089],[edge+.049,y-.015],[edge+.053,y+.058],[edge+.078,y+.09],[edge+.017,y+.12],[edge-.028,y+.056]],z,.093,.011)
    for(const dy of [-.067,0,.067]){
      const a=edge+.014+abs(dy)*.36
      rod(12,black,[a,y+dy,z],[a,y+dy,z+.059*s],.021)
      rod(12,gold,[a,y+dy,z],[a,y+dy,z+.062*s],.015)
    }
    box(12,carbon,x-.116,y+.01,z-s*h,.127,.144,.082)
    box(12,ink,x-.181,y+.01,z-s*h,.009,.118,.061)
    for(const level of [.212,.421]){
      for(const offset of [-.333,.352]){
        const v=front?.082:.068
        rod(3,carbon,[x+offset,level+(front?(level>.3?-.065:.054):-.046),v*s],[x,level,(abs(z)-.025)*s],.025,.46)
      }
    }
    rod(3,black,[x+.208,.418,.079*s],[x-.03,.205,z],.019)
    rod(3,carbon,[x-.077,.306,.085*s],[x-.077,.306,z],.015)
  }

  const shade=texture(128,128,c=>{
    const g=c.createRadialGradient(64,64,15,64,64,64)
    g.addColorStop(0,'#000');g.addColorStop(.52,'#000a');g.addColorStop(1,'#0000')
    c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  function shadow(x,z,l,w,opacity){
    const m=new T.Mesh(new T.PlaneGeometry(l,w),new T.MeshBasicMaterial({map:shade,transparent:true,opacity,depthWrite:false}))
    m.rotation.x=-pi/2;m.position.set(x,-.004,z);shadows.push(m);scene.add(m)
  }
  shadow(0,0,7.2,3.8,.84);shadow(0,0,5,2.55,1);shadow(-2.31,0,1.19,2.87,.8)
  for(const x of [-1.7,1.7])for(const s of sides)shadow(x,.783*s,1.08,.834,1)
  scene.add(new T.HemisphereLight(0xfffaff,0x444557,1.24))
  for(const [x,y,z,p,color] of [[-2,5,3,2,0xfffcf6],[2,2,-3,3,0xf2f5ff],[-5,.8,-1,1.3,0xffb49f]]){
    const lamp=new T.DirectionalLight(color,p)
    lamp.position.set(x,y,z);scene.add(lamp)
  }
  installPowertrain({add,box,rod,sweep,loft,mat,black,carbon,silver,gold,rubber,texture})
  const internals=parts.filter(m=>m.userData.id>=14)
  for(const m of internals)m.visible=false
  const highlights=new Map()
  for(const part of parts){
    const m=part.material
    part.userData.base=m
    if(!highlights.has(m)){
      const bright=m.clone()
      if(bright.emissive){
        bright.emissive.set(0xff7c12)
      bright.emissiveIntensity=m===ink?.008:m===black||m===carbon?.045:.115
      }
      highlights.set(m,bright)
    }
  }
  return {parts,shadows,open(amount){
    for(const {mesh,origin,travel} of panels){
      mesh.position.copy(origin).addScaledVector(travel,amount)
      mesh.visible=amount<1
    }
    for(const m of internals)m.visible=amount>0
  },select(id){
    for(const part of parts){
      const {id:group,base}=part.userData
      if(group===2)part.visible=id!==12
      part.material=group===id?highlights.get(base):base
    }
  },straight(on){
    for(const [i,[mesh,angle]] of flaps.entries()){
      mesh.rotation.z=on?.025:angle
      mesh.position.y=[.102,.157,.825,.91][i]-(on?[0,.017,0,.063][i]:0)
    }
  }}
}
