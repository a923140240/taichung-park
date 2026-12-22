const $=id=>document.getElementById(id)
const photos=[[3,'LAKE PAVILION','日月湖・湖心亭'],[7,'LAKESIDE WALK','湖畔・紅橋'],[0,'NIGHTFALL','入夜・亭影']]
if(foreign){photos[0][2]=L[18];photos[1][2]=L[45];photos[2][2]=L[47]}
let index=0,timer
function step(d){
 index=(index+d+3)%3
 const [file,en,cn]=photos[index]
 $('scene').src=file+'.jpg'
 $('scene').alt=$('name').textContent=cn
 $('cap').textContent=en
 $('count').textContent='0'+(index+1)+'　/　03'
}
$('prev').onclick=()=>step(-1)
$('next').onclick=()=>step(1)
$('play').onclick=()=>{
 if(timer){clearInterval(timer);timer=null}else timer=setInterval(()=>step(1),6000)
 $('play').textContent=timer?'Ⅱ':'▶'
 $('play').setAttribute('aria-label',foreign?(timer?"Ⅱ":"▶"):(timer?"暫停輪播":"播放輪播"))
}
function menu(open){$('links').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',String(open))}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'))
$('links').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function tabs(id,labels,render){
 let root=$(id)
 labels.forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label
 b.onclick=()=>{for(let el of root.children)el.setAttribute('aria-pressed',String(el===b));render(i)}
 root.append(b)
 })
 root.firstChild.click()
}
geo.points.push([24.14435,120.68283])
const playName=tr('兒童遊戲區|Playground|子ども広場|어린이 놀이터|สนามเด็กเล่น|Sân chơi trẻ em')
const spots=[
 ['湖心亭',1,'位於日月湖島上。東側的中山橋與北側的中正橋連接湖岸。','',L[18],L[19]],
 ['日月湖划船處',6,'日月湖西岸的租船點，從平等街口沿步道往湖邊走。','',L[20],L[21]],
 ['平等街口',2,'平等街與公園路相接處，靠近西岸划船處與公廁。','','Pingdeng · '+L[40],'Gongyuan Rd × Pingdeng St'],
 ['臺中公園派出所',5,'雙十路一段 65 號，預約導覽請在門口集合。','',L[42],L[90]+' · 65 Shuangshi Rd Sec. 1'],
 ['公園自由路口',2,'公園南端，公園路與自由路二段交會處的步道入口。','','Gongyuan / Ziyou','Gongyuan Rd × Ziyou Rd'],
 ['平等街公廁',3,'平等街入口內側，兒童遊戲區旁。','','Pingdeng · '+L[41],'Pingdeng St · '+L[25]],
 ['雙十路側公廁',3,'派出所北側步道旁。思恩堂公廁名錄座標另有差異，請循現場指標。','','Shuangshi · '+L[41],L[42]+' ↑'],
 ['臺灣省城大北門（望月亭）',1,'位於日月湖北側，砲臺山以東。','',L[43],L[58]],
 ['臺中公園地下停車場',4,'精武路側地下停車場出入口之一，靠近光復國小外操場。車道方向及費率請依現場標示。','',L[33],''+L[34]],
 ['精武路側公廁',3,'園區北側，望月亭西北方的步道旁。','','Jingwu · '+L[41],'Jingwu Rd'],
 ['精武路入口',2,'北側步道通往砲臺山及望月亭。','','Jingwu · '+L[40],'Jingwu Rd'],
 ['三民路口',2,'公園路與三民路交會處，沿步道可前往兒童遊戲區。','','Sanmin · '+L[40],'Sanmin Rd × Gongyuan Rd'],
 ['雙十路側入口',2,'派出所旁的東側步道，通往日月湖北端。','','Shuangshi · '+L[40],L[42]],
 ['自由路側入口',2,'沿步道向西北走，經中山橋前往湖心亭。','','Ziyou · '+L[40],L[44]+' → '+L[18]],
 ['砲臺山（大墩）',1,'位於園區西北側、望月亭以西。','','Paotai Hill',L[58]]
,[playName,7,'公園西側，靠近平等街公廁。可玩溜滑梯、鞦韆和攀爬架，請依現場年齡標示使用。','',playName,tr('遊戲區|Slides and swings near Pingdeng toilets.|平等街トイレ近くの滑り台とブランコ。|핑덩 화장실 근처 미끄럼틀과 그네|สไลเดอร์และชิงช้าใกล้ห้องน้ำผิงเติ่ง|Cầu trượt và xích đu gần nhà vệ sinh Pingdeng.')]]
const barrier=tr('無障礙廁所|Accessible WC|バリアフリートイレ|장애인 화장실|ห้องน้ำผู้พิการ|WC tiếp cận')
const aid=tr('音樂台旁|By the bandstand|音楽台のそば|음악당 옆|ข้างเวทีดนตรี|Cạnh sân khấu')
geo.points.push([24.144725436282,120.68488289591])
spots.push(['AED · '+aid,8,'衛福部登錄位置，設備狀態請依現場為準。 <a href="https://dep.mohw.gov.tw/DOMA/fp-2710-41728-106.html">衛福部資料 ↗</a>','','AED · '+aid,'MOHW #89127 · '+aid])
const mapBox=document.querySelector('#diagram')
const markerXY=([lat,lon])=>[(75+(lon-120.682)*205000)/10,(64+(24.14625-lat)*224500)/10]
const selectPoint=(i)=>{
 const [x,y]=markerXY(geo.points[i])
 const pane=mapBox.parentElement
 if(pane.scrollWidth>pane.clientWidth)pane.scrollTo(x*mapBox.clientWidth/100-pane.clientWidth/2,y*mapBox.clientHeight/100-pane.clientHeight/2)
}
const frame=mapBox.closest('.mapFrame'),bubble=document.createElement('div')
bubble.id='mapBubble';bubble.hidden=true;frame.append(bubble)
bubble.setAttribute('role','dialog')
let anchorPin
function dismissMap(){
 if(anchorPin){anchorPin.classList.remove('active');anchorPin.setAttribute('aria-expanded','false')}
 anchorPin=null;bubble.hidden=true
}
function placeBubble(){
 if(!anchorPin)return
 const a=anchorPin.getBoundingClientRect(),r=frame.getBoundingClientRect(),w=bubble.offsetWidth,h=bubble.offsetHeight
 const x=a.left+a.width/2-r.left,y=a.top-r.top
 const fit=(n,m)=>Math.max(5,Math.min(n,m-5))
 bubble.style.left=fit(x-w/2,r.width-w)+'px'
 bubble.style.top=fit(y>h+14?y-h-12:y+a.height+12,r.height-h)+'px'
}
function showMapInfo(pin,label,html){
 const same=pin===anchorPin
 dismissMap()
 if(same)return
 anchorPin=pin;pin.classList.add('active');pin.setAttribute('aria-expanded','true')
 bubble.innerHTML='<button type="button" aria-label="'+tr('關閉|Close|閉じる|닫기|ปิด|Đóng')+'">×</button><strong></strong>'+html
 bubble.querySelector('strong').textContent=label;bubble.setAttribute('aria-label',label)
 bubble.firstChild.onclick=()=>{dismissMap();pin.focus({preventScroll:true})}
 bubble.hidden=false;bubble.scrollTop=0;placeBubble()
}
new ResizeObserver(placeBubble).observe(bubble)
document.addEventListener('click',e=>{if(!bubble.contains(e.target)&&!e.target.closest('#pins button,.shotLayer,.waypoint,.naturePanel,.cameraChoices'))dismissMap()},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&anchorPin)bubble.firstChild.click()})
mapBox.parentElement.addEventListener('scroll',dismissMap)

frame.after($('guideWalk'))
tabs('filters',foreign?[38,39,40,41,33,42,20].map(i=>L[i]).concat(playName,'AED',barrier):['全部','景點','入口','公共廁所','停車場','派出所','划船處',playName,'AED',barrier],type=>{
 $('pins').innerHTML=$('places').innerHTML=''
 spots.forEach(([label,k,info,_,local,desc],i)=>{
 if(type===9?i!==5:type&&type!==k)return;
 if(i===5){if(type!==3)k=9;label+=' · '+barrier;local+=' · '+barrier;info+=' <a href="https://toiletmeow.com.tw/venue/v6465dd846c1a/">無障礙設施紀錄 ↗</a>'}
 let [x,y]=markerXY(geo.points[i]);if(!i){x=52;y=66.1}if(foreign){label=local;info=desc}
 const p=document.createElement('button'),d=document.createElement('details')
 p.style.left=x+'%';p.style.top=y+'%';if(!i)p.className='pavilionPin';p.innerHTML=markerSVG(k);p.dataset.kind=k;p.dataset.label=label;p.setAttribute('aria-label',label)
 d.innerHTML='<p>'+info+'</p><a href="https://www.google.com/maps/search/?api=1&query='+geo.points[i].join(',')+'">Google Maps ↗</a>'
 p.setAttribute('aria-expanded','false');p.onclick=()=>showMapInfo(p,label,d.innerHTML)
 if(k===4){d.querySelector('a').href='https://www.google.com/maps/dir/?api=1&destination=24.1454685,120.6830087&travelmode=driving';d.querySelector('a').textContent=garage.textContent}
 $('pins').append(p)
 })

})
const walks=[
 [7,'湖畔慢行','30 分鐘','公園自由路口 → 日月湖 → 中山橋折返','適合初訪或親子同行。從岸邊看湖心亭，沿湖走到看得見紅橋的位置。時間有限可在湖畔直接折返。'],
 [3,'百年建築','60 分鐘','派出所 → 大北門 → 砲臺山 → 湖心亭','適合文史愛好者。由臺灣省城大北門探索舊城痕跡，再走向舊稱大墩的砲臺山，最後看為鐵路通車而建的湖心亭。可略過登高路段。'],
 [0,'光影散步','45 分鐘','公園路 → 湖心亭對岸 → 湖畔步道','適合攝影愛好者。日落前先選好岸邊取景點，利用樹枝框住雙尖屋頂。入夜後請留在照明充足的步道，點燈依現場安排。']]
if(foreign)walks.forEach((w,i)=>{w[1]=L[45+i];w[2]=w[2].split(' ')[0];w[3]=['Gongyuan → Riyue Lake → Red Bridge',L[42]+' → '+L[43]+' → Paotai → '+L[18],'Gongyuan → '+L[18]+' → Riyue Lake'][i];w[4]=L[49+i]})
document.querySelectorAll('#filters button').forEach((b,i)=>{if(i)b.insertAdjacentHTML('afterbegin',markerSVG(i))})

const zoomMap=document.getElementById('zoomMap')
zoomMap.onclick=()=>{
 const large=mapBox.classList.toggle('enlarged')
 zoomMap.textContent=large?'− 1×':'+ 2×'
 zoomMap.setAttribute('aria-pressed',large)
 if(large){const pane=mapBox.parentElement;pane.scrollTo(pane.clientWidth/2,pane.clientWidth/2)}
}
const sources=document.createElement('div')
sources.className='sources'
sources.innerHTML='<a href="https://www.openstreetmap.org/relation/10093212">© OpenStreetMap contributors</a><a href="https://www.openstreetmap.org/copyright">ODbL 1.0</a><a href="https://www.construction.taichung.gov.tw/30796/1771422/2918452/">'+txt(8,'市府避難設施配置圖')+' ↗</a><a href="https://green.epb.taichung.gov.tw/page/stronghold/p03.aspx?city=160&num=13&pro_kind=2">'+txt(33,'市府停車場資料')+' ↗</a>'
document.getElementById('guide').append(sources)




const quickItems=[
 ['visit',tr('開放時間|Hours|開園時間|운영 시간|เวลาเปิด|Giờ mở cửa'),'<circle cx="12" cy="12" r="10"/><path d="M12 5V12L17 15"/>'],
 ['guide',txt(8,'園區地圖'),'<path d="M2 6L9 3L16 6L22 3V18L16 21L9 18L2 21ZM9 3V18M16 6V21"/>',0],
 ['boat',txt(20,'划船資訊'),'<path d="M2 13L12 10L22 13L18 18H6ZM7 11V8H17V11M12 8V2L17 4L12 6M2 21Q5 19 8 21T14 21T22 21"/>'],
 ['guide',txt(41,'公共廁所'),'<circle cx="5" cy="5" r="2"/><circle cx="18.5" cy="5" r="2"/><path d="M1.5 17V10H8.5V17M5 14V22M12 2V22M16 10H21L23 17H14ZM18.5 17V22"/>',3],
 ['access',tr('交通停車|Transport|交通・駐車場|교통・주차|การเดินทาง|Đi lại'),'<rect x="5" y="3" width="14" height="16" rx="2"/><path d="M5 7H19M5 12H19M2 8V11M22 8V11M8 19V22M16 19V22M8 15H9M15 15H16"/>'],
 ['news',txt(6,'活動導覽'),'<rect x="2" y="5" width="20" height="16" rx="1"/><path d="M7 3V7M17 3V7M2 10H22M7 14H8M12 14H13M17 14H18M7 17H8M12 17H13M17 17H18"/>']
]
for(const [target,label,path,filter] of quickItems){
 const a=document.createElement('a');a.href='#'+target
 a.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>'+label
 if(filter!=null)a.onclick=()=>$('filters').children[filter].click()
 $('quick').append(a)
}
