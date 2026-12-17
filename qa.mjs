import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
const server=await preview({preview:{host:'127.0.0.1',port:4175}})
const browser=await chromium.launch({channel:'chrome'})
const dir='.impeccable/review/'
await mkdir(dir,{recursive:true})
const errors=[]
try {
  const viewports=[['wide',1886,850],['mobile',390,844],['desktop',1440,900],['tablet',820,1080],['reduced',1366,768]]
  async function checkViewport([name,width,height]){
    const page=await browser.newPage({viewport:{width,height},reducedMotion:name==='reduced'?'reduce':'no-preference',permissions:['clipboard-read','clipboard-write']})
    page.on('pageerror',e=>{console.error(e.message);errors.push(e.message)})
    page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
    await page.goto(server.resolvedUrls.local[0])
    await page.evaluate(()=>document.fonts.ready)
    const shot=label=>page.screenshot({path:dir+name+label+'.png'})
    await page.waitForTimeout(2450)
    await shot('')
    const heading=page.locator('h1')
    assert.equal(await heading.count(),1)
    assert.equal(await heading.textContent(),'Sujal Agarwal')
    assert(await heading.evaluate(el=>{
      const r=el.getBoundingClientRect()
      return !el.childElementCount && r.left>=0 && r.right<=innerWidth &&
        r.top>document.querySelector('header').getBoundingClientRect().bottom &&
        r.bottom<document.querySelector('.pilot').getBoundingClientRect().top
    }),name+' single visible name between header and helmet')
    const selected=await heading.evaluate(el=>{
      const selection=getSelection()
      selection.selectAllChildren(el)
      return selection.toString()
    })
    assert.equal(selected.toLowerCase(),'sujal agarwal')
    assert(await page.evaluate(()=>['h1','nav a','.hero-copy em','.story p','.bio p','.trail strong','.email a'].every(selector=>{
      const style=getComputedStyle(document.querySelector(selector),'::selection')
      return style.backgroundColor==='rgb(255, 176, 73)' && style.color==='rgb(10, 16, 36)'
    })),name+' text selection palette')
    await shot('-selected')
    await page.evaluate(()=>getSelection().removeAllRanges())
    assert(await page.evaluate(()=> document.documentElement.scrollWidth<=innerWidth))
    const seek=async step=>{
      await page.evaluate(step=>scrollTo(0,innerHeight*step),step)
      await page.waitForTimeout(500)
    }
    if(name!=='reduced'){
      if(name!=='tablet'){
        for(const step of [.34,.49,.69,.98,1.17]){
          await seek(step)
          await shot('-'+step)
        }
      }
      await seek(.69)
      await page.waitForFunction(()=>document.querySelector('.clouds').style.visibility==='visible')
      await page.waitForTimeout(850)
      await page.evaluate(()=>{
        const flag=document.createElement('div')
        flag.id='underlay'
        flag.style.cssText='position:absolute;inset:0;background:red;z-index:8'
        document.querySelector('.stage').append(flag)
      })
      const a=await page.screenshot()
      await page.evaluate(()=>document.querySelector('#underlay').style.background='lime')
      const b=await page.screenshot()
      assert(a.equals(b),name+' cloud coverage')
      await page.evaluate(()=>document.querySelector('#underlay').remove())
      await page.evaluate(()=>scrollTo(0,0))
      await page.waitForTimeout(650)
    }
    if(await page.locator('.menu').isVisible())await page.click('.menu')
    await page.click('nav a[href="#work"]')
    await page.waitForTimeout(1700)
    await shot('-work')
    const check=async selector=>{
      const inFrame=await page.locator(selector+' .story').evaluate(el=>{
        const box=el.getBoundingClientRect()
        return box.x>=0 && box.right<=innerWidth+1 && box.top>=0 && box.bottom<=innerHeight+1
      })
      assert(inFrame,name+' '+selector+' content bounds')
      const picture=await page.locator(selector+' .hardware').evaluate(el=>{
        const image=el.getBoundingClientRect()
        const parent=el.closest('article').getBoundingClientRect()
        return image.left>parent.left-12 && image.right<parent.right+12 &&
          image.top>parent.top-12 && image.bottom<parent.bottom+12
      })
      assert(picture,name+' '+selector+' device bounds')
      await page.locator(selector+' .pill').click({trial:true,timeout:4000})
    }
    await check('.indexra')
    if(name!=='reduced'){
      if(name==='wide'){
        await seek(1.7)
        await page.mouse.wheel(0,90)
        await page.waitForTimeout(1350)
        await check('.contest')
        await page.mouse.wheel(0,-90)
        await page.waitForTimeout(1350)
        await check('.indexra')
      }
      if(name==='desktop'){
        const text=await page.locator('.indexra .story p').boundingBox()
        await page.mouse.move(text.x+4,text.y+12)
        await page.mouse.down()
        await page.mouse.move(text.x+text.width*.8,text.y+12,{steps:5})
        await page.mouse.up()
        assert(await page.evaluate(()=>getSelection().toString().includes('C++')), 'select project description without sliding')
        await page.evaluate(()=>getSelection().removeAllRanges())
      }
      const y=height*(height>width?.33:.6)
      await page.mouse.move(width*.75,y)
      await page.mouse.down()
      await page.mouse.move(width*.375,y,{steps:5})
      await page.waitForTimeout(420)
      await shot('-sliding')
      await page.mouse.up()
      await page.waitForTimeout(1200)
      await check('.contest')
      await page.keyboard.press('ArrowLeft')
      await page.waitForTimeout(1300)
      await check('.indexra')
    }
    for(const [el,file] of [['#code','code'],['#about','about'],['footer','contact']]){
      if(file==='code' && name!=='reduced') await page.click('.slide-controls a:last-child',{timeout:4000})
      else await page.locator(el).evaluate(el=>el.scrollIntoView())
      await page.waitForTimeout(970)
      await shot('-'+file)
      if(file==='code')await check('.contest')
      if(file==='about'){
        assert.equal(await page.locator('#about details, #milestones details').count(),0)
        assert.equal(await page.locator('.profiles a').count(),3)
        assert.equal(await page.locator('.trail li').count(),6)
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
        for (const link of await page.locator('.profiles a').all()) {
          await link.click({trial:true,timeout:3500})
        }
        if(name!=='reduced'){
          const pause=page.locator('.skills button')
          await pause.click({timeout:4000})
          assert.equal(await pause.getAttribute('aria-pressed'),'true')
          await pause.click()
        }
        await page.locator('#milestones').evaluate(el=>el.scrollIntoView())
        await page.waitForTimeout(1250)
        await shot('-milestones')
        await page.locator('.trail li').nth(3).evaluate(el=>el.scrollIntoView({block:'center'}))
        await page.waitForTimeout(850)
        await shot('-route')
        if(name!=='reduced'){
          assert(await page.locator('.rail-line i').isVisible(),name+' progress line')
          assert.equal(await page.locator('.trail li.reached').count(),4)
        }
        assert.equal(await page.locator('.award,.cup,.marker,img[src*="trophy"]').count(),0)
        assert(await page.evaluate(()=>{
          const rail=document.querySelector('.rail-line').getBoundingClientRect()
          return [...document.querySelectorAll('.trail li')].every(item=>Math.abs(item.getBoundingClientRect().left-rail.x-rail.width/2)<1)
        }),name+' straight timeline alignment')
        for(const link of await page.locator('.trail a').all()) await link.click({trial:true,timeout:3500})
        assert(await page.evaluate(()=>[...document.querySelectorAll('.trail li,.bio')].every(el=>{
          const rect=el.getBoundingClientRect()
          return rect.left>=0 && rect.right<=innerWidth+1
        })))
      }
    }
    if(name==='desktop'){
      await page.click('.email button')
      await page.waitForSelector('.email span:not(:empty)',{timeout:3000})
      console.log(await page.locator('.email span').innerText())
    }
    await page.click('.bottom>a')
    await page.waitForTimeout(1800)
    assert(await page.evaluate(()=>scrollY<2))
    await page.goto(server.resolvedUrls.local[0]+'?preview#milestones')
    await page.waitForFunction(()=>Math.abs(document.querySelector('#milestones').getBoundingClientRect().top)<2)
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(500)
    assert(await page.evaluate(()=>{
      const bounds=document.querySelector('#milestones-heading').getBoundingClientRect()
      const top=document.querySelector('#milestones').getBoundingClientRect().top
      return Math.abs(top)<2 && bounds.left>0 && bounds.right<innerWidth && bounds.top>0
    }),name+' timeline direct link')
    await page.close()
    console.log(name,'passed')
  }
  for(let i=0;i<viewports.length;i+=2) await Promise.all(viewports.slice(i,i+2).map(checkViewport))
  console.log({errors})
  assert.equal(errors.length,0)
}finally{
  await browser.close()
  await server.close()
}
