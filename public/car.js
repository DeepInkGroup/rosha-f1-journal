import * as T from './three.js'

const view=document.querySelector('#viewport')
const controls=[...document.querySelectorAll('.parts button')]
const panels=document.querySelectorAll('.readout section')
const tag=document.querySelector('#part-tag')
let active=0,paint=()=>{}
function select(i){
  active=i
  controls.forEach((b,j)=>{
    b.setAttribute('aria-pressed',j===i)
    panels[j].hidden=j!==i
  })
  tag.textContent=String(i+1).padStart(2,'0')+' / '+panels[i].querySelector('h3').textContent
  const list=controls[i].parentElement
  if(list.scrollWidth>list.clientWidth)list.scrollLeft=controls[i].offsetLeft-12
  paint()
}
controls.forEach((b,i)=>b.onclick=()=>select(i))

function model(renderer){
  view.append(renderer.domElement)
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(29,1,.1,80)
  const red=0xe41426,black=0x20232b,white=0xf5f2e9,rubber=0x111217,metal=0x757984
  const meshes=[]
  const V=T.Vector3
  function add(id,shape,color,x=0,y=0,z=0){
    const material=new T.MeshStandardMaterial({color,roughness:color===rubber?.87:.42,metalness:.18,side:T.DoubleSide})
    const part=new T.Mesh(shape,material)
    part.position.set(x,y,z)
    part.userData={id,color}
    meshes.push(part)
    scene.add(part)
    return part
  }
  function box(id,color,x,y,z,l,h,w){
    return add(id,new T.BoxGeometry(l,h,w),color,x,y,z)
  }
  function rod(id,color,a,b,r=.018){
    const start=new V(...a),end=new V(...b),dir=end.clone().sub(start)
    const m=add(id,new T.CylinderGeometry(r,r,dir.length(),12),color)
    m.position.lerpVectors(start,end,.5)
    m.quaternion.setFromUnitVectors(new V(0,1,0),dir.normalize())
  }
  // Loft cross sections along the chassis. Each ring specifies x, centre height, radii and lateral offset.
  function shell(id,color,rings){
    const pos=[],index=[],n=32
    rings.forEach(([x,y,h,w,z=0],j)=>{
      for(let i=0;i<n;i++){
        const a=i*2*Math.PI/n,k=j*n+i,l=j*n+(i+1)%n
        pos.push(x,y+h*Math.cos(a),z+w*Math.sin(a))
        if(j)index.push(k-n,l-n,k,k,l-n,l)
      }
    })
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setIndex(index)
    g.computeVertexNormals()
    add(id,g,color)
  }
  shell(1,red,[[-2.51,.19,.01,.04],[-2.46,.2,.08,.105],[-2,.29,.105,.134],[-1.3,.36,.15,.19],[-.83,.38,.22,.29],[-.45,.36,.245,.31]])
  shell(4,red,[[-.85,.36,.205,.28],[-.53,.36,.248,.322],[.39,.38,.28,.33],[.6,.38,.24,.31]])
  add(4,new T.SphereGeometry(1,36,22),rubber,-.13,.575,0).scale.set(.38,.083,.237)
  rod(4,black,[-.48,.57,0],[-.39,.83,0],.024)
  for(const s of [-1,1]){
    let a=[-.39,.83,0]
    for(let i=1;i<=16;i++){
      const t=i*Math.PI/32,b=[-.39+.44*(1-Math.cos(t)),.83,.257*s*Math.sin(t)]
      rod(4,black,a,b,.027)
      a=b
    }
    rod(4,black,a,[.265,.61,.259*s],.033)
    rod(4,black,[-.54,.48,.28*s],[-.52,.62,.49*s])
    box(4,red,-.52,.63,.495*s,.08,.065,.16)
    shell(5,red,[[-.45,.413,.015,.02,s*.52],[-.39,.404,.15,.264,s*.52],[-.16,.362,.22,.304,s*.526],[.27,.34,.225,.31,s*.5],[.86,.27,.15,.211,s*.423],[1.37,.185,.07,.075,s*.35],[1.49,.18,0,0,s*.33]])
    add(5,new T.SphereGeometry(1,24,16),rubber,-.425,.425,s*.53).scale.set(.04,.087,.211)
    shell(5,white,[[-.18,.37,.025,.02,s*.814],[.22,.342,.04,.019,s*.805],[.81,.257,.012,.014,s*.645],[1.24,.21,0,0,s*.43]])
    box(0,red,-2.36,.173,.908*s,.46,.212,.026)
    box(10,black,2.218,.782,.544*s,.425,.32,.022)
    box(10,red,2.218,.823,.558*s,.415,.12,.011)
    rod(10,black,[1.96,.29,.113*s],[2.12,.732,.113*s],.039)
    for(const x of [-1.68,1.68]){
      const w=x<0?.29:.37,z=s*(.95-w/2)
      const disc=(r,d,c,offset)=>add(2,new T.CylinderGeometry(r,r,d,64),c,x,.36,z+offset*s).rotateX(Math.PI/2)
      disc(.358,w,rubber,0)
      disc(.242,w+.009,metal,0)
      disc(.224,.018,black,w/2)
      disc(.085,.028,rubber,w/2)
      disc(.042,.036,s===1?red:metal,w/2)
      for(const [r,c,t] of [[.301,red,.009],[.33,rubber,.025],[.253,rubber,.011]]){
        add(2,new T.TorusGeometry(r,t,10,64),c,x,.36,z+s*w*.475)
      }
      for(let j=0;j<12;j++){
        const t=j*Math.PI/6
        box(2,0x444854,x+.146*Math.cos(t),.36+.146*Math.sin(t),s*.963,.14,.012,.008).rotation.z=t
      }
      for(const h of [.207,.431]){
        for(const dx of [-.305,.305])rod(3,black,[x+dx,h,.13*s],[x,h+.01,.71*s],.024)
      }
      rod(3,metal,[x+.06,.475,.148*s],[x,.18,.67*s],.017)
    }
  }
  for(let i=0;i<3;i++){
    box(0,i===1?white:black,-2.505+i*.156,.107+i*.055,0,.166,.043,1.83).rotation.z=.17+i*.106
    box(10,i===2?red:black,2.061+i*.142,.712+i*.084,0,.165,.045,1.09).rotation.z=.27+i*.157
  }
  box(6,black,.11,.092,0,2.638,.056,1.74)
  box(6,black,1.67,.121,0,.75,.084,1.06)
  box(9,black,2.105,.195,0,.58,.045,1.108).rotation.z=.258
  for(let j=-3;j<=3;j++)box(9,black,2.173,.157,j*.175,.4,.153,.017)
  shell(7,red,[[.15,.42,.21,.23],[.41,.462,.39,.33],[.78,.44,.348,.289],[1.46,.33,.222,.234],[1.98,.276,.14,.19],[2.07,.27,0,0]])
  shell(8,white,[[.245,.898,.006,.02],[.26,.897,.139,.149],[.54,.863,.143,.126],[1.21,.672,.118,.053],[1.89,.44,0,0]])
  add(8,new T.SphereGeometry(1,26,18),rubber,.249,.897,0).scale.set(.022,.098,.107)
  rod(7,metal,[1.82,.38,0],[2.21,.38,0],.065)
  rod(7,rubber,[2.21,.38,0],[2.218,.38,0],.049)
  scene.add(new T.HemisphereLight(0xffffff,0x6f7487,1.7))
  for(const [x,y,z,p] of [[-3,6,3,2.8],[1,3,-4,3.8]]){
    const lamp=new T.DirectionalLight(0xfffaff,p)
    lamp.position.set(x,y,z)
    scene.add(lamp)
  }
  const shade=document.createElement('canvas')
  shade.width=shade.height=256
  const ctx=shade.getContext('2d'),gradient=ctx.createRadialGradient(128,128,40,128,128,128)
  gradient.addColorStop(0,'#000e');gradient.addColorStop(1,'#0000')
  ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256)
  const shadow=new T.Mesh(new T.PlaneGeometry(7.5,3.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true}))
  shadow.rotation.x=-Math.PI/2
  scene.add(shadow)
  let yaw=-.71,pitch=.5
  const angles={default:[-.71,.5],top:[0,1.569],side:[0,.13],rear:[2.04,.24]}
  const draw=()=>{
    const distance=Math.max(8.15,12.6/camera.aspect)
    shadow.visible=pitch>=0
    camera.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(distance)
    camera.position.y+=.4
    camera.lookAt(0,.4,0)
    renderer.render(scene,camera)
  }
  paint=()=>{
    for(const {material,userData:{id,color}} of meshes){
      material.color.set(id===active?0xff991f:color).multiplyScalar(id===active?1:.6)
      material.emissive.set(id===active?0xd65a09:0)
    }
    draw()
  }
  document.querySelectorAll('[data-angle]').forEach(button=>button.onclick=()=>{
    ;[yaw,pitch]=angles[button.dataset.angle]
    draw()
  })
  const ray=new T.Raycaster()
  let start
  view.onpointerdown=e=>{
    view.setPointerCapture(e.pointerId)
    start={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId}
  }
  view.onpointermove=e=>{
    if(start?.id!==e.pointerId)return
    const dx=e.clientX-start.x,dy=e.clientY-start.y
    if(Math.hypot(dx,dy)<5)return
    start.drag=true
    yaw=start.yaw-dx*.012
    pitch=T.MathUtils.clamp(start.pitch+dy*.01,-.65,1.569)
    draw()
  }
  view.onpointercancel=()=>start=null
  view.onpointerup=e=>{
    if(start?.id!==e.pointerId)return
    const click=!start.drag
    start=null
    if(!click)return
    const r=view.getBoundingClientRect()
    ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)
    const hit=ray.intersectObjects(meshes,false)[0]
    if(hit)select(hit.object.userData.id)
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  new ResizeObserver(()=>{
    const w=view.clientWidth,h=view.clientHeight
    if(!w||!h)return
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    renderer.setSize(w,h)
    paint()
  }).observe(view)
}
try{
  model(new T.WebGLRenderer({antialias:true,alpha:true}))
}catch(error){
  view.replaceChildren()
  view.classList.add('still')
  document.querySelector('.angles').textContent='3D unavailable · Select a part below'
  console.warn(error)
}
