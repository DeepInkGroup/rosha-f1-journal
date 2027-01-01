;(async()=>{
const root=document.documentElement,device=root.hasAttribute('data-device')
const button=document.querySelector('#account'),race=document.querySelector('#nextRace')
if(race){
  // Official 2027 GP starts in UTC. Las Vegas starts on Saturday locally.
  const dates='031415 032118 040405 041106 041807 050220 052319 060613 062014 070414 071113 072513 080113 090513 091213 092611 100312 101012 102420 103120 110717 112104 120516 121213'.split(' ')
  const names='Bahrain|Saudi Arabia|Australia|Japan|China|Miami|Canada|Monaco|Portugal|Great Britain|Austria|Belgium|Hungary|Italy|Spain|Azerbaijan|Turkey|Singapore|United States|Mexico City|Brazil|Las Vegas|Qatar|Abu Dhabi'.split('|')
  const times=dates.map(d=>Date.UTC(2027,+d.slice(0,2)-1,+d.slice(2,4),+d.slice(4)))
  let active=-1
  function tick(){
    const now=Date.now(),i=times.findIndex(t=>t>now)
    if(i<0){race.hidden=true;return}
    if(active!==i){
      active=i
      race.innerHTML='<div><small>Next Grand Prix · Round '+(i+1)+'</small><h2>'+names[i]+'</h2><time></time></div><div role="timer" class="digits"></div>'
      const time=race.querySelector('time')
      time.dateTime=new Date(times[i]).toISOString()
      time.textContent=new Date(times[i]).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZoneName:'short'})
      race.hidden=false
    }
    const left=Math.ceil((times[i]-now)/1000)
    race.querySelector('.digits').innerHTML=[left/86400,left/3600%24,left/60%60,left%60].map((n,j)=>'<div>'+String(Math.floor(n)).padStart(2,'0')+'<small>'+['Days','Hours','Min','Sec'][j]+'</small></div>').join('')
  }
  tick();setInterval(tick,1000)
}
const defaults={font:'original',size:100,spacing:1.65}
function apply(p){
  root.dataset.face=p?.font||'original'
  root.style.setProperty('--reading-size',(p?.size||100)+'%')
  root.style.setProperty('--reading-leading',p?.spacing||1.65)
  root.classList.toggle('personal',!!p)
}
async function request(action,data){
 if(!device){
   const res=await fetch('/api/'+action,data?{method:'POST',headers:{'Content-Type':'application/json','X-Rosha':'1'},body:JSON.stringify(data)}:{})
   const result=await res.json()
   if(!res.ok)throw Error(result.error)
   return result
 }
 const db='rosha:UserDatabase.Json',session='rosha:profile'
 const list=JSON.parse(localStorage.getItem(db)||'[]')
 let user=list.find(u=>u.id===sessionStorage.getItem(session))
 if(action==='logout'){sessionStorage.removeItem(session);return null}
 async function derive(pass,salt){
   const enc=new TextEncoder()
   const key=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveBits'])
   const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:enc.encode(salt)},key,256)
   return btoa(String.fromCharCode(...new Uint8Array(bytes)))
 }
 if(action==='password'){
   if(!user||await derive(data.previous,user.salt)!==user.hash)throw Error('Current password is incorrect.')
   const salt=crypto.randomUUID(),hash=await derive(data.pass,salt)
   if(JSON.stringify(list)!==localStorage.getItem(db))throw Error('Profile changed. Please try again.')
   Object.assign(user,{salt,hash})
   localStorage.setItem(db,JSON.stringify(list))
 }
 if(action==='login'||action==='signup'){
   user=list.find(u=>u.id===data.id)
   const salt=user?.salt||crypto.randomUUID(),hash=await derive(data.pass,salt)
   if(action==='signup'){
     if(user)throw Error('Username already taken.')
     if(list.some(u=>u.email===data.email))throw Error('Email already in use.')
     user={email:data.email,id:data.id,name:data.id,salt,hash}
     list.push(user);localStorage.setItem(db,JSON.stringify(list))
   }else if(!user||hash!==user.hash)throw Error('Incorrect username or password.')
   sessionStorage.setItem(session,user.id)
 }
 if(action==='save'){
   if(!user||!data.name)throw Error('Enter a display name.')
   if(list.some(u=>u!==user&&u.email===data.email))throw Error('Email already in use.')
   user.email=data.email;user.name=data.name;user.prefs=data.prefs
   localStorage.setItem(db,JSON.stringify(list))
 }
 return user
}
let me
try{me=await request('me');apply(me?.prefs)}catch{if(button)button.title='Profile storage unavailable'}
if(!button)return
const panel=document.createElement('dialog')
panel.id='profilePanel'
panel.setAttribute('aria-label','Reader profile')
document.body.append(panel)
const emailField='<label>Email<input type="email" name="email" maxlength="254" required autocomplete="email" placeholder="you@example.com"></label>'
const circuits=[...document.querySelectorAll('.article-card')].filter(card=>card.querySelector('.circuit-poster'))
function pin(){
 const link=document.querySelector('#favoriteLink')
 if(!link)return
 const card=circuits.find(c=>c.querySelector('h2').textContent===me?.prefs?.favorite)
 link.hidden=!card
 if(card){link.href=card.href;link.textContent='★  '+me.prefs.favorite+'  ↗'}
}
pin()
const browse=document.querySelector('#browse')
if(browse){
 const grid=document.querySelector('.article-grid'), search=browse.querySelector('input')
 const category=browse.querySelector('select')
 const clean=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
 const items=[...grid.children].map((el,i)=>{
   const label=el.querySelector('svg.circuit-poster')?.getAttribute('aria-label')||''
   const key=el.pathname.split('/').pop().replace(/\.html$/,'').replace(/-gp$/,'')
   return {el,i,category:el.querySelector('small').textContent.split(' ·')[0],text:clean(el.textContent+' '+label+' '+key),key:({'f1-flags':'flags','saudi-arabian':'saudi',australian:'australia',japanese:'japan',chinese:'china',canadian:'canada',portuguese:'portugal'})[key]||key}
 })
 const saved=x=>{
   try{return x.i===0?JSON.parse(localStorage.getItem('rosha-2027-bookmarks')||'[]').length>0:localStorage.getItem('rosha-'+x.key+'-bookmarked')==='true'}catch{return false}
 }
 const menu=document.createElement('details')
 menu.className='category-menu'
 menu.innerHTML='<summary aria-label="Filter by category"><span></span></summary><div></div>'
 category.after(menu)
 const summary=menu.querySelector('summary')
 const options=Array.from(category.options,(option,i)=>{
   const choice=document.createElement('button')
   choice.type='button'
   choice.innerHTML='<span>'+option.textContent+'</span><b></b>'
   choice.onclick=()=>{category.selectedIndex=i;filter();menu.open=false;summary.focus()}
   menu.querySelector('div').append(choice)
   return choice
 })
 category.hidden=true
 document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
 menu.onkeydown=e=>{if(e.key==='Escape'){menu.open=false;summary.focus()}}
 menu.onfocusout=e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false}
 function filter(){
   summary.querySelector('span').textContent=category.value
   summary.setAttribute('aria-label','Filter by category, '+category.value)
   options.forEach((choice,i)=>{
     choice.setAttribute('aria-pressed',String(category.selectedIndex===i))
     choice.querySelector('b').textContent=items.filter(x=>x.text.includes(clean(search.value.trim()))&&(!i||(i===4?saved(x):x.category===category.options[i].value))).length
   })
   let count=0
   for(const x of items){
     const match=!category.selectedIndex||(category.value==='Bookmarked'?saved(x):x.category===category.value)
     x.el.hidden=!match||!x.text.includes(clean(search.value.trim()))
     if(!x.el.hidden)count++

   }
   browse.querySelector('[role=status]').textContent=count?count+' of '+items.length+' articles':'No matches. Try another search or category.'
 }
 browse.oninput=filter
 window.addEventListener('pageshow',filter)
 browse.hidden=false;filter()
}
function draw(signup=false){
 pin()
 button.textContent=me?'My profile':'Log in'
 panel.innerHTML='<button class="dismiss" aria-label="Close">×</button><small>Rosha / Reader</small><h2>'+(me?'My profile':signup?'Sign up':'Log in')+'</h2>'+
 (device?'<p>Profiles stay in this browser. Clearing site data removes them. Use a unique password for this device.</p>':'')+
 '<form>'+(me?
 '<label>Display name<input name="display" maxlength="40" required></label>'+emailField+'<label>Favourite circuit guide<select name="favorite"><option value="">No favourite</option></select></label><div class="presets"><button type="button" data-mode="0">Default</button><button type="button" data-mode="1">Book</button><button type="button" data-mode="2">Easy read</button></div><label>Typeface<select name="font"><option value="original">Rosha · Journal default</option><option value="sans">Barlow</option><option value="serif">Georgia</option><option value="system">System</option><option value="inter">Inter</option><option value="lora">Lora</option><option value="accessible">Atkinson Hyperlegible</option><option value="mono">IBM Plex Mono</option></select></label><label>Text size<select name="size">'+[90,100,110,120,135].map(n=>'<option value="'+n+'">'+n+'%</option>').join('')+'</select></label><label>Line spacing<select name="spacing"><option value="1.45">Compact</option><option value="1.65">Regular</option><option value="1.9">Airy</option></select></label><div class="sample">At Baku, every exit matters. Turn 16 sets up the run to the line.</div>':
 '<label>Username<input name="id" autocomplete="username" pattern="[a-zA-Z0-9_\\-]{3,30}" required maxlength="30" placeholder="3–30 letters, numbers, _ or -"></label>'+(signup?emailField:'')+'<label>Password<input type="password" name="pass" autocomplete="'+(signup?'new':'current')+'-password" minlength="9" maxlength="128" required></label>'+(signup?'<small>9+ characters · Include a letter or symbol</small>':'')+'')+
 '<p role="status"></p><button class="primary">'+(me?'Save settings':signup?'Create profile':'Log in')+'</button></form><button class="switch">'+(me?'Log out':signup?'Already registered? Log in':'New reader? Sign up')+'</button>'
 panel.querySelector('.dismiss').onclick=()=>panel.close()
 const form=panel.querySelector('form'),fields=form.elements,status=form.querySelector('p')
 const prefs=()=>({favorite:fields.favorite.value,font:fields.font.value,size:+fields.size.value,spacing:+fields.spacing.value})
 if(me){
   panel.querySelector('.switch').insertAdjacentHTML('beforebegin',`
    <details class="password-box"><summary>Change password</summary>
    <form><label>Current password<input type="password" name="previous" required maxlength="128" autocomplete="current-password"></label>
    <label>New password<input type="password" name="nextPass" required minlength="9" maxlength="128" autocomplete="new-password"></label>
    <small>9+ characters · Include a letter or symbol</small>
    <label>Confirm new password<input type="password" name="confirmPass" required maxlength="128" autocomplete="new-password"></label>
    <button class="primary">Update password</button><p role="status"></p></form></details>`)
   const change=panel.querySelector('.password-box form')
   change.onsubmit=async event=>{
     event.preventDefault()
     const {previous,nextPass,confirmPass}=change.elements
     const pass=nextPass.value, message=change.querySelector('p'),submit=change.querySelector('button')
     if([...pass].length<9||!/[^\p{N}\s]/u.test(pass))return message.textContent='Use at least 9 characters including a letter or symbol.'
     if(pass!==confirmPass.value)return message.textContent='New passwords do not match.'
     if(pass===previous.value)return message.textContent='Choose a different password.'
     submit.disabled=true
     try{
       me=await request('password',{previous:previous.value,pass})
       change.reset()
       message.textContent='Password updated.'
     }catch(err){message.textContent=err.message}finally{submit.disabled=false}
   }
   fields.display.value=me.name
   fields.email.value=me.email||''
   for(const c of circuits){
     const option=document.createElement('option')
     option.textContent=c.querySelector('h2').textContent
     fields.favorite.append(option)
   }
   for(const preset of form.querySelectorAll('[data-mode]'))preset.onclick=()=>{
     const mode=[defaults,{font:'lora',size:110,spacing:1.65},{font:'accessible',size:120,spacing:1.9}][preset.dataset.mode]
     for(const [k,v] of Object.entries(mode))fields[k].value=v
     apply(prefs())
   }
   panel.querySelector('small').textContent='Reader / @'+me.id
   for(const [k,v] of Object.entries(me.prefs||defaults))fields[k].value=v
   form.oninput=()=>apply(prefs());apply(prefs())
 }
 panel.querySelector('.switch').onclick=async()=>{
   if(!me)return draw(!signup)
   try{await request('logout',{});me=null;apply();draw()}catch(e){status.textContent=e.message}
 }
 form.onsubmit=async e=>{
   e.preventDefault()
   const submit=form.querySelector('.primary')
   submit.disabled=true
   try{
     const saving=!!me,email=fields.email?.value.trim().toLowerCase()
     if((saving||signup)&&!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email))throw Error('Enter a valid email address.')
     if(signup&&([...fields.pass.value].length<9||!/[^\p{N}\s]/u.test(fields.pass.value)))throw Error('Use at least 9 characters including a letter or symbol.')
     me=await request(saving?'save':signup?'signup':'login',saving?{email,name:fields.display.value.trim(),prefs:prefs()}:{email,id:fields.namedItem('id').value.toLowerCase(),pass:fields.pass.value})
     apply(me.prefs);draw()
     if(saving){panel.close();button.textContent='Profile saved';setTimeout(()=>button.textContent=me?'My profile':'Log in',1600)}
   }catch(err){status.textContent=err.message}finally{submit.disabled=false}
 }
}
panel.onclose=()=>{apply(me?.prefs);panel.replaceChildren()}
button.onclick=()=>{draw();panel.showModal()}
button.textContent=me?'My profile':'Log in / Sign up'
})()
