import * as T from './three.js'

// Illustrative installation in chassis coordinates. Groups 14–19 are independently pickable.
export function installPowertrain({add,box,rod,sweep,loft,mat,black,carbon,silver,gold,rubber,texture}){
  const alloy=mat(0x828995,.37,.69), iron=mat(0x464750,.31,.65)
  const titanium=mat(0xb68b63,.29,.72), bronze=mat(0x7d5037,.38,.76)
  const enamel=mat(0x970914,.24,.42), orange=mat(0xff5d07,.37,.14)
  const blue=mat(0x0878a1,.3,.49), red=mat(0xce3121,.27,.54)
  const tau=Math.PI*2
  function axle(id,m,x,y,z,r,length,edges=36){
    return add(id,new T.CylinderGeometry(r,r,length,edges),m,x,y,z).rotateZ(Math.PI/2)
  }
  function rim(id,m,x,y,z,r,t){
    return add(id,new T.TorusGeometry(r,t,10,40),m,x,y,z).rotateY(Math.PI/2)
  }
  function boltCircle(id,x,y,z,r,count){
    for(let i=0;i<count;i++){
      const a=i*tau/count
      axle(id,silver,x,y+Math.cos(a)*r,z+Math.sin(a)*r,.006,.014,6)
    }
  }

  // Crankcase and two 45 degree banks. The centre of each bank follows its cylinder axis.
  box(14,iron,.805,.263,0,.535,.243,.317)
  box(14,carbon,.428,.369,0,.2,.401,.241)
  for(const x of [.347,.503])box(14,iron,x,.37,0,.021,.41,.26)
  axle(14,black,.844,.23,0,.129,.711)
  for(const x of [.576,.72,.865,1.01])box(14,alloy,x,.263,0,.023,.264,.344)
  for(const s of [-1,1]){
    function bank(m,along,across,l,h,w){
      return box(14,m,.812,.24+(along-across)*.707,s*(along+across)*.707,l,h,w).rotateX(s*Math.PI/4)
    }
    bank(alloy,.157,0,.46,.217,.177)
    bank(iron,.276,0,.49,.06,.192)
    bank(silver,.312,0,.494,.019,.206)
    bank(enamel,.344,0,.48,.054,.191)
    for(const a of [-.077,.077])bank(iron,.374,a,.472,.016,.018)
    for(const x of [.662,.812,.962]){
      rod(14,black,[x,.495,.255*s],[x,.52,.28*s],.026)
      rod(14,alloy,[x,.514,.274*s],[x,.525,.285*s],.015)
      sweep(14,rubber,[[x,.524,.285*s],[x-.025,.552,.293*s],[x-.05,.574,.197*s],[x-.04,.554,.123*s]],.006)
      for(const a of [-.068,.068]){
        const y=.509-a*.707,z=(.269+a*.707)*s
        rod(14,silver,[x,y-.012,z-s*.012],[x,y,z],.007)
      }
      // Individual intake runners and primary headers.
      sweep(15,alloy,[[x,.421,.158*s],[x,.49,.11*s],[x,.56,.066*s],[x,.602,.062*s]],.038)
      const n=(x-.662)/.15
      rod(16,iron,[x,.36,.226*s],[x,.36,.278*s],.042)
      sweep(16,titanium,[[x,.36,.263*s],[x,.35,(.334+n*.014)*s],[x+.035,.245+n*.054,(.388-n*.024)*s],[x+.11,.2+n*.056,(.38-n*.032)*s],[1.113,.216+n*.061,(.3-n*.043)*s],[1.254,.32,.151*s]],.028)
    }
    sweep(16,bronze,[[1.18,.283,.219*s],[1.269,.334,.132*s],[1.34,.384,.078*s]],.053)
    // Coolant manifolds and flexible runs to each sidepod.
    for(const [t,hose] of [[0,red],[1,blue]]){
      const pts=[[.672,.228+t*.078,.143*s],[.565,.175+t*.07,.203*s],[.457,.144+t*.029,.346*s],[.37,.157+t*.076,.541*s],[.319,.205+t*.133,(.627-.111*t)*s]]
      sweep(19,rubber,pts,.02)
      rod(19,hose,pts[3],[.349,.176+t*.099,(.577-.045*t)*s],.023)
      rod(19,alloy,pts[4],[.282,.205+t*.133,(.627-.111*t)*s],.028)
    }
  }
  // Carbon intake plenum and charge pipe.
  loft(15,carbon,[[.555,.58,.004,.01],[.595,.572,.063,.107],[.689,.573,.078,.131],[.972,.572,.077,.124],[1.11,.55,.051,.056],[1.146,.53,.012,.012]],.68)
  for(const x of [.665,.812,.96]){
    sweep(15,iron,[[x,.552,-.131],[x,.626,-.104],[x,.653,0],[x,.626,.104],[x,.552,.131]],.008)
  }
  sweep(15,alloy,[[1.194,.47,.057],[1.181,.547,.051],[1.128,.566,0],[1.021,.573,0]],.045)
  // Two scroll housings on one shaft, leading to the tailpipe.
  axle(17,iron,1.261,.407,0,.046,.258)
  for(const [x,m] of [[1.179,alloy],[1.344,bronze]]){
    axle(17,m,x,.407,0,.102,.069)
    rim(17,m,x,.407,0,.099,.037)
    for(const sign of [-1,1])rim(17,silver,x+sign*.036,.407,0,.084,.005)
    boltCircle(17,x+.039,.407,0,.075,8)
  }
  axle(16,titanium,1.558,.41,0,.061,.386)
  for(const x of [1.435,1.697])rim(16,iron,x,.41,0,.062,.007)

  // Motor, cooling ribs, inverter and orange high-voltage harness.
  const motorY=.274,motorZ=.249
  axle(18,iron,.436,motorY,motorZ,.094,.222)
  for(let i=0;i<11;i++)axle(18,alloy,.354+i*.016,motorY,motorZ,.099,.006)
  for(const x of [.335,.532])rim(18,orange,x,motorY,motorZ,.089,.009)
  axle(18,alloy,.317,motorY,motorZ,.076,.027)
  boltCircle(18,.298,motorY,motorZ,.061,8)
  box(18,iron,.427,.416,.212,.189,.084,.142)
  box(18,black,.427,.348,.169,.153,.083,.101)
  for(let i=0;i<7;i++)box(18,alloy,.354+.024*i,.459,.212,.009,.009,.138)
  for(let i=0;i<3;i++){
    const x=.385+.042*i
    sweep(18,orange,[[x,.421,.277],[x,.415,.316],[x,.372,.344],[x,.315,.331]],.011)
    rod(18,black,[x,.421,.28],[x,.421,.296],.014)
  }

  // The radiator cores lean into the duct. Use a single fin texture per face.
  const grid=texture(512,256,c=>{
    c.fillStyle='#24282c';c.fillRect(0,0,512,256)
    for(let i=0;i<512;i+=5){
      c.fillStyle='#a1a8b0';c.fillRect(i,0,2,256)
    }
    for(let i=0;i<256;i+=12){
      c.fillStyle='#17181e';c.fillRect(0,i,512,2)
      c.fillStyle='#aeb8bf';c.fillRect(0,i+2,512,1)
    }
  })
  grid.anisotropy=8
  const fins=mat(0xffffff,.5,.5,{map:grid})
  for(const s of [-1,1]){
    const tilt=-s*.85
    function core(m,x,y,z,l,h,w){
      return box(19,m,x,.326+y*Math.cos(tilt)-z*Math.sin(tilt),.526*s+y*Math.sin(tilt)+z*Math.cos(tilt),l,h,w).rotateX(tilt)
    }
    core(fins,.087,0,0,.456,.347,.06)
    for(const sign of [-1,1]){
      core(alloy,.087,.178*sign,0,.493,.019,.077)
      core(iron,.087+.232*sign,0,0,.025,.365,.095)
      core(silver,.087+.212*sign,0,0,.008,.36,.068)
    }
    for(const x of [-.048,.09,.226])core(iron,x,0,0,.011,.351,.067)
    rod(19,black,[-.314,.403,.296*s],[-.154,.438,.401*s],.016)
    rod(19,alloy,[-.263,.093,.669*s],[-.151,.216,.658*s],.011)
    box(19,iron,-.263,.096,.669*s,.082,.022,.069)
    rod(19,alloy,[.297,.093,.661*s],[.302,.226,.648*s],.012)
    box(19,iron,.297,.096,.661*s,.081,.02,.058)
  }
}
