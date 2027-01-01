import * as T from './three.js'
import {buildCar} from './chassis.js?v=3'

const view=document.querySelector('#viewport')
const controls=[...document.querySelectorAll('.parts button')]
const panels=document.querySelectorAll('.readout section')
const tag=document.querySelector('#part-tag')
const zoom=document.querySelector('#close-look')
const duration=document.querySelector('#deployment')
duration.oninput=()=>{
  const t=Number(duration.value)
  document.querySelector('#seconds').textContent=t.toFixed(1)+' s'
  document.querySelector('#energy').textContent=(t*.35).toFixed(2)+' MJ'
  document.querySelector('#window-fill').value=t*.35
  document.querySelector('#window-share').textContent=(t*8.75).toFixed(1)+'% of the 4 MJ window'
}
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
  paint(i)
}
controls.forEach((b,i)=>b.onclick=()=>select(i))

function model(renderer){
  view.append(renderer.domElement)
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1,.04,80)
  const car=buildCar(scene)
  let yaw=-.74,pitch=.359,close=false
  const angles={default:[-.74,.359],top:[0,1.569],side:[0,.13],rear:[2.13,.28]}
  // Target, azimuth, elevation and framing for each detail view.
  const focus=[
    [-2.32,.16,0,-.87,.63,2.4],[-1.68,.37,0,-.85,.86,2.46],[-1.7,.352,.816,-.37,.16,1.46],
    [-1.68,.34,.44,-.3,1.25,1.72],[-.086,.6,0,-.55,.67,1.52],[.124,.37,.474,-.955,.395,2.04],
    [0,.084,0,.32,-.88,3.98],[.922,.6,0,.18,.4,2.37],[.431,.905,0,-1.03,.22,1.23],
    [2,.176,0,1.93,-.12,1.85],[2.12,.789,0,2.29,.31,1.93],[-.296,.64,0,1.57,.54,.56],
    [-1.7,.35,.814,-.53,.31,.825],[1.719,.317,0,1.89,.02,1.96]
  ]
  const insideViews=[
    [.863,.39,0,.39,.62,1.71],
    [.851,.478,.02,.22,1.07,1.33],
    [.931,.33,.287,.03,.35,1.29],
    [1.251,.413,0,.63,.88,1.04],
    [.437,.324,.283,-.19,.47,.897],
    [.084,.338,.527,-.24,.76,1.25]
  ]
  const bay=document.querySelector('#engine-bay')
  const uncover=document.querySelector('#uncover')
  const cooling=document.querySelector('#cooling')
  const tabs=[...bay.querySelectorAll('button')]
  const notes=bay.querySelectorAll('section')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let internal=-1,amount=0,frame=0
  function moveShell(open){
    cancelAnimationFrame(frame)
    const goal=Number(open),from=amount,start=performance.now()
    function tick(now){
      const t=reduced.matches||goal===from?1:Math.min(1,Math.max(0,(now-start)/650))
      amount=from+(goal-from)*t*t*(3-2*t)
      car.open(amount)
      draw()
      view.dataset.bodywork=t<1?'moving':open?'removed':'fitted'
      if(t<1)frame=requestAnimationFrame(tick)
    }
    tick(start)
  }
  function inspect(index){
    internal=index
    const open=index>=0
    bay.hidden=!open
    uncover.setAttribute('aria-expanded',String(open))
    uncover.textContent=open?'Refit bodywork':'Open power unit'
    cooling.hidden=open
    tabs.forEach((tab,i)=>{
      tab.setAttribute('aria-pressed',String(i===index))
      notes[i].hidden=i!==index
    })
    tag.textContent=open?'Inside / '+tabs[index].textContent:String(active+1).padStart(2,'0')+' / '+panels[active].querySelector('h3').textContent
    if(open){
      ;[yaw,pitch]=insideViews[index].slice(3,5)
      car.select(index+14)
      if(view.getBoundingClientRect().top<0)view.scrollIntoView({block:'start'})
    }
    moveShell(open)
  }
  for(const [i,tab] of tabs.entries())tab.onclick=()=>inspect(i)
  uncover.onclick=()=>internal<0?select(7):detail(false)
  cooling.onclick=()=>{select(5);inspect(5)}
  document.querySelector('.cut-tools').hidden=false
  function draw(){
    const [x,y,z,,,span]=internal>=0?insideViews[internal]:close?focus[active]:[-.13,.404,0,0,0,5.67]
    const distance=Math.max(span*1.45,span*2.23/camera.aspect)
    // Clip the airbox behind the driver's eye line when inspecting the wheel.
    camera.near=close&&active===11?distance-.215:.04
    camera.updateProjectionMatrix()
    const target=new T.Vector3(x,y,z)
    camera.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(distance).add(target)
    camera.lookAt(target)
    car.shadows.forEach(m=>m.visible=pitch>=0)
    renderer.render(scene,camera)
  }
  function detail(value){
    close=value
    car.select(close?active:-1)
    zoom.setAttribute('aria-pressed',String(close))
    zoom.textContent=close?'Full car':'Close-up'
    ;[yaw,pitch]=close?focus[active].slice(3,5):angles.default
    inspect(close&&active===7?0:-1)
  }
  zoom.onclick=()=>detail(!close)
  paint=i=>{
    if(close||[5,7,9,11,12,13].includes(i))detail(true)
    else {car.select(i);draw()}
  }
  document.querySelectorAll('[data-angle]').forEach(button=>button.onclick=()=>{
    close=false
    zoom.setAttribute('aria-pressed','false')
    zoom.textContent='Close-up'
    ;[yaw,pitch]=angles[button.dataset.angle]
    car.select(-1)
    inspect(-1)
  })
  const aero=document.querySelector('#flaps')
  aero.onclick=()=>{
    const on=aero.getAttribute('aria-pressed')!=='true'
    aero.setAttribute('aria-pressed',String(on))
    aero.textContent=on?'Straight mode':'Corner mode'
    car.straight(on)
    draw()
  }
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
    pitch=T.MathUtils.clamp(start.pitch+dy*.01,-1.55,1.569)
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
    const hit=ray.intersectObjects(car.parts.filter(m=>m.visible),false)[0]
    if(hit){
      const id=hit.object.userData.id
      if(id>=14)inspect(id-14)
      else select(id)
    }
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  new ResizeObserver(()=>{
    const w=view.clientWidth,h=view.clientHeight
    if(!w||!h)return
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    renderer.setSize(w,h)
    draw()
  }).observe(view)
}
try{
  model(new T.WebGLRenderer({antialias:true,alpha:true}))
}catch(error){
  view.replaceChildren()
  view.classList.add('still')
  document.querySelector('.angles').textContent='3D unavailable · Select a part below'
  document.querySelector('#flaps').hidden=true
  console.warn(error)
}
