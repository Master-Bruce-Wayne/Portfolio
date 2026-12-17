import gsap from 'gsap'
import { createClouds } from './clouds.js'

const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const start = 170
const end = 270
const duration = 310

function illustration(index) {
  const arcs=Array.from({length:6},(_,i)=>{
    const radius=282+i*44
    return `<ellipse cx="500" cy="500" rx="${radius}" ry="${radius*.76}"
      fill="none" stroke="currentColor" opacity="${.50-i*.062}" stroke-width="1.4"
      ${i===3 ? 'stroke-dasharray="6 9"' : ''}/>`
  })
  return `<svg viewBox="0 0 1000 1000" aria-hidden="true">
    <g transform="rotate(${index?30:-29} 500 500)">
      ${arcs.join('')}
      <circle cx="130" cy="500" r="10" fill="${index?'#10203e':'#ff732e'}"/>
      <circle cx="826" cy="500" r="7" fill="white"/>
    </g>
  </svg>`
}
all('.pattern').forEach((pattern,i)=>{pattern.innerHTML=illustration(i)})
all('.model').forEach(model=>{
  const holder=document.createElement('div')
  holder.className='art'
  model.before(holder)
  holder.append(model)
})

export function buildGallery() {
  const root = $('#home')
  const projects = $('.projects')
  const strip = $('.reel')
  const gallery = $('.gallery')
  const articles = all('.reel article')
  const controls = all('.slide-controls a')
  const markers = [$('#work'),$('#code')]
  let current=-1
  const events = new AbortController()
  function listen(node,type,handler,opts={}) {
    node.addEventListener(type,handler,{...opts,signal:events.signal})
  }

  function select(index) {
    if(index===current) return
    current=index
    articles.forEach((article,i)=>{
      const inactive=i!==index
      article.classList.toggle('inactive',inactive)
      article.querySelector('.story').inert=inactive
      controls[i].setAttribute('aria-disabled',String(!inactive))
      controls[i].tabIndex=inactive?0:-1
    })
  }

  const timeline=gsap.timeline({
    defaults:{ease:'none'},
    scrollTrigger:{
      trigger:root,start:'top top',end:'bottom bottom',
      scrub:.26,invalidateOnRefresh:true
    },
    onUpdate(){
      const pos=this.time()
      select(pos<(start+end)/2 ? 0 : 1)
      projects.classList.toggle('onstage',pos>76 && pos<duration)
    }
  })
  createClouds($('.clouds'),timeline)
  select(0)

  // Cut from one opaque scene to the other while all four corners are covered.
  timeline.to('header,.hero-copy',{autoAlpha:0,y:-36,duration:23},0)
    .to('.hero .sky',{scale:1.12,duration:66},0)
    .to('h1',{y:()=>-innerHeight*.32,duration:69},0)
    .to('.pilot',{yPercent:-9,scale:1.08,duration:65},0)
    .to('.orbit,.lights',{autoAlpha:0,duration:35},5)
    .set('.hero',{visibility:'hidden'},69)
    .set(projects,{visibility:'visible'},69)

  // Header and artwork arrive in layers as the lower cloud edge passes.
  gsap.set('.work-head h2 svg',{rotation:-116})
  gsap.set('.work-head,.work-foot',{y:64,opacity:0})
  gsap.set('.reel',{xPercent:34})
  gsap.set('.indexra .model',{rotation:25,scale:.66})
  gsap.set('.contest .model',{rotation:21,scale:.78,xPercent:-12})
  gsap.set('.contest .story',{xPercent:30})
  timeline.to('.work-foot',{y:0,opacity:1,duration:26},88)
    .to(strip,{xPercent:0,duration:50,ease:'power2.out'},91)
    .to('.indexra .model',{rotation:0,scale:1,duration:49,ease:'power2.out'},95)
    .to('.work-head',{y:0,opacity:1,duration:31,ease:'power2.out'},106)
    .to('.work-head h2 svg',{rotation:0,duration:42},106)

  const travel = () => articles[1].offsetLeft+articles[0].offsetWidth+articles[0].offsetLeft-strip.clientWidth
  const span=end-start
  // Only one track moves. The two slides always keep their order and gap.
  timeline.to(strip,{x:()=>-travel(),duration:span},start)
    .to('.position i',{xPercent:100,duration:span},start)
    .to('.work-head h2 svg',{rotation:225,duration:span},start)
    .to('.indexra .model',{xPercent:15,rotation:-19,scale:.82,duration:span},start)
    .to('.contest .model',{xPercent:0,rotation:0,scale:1,duration:span},start)
    .to('.indexra .pattern svg',{rotation:-48,duration:span},start)
    .to('.contest .pattern svg',{rotation:42,duration:span},start)
    .to('.contest .story',{xPercent:0,duration:span*.68,ease:'power2.out'},start)
    .to('.poster',{scale:.94,rotationY:-4,duration:span*.5,ease:'sine.inOut',repeat:1,yoyo:true},start)
    .to('.work-head h2 svg',{rotation:270,duration:duration-end},end)
  const trigger=timeline.scrollTrigger
  const scrollAt=time=>trigger.start+(trigger.end-trigger.start)*time/duration
  const timeAtScroll=()=>duration*(window.scrollY-trigger.start)/(trigger.end-trigger.start)
  function go(index){
    markers[index].scrollIntoView({behavior:'smooth'})
  }

  // Let touch panning, the vertical wheel, and scrollbars remain native.
  // Dragging sideways and a horizontal trackpad gesture seek the same timeline.
  let drag=null
  let settle
  let lastY=window.scrollY
  let snapFrame
  let blockClick=false
  function scheduleSnap() {
    clearTimeout(settle)
    if(snapFrame)return
    const time=timeAtScroll()
    const forward=window.scrollY>lastY
    lastY=window.scrollY
    if(drag || time<start+.5 || time>end-.5) return
    settle=setTimeout(()=>{
      const t=timeAtScroll()
      if(!drag && t>start && t<end) {
        // A short wheel gesture should complete the slide in its direction.
        const from=window.scrollY
        const to=scrollAt(forward ? end : start)
        const began=performance.now()
        function settleSlide(now) {
          const progress=Math.min(1,(now-began)/470)
          window.scrollTo({top:from+(to-from)*(1-(1-progress)**3),behavior:'instant'})
          lastY=window.scrollY
          snapFrame=progress<1 ? requestAnimationFrame(settleSlide) : 0
        }
        snapFrame=requestAnimationFrame(settleSlide)
      }
    },240)
  }
  function interruptSnap() {
    clearTimeout(settle)
    cancelAnimationFrame(snapFrame)
    snapFrame=0
  }
  function seek(time) {
    window.scrollTo({top:scrollAt(gsap.utils.clamp(start,end,time)),behavior:'instant'})
  }
  listen(window,'scroll',scheduleSnap,{passive:true})
  for (const event of ['wheel','pointerdown','keydown','touchstart']) {
    listen(window,event,interruptSnap,{capture:true,passive:true})
  }
  listen(gallery,'wheel',e=>{
    const time=timeAtScroll()
    if(Math.abs(e.deltaX)<=Math.abs(e.deltaY) || e.ctrlKey || time<128 || time>duration+1) return
    e.preventDefault()
    if((time<=start && e.deltaX<0) || (time>=end && e.deltaX>0)) return
    const amount=e.deltaX*(e.deltaMode===1 ? 16 : 1)
    seek(gsap.utils.clamp(start,end,time)+amount/travel()*span)
  },{passive:false})
  listen(gallery,'pointerdown',e=>{
    if(e.button!==0 || !e.isPrimary || e.target.closest('a') || timeAtScroll()<128) return
    blockClick=false
    // Let a mouse drag over project copy select text. Keep touch swipes on the entire poster.
    if(e.pointerType==='mouse' && e.target.closest('.story')) return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:gsap.utils.clamp(start,end,timeAtScroll())}
    interruptSnap()
  })
  listen(window,'pointermove',e=>{
    if(!drag || drag.id!==e.pointerId)return
    const dx=drag.x-e.clientX
    if(!blockClick){
      if(Math.abs(dx)<8)return
      if(Math.abs(dx)<Math.abs(drag.y-e.clientY)){drag=null;return}
      blockClick=true
      gallery.setPointerCapture(e.pointerId)
      gallery.classList.add('dragging')
    }
    seek(drag.time+dx/travel()*span)
  })
  function drop(e){
    if(!drag || e.pointerId!==drag.id)return
    if(blockClick){
      const dx=drag.x-e.clientX
      const instant=drag.time+dx/travel()*span
      go(Math.abs(dx)>travel()*.18 ? Number(dx>0) : Number(instant>start+span/2))
      gallery.classList.remove('dragging')
    }
    drag=null
  }
  listen(window,'pointerup',drop)
  listen(window,'pointercancel',drop)
  listen(gallery,'click',e=>{
    if(blockClick){blockClick=false;return}
    if(e.target.closest('article.inactive')) go(1-current)
  })
  controls.forEach((button,i)=>listen(button,'click',e=>{
    if(i===current){e.preventDefault();e.stopImmediatePropagation()}
  },{capture:true}))
  listen(window,'keydown',e=>{
    if(e.altKey || e.metaKey || e.ctrlKey || !['ArrowLeft','ArrowRight'].includes(e.key))return
    const time=timeAtScroll()
    if(time<134 || time>duration+1)return
    e.preventDefault()
    go(Number(e.key==='ArrowRight'))
  })
  return ()=>{
    events.abort()
    interruptSnap()
    $('.clouds').replaceChildren()
    projects.classList.remove('onstage')
    articles.forEach(article=>{
      article.querySelector('.story').inert=false
      article.classList.remove('inactive')
    })
  }
}
