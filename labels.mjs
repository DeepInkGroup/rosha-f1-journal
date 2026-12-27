// Sample the absolute SVG commands used by the circuit schematics. Work in
// viewBox units so the same placement also works before the browser loads JS.
function centreline(paths,transform){
  const [dx,dy,k] = transform ? transform.match(/-?[\d.]+/g).map(Number) : [0,0,1]
  const samples=[]
  for(const path of paths){
    let x,y
    for(const [,op,args] of path.matchAll(/([A-Za-z])([^A-Za-z]*)/g)){
      const v=args.trim().split(/[ ,]+/).map(Number)
      if(op==='M'){[x,y]=v;continue}
      if(op==='H')v.push(y)
      if(op==='V')v.unshift(x)
      const points=[x,y,...v]
      let length=0
      for(let i=2;i<points.length;i+=2)length+=Math.hypot(points[i]-points[i-2],points[i+1]-points[i-1])
      const steps=Math.ceil(length*k*3/5)
      for(let i=0;i<=steps;i++){
        const t=i/steps,p=points.slice()
        for(let end=p.length-2;end>0;end-=2)
          for(let j=0;j<end;j++)p[j]+=(p[j+2]-p[j])*t
        samples.push([dx+k*p[0],dy+k*p[1]])
      }
      x=v.at(-2);y=v.at(-1)
    }
  }
  return samples
}

export function placeLabels(turns,paths,transform='',box=[0,200,800,880],avoid=[]){
  const track=centreline(paths,transform)
  const [left,top,width,height]=box
  const placed=[]
  const free=(x,y)=>x>=left+42 && y>=top+42 && x<=left+width-42 && y<=top+height-42 &&
    !avoid.some(([a,b,c,d])=>x>a&&x<c&&y>b&&y<d) &&
    !placed.some(([a,b])=>(x-a)**2+(y-b)**2<84**2) &&
    !track.some(([a,b])=>(x-a)**2+(y-b)**2<57**2)
  return turns.map(([x,y,preferredX,preferredY,...text])=>{
    // Search outwards from the bend, favouring the designer's side of the track.
    const angle=Math.atan2(preferredY-y,preferredX-x)
    let best,score=Infinity
    for(let r=58;r<score && r<width;r+=8){
      for(let i=0;i<48;i++){
        const a=angle+i*Math.PI/24
        const u=Math.round(x+r*Math.cos(a)),v=Math.round(y+r*Math.sin(a))
        const cost=r+0.42*Math.hypot(u-preferredX,v-preferredY)
        if(cost<score && free(u,v)){best=[u,v];score=cost}
      }
    }
    if(!best)throw Error('No clear position for turn '+(placed.length+1))
    placed.push(best)
    return [x,y,...best,...text]
  })
}
