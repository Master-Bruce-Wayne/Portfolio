import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const $ = selector => document.querySelector(selector)
const sky = $('.night')
const skills = $('.skills')
const tools = skills.querySelector('ul')
const trail = $('.trail')
const line = $('.rail-line')
const stops = [...trail.querySelectorAll('li')]
const fill = $('.rail-line i')

// Scatter stars once. The pattern stays put while scrolling in either direction.
const stars = Array.from({length:230},(_,i)=>{
  const x=(i*63.383)%100
  const y=(i*37.31+i*i*.0423)%100
  const r=i%11===0 ? 1.7 : .92
  return `<circle cx="${x}%" cy="${y}%" r="${r}" fill="#cadbff" opacity="${.12+(i%7)*.065}"/>`
})
sky.innerHTML='<svg>'+stars.join('')+'</svg>'

for(const item of tools.children) {
  item.insertAdjacentHTML('beforeend','<svg aria-hidden="true"><use href="#spark"/></svg>')
}

function startTicker() {
  const copy=tools.cloneNode(true)
  copy.setAttribute('aria-hidden','true')
  const button=document.createElement('button')
  button.type='button'
  button.setAttribute('aria-label','Pause scrolling skills')
  button.setAttribute('aria-pressed','false')
  button.title='Pause'
  skills.append(copy,button)
  skills.classList.add('running')
  const run=gsap.to([tools,copy],{xPercent:-100,ease:'none',repeat:-1,duration:45})
  let paused=false
  const toggle=()=>{
    run.paused(paused || !ScrollTrigger.isInViewport(skills))
  }
  button.onclick=()=>{
    paused=!paused
    button.setAttribute('aria-pressed',String(paused))
    button.title=paused?'Play':'Pause'
    toggle()
  }
  const observer=new IntersectionObserver(toggle)
  observer.observe(skills)
  return ()=>{
    observer.disconnect()
    skills.classList.remove('running')
    copy.remove()
    button.remove()
  }
}

// Keep the ends of the straight progress line on the first and last stars
// when a font, viewport change or wrapped paragraph moves an entry.
function measureStops(){
  const top=trail.getBoundingClientRect().top
  const positions=stops.map(node=>node.getBoundingClientRect().top-top+parseFloat(getComputedStyle(node,'::before').top))
  line.style.top=positions[0]+'px'
  line.style.height=(positions.at(-1)-positions[0])+'px'
  return positions
}
new ResizeObserver(measureStops).observe(trail)
measureStops()

function animateRoute(){
  let points=measureStops()
  trail.classList.add('moving')
  function follow({progress}){
    fill.style.transform='scaleY('+progress+')'
    const position=points[0]+progress*(points.at(-1)-points[0])
    const index=points.findLastIndex(point=>point<=position+1)
    stops.forEach((node,i)=>{
      node.classList.toggle('reached',i<=index)
      node.classList.toggle('current',i===index)
    })
  }
  const route=ScrollTrigger.create({
    trigger:trail,
    start:()=> 'top+='+points[0]+' 48%',
    end:()=> 'top+='+points.at(-1)+' 48%',
    onRefreshInit:()=>{points=measureStops()},
    onRefresh:follow,onUpdate:follow
  })
  follow(route)
  return ()=>{
    trail.classList.remove('moving')
    fill.removeAttribute('style')
    stops.forEach(node=>node.classList.remove('reached','current'))
  }
}

export function setupAbout(){
  const stopTicker=startTicker()
  const stopRoute=animateRoute()

  // Keep the entrance separate from the astronaut's floating motion.
  gsap.timeline({
    defaults:{ease:'power3.out'},
    scrollTrigger:{trigger:'.profile',start:'top 93%',end:'top 15%',scrub:.25}
  }).from('.planet',{scale:.3,rotation:-35,duration:1},0)
    .from('.saturn',{scale:.58,rotation:28,opacity:0,duration:1},.06)
    .from('.coder',{yPercent:28,rotation:-15,opacity:0,duration:1},.1)
    .from('.bio h2',{y:45,opacity:.15,duration:.75},.08)
    .from('.bio h2 path',{strokeDasharray:650,strokeDashoffset:650,duration:.6},.64)
    .from('.bio p,.ratings',{y:40,opacity:0,duration:.75,stagger:.09},.3)
    .from('.hello-lines',{scale:.3,opacity:0,duration:.5},.63)
  gsap.to('.coder img',{yPercent:-2.2,rotation:2,repeat:-1,yoyo:true,duration:3.4,ease:'sine.inOut'})
  gsap.to('.twinkle',{scale:.55,rotation:45,opacity:.6,stagger:.19,duration:1.9,repeat:-1,yoyo:true,ease:'sine.inOut'})
  gsap.from('.swoop path',{strokeDashoffset:1,duration:.8,ease:'power2.out',
    scrollTrigger:{trigger:'#milestones-heading',start:'top 85%',toggleActions:'play none none reverse'}})
  gsap.from('.rays',{scale:.35,opacity:0,rotation:-22,duration:.55,ease:'power3.out',
    scrollTrigger:{trigger:'#milestones-heading',start:'top 80%',toggleActions:'play none none reverse'}})
  for(const node of stops){
    gsap.from(node.children,{opacity:.35,y:25,duration:.6,stagger:.06,ease:'power3.out',
      scrollTrigger:{trigger:node,start:'top 92%',once:true}})
  }
  return ()=>{stopTicker();stopRoute()}
}

