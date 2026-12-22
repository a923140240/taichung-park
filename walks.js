const localized=(...str)=>str[languages.indexOf(locale)]
const south=localized('日月湖南岸','South shore','湖南岸','남쪽 호숫가','ฝั่งใต้','Bờ nam')
const east=localized('東南湖畔','Southeast shore','南東の湖畔','남동쪽 호숫가','ฝั่งตะวันออกเฉียงใต้','Bờ đông nam')
const stopName=i=>spots[i][foreign?4:0]
walks[0][1]=tr('親子同遊|Family outing|親子で遊ぶ|가족 나들이|เที่ยวกับครอบครัว|Cùng gia đình')
walks[0][4]=tr('從三民路口沿樹蔭走到兒童遊戲區，讓孩子挑選喜歡的遊具。玩累了可到平等街公廁洗手。遊戲區內連線為示意，請依現場動線通行。|From Sanmin, head for the playground and wash up near Pingdeng. Play area paths are schematic.|三民路から遊び場へ。平等街のトイレで手洗い。広場内の線は目安です。|삼민에서 놀이터를 거쳐 핑덩 화장실로 이동하세요. 놀이터 안 경로는 참고용입니다.|เดินจากซานหมินไปสนามเด็กเล่นแล้วล้างมือที่ผิงเติ่ง เส้นทางในสนามเป็นเพียงแนวทาง|Từ Sanmin đến sân chơi rồi rửa tay ở Pingdeng. Đường trong sân chỉ mang tính minh họa.')
walks[2][1]=tr('湖畔慢行|Lakeside stroll|湖畔散歩|호숫가 산책|เดินริมทะเลสาบ|Dạo ven hồ')
walks[2][4]=tr('從平等街口走到划船處，沿日月湖南岸慢行。途中可以停下來找湖心亭的倒影，再到東南岸看湖面光影。|Walk from Pingdeng past the boats along the south shore to the southeast lake view.|平等街からボート乗り場を通り、南岸から南東の湖畔へ。|핑덩에서 보트 선착장을 지나 남동쪽 호숫가까지 걸어 보세요.|เดินจากผิงเติ่งผ่านท่าเรือตามฝั่งใต้ถึงฝั่งตะวันออกเฉียงใต้|Từ Pingdeng qua bến thuyền, men bờ nam đến phía đông nam.')
const lists=[
 [stopName(11),playName,stopName(5)],
 [stopName(3),stopName(7),stopName(14),localized('中正橋','Zhongzheng Bridge','中正橋','중정교','สะพานจงเจิ้ง','Cầu Trung Chính'),stopName(0)],
 [stopName(2),stopName(1),south,east]
]
const captions=[
 ['從公園路與三民路口進園。','先看遊具的適用年齡，再陪孩子一起玩。','洗手休息後可從平等街口離園。'],
 ['從派出所旁的步道出發，沿湖往西北走。','看舊城北門樓，再往西走向砲臺山。','從大墩一帶沿步道下行，回到湖區。','過橋進入湖中小島，沿島上步道前行。','欣賞雙尖亭頂。週一休亭，請依現場管制通行。'],
 ['由平等街與公園路口進園。','在租船處附近找尋湖面倒影，沿岸往南。','從南岸隔水拍攝湖心亭與天際線。','在東南湖岸收尾，天暗後請走照明充足的步道。']
]
const colors=['#b53e23','#49398a','#006455']
const walkMap=$('walkMap'), mainSVG=mapBox.querySelector('svg'),NS='http://www.w3.org/2000/svg'
let activeStop=0,selected=0
function overlay(svg,i,mini){
 const route=trails[i], group=document.createElementNS(NS,'g')
 group.classList.add('trace')
 const line=route.line.map(([x,y])=>[75+x,64+y])
 const pts=line.map(p=>p.join(',')).join(' ')
 const radius=mini?Number(svg.getAttribute('viewBox').split(' ')[2])*.031:23
 group.innerHTML='<polyline points="'+pts+'" fill="none" stroke="#fffdf7" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/><polyline points="'+pts+'" fill="none" stroke="'+colors[i]+'" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><polyline points="'+pts+'" fill="none" stroke="white" stroke-width="3" stroke-dasharray="7 14"/>'
 for(const [j,[x,y]] of route.stops.entries()){
  const pin=document.createElementNS(NS,'g')
  pin.setAttribute('transform','translate('+(x+75-(i===1&&j===4?12:0))+' '+(y+64+(i===1&&j===4?40:0))+')')
  pin.innerHTML='<circle r="'+radius+'" fill="'+colors[i]+'" stroke="white" stroke-width="3"/><text fill="white" font-size="'+radius*1.18+'" font-family="Arial" font-weight="bold" text-anchor="middle" dy=".36em">'+(j+1)+'</text>'
  pin.classList.add('waypoint');pin.onclick=()=>{focusStop(j);if(!mini)showMapInfo(pin,lists[i][j],'<p>'+document.querySelector('#places .stopText').innerHTML+'</p>')}
  group.append(pin)
 }
 if(i===0){const l=group.querySelectorAll('polyline')[1];l.setAttribute('stroke-dasharray','17 8');group.querySelectorAll('polyline')[2].remove()}
 svg.append(group)
}
function focusStop(j){activeStop=j;
 document.querySelectorAll('.trace').forEach(g=>g.querySelectorAll('.waypoint').forEach((p,k)=>p.classList.toggle('chosen',j===k)))
 document.querySelectorAll('.sequence').forEach(list=>list.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',j===k)))
 const [x,y]=trails[selected].stops[j]
 const coord=(24.14625-y/224500).toFixed(6)+','+(120.682+x/205000).toFixed(6)
 document.querySelectorAll('.stopText').forEach(p=>p.innerHTML=(foreign?lists[selected][j]:captions[selected][j])+' <a href="https://www.google.com/maps/search/?api=1&query='+coord+'">Google Maps ↗</a>')
 if(mapBox.classList.contains('enlarged')){
 const pane=mapBox.parentElement;pane.scrollTo((x+75)*mapBox.clientWidth/1000-pane.clientWidth/2,(y+64)*mapBox.clientHeight/1000-pane.clientHeight/2)
 }
}
function itinerary(root,i){
 const list=document.createElement('div');list.className='sequence'
 lists[i].forEach((name,j)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>focusStop(j);list.append(b)})
 const desc=document.createElement('p');desc.className='stopText';desc.setAttribute('aria-live','polite')
 root.append(list,desc)
}
function clearTrace(){dismissMap()
 mainSVG.querySelector('.trace')?.remove()
 $('pins').hidden=false
 $('guideWalk').hidden=true
}
function syncGuide(i){
 clearTrace()
 if(mapBox.classList.contains('enlarged'))$('zoomMap').click()
 $('pins').hidden=true
 $('filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'))
 $('guideWalk').hidden=false
 $('guideWalk').textContent=txt(5,'推薦遊程')+'　／　'+walks[i][1]
 overlay(mainSVG,i,false)
 const panel=$('places');panel.replaceChildren()
 const photo=document.createElement('img');photo.src=walks[i][0]+'.jpg';photo.alt=walks[i][1];panel.append(photo)
 itinerary(panel,i)
 const exit=document.createElement('button');exit.className='exitWalk';exit.textContent='↺ '+txt(38,'顯示全部設施');exit.onclick=()=>$('filters').firstChild.click()
 panel.append(exit);panel.scrollTop=0
 focusStop(0)
}
const info=$('routeinfo')
function displayWalk(i,sync){
 selected=i
 const [img,name,time,,body]=walks[i]
 document.querySelectorAll('#routes button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))
 document.documentElement.style.setProperty('--trail',colors[i])
 const copy=mainSVG.cloneNode(true)
 copy.querySelector('.trace')?.remove()
 copy.querySelectorAll('[id]').forEach(n=>n.id='walk-'+n.id)
 copy.querySelectorAll('[href]').forEach(n=>n.setAttribute('href',n.getAttribute('href').replace('#','#walk-')))
 copy.querySelectorAll('[fill],[filter]').forEach(n=>{for(const key of ['fill','filter'])if(n.hasAttribute(key))n.setAttribute(key,n.getAttribute(key).replace('url(#','url(#walk-'))})
 copy.setAttribute('viewBox',['55 320 325 335','205 204 585 553','147 492 575 439'][i])
 copy.setAttribute('aria-label',name+' · '+lists[i].join(' → '))
 walkMap.replaceChildren(copy);overlay(copy,i,true)
 info.innerHTML='<b>'+txt(48,'建議預留')+' '+time+(foreign?'':'（非實測）')+'</b><h3>'+name+'</h3><p>'+body+'</p>'
 itinerary(info,i)
 const link=document.createElement('a');link.href='#guide';link.textContent=txt(8,'在園區全圖查看路線')+' ↑';link.onclick=()=>{const j=activeStop;syncGuide(i);focusStop(j)};info.append(link)
 if(sync)syncGuide(i)
 focusStop(0)
}
walks.forEach((w,i)=>{const b=document.createElement('button');b.textContent=w[1];b.onclick=()=>displayWalk(i,true);$('routes').append(b)})
$('filters').addEventListener('click',e=>{if(e.target.closest('button'))clearTrace()},true)
displayWalk(0,false)

