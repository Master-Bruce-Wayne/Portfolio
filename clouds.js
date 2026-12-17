import gsap from 'gsap'

// Each bank is drawn on a 2320 x 2088 sheet. The central 1290 units
// are solid from left to right, even before the other banks overlap it.
const crest = `M-300 365 Q-245 125 -75 214
 C-28 93 107 75 179 164 C221 106 296 136 312 179
 C383 127 506 159 512 261 Q562 215 608 257
 C589 131 744 100 789 193 C843 166 926 197 930 260
 Q979 220 1025 243 C1000 100 1153 16 1256 125
 C1318 63 1423 106 1430 186 Q1475 134 1538 177
 C1610 29 1811 99 1790 241 Q1850 172 1924 238
 Q1996 157 2040 200 C2055 58 2229 35 2285 146 Q2480 108 2610 298`
const below = `L2610 1790 Q2511 1954 2345 1878
 C2309 1991 2165 2046 2078 1916 Q2004 1960 1960 1897
 C1887 1977 1759 1942 1750 1857 Q1673 1912 1605 1844
 Q1500 1885 1455 1850 C1425 2024 1241 2072 1154 1966
 Q1093 2015 1025 1938 C903 2025 780 1967 758 1889
 Q677 1947 618 1888 C514 2008 376 1957 350 1864
 Q291 1935 221 1860 C178 2047 -55 2026 -72 1850 Q-215 1899 -300 1790Z`
const curls = `M43 159 Q107 113 174 187 Q212 134 269 161
 M638 228 C626 164 750 124 781 217 Q829 187 877 213
 M1040 227 C1027 99 1161 51 1248 150 Q1333 74 1391 148
 M1567 172 C1622 64 1788 114 1770 241
 M2074 202 C2078 92 2193 62 2260 150
 M580 364 C625 277 731 344 707 408 C688 460 633 438 659 408
 M1475 325 C1452 216 1329 251 1331 326 C1332 373 1399 384 1391 337
 M1842 422 Q1899 334 1979 386 Q2025 324 2117 377
 M227 512 C255 393 432 396 421 519 Q499 435 600 527
 M969 512 Q1043 431 1124 513 C1150 332 1427 381 1391 556
 M1123 1673 Q1180 1761 1255 1689 C1266 1782 1412 1798 1445 1689
 M513 1586 C547 1712 676 1657 649 1598
 M1682 1631 C1713 1760 1888 1736 1901 1624 Q1953 1682 2006 1629`

function bank(i){
  const id = 'cumulus'+i
  const colors = [['#fff9e8','#ccecff','#8dc1fb','#649ce5'],['#fffefe','#e5f7ff','#badbff','#85abf1'],['#fff8e8','#fffcf5','#d4ebff','#9bc6ff']][i]
  const [rim,top,mid,low]=colors
  const motif = Array.from({length:12},(_,j)=>{
    const x=95+j*191, y=280+(j*137+i*83)%540
    const s=.55+((j+3*i)*13%11)*.08
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path fill="${j%3===0?'#ffb538':'#fff'}" d="M0-29Q3-3 20 0Q3 3 0 29Q-3 3-20 0Q-3-3 0-29"/>
      <circle r="5" cx="30" cy="-22" fill="white"/></g>`
  }).join('')
  return `<div class="bank">
    <svg viewBox="0 0 2320 2088" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${id}" x2="0" y2="1">
          <stop stop-color="${rim}"/><stop offset=".13" stop-color="${top}"/>
          <stop offset=".33" stop-color="${mid}"/><stop offset=".56" stop-color="${top}"/>
          <stop offset="1" stop-color="${low}"/>
        </linearGradient>
        <pattern id="dots${i}" patternUnits="userSpaceOnUse" width="14" height="14" patternTransform="rotate(30)"><circle r="2.3" cx="3" cy="3" fill="#1d55c9"/></pattern>
        <clipPath id="edge${i}"><path d="${crest+below}"/></clipPath>
      </defs>
      <path fill="url(#${id})" stroke="${low}" stroke-width="4" d="${crest+below}"/>
      <g clip-path="url(#edge${i})">
        <path fill="${mid}" opacity=".58" transform="translate(19 52)" d="${crest} L2600 760H-300Z"/>
        <path fill="url(#dots${i})" opacity=".15" transform="translate(19 52)" d="${crest} L2600 760H-300Z"/>
        <path fill="${top}" transform="translate(-200 430) scale(1.25 1.2)" d="${crest} L2600 900H-300Z"/>
        <path fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" d="${curls}"/>
        <path fill="${low}" d="M-300 1380${below}"/>
        <path fill="url(#dots${i})" opacity=".18" d="M-300 1380${below}"/>
        <path fill="${mid}" transform="translate(0 -42)" d="M-300 1360${below}"/>
        <path fill="${top}" transform="translate(115 -138)" d="M-300 1280${below}"/>
        <path fill="${top}" d="M-300 770H2600V1600H-300Z"/>
        <g transform="translate(2400 874) scale(-1 1)">
          <path fill="${mid}" d="${crest}V820H-300Z"/>
          <path fill="url(#dots${i})" opacity=".14" d="${crest}V790H-300Z"/>
          <path fill="${low}" opacity=".27" d="${crest}V768H-300Z" transform="translate(41 98)"/>
          <path fill="${top}" d="${crest}V720H-300Z" transform="translate(163 302)"/>
          <path fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" d="${curls}"/>
        </g>
        <path fill="none" stroke="${mid}" stroke-width="10" stroke-linecap="round" transform="translate(-140 505)" d="${curls}"/>
        ${motif}
        <g transform="translate(2290 2090) rotate(180)">${motif}</g>
      </g>
      <g fill="#fff">
        <circle cx="396" cy="100" r="20"/><circle cx="425" cy="61" r="8"/>
        <circle cx="958" cy="146" r="17"/><circle cx="924" cy="119" r="7"/>
        <circle cx="1487" cy="122" r="25"/><circle cx="1520" cy="68" r="9"/>
        <circle cx="1879" cy="166" r="15"/><circle cx="1014" cy="1990" r="12"/>
        <circle cx="730" cy="1961" r="16"/><circle cx="1603" cy="1912" r="18"/>
      </g>
    </svg>
  </div>`
}

const jet = `<svg class="plane" viewBox="0 0 264 174">
  <path d="M-1700 380 Q-1180 180 -874 292 C-644 374 -281 432 -270 279 C-260 130 -498 249 -358 312 S-38 166 83 105" fill="none" stroke="#477ad9" stroke-width="3" stroke-linecap="round" stroke-dasharray="11 11"/>
  <g stroke="#9e390e" stroke-width="2" stroke-linejoin="round">
    <path d="M8 39 255 7 73 102Z" fill="#ffaf4b"/>
    <path d="M73 102 255 7 83 166Z" fill="#da4212"/>
    <path d="M83 166 115 101 255 7Z" fill="#ffdf95"/>
    <path d="M96 92 255 7 168 157Z" fill="#ff6517"/>
  </g>
  <path fill="white" d="M21 42 228 13 34 51Z M104 92 239 18 117 102Z"/>
</svg>`

export function createClouds(root, timeline) {
  root.innerHTML = bank(0)+bank(1)+jet+bank(2)
  const banks=root.querySelectorAll('.bank')
  // The middle bank is centered from 62 to 76. The scene changes at 69.
  gsap.set(banks,{yPercent:45,xPercent:i=>[5,-4,3][i],scaleX:i=>i===1?-1:1})
  gsap.set('.plane',{x:()=>-innerWidth*.48,y:()=>innerHeight*.8,rotation:16})
  timeline.set(root,{visibility:'visible'},1)
  banks.forEach((layer,i)=>{
    timeline.to(layer,{yPercent:-28.45,xPercent:0,duration:55+i*2,ease:'sine.inOut'},i*7)
      .to(layer,{yPercent:-103,xPercent:[-3,5,-5][i],duration:54,ease:'sine.inOut'},67+i*8)
  })
  timeline.to('.plane',{x:()=>innerWidth*1.24,y:()=>innerHeight*.12,rotation:-7,duration:73,ease:'sine.inOut'},29)
    .to('.plane',{autoAlpha:0,duration:10},88)
    .set(root,{visibility:'hidden'},138)
}
