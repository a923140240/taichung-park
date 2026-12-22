const get=id=>document.getElementById(id)
get('menu').onclick=()=>get('menu').setAttribute('aria-expanded',get('links').classList.toggle('open'))
nearbyLink.setAttribute('aria-current','page')
document.title=nearbyTitle+' ｜ '+txt(0,'臺中公園')
document.querySelector('.brand span').firstChild.data=txt(0,'臺中公園')
if(foreign){get('menu').textContent=txt(1,'選單')+' ☰';document.querySelectorAll('#links a:not([aria-current]):not(.photoEntry)').forEach((a,i)=>a.lastChild.data=L[i+2])}
document.querySelector('h1').textContent=nearbyTitle
document.querySelector('#cityhead p').textContent=tr('離開公園，往北逛一中街、往西探訪舊城，或穿過車站到東區。選一個方向，接著走。|Head north for snacks, west for the old town or east for railway heritage.|北の一中街、西の旧市街、駅東の産業遺産へ。|북쪽 이중제, 서쪽 구시가지, 역 동쪽을 둘러보세요.|เลือกเดินเที่ยวตลาด เมืองเก่า หรือย่านสถานี|Khám phá phố ăn vặt, phố cổ và khu vực ga.')
get('backPark').href='index.html?lang='+locale+'#walk'
get('backPark').textContent=txt(5,'園內推薦遊程')
const zones=['全部|All|すべて|전체|ทั้งหมด|Tất cả','北區・一中|North|北区|북구|เขตเหนือ|Khu Bắc','中區・舊城|Old town|旧市街|구시가지|เมืองเก่า|Phố cổ','車站・東區|Station & East|駅・東区|역과 동구|สถานีและเขตตะวันออก|Ga và khu Đông'].map(tr)
const townData=[["1","臺中放送局","Taichung Broadcasting Bureau","走到電台街，先從庭院看拱窗和磚牆。這座老廣播電台保留了臺中早期傳播的記憶。","Historic radio station and arched windows","旧放送局のアーチ窓","옛 방송국의 아치 창문","สถานีวิทยุเก่าและหน้าต่างโค้ง","Đài phát thanh cũ với cửa sổ vòm"],["1","一中街商圈","Yizhong Street","沿一中街逛服飾小店，轉進巷子找茶飲和炸物。想一次多試幾樣，可以和同行朋友分著吃。","Street snacks, tea and fashion","食べ歩きと服飾店","길거리 음식과 옷 가게","ของกินเล่น ชา และเสื้อผ้า","Quà vặt, trà và thời trang"],["2","臺中第二市場","Second Market","從三民路走進市場，循著放射狀走道找中央六角樓，再挑一攤蘿蔔糕或滷肉飯當早餐。","Radial market lanes and local breakfast","六角楼と台湾の朝ごはん","육각루와 현지 아침 식사","ตลาดหกเหลี่ยมและอาหารเช้า","Chợ lục giác và món ăn sáng"],["2","柳川水岸景觀步道","Liuchuan Riverside","從臺灣大道附近看柳川兩岸的綠帶與橋景。遇到下雨或河道封閉時，改走上層街道。","Riverside greenery and bridges","水辺の緑と橋の風景","강변 녹지와 다리 풍경","ทางเดินริมน้ำและสะพาน","Lối ven sông và các cây cầu"],["2","東協廣場","ASEAN Square","循綠川西街找到昔日的第一廣場。逛逛東南亞食材店，再找一家小吃店試試家鄉料理。","Southeast Asian groceries and food","東南アジアの食材と料理","동남아 식료품과 음식","อาหารและร้านค้าจากอาเซียน","Ẩm thực và thực phẩm Đông Nam Á"],["2","宮原眼科","Miyahara","抬頭看紅磚立面，再走進昔日眼科診所改造的甜點店。挑一款茶味冰淇淋，沿綠川散步。","Ice cream in a former eye clinic","元眼科の建物でアイスを味わう","옛 안과 건물의 아이스크림","ไอศกรีมในอดีตคลินิกตา","Kem trong phòng khám mắt xưa"],["3","臺中火車站","Taichung Station","在站前廣場找舊站的紅磚鐘樓，再抬頭看看後方的高架新站。兩代車站可以一起入鏡。","Old brick station beside the elevated railway","赤レンガの旧駅と高架駅","붉은 벽돌 옛 역과 고가역","สถานีอิฐแดงเก่าและสถานียกระดับ","Ga gạch đỏ xưa và đường sắt trên cao"],["3","富興工廠1962","Fuxing Factory 1962","沿復興路四段 37 巷走進老化妝品工廠。保留下來的廠房裡有選物、咖啡和不定期展覽。","Design shops in a former cosmetics factory","化粧品工場跡の雑貨店とカフェ","옛 화장품 공장의 디자인 숍","ร้านดีไซน์ในโรงงานเครื่องสำอางเก่า","Cửa hàng thiết kế trong nhà máy mỹ phẩm cũ"],["3","帝國製糖廠臺中營業所","Imperial Sugar Factory","從舊營業所看製糖產業留下的建築，再沿星泉湖走一段，從對岸欣賞水面倒影。","Sugar industry heritage beside Xingquan Lake","星泉湖と製糖業の歴史","싱취안 호수와 제당 산업 유산","อาคารประวัติศาสตร์ริมน้ำซิงเฉวียน","Di sản ngành đường bên hồ Xingquan"],["3","Mitsui Shopping Park LaLaport 台中","LaLaport Taichung","逛完星泉湖，可到商場的南、北館用餐或採買。和朋友集合時，先約好館別與樓層。","Dining and shopping in two buildings","南館と北館で食事や買い物","남관과 북관에서 식사와 쇼핑","ช้อปปิ้งและอาหารในสองอาคาร","Mua sắm và ăn uống ở hai tòa nhà"]]
document.getElementById('sky').remove()
const atlas=document.createElement('div')
atlas.id='atlas'
get('town').before(atlas)
atlas.innerHTML='<div id="mapView"><svg viewBox="0 0 800 780" aria-hidden="true"></svg></div><div id="cityDetail" aria-live="polite"></div>'
const view=get('mapView'),paper=view.querySelector('svg')
const sites=[[541,147],[331,110],[205,407],[118,523],[439,418],[400,536],[543,505],[490,650],[686,388],[670,544],[363,277]]
const roads='M-10 283L830 301M20 363L820 358M40 585L629 127M74 695L680 244M169 791L742 338M278 868L855 432M-20 484L519 35M52 265L437 778M105 184L540 752M230 202L605 709M465 210L780 630M551 202L784 523M239 10L249 277M432 3L439 282M604 60L510 300M50 478L289 774'
const water='M80 165Q209 261 171 380T287 630L431 802M470 45Q339 192 472 327T461 478Q369 517 457 631L583 800'
const rail='M683 76Q563 248 580 410T493 582L228 770'
const line=(d,color,w,attr='')=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" '+attr+'/>'
const tree=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path fill="#327858" d="M-2 0h4v24h-4z"/><path fill="'+(s>1?'#247252':'#98b950')+'" d="M-12 5Q-21-4-11-10Q-9-21 1-18Q12-19 12-9Q22-2 12 5Z"/></g>'
paper.innerHTML='<defs><clipPath id="edge"><ellipse cx="400" cy="390" rx="384" ry="377"/></clipPath><pattern id="cityHatch" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9L9 0" stroke="#d7ceba" opacity=".33"/></pattern></defs><ellipse cx="400" cy="390" rx="397" ry="388" fill="#d0d7b6" stroke="#29493b" stroke-width="2"/><g clip-path="url(#edge)"><rect width="800" height="780" fill="#f5f1e6"/><rect width="800" height="780" fill="url(#cityHatch)"/>'+line(water,'#86c3d2',19)+line(water,'#e8fbfc',2,'stroke-dasharray="10 16"')+line(roads,'#82695f',17)+line(roads,'#d9beba',14)+line(rail,'#245b48',17)+line(rail,'#f4dcaf',9,'stroke-dasharray="2 6"')+'<path d="M264 206L407 177L464 268L339 341L259 288Z" fill="#b8cd90"/><ellipse cx="367" cy="264" rx="68" ry="36" fill="#71b4ce"/><ellipse cx="693" cy="325" rx="42" ry="23" fill="#71b4ce"/>'+[[233,239],[267,252],[423,224],[287,301],[479,172],[242,118],[476,77],[580,309],[621,305],[100,367],[127,375],[285,485],[310,470],[259,557],[226,543],[585,609],[611,604],[358,679],[204,659],[147,600],[309,702],[510,365],[87,436],[510,252],[659,249],[546,598],[341,362],[335,394]].map(([x,y],i)=>tree(x,y,i%3?.85:1.14)).join('')+'<g font-size="17" fill="#3d5147" font-weight="bold" stroke="#faf7ec" stroke-width="5" paint-order="stroke"><text transform="translate(128 292)">公園路</text><text transform="translate(243 536) rotate(-37)">臺灣大道</text><text transform="translate(125 341) rotate(66)" fill="#126079">柳川</text><text transform="translate(440 325) rotate(51)" fill="#126079">綠川</text><text transform="translate(276 683) rotate(-36)">復興路</text></g></g><path fill="#153e32" d="M710 99L720 56L730 99L720 89Z"/><text x="720" y="48" text-anchor="middle" font-size="20">N</text>'
const parkName=txt(0,'臺中公園')
function building(i){
const c=['#bb5140','#db9a28','#b44330','#337462','#226657','#a94c36','#43807c','#ae763c','#8b4431','#2e765c','#a43827'][i]
const roof=['M5 26L22 11H78L95 26Z','M5 27V15H30V4H62V15H95V27Z','M2 28L16 17H31Q50 -3 69 17H84L98 28Z','','M7 25V6H93V25Z','M5 28L13 19H32L50 6L68 19H87L95 28Z','M3 28Q25 -11 50 28Q75 -11 97 28Z','M7 28V4L35 23V4L64 23V4L93 28Z','M1 28L19 9H81L99 28Z','M6 25V8L94 16V25Z','M0 28Q22 22 26 2Q28 22 50 28Q72 22 74 2Q78 22 100 28Z'][i]
return '<svg viewBox="0 0 100 66" aria-hidden="true"><ellipse fill="#17372b24" cx="50" cy="59" rx="48" ry="5"/><g stroke="#273731" stroke-width="1.35" stroke-linejoin="round">'+(i===3?'<path fill="#8acada" stroke="none" d="M0 47H100V60H0Z"/><path fill="#fffaf0" d="M2 40Q50 24 98 40V55Q75 26 51 55Q26 26 2 55Z"/>'+tree(18,24,.73)+tree(80,21,.8):'<path fill="#fff9eb" d="M8 25H92V58H8Z"/><path fill="'+c+'" d="'+roof+'"/>'+line('M6 28H94M5 57H95M6 60H94','#36352b',2)+Array.from({length:5},(_,j)=>'<path fill="'+(j===2?c:'#cce1d8')+'" d="M'+(13+j*16)+' '+(j===2?57:50)+'V37q5-7 10 0V'+(j===2?57:50)+'Z"/>' ).join('')+(i===6?'<circle cx="50" cy="24" r="7" fill="white"/><path d="M50 19V24H54"/>':'')+(i===1?line('M6 32H94','#fbda60',8,'stroke-dasharray="8 5"'):'')+(i===4||i===9?line('M12 19H89','#fff6cf',5,'stroke-dasharray="7 4"'):''))+'</g></svg>'
}
const shortNames=['臺中放送局','一中街','第二市場','柳川','東協廣場','宮原眼科','臺中車站','富興工廠','帝國糖廠','LaLaport','臺中公園']
const pins=sites.map(([x,y],j)=>{
const pin=document.createElement('button')
pin.style.left=x/8+'%';pin.style.top=y/7.8+'%'
pin.innerHTML=building(j)+'<span>'+(foreign?['Radio','Yizhong','Market','Liuchuan','ASEAN','Miyahara','Station','Fuxing','Sugar','LaLaport','Park'][j]:shortNames[j])+'</span>'
pin.setAttribute('aria-label',j===10?parkName:townData[j][foreign?2:1])
pin.onclick=()=>{if(pin.classList.contains('dim'))get('zones').firstChild.click();choose(j,true)}
view.append(pin);return pin
})
function choose(j,scroll){
 pins.forEach((p,i)=>p.setAttribute('aria-pressed',j===i))
 const detail=get('cityDetail')
 detail.replaceChildren()
 if(j===10)detail.innerHTML='<img src="3.jpg" alt=""><h2>'+parkName+'</h2><a href="index.html?lang='+locale+'#guide">'+txt(8,'園區導覽')+'</a>'
 else{const item=get('town').querySelector('[src="spot'+j+'.jpg"]').closest('.townitem').cloneNode(true);detail.append(...item.children)}
 detail.insertAdjacentHTML('beforeend','<small>'+tr('街區示意圖，實際路線請開啟導航。|Illustrated map, not to scale.|略図です。|약도입니다.|แผนที่โดยสังเขป|Sơ đồ minh họa')+'</small>')
 if(scroll&&matchMedia('(max-width:850px)').matches)detail.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
function showZone(i){
 pins.forEach((p,j)=>p.classList.toggle('dim',!!i&&j!==10&&+townData[j][0]!==i))
 choose(i?townData.findIndex(t=>+t[0]===i):10,false)
}
zones.forEach((label,i)=>{
const b=document.createElement('button');b.textContent=label;get('zones').append(b)
b.onclick=()=>{
for(const el of get('zones').children)el.setAttribute('aria-pressed',el===b)
get('town').innerHTML=townData.map(([z,cn,en,...desc],j)=>i&&+z!==i?'':'<div class="townitem"><img src="spot'+j+'.jpg" alt="'+(foreign?en:cn)+'" loading="lazy"><div><small>'+zones[z]+'</small><h2>'+(foreign?en:cn)+'</h2><p>'+desc[languages.indexOf(locale)]+'</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent('臺中公園')+'&destination='+encodeURIComponent(cn+' 台中市')+'&travelmode=walking">'+tr('從公園步行前往|Walk from park|公園から徒歩|공원에서 걷기|เดินจากสวน|Đi bộ từ công viên')+'</a></div></div>').join('')
showZone(i)
}})
get('zones').firstChild.click()
const attribution=document.createElement('details')
attribution.innerHTML='<summary>'+txt(37,'照片來源與授權')+'</summary>'+ "<a href=\"https://commons.wikimedia.org/wiki/File:臺中放送局正面.jpg\">臺中放送局正面.jpg</a> · Outlookxp · <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a><br><a href=\"https://commons.wikimedia.org/wiki/File:Yizhong_Street_201905.jpg\">Yizhong Street 201905.jpg</a> · Wpcpey · <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a><br><a href=\"https://commons.wikimedia.org/wiki/File:臺中市公有第二零售市場.jpg\">臺中市公有第二零售市場.jpg</a> · Kerolf666 · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a><br><a href=\"https://commons.wikimedia.org/wiki/File:台中柳川景觀步道-01.jpg\">台中柳川景觀步道-01.jpg</a> · Adsa562 (Tsuna Lu) · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a><br><a href=\"https://commons.wikimedia.org/wiki/File:東協廣場.jpg\">東協廣場.jpg</a> · Fcuk1203 · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a><br><a href=\"https://commons.wikimedia.org/wiki/File:Miyahara_Eye_Hospital_in_March_2026.jpg\">Miyahara Eye Hospital in March 2026.jpg</a> · 姒姓賢寧 · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a><br><a href=\"https://commons.wikimedia.org/wiki/File:臺中車站01.jpg\">臺中車站01.jpg</a> · Fcuk1203 · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a><br><a href=\"https://www.fusionspace1962.com/\">富興工廠1962</a><br><a href=\"https://commons.wikimedia.org/wiki/File:帝國製糖廠臺中營業所暨附屬設施.jpg\">帝國製糖廠臺中營業所暨附屬設施.jpg</a> · Fcuk1203 · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a><br><a href=\"https://commons.wikimedia.org/wiki/File:20250119_173245_Lalaport_North_Building_at_Gate.jpg\">20250119 173245 Lalaport North Building at Gate.jpg</a> · Saimmx · <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a>"
document.querySelector('main').append(attribution)
