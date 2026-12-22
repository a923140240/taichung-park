// Original illustrated map. Projected geographic features with decorative trees, 1000 × 1000 viewBox.
const drawPark=()=>{
let seed=109
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const tree=(x,y,s=1)=>{
const c=['#407b57','#629551','#2e715e','#a9b746','#e68e6d','#76a667','#daac4d'][Math.floor(rand()*7)]
return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse rx="19" ry="6" fill="#507a44" opacity=".23"/><g fill="'+c+'">'+(rand()<.3?'<path d="M-13-11Q-10-51 0-79Q12-47 13-11Z"/>':'<ellipse cy="-38" rx="22" ry="26"/><circle cx="-12" cy="-29" r="15"/><circle cx="15" cy="-31" r="14"/>')+'<path d="M0 0V-45M0-21L-10-35M0-29L10-42" stroke="#755334" stroke-width="3"/><path d="M-5-48l-3-6M5-35l7-9M-6-29l-6-7" stroke="#fffaac" stroke-width="3" opacity=".6"/></g></g>'}
const grove=(x,y,n,dx,dy,s)=>repeat(n,i=>tree(x+i*dx+rand()*9,y+i*dy+rand()*12,s*(.64+.48*rand())))
const pavilion=x=>'<g transform="translate('+x+' 345)"><path fill="#f4e6ba" stroke="#713f2d" stroke-width="3" d="M-34 0L-24-54H24L34 0Z"/><path fill="#664235" d="M-22-5V-46H22V-5Z"/>'+repeat(7,i=>'<path stroke="#e8c887" stroke-width="2" d="M'+(i*6-18)+'-43v37"/>')+'<path fill="#b54c35" stroke="#713f2d" stroke-width="3" d="M-48-53Q-3-67 0-113Q6-65 48-53Z"/><path d="M-21-54Q0-66 0-95Q2-67 22-54M-32-12H32" fill="none" stroke="#f6ce84" stroke-width="3"/></g>'
const label=(x,y,a,zh,en)=>'<text transform="translate('+x+' '+y+') rotate('+a+')" text-anchor="middle" font-size="'+(foreign?19:23)+'" letter-spacing="2" fill="#344c3a" font-weight="bold" style="paint-order:stroke;stroke:#faf9f5;stroke-width:6">'+(foreign?en:zh)+'</text>'
const bridge=d=>'<path d="'+d+'" stroke="#863826" stroke-width="17"/><path d="'+d+'" stroke="#f6b476" stroke-width="9"/><path d="'+d+'" stroke="#ae5630" stroke-width="9" stroke-dasharray="1 5"/>'
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" role="img" aria-label="${txt(8,'臺中公園實際方位導覽，北向上')}">
<defs><pattern id="wave" width="38" height="19" patternUnits="userSpaceOnUse"><path d="M1 8q8 5 17 0m7 7q8 4 12 0" fill="none" stroke="#e0ffff" stroke-width="2" opacity=".55"/></pattern>
<filter id="paper"><feTurbulence baseFrequency=".45" numOctaves="3" stitchTiles="stitch"/></filter>
<path id="land" d="${geo.boundary}Z"/></defs>
<g transform="translate(75 64)">
<path d="${geo.roads}" fill="none" stroke="#e5ded0" stroke-width="27" stroke-linejoin="round"/><path d="${geo.roads}" fill="none" stroke="white" stroke-width="2" stroke-dasharray="10 7"/>
<path d="${geo.parking}" fill="#e0e4c4" stroke="#718477" stroke-width="2" stroke-dasharray="6 6"/>
<g transform="translate(152 263) rotate(-42)"><rect x="-102" y="-47" width="204" height="94" rx="47" fill="#d29b78"/><rect x="-91" y="-36" width="182" height="72" rx="36" fill="#a8c57d" stroke="white" stroke-width="2"/></g>
<use href="#land" y="10" fill="#9c9972"/><use href="#land" fill="#c1d98e" stroke="#a5c479" stroke-width="4"/>
<path d="${geo.water}" stroke="#f6e3ac" stroke-width="9" fill="#60b2af"/><path d="${geo.water}" fill="url(#wave)"/>
<path d="${geo.island}" fill="#c4d98e" stroke="#96b572" stroke-width="3"/>
<path d="${geo.paths}" stroke="#fff6d7" stroke-width="11" fill="none" stroke-linejoin="round"/>
<path d="${geo.court}" fill="#d69769" stroke="#fff9e9" stroke-width="4"/>
<g transform="translate(707 438) rotate(9)" stroke="#fff" fill="none" stroke-width="2"><rect x="-28" y="10" width="56" height="140"/><path d="M-36 80H36M0 40V120M-28 40H28M-28 120H28"/></g>
<path d="${geo.buildings}" fill="#bd8964" stroke="#fff5db" stroke-width="3"/>
${geo.trees.map(t=>tree(...t)).join('')}
<g transform="translate(159 447)"><path d="M-30 12L-12-23 6 12M-12-23H16L33 12" stroke="#904734" fill="none" stroke-width="6"/><path fill="#e8ae38" d="M5-15H25L50 13H31Z"/></g>
${geo.bridges.map(bridge).join('')}
<g transform="translate(454 593) scale(.65) translate(-468 -345)">${pavilion(435)}${pavilion(500)}<path d="M392 347H541" stroke="#805533" stroke-width="8"/></g>
<g transform="translate(394 629) rotate(28)"><path d="M-24 0Q0-17 24 0Q0 22-24 0" fill="#b25734"/><path d="M-23 0Q0-11 23 0Q0 11-23 0" fill="#ffdb7d"/><path d="M-6-14L9 15" stroke="#734d34" stroke-width="3"/></g>
<g transform="translate(498 306)"><path fill="#b66c43" d="M-40 0V-31H40V0H15V-12a15 15 0 0 0-30 0Z"/><path fill="#475e4f" d="M-50-31L-29-44H29L50-31Z"/></g>
<use href="#land" filter="url(#paper)" opacity=".1" style="mix-blend-mode:multiply"/>
${label(556,8,-3,'精武路','Jingwu Rd')}${label(199,660,43,'公園路','Gongyuan Rd')}${label(859,343,-76,'雙十路一段','Shuangshi Rd')}${label(669,773,-41,'自由路二段','Ziyou Rd')}${label(0,194,-68,'三民路','Sanmin Rd')}${label(96,723,-47,'平等街','Pingdeng St')}
<text x="529" y="677" text-anchor="middle" fill="#164f52" font-size="21" font-weight="bold">${foreign?'Riyue Lake':'日 月 湖'}</text>
<g transform="translate(52 816)" fill="#235941"><path d="M-12 28L0-21 12 28 0 16Z"/><text x="-9" y="-28" font-size="25">N</text><path d="M-12 59v10h92V59" fill="none" stroke="#235941" stroke-width="3"/><text x="95" y="75" font-size="22">50 m</text></g>
</g></svg>`
}
document.querySelector('#diagram svg').outerHTML=drawPark()

const markerSVG=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+['','<path d="M2 10Q9 8 12 2Q15 8 22 10ZM6 10V20M18 10V20M12 10V20M3 20H21"/>','<path d="M12 3H21V21H12M2 12H16M10 6L16 12L10 18"/>','<circle cx="6" cy="4" r="1.5"/><circle cx="18" cy="4" r="1.5"/><path d="M3 14V8H9V14M5 12V21M7 12V21M15 8H20L22 16H14ZM17 16V21M19 16V21"/>','<path d="M8 20V4H14a5 5 0 0 1 0 10H8" stroke-width="3"/>','<path d="M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6Z"/><path fill="currentColor" stroke="none" d="M12 6L14 10L18 10L15 13L16 17L12 15L8 17L9 13L6 10L10 10Z"/>','<path d="M3 12L12 9L21 12L18 18H6ZM7 10V6H17V10M12 6V3M2 21Q5 19 8 21T14 21T21 21"/>','<path d="M3 21V5H10V21M3 10H10M3 15H10M10 5C16 5 13 19 22 19V21C11 21 14 9 10 9"/>','<path d="M12 21L3 12C-2 4 7 0 12 6C17 0 26 4 21 12Z M13 7L10 12H14L11 17"/>','<circle cx="10" cy="4" r="2"/><path d="M10 6L11 14H17L20 20H22M11 10H16M7 10A6 6 0 1 0 15 17"/>','<path d="M2 7H8L10 4H14L16 7H22V20H2Z"/><circle cx="12" cy="13" r="4"/>','<path d="M5 18Q0 6 21 3Q21 23 5 18L2 22M5 18L15 10"/>'][k]+'</svg>'


