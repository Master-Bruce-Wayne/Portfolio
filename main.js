import './style.css'
import './work.css'
import './about.css'
import './timeline.css'
import './type.css'
import { setupAbout } from './about.js'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buildGallery } from './gallery.js'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })
const $ = selector => document.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const initialSection = document.getElementById(location.hash.slice(1))

const menu = $('.menu')
function setMenu(open) {
  menu.setAttribute('aria-expanded',String(open))
  $('#nav').classList.toggle('visible',open)
  $('#nav').inert = !open && getComputedStyle(menu).display !== 'none'
}
menu.onclick = () => {
  const open = menu.getAttribute('aria-expanded') !== 'true'
  setMenu(open)
  if (open) $('#nav a').focus({preventScroll:true})
}
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})
$('header').addEventListener('focusout', e => {
  if (!$('header').contains(e.relatedTarget)) setMenu(false)
})
for (const a of all('a[href^="#"]')) {
  a.onclick = e => {
    e.preventDefault()
    const target = $(a.hash)
    target.tabIndex = -1
    target.focus({preventScroll:true})
    target.scrollIntoView({behavior: reduced.matches ? 'instant' : 'smooth'})
    if (location.hash !== a.hash) history.pushState(null,'',a.hash)
  }
}
let messageTimer
$('.email button').onclick = async () => {
  const status = $('.email span')
  try {
    await navigator.clipboard.writeText($('.email a').textContent.trim())
    status.textContent = 'Email copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents($('.email a'))
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    status.textContent = 'Address selected. Copy to clipboard.'
  }
  clearTimeout(messageTimer)
  messageTimer = setTimeout(()=>status.textContent='',2400)
}

window.addEventListener('resize', () => setMenu(false))
document.fonts.ready.then(() => {

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (min-height:321px) and (orientation:landscape), (prefers-reduced-motion: no-preference) and (min-height:541px)', buildGallery)
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const hero = $('.hero')
    const entrance = gsap.timeline({defaults:{ease:'expo.out'}})
    entrance.from('h1',{clipPath:'inset(0 0 100% 0)',opacity:0,duration:1.15,clearProps:'clipPath,opacity'})
      .from('.drift img',{yPercent:53,rotation:-9,duration:1.55},.22)
      .from('.orbit',{scale:.55,opacity:0,rotation:10,duration:1.4},.42)
      .from('header,.hero-copy,.lights',{opacity:0,duration:1,stagger:.08},.45)
    gsap.to('.orbit b',{offsetDistance:'192%',duration:19,ease:'none',repeat:-1})
    gsap.to('.lights svg',{scale:.5,opacity:.55,rotation:65,stagger:.5,duration:1.9,repeat:-1,yoyo:true,ease:'sine.inOut'})
    gsap.to('.drift img',{y:-8,rotation:.65,duration:3.8,repeat:-1,yoyo:true,ease:'sine.inOut',delay:1.85})
    const moveX = gsap.quickTo('.drift','x',{duration:1,ease:'power3.out'})
    const moveY = gsap.quickTo('.drift','y',{duration:1,ease:'power3.out'})
    const onMove = e => {
      if (e.pointerType==='touch') return
      moveX((e.clientX/innerWidth-.5)*22)
      moveY((e.clientY/innerHeight-.5)*13)
    }
    hero.addEventListener('pointermove',onMove)


    const teardownAbout = setupAbout()
    for (const section of all('footer')) {
      gsap.from(section.querySelector('h2,h3'),{yPercent:50,clipPath:'inset(0 0 100% 0)',duration:1,ease:'expo.out',
        scrollTrigger:{trigger:section.querySelector('h2,h3'),start:'top 97%',once:true}})
    }
    gsap.from('footer .sky',{scale:1.4,yPercent:12,scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:true}})
    return () => { teardownAbout(); hero.removeEventListener('pointermove',onMove) }
  })
  ScrollTrigger.refresh()

  // The one-line skills ticker replaces a wrapped list once fonts are ready.
  // Keep links to the timeline aligned after that change in document height.
  if (initialSection && location.hash === '#'+initialSection.id &&
      performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    initialSection.scrollIntoView({behavior:'instant'})
  }
})




