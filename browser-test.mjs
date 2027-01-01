import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {mkdirSync} from 'node:fs'
import {serve} from './server.mjs'
import {pages,url} from './issue.mjs'
import assert from 'node:assert/strict'

const browser = await chromium.launch()
const host = createServer(serve)
await new Promise(resolve=>host.listen(0,'127.0.0.1',resolve))
const address = 'http://127.0.0.1:'+host.address().port
mkdirSync('tmp',{recursive:true})
try {
  const tab = await browser.newPage({reducedMotion:'reduce'})
  const errors = []
  tab.on('pageerror', e=>errors.push(e.message))
  for(const [width,height] of [[320,568],[390,844],[768,1024],[844,390],[1024,768],[1366,768]]){
    await tab.setViewportSize({width,height})
    for(const path of ['/','/articles/bahrain','/articles/f1-car','/page/2']){
      await tab.goto(address+path)
      await tab.evaluate(()=>document.fonts.ready)
      const wide=await tab.evaluate(()=>[...document.querySelectorAll('header,main,footer,.sheet,body')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>[el.tagName,el.scrollWidth-el.clientWidth]))
      assert.deepEqual(wide,[],width+' '+path+' overflow')
      if(path.endsWith('f1-car')&&[320,390,1366].includes(width)){
        await tab.locator('#uncover').click()
        await tab.locator('#engine-bay').waitFor()
        assert.equal(await tab.locator('.workshop').evaluate(el=>el.scrollWidth-el.clientWidth),0)
        const tabs=tab.locator('[data-internal]')
        assert.equal(await tabs.count(),6)
        for(let i=0;i<6;i++){
          await tabs.nth(i).click()
          assert.equal(await tab.locator('#engine-bay section').nth(i).isVisible(),true)
          if(width===1366||i===0)await tab.locator('.studio').screenshot({path:'tmp/bay-'+width+'-'+i+'.png'})
        }
        await tab.locator('#uncover').click()
        assert.equal(await tab.locator('#engine-bay').isVisible(),false)
        await tab.locator('#cooling').click()
        assert.equal(await tabs.last().getAttribute('aria-pressed'),'true')
        await tab.locator('[data-angle="default"]').click()
      }
      if(path.endsWith('f1-car')&&width===1366){
        assert.equal(await tab.locator('#viewport canvas').count(),1)
        await tab.locator('.studio').screenshot({path:'tmp/studio.png'})
        await tab.getByRole('button',{name:/Rear wing/}).click()
        assert.equal(await tab.locator('.readout h3:visible').innerText().then(x=>x.toLowerCase()),'rear wing')
        await tab.locator('#viewport').click({position:{x:480,y:240}})
        assert.equal(await tab.getByRole('button',{name:/Rear wing/}).getAttribute('aria-pressed'),'false')
        for(const view of ['side','rear','top']){
          await tab.locator('[data-angle="'+view+'"]').click()
          await tab.locator('.studio').screenshot({path:'tmp/'+view+'.png'})
        }
        await tab.locator('#flaps').click()
        assert.equal(await tab.locator('#flaps').textContent(),'Straight mode')
        if(await tab.locator('#close-look').textContent()==='Close-up')await tab.locator('#close-look').click()
        assert.equal(await tab.locator('.parts button').count(),14)
        for(let index=0;index<14;index++){
          await tab.locator('.parts button').nth(index).click()
          assert.equal(await tab.locator('.readout section:visible').count(),1)
          assert.equal(await tab.locator('.readout section').nth(index).isVisible(),true)
          await tab.locator('.studio').screenshot({path:'tmp/detail-'+index+'.png'})
        }
        await tab.locator('#deployment').press('End')
        assert.equal(await tab.locator('#energy').textContent(),'2.80 MJ')
        assert.equal(await tab.locator('#window-share').textContent(),'70.0% of the 4 MJ window')
        await tab.emulateMedia({reducedMotion:'no-preference'})
        await tab.locator('.parts button').nth(7).click()
        await tab.locator('#viewport[data-bodywork="removed"]').waitFor()
        await tab.locator('#viewport').click({position:{x:450,y:145}})
        assert.equal(await tab.locator('#engine-bay section:visible h3').textContent(),'Intake')
        await tab.locator('#uncover').click()
        await tab.locator('#viewport[data-bodywork="fitted"]').waitFor()
        await tab.emulateMedia({reducedMotion:'reduce'})
      }
    }
  }
  for(const [width,height] of [[1440,900],[390,844],[1280,720],[768,1024],[360,740],[375,667],[1024,768],[844,390],[1920,1080]]) {
    await tab.setViewportSize({width,height})
    await tab.goto(address+url(1))
    await tab.evaluate(()=>document.fonts.ready)
    assert.deepEqual(await tab.locator('main').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight]),[0,0],'Cover overflow at '+width)
    await tab.screenshot({path:'tmp/cover-'+width+'.png'})
    await tab.getByText('Start reading').click()
    await tab.waitForURL(address+'/page/2')
    await tab.screenshot({path:'tmp/notes-'+width+'.png'})
    await tab.keyboard.press('ArrowRight')
    await tab.waitForURL(address+'/page/3')
    await tab.screenshot({path:'tmp/laps-'+width+'.png'})
    await tab.getByRole('button',{name:'Bookmark page'}).click()
    await tab.reload()
    assert.equal(await tab.locator('#mark').getAttribute('aria-pressed'),'true')
    await tab.getByRole('button',{name:'All pages'}).click()
    await tab.screenshot({path:'tmp/menu-'+width+'.png'})
    await tab.getByText('Bookmarks',{exact:true}).click()
    await tab.locator('#saved a').click()
    await tab.locator('#mark').click()
    await tab.getByRole('button',{name:'Contents',exact:true}).click()
    await tab.locator('#contents a').first().click()
    await tab.waitForURL(address+url(1))
  }
  await tab.setViewportSize({width:360,height:740})
  for (let n=1;n<=pages.length;n++) {
    await tab.goto(address+url(n))
    if ([4,8,13,16,21,30].includes(n)) await tab.screenshot({path:'tmp/page-'+n+'.png'})
    const overflow = await tab.evaluate(()=>{
      const main = document.querySelector('main')
      return main.scrollWidth-main.clientWidth
    })
    assert.equal(overflow,0,'Overflow on page '+n)
  }
  await tab.goto(address+'/page/8')
  await tab.emulateMedia({media:'print'})
  assert.equal(await tab.locator('body').isVisible(),false)
  await tab.emulateMedia({media:'screen'})
  await tab.locator('.track input').focus()
  await tab.keyboard.press('End')
  await tab.waitForURL(address+'/page/32')
  await tab.goBack()
  await tab.waitForSelector('main[data-number="8"]')
  await tab.locator('#full').click()
  await tab.waitForSelector('html:fullscreen',{timeout:5000})
  await tab.locator('#full').click()
  assert.deepEqual(errors,[])
  await tab.goto(address)
  await tab.screenshot({path:'tmp/library-360.png'})
  await tab.locator('.bahrain-card').click()
  await tab.waitForURL(address+'/articles/bahrain')
  assert.equal(await tab.locator('main h1').textContent(),'Bahrain after dark')
  assert.equal(await tab.locator('[data-turn]').count(),0)
  assert.equal(await tab.locator('main').evaluate(el=>el.scrollWidth-el.clientWidth),0)
  await tab.screenshot({path:'tmp/bahrain-360.png'})
  const map = tab.locator('.lap-guide')
  await map.screenshot({path:'tmp/turns-360.png'})
  for (let i=1; i<=15; i++) {
    await map.getByRole('button',{name:'Turn '+i,exact:true}).click()
    assert.equal(await map.locator('.corner-note:visible h3').textContent(),'Turn '+String(i).padStart(2,'0'))
    assert.equal(await map.locator('.apex-dot:visible').count(),1)
  }
  await map.getByLabel('Next turn').click()
  assert.equal(await map.locator('.apex[aria-pressed=true]').textContent(),'1')
  await tab.getByRole('button',{name:'Bookmark article'}).click()
  await tab.reload()
  assert.equal(await tab.locator('#articleMark').getAttribute('aria-pressed'),'true')
  await tab.evaluate(()=>window.dispatchEvent(new Event('blur')))
  await tab.waitForSelector('#privacyNotice',{state:'visible'})
  assert.equal(await tab.locator('main').isVisible(),false)
  await tab.evaluate(()=>window.dispatchEvent(new Event('focus')))
  await tab.waitForSelector('#privacyNotice',{state:'hidden'})
  await tab.setViewportSize({width:1440,height:900})
  await map.getByLabel('Turn 10',{exact:true}).click()
  await map.screenshot({path:'tmp/turns-1440.png'})
  await tab.screenshot({path:'tmp/bahrain-1440.png'})
  await tab.locator('header .brand').click()
  await tab.waitForURL(address+'/')
  await tab.screenshot({path:'tmp/library-1440.png'})
  console.log('Nine cover sizes, all 32 regulation pages, independent Bahrain article, navigation, bookmarks, print, full screen and focus protection passed.')
} finally {
  await browser.close()
  host.close()
}
