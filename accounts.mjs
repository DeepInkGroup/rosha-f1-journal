import {readFileSync,writeFileSync,renameSync,existsSync} from 'node:fs'
import {randomBytes,scrypt,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
const file=process.env.ROSHA_DB_PATH || 'UserDatabase.Json'
if(!existsSync(file))writeFileSync(file,'[]',{flag:'wx',mode:0o600})
const users=JSON.parse(readFileSync(file,'utf8'))
function save(list){
  writeFileSync(file+'.tmp',JSON.stringify(list,null,2),{mode:0o600})
  renameSync(file+'.tmp',file)
  users.splice(0,users.length,...list)
}
const sessions=new Map(), limits=new Map()
const random=()=>randomBytes(32).toString('hex')
const derive=(pass,salt)=>promisify(scrypt)(pass,salt,32,{N:131072,maxmem:160*1024*1024})
let busy=false
export async function account(req,res){
  res.setHeader('Content-Type','application/json')
  const send=(status,data)=>res.writeHead(status).end(JSON.stringify(data))
  const fail=(msg,status=400)=>send(status,{error:msg})
  const key=req.headers.cookie?.match(/(?:^|; *)rosha=([a-f0-9]+)/)?.[1]
  const now=Date.now()
  for(const [k,s] of sessions)if(s.until<=now)sessions.delete(k)
  const current=users.find(u=>u.id===sessions.get(key)?.id)
  const view=u=>send(200,u?{id:u.id,name:u.name,prefs:u.prefs}:null)
  if(req.method==='GET'&&req.url==='/api/me')return view(current)
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||req.headers['x-rosha']!=='1')return fail('Invalid request',403)
  try{
    let raw=''
    for await(const part of req){raw+=part.toString('latin1');if(raw.length>4096)return fail('Request too large')}
    const {id,pass,name,prefs}=JSON.parse(Buffer.from(raw,'latin1').toString())
    if(req.url==='/api/logout'){sessions.delete(key);return view(null)}
    if(req.url==='/api/save'){
      if(!current)return fail('Sign in again',401)
      if(typeof name!=='string'||!name.trim()||name.length>40||!['original','serif','sans','system'].includes(prefs.font)||![90,100,110,120,135].includes(prefs.size)||![1.45,1.65,1.9].includes(prefs.spacing))return fail('Invalid profile')
      const updated={...current,name:name.trim(),prefs:{font:prefs.font,size:prefs.size,spacing:prefs.spacing}}
      save(users.map(u=>u===current?updated:u))
      return view(updated)
    }
    if(!['/api/signup','/api/login'].includes(req.url)||typeof id!=='string'||!/^([a-z0-9_-]{3,30})$/.test(id)||typeof pass!=='string'||pass.length<12||pass.length>128)return fail('Check your username and password length.')
    const ip=req.socket.remoteAddress
    for(const [k,v] of limits)if(v.until<=now)limits.delete(k)
    if(!limits.has(ip))limits.set(ip,{count:0,until:now+60000})
    if(++limits.get(ip).count>12||busy)return fail('Please try again shortly.',429)
    busy=true
    try{
      let user=users.find(u=>u.id===id)
      const salt=user?.salt||random(), hash=await derive(pass,salt)
      if(req.url==='/api/signup'){
        if(user)return fail('Username already taken.')
        user={id,name:id,salt,hash:hash.toString('hex')}
        save([...users,user])
      }else if(!user||!timingSafeEqual(hash,Buffer.from(user.hash,'hex')))return fail('Incorrect username or password.',401)
      sessions.delete(key)
      const token=random()
      sessions.set(token,{id,until:now+604800000})
      res.setHeader('Set-Cookie','rosha='+token+'; HttpOnly; SameSite=Strict; Path=/; Max-Age=604800'+(process.env.NODE_ENV==='production'||req.socket.encrypted?'; Secure':''))
      return view(user)
    }finally{busy=false}
  }catch{return fail('Could not complete the request.')}
}
