;(()=>{
const title=tr('生態導覽|Nature guide|自然観察|생태 안내|คู่มือธรรมชาติ|Sinh thái')
const view=tr('在地圖看觀察區|View area on map|地図で見る|지도 보기|ดูแผนที่|Xem bản đồ')
const note=tr('建議觀察範圍，非固定出沒點或單株定位。請沿步道觀察，不餵食、不追鳥。|Suggested areas only. Stay on paths and never feed wildlife.|観察範囲は目安です。遊歩道から観察し、餌を与えないでください。|추천 구역입니다. 산책로에서 관찰하고 먹이를 주지 마세요.|พื้นที่แนะนำ โปรดอยู่บนทางเดินและไม่ให้อาหารสัตว์|Khu vực gợi ý. Đi trên đường mòn và không cho thú ăn.')
const lake=tr('湖心亭橋畔|Pavilion bridges|湖心亭の橋|호심정 다리|สะพานศาลา|Cầu bên đình'),woods=tr('砲臺山林蔭步道|Wooded paths|木陰の道|숲길|ทางเดินในสวน|Đường rợp bóng')
const data=[
['小白鷺','Egretta garzetta','留意水邊移動的白色身影。細長的黑嘴、黑腿和一雙黃腳，是辨認小白鷺的線索。牠會用腳撥動淺水，等小魚游出來。','White plumage, black bill and yellow feet.',lake,660,615,'Shantanu Kuveskar','by-sa/4.0'],
['夜鷺','Nycticorax nycticorax','橋邊若有一隻縮著脖子、久久不動的鳥，看看牠是不是有黑色頭頂、灰翅和紅眼睛。這是成年夜鷺的特徵，黃昏時更容易看到牠覓食。','Look for a black crown and red eyes at dusk.',lake,524,498,'ramidos','by/4.0'],
['榕樹','Ficus microcarpa','從寬闊的樹冠往下找，枝條上垂著一束束細線，那是氣根。氣根接觸土壤後會逐漸粗壯，像柱子一樣支撐向外伸展的枝幹。','Aerial roots grow down from the branches.',woods,365,299,'H. Zell','by-sa/3.0'],
['大葉巴克豆','Parkia timoriana','又名爪哇合歡。臺中公園在 2003 年迎接百歲生日時，重新種下這種樹。認識它可以從樹幹基部開始，成熟大樹的板根像向外展開的裙襬。','Replanted in 2003. Mature trees form buttress roots.',woods,365,299,'Forest and Kim Starr','by/3.0']]
const translations=[
'小白鷺|Little egret|コサギ|쇠백로|นกยางเปีย|Cò trắng nhỏ',
'夜鷺|Black-crowned night heron|ゴイサギ|해오라기|นกแขวก|Vạc',
'榕樹|Chinese banyan|ガジュマル|대만고무나무|ไทรย้อยใบทู่|Cây sanh',
'大葉巴克豆|Tree bean|パルキア|파르키아|Parkia timoriana|Parkia timoriana'
]
const pages=["https://commons.wikimedia.org/wiki/File:Little_egret_%28Egretta_garzetta%29_Photograph_by_Shantanu_Kuveskar.jpg","https://commons.wikimedia.org/wiki/File:Nycticorax_nycticorax_457953189.jpg","https://commons.wikimedia.org/wiki/File:Ficus_microcarpa_-_La_Gomera_01.jpg","https://commons.wikimedia.org/wiki/File:Starr-091104-0787-Parkia_timoriana-habit-Kahanu_Gardens_NTBG_Kaeleku_Hana-Maui_(24360735193).jpg"]
const names=translations.map(s=>tr(s))
const refs=['www.hokoon.edu.hk/weeklysp/1807_3.html','www.hokoon.edu.hk/weeklysp/1807_3.html','www.taichung.gov.tw/894831/post','www.taichung.gov.tw/919694/post']
const root=$('ecology'),bar=$('filters'),btn=document.createElement('button')
root.innerHTML='<small>03　/　NATURE</small><h2>'+title+'</h2><p>'+note+'</p><div class="natureGrid"></div>'
const grid=root.lastChild
data.forEach(([name,sci,zh,en,area,x,y,credit,lic],i)=>{
const card=document.createElement('article')
card.id='species'+i
card.innerHTML='<img loading="lazy" src="nature'+i+'.jpg" alt="'+names[i]+'"><div>'+area+'</div><h3>'+names[i]+'</h3><i>'+(sci)+'</i><p>'+(foreign?en:zh)+'</p><a href="#guide">'+view+' ↗</a><div class="credit"><a href="https://'+refs[i]+'">'+(foreign?'Record':'園內紀錄')+' ↗</a><br>'+(foreign?'Illustrative photo':'物種示意照')+' © <a href="'+pages[i]+'">'+credit+'</a> · <a href="https://creativecommons.org/licenses/'+lic+'/">CC '+lic.toUpperCase().replace('/',' ')+'</a></div>'
card.querySelector('a').onclick=()=>show(i)
grid.append(card)
})
bar.lastElementChild.insertAdjacentHTML('afterbegin',markerSVG(10))
btn.innerHTML=markerSVG(11)+title
btn.setAttribute('aria-pressed','false')
btn.onclick=()=>show(0)
bar.append(btn)
const lift=document.createElement('span')
lift.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 8H22V22H2ZM6 8V22M18 8V22M12 8V22M5 5L8 2L11 5M13 2L16 5L19 2"/></svg>'+tr('電梯位置待確認|Lift location unverified|エレベーター位置未確認|엘리베이터 위치 미확인|ยังไม่ยืนยันตำแหน่งลิฟต์|Chưa xác nhận vị trí thang máy')
bar.after(lift);lift.className='liftNote'
const colors=['','#ae4831','#286451','#275583','#514881','#1e4058','#097883','#ab4822','#b32636','#54802a','#815734','#38764b']
Array.from(bar.children).forEach((b,i)=>b.style.setProperty('--tone',colors[i]))
function show(i){
clearTrace()
if(mapBox.classList.contains('enlarged'))$('zoomMap').click()
for(const b of bar.children)b.setAttribute('aria-pressed',b===btn?'true':'false')
$('pins').hidden=true
const [,sci,zh,en,area,x,y]=data[i],layer=document.createElementNS(NS,'g')
layer.classList.add('trace')
layer.innerHTML='<g transform="translate('+x+' '+y+')"><circle r="79" stroke="white" stroke-width="9" fill="#32654a30"/><circle r="79" stroke="#26583c" stroke-width="6" stroke-dasharray="13 7" fill="none"/><circle r="32" fill="#21533d" stroke="white" stroke-width="4"/><text fill="white" font-size="34" text-anchor="middle" y="11">0'+(i+1)+'</text></g>'
mainSVG.append(layer)
const zone=layer.firstElementChild
zone.style.cursor='pointer';zone.style.pointerEvents='auto'
zone.onclick=()=>showMapInfo(zone,names[i],'<p>'+area+'</p><a href="#species'+i+'">'+title+' ↓</a>')
const panel=$('places')
panel.innerHTML='<div class="naturePanel"><strong>'+title+' · '+area+'</strong><div></div><img src="nature'+i+'.jpg" alt="'+names[i]+'"><a href="#species'+i+'">'+title+' ↓</a></div>'
names.forEach((n,j)=>{const b=document.createElement('button');b.textContent='0'+(j+1)+' '+n;b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>show(j);panel.querySelector('.naturePanel div').append(b)})
panel.scrollTop=0
}
})();