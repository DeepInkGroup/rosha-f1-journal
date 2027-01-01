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
  const view=u=>send(200,u?{id:u.id,name:u.name,email:u.email,prefs:u.prefs}:null)
  if(req.method==='GET'&&req.url==='/api/me')return view(current)
  if(req.method!=='POST'||req.headers['content-type']!=='application/json'||req.headers['x-rosha']!=='1')return fail('Invalid request',403)
  try{
    let raw=''
    for await(const part of req){raw+=part.toString('latin1');if(raw.length>4096)return fail('Request too large')}
    const {id,pass,name,prefs,email:address,previous}=JSON.parse(Buffer.from(raw,'latin1').toString())
    const email=typeof address==='string'?address.trim().toLowerCase():''
    if(req.url==='/api/signup'||req.url==='/api/save'){
      if(!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)||email.length>254)return fail('Enter a valid email address.')
      if(users.some(u=>u.email===email&&(req.url==='/api/signup'||u!==current)))return fail('Email already in use.')
    }
    if(req.url==='/api/logout'){sessions.delete(key);return view(null)}
    if(req.url==='/api/save'){
      if(!current)return fail('Sign in again',401)
      if(typeof name!=='string'||!name.trim()||name.length>40||!['original','serif','sans','system','inter','lora','accessible','mono'].includes(prefs.font)||![90,100,110,120,135].includes(prefs.size)||![1.45,1.65,1.9].includes(prefs.spacing))return fail('Invalid profile')
      if(typeof prefs.favorite!=='string'||prefs.favorite.length>60)return fail('Invalid circuit')
      const updated={...current,email,name:name.trim(),prefs:{favorite:prefs.favorite,font:prefs.font,size:prefs.size,spacing:prefs.spacing}}
      save(users.map(u=>u===current?updated:u))
      return view(updated)
    }
    const changing=req.url==='/api/password'
    if(changing&&(!current||typeof previous!=='string'||previous.length>128))return fail('Sign in again.',401)
    if(!changing&&(!['/api/signup','/api/login'].includes(req.url)||typeof id!=='string'||!/^([a-z0-9_-]{3,30})$/.test(id)))return fail('Check your username.')
    if(typeof pass!=='string'||[...pass].length<9||pass.length>128||(req.url!=='/api/login'&&!/[^\p{N}\s]/u.test(pass)))return fail('Use at least 9 characters including a letter or symbol.')
    const ip=req.socket.remoteAddress
    for(const [k,v] of limits)if(v.until<=now)limits.delete(k)
    if(!limits.has(ip))limits.set(ip,{count:0,until:now+60000})
    if(++limits.get(ip).count>12||busy)return fail('Please try again shortly.',429)
    busy=true
    try{
      if(changing){
        if(!timingSafeEqual(await derive(previous,current.salt),Buffer.from(current.hash,'hex')))return fail('Current password is incorrect.',401)
        if(previous===pass)return fail('Choose a different password.')
        const salt=random(),hash=(await derive(pass,salt)).toString('hex')
        if(!sessions.has(key)||!users.includes(current))return fail('Please try again.')
        const updated={...current,salt,hash}
        save(users.map(u=>u===current?updated:u))
        for(const [token,s] of sessions)if(s.id===current.id&&token!==key)sessions.delete(token)
        return view(updated)
      }
      let user=users.find(u=>u.id===id)
      const salt=user?.salt||random(), hash=await derive(pass,salt)
      if(req.url==='/api/signup'){
        if(user)return fail('Username already taken.')
        if(users.some(u=>u.email===email))return fail('Email already in use.')
        user={id,email,name:id,salt,hash:hash.toString('hex')}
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
