const mascot=document.createElement('button')
mascot.id='mascot';mascot.ariaLabel=txt(83,'松鼠客服')
mascot.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#1c5040" stroke="#fff6de" stroke-width="3"/><path fill="#c06731" stroke="#73351f" stroke-width="2" d="M55 88C16 98-4 53 18 31Q35 17 40 34Q42 48 28 46Q22 67 52 59"/><path d="M24 37Q6 65 39 78" stroke="#f8b75c" fill="none" stroke-width="5"/><ellipse cx="57" cy="74" rx="23" ry="20" fill="#dc8540"/><path d="M34 42Q29 4 47 21L55 28H66Q91 0 82 43Q98 70 59 72Q20 70 34 42" fill="#e68c45" stroke="#73351f" stroke-width="2"/><path d="M37 37L39 22L48 33M71 33L80 21L79 39" fill="#9b4527"/><ellipse cx="59" cy="59" rx="23" ry="12" fill="#fff0c8"/><g fill="#372316"><circle cx="46" cy="46" r="4"/><circle cx="73" cy="46" r="4"/><ellipse cx="59" cy="54" rx="4" ry="3"/></g><path d="M53 59q6 8 12 0M58 73q-1-7 5-8" fill="none" stroke="#542719" stroke-width="2"/><ellipse cx="59" cy="83" rx="11" ry="12" fill="#ffd578"/><path fill="#884827" d="M45 81Q57 61 73 81Z"/><circle cx="42" cy="81" r="7" fill="#ee9b51"/><circle cx="76" cy="81" r="7" fill="#ee9b51"/></svg>`
const help=document.createElement('aside')
help.id='help';help.hidden=true
help.innerHTML='<div><b>'+txt(83,'松鼠客服')+'</b><button aria-label="'+txt(63,'關閉')+'">×</button></div><p>'+txt(86,'我是松果，園區自動小幫手。請選主題或輸入問題。')+'</p><div id="topics"></div><p id="answer" aria-live="polite"></p><form><input maxlength="150" required><button>'+txt(85,'送出')+'</button></form>'
document.body.append(mascot,help)
const field=help.querySelector('input'),result=help.querySelector('#answer')
field.ariaLabel=field.placeholder=txt(84,'例如：划船多少錢？')
mascot.setAttribute('aria-expanded','false')
function toggleHelp(){help.hidden=!help.hidden;mascot.setAttribute('aria-expanded',String(!help.hidden));if(help.hidden)mascot.focus();else field.focus()}
mascot.onclick=help.querySelector('button').onclick=toggleHelp
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!help.hidden&&!document.querySelector('dialog[open]'))toggleHelp()})
const topics=[
[20,'划船',/船|舟|boat|row|ボート|보트|배값|เรือ|thuyền/i,21,'每艘每小時 300 元，限 3 人。營業時間、兒童搭乘與天候請洽現場碼頭。','visit'],
[33,'停車',/停車|車位|停车|駐車|parking|park my|주차|จอด|đỗ|gửi xe/i,34,'地下停車場登記地址為精武路 342 號。汽車每半小時 15 元、機車每次 20 元，請依現場標示。','access'],
[41,'公廁',/廁|厕|洗手|wc|toilet|restroom|トイレ|화장실|ห้องน้ำ|vệ sinh/i,88,'平等街、精武路和雙十路側有公廁，請查看地圖藍色圖示。','guide'],
[42,'派出所',/警|派出|police|경찰|파출|ตำรวจ|cảnh sát/i,90,'臺中公園派出所','guide'],
[22,'導覽預約',/預約|導覽|ツアー|予約|tour|해설|예약|ทัวร์|จอง|đặt/i,23,'10:00、15:00 各一場，提前 3 天預約，派出所門口集合。','news'],
[18,'湖心亭',/亭|時間|開放|小时|營業|pavilion|hours|open|정자|시간|호심|ศาลา|เวลา|đình|giờ/i,19,'湖心亭週二至週日 07:00–19:00，週一休亭，仍可從岸邊賞景。','visit'],
[7,'交通',/交通|站|公車|bus|train|駅|バス|기차|버스|รถ|xe|tàu/i,32,'5、37 路至臺中公園（自由路），29、41、105 路至公園自由路口。','access'],
[17,'真人協助',/真人|聯絡|客服|contact|human|電話|상담|ติดต่อ|liên hệ/i,87,'需要真人協助請撥市府總機，請服務人員轉接園區管理單位。','']]
function respond(item){
 const [id,zh,,a,body,anchor]=item
 result.textContent=(id===22?txt(10,'每月第二、四個週日')+' · ':'')+txt(a,body)+(id===42?' · '+''+(foreign?'65 Shuangshi Rd Sec. 1':'雙十路一段65號'):'')
 const link=document.createElement('a')
 link.textContent=anchor?txt(id,zh)+' ↗':'04-2228-9111'
 link.href=anchor?'index.html?lang='+locale+'#'+anchor:'tel:0422289111'
 result.append(document.createElement('br'),link)
}
for(const item of topics){let b=document.createElement('button');b.textContent=txt(item[0],item[1]);b.onclick=()=>respond(item);help.querySelector('#topics').append(b)}
help.querySelector('form').onsubmit=e=>{e.preventDefault();let q=field.value.trim();if(!q)return;respond(topics.find(t=>t[2].test(q))||topics.at(-1));field.value=''}



const topLink=document.createElement('button')
topLink.id='goTop';topLink.setAttribute('aria-label',tr('回到頁首|Back to top|ページ上部へ|맨 위로|กลับด้านบน|Lên đầu trang'))
topLink.innerHTML='<svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12L11 3L20 12"/></svg>GO TOP'
topLink.onclick=()=>{document.querySelector('nav .brand').focus({preventScroll:true});window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
document.body.append(topLink)

const shortcuts=document.getElementById('quick')
let scheduled=false
function positionTools(){
 scheduled=false
 const hide=window.scrollY<64
 topLink.classList.toggle('atStart',hide)
 topLink.disabled=hide
 if(shortcuts){
 const box=shortcuts.getBoundingClientRect()
 const offset=box.top<innerHeight&&box.bottom>innerHeight-100 ? Math.max(0,innerHeight-box.top+56) : 0
 for(const button of [topLink,mascot])button.style.setProperty('--lift',-Math.round(offset)+'px')
 }
}
function scheduleTools(){if(!scheduled){scheduled=true;requestAnimationFrame(positionTools)}}
addEventListener('resize',scheduleTools)
addEventListener('scroll',scheduleTools,{passive:true})
addEventListener('pageshow',scheduleTools)
positionTools()
;(()=>{
const foot=document.querySelector('body > footer')||document.body.appendChild(document.createElement('footer'))
const contact=document.createElement('address')
contact.className='parkContact'
contact.innerHTML='<strong>'+tr('臺中公園|Taichung Park|台中公園|타이중 공원|สวนสาธารณะไถจง|Công viên Đài Trung')+'</strong><div><span>'+tr('地址|Address|住所|주소|ที่อยู่|Địa chỉ')+'</span><a href="https://www.google.com/maps/search/?api=1&query=臺中公園+臺中市北區雙十路一段65號">'+(foreign?'No. 65, Sec. 1, Shuangshi Rd., North Dist., Taichung 404, Taiwan':'404 臺中市北區雙十路一段 65 號')+'</a></div><div><span>'+tr('市府總機|City Hall switchboard|市役所代表電話|시청 대표전화|โทรศัพท์กลางเทศบาล|Tổng đài thành phố')+'</span><a href="tel:+886422289111">'+(foreign?'+886 4 2228 9111':'04-2228-9111')+'</a></div>'
foot.prepend(contact)
})()
