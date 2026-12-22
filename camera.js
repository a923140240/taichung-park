const shotLabels=['日月湖與湖心亭','中山橋','望月亭','吳鸞旂公館更樓']
const cameraSites=[
 [374,537,454,582,29,88,51,43,'在湖邊找圓形花紋鋪面，站在木欄杆內側，面向雙尖亭頂。','沿岸調整位置，避開欄杆，畫面下半部留給水面。'],
 [611,599,566,578,9,73,65,52,'找到紅橋入口的告示牌，站在橋外的鋪面，轉向兩排紅欄杆之間。','等行人通過，再讓兩側欄杆對稱地延伸到畫面中央。'],
 [502,255,497,287,58,77,47,50,'沿草地間的鋪面走向望月亭，在通往亭子的支路上對齊屋脊。','沿步道靠近石階再拍，保留兩側翹起的屋簷。'],
 [588,234,575,231,49,94,49,53,'找到紅磚門樓前的石階，站在下方平地，讓門洞正對鏡頭。','稍微退後或使用廣角，讓屋頂和兩側樹木一起入鏡。']
]
const simNote=tr('模擬站位・尚未場勘，請以現場步道為準。|Estimated viewpoint. Follow paths on site.|撮影位置は目安です。現地の通路をご利用ください。|예상 촬영 위치입니다. 현장 보행로를 이용하세요.|ตำแหน่งโดยประมาณ โปรดใช้ทางเดินจริง|Vị trí ước tính. Vui lòng đi theo lối tại chỗ.')
const standLabel=tr('站這裡|Stand here|ここに立つ|여기에 서기|ยืนตรงนี้|Đứng đây')
const shotFile=i=>i===3?'photo/images/gatehouse.jpg':'photo/images/view'+i+'.jpg'
function viewPhoto(i,alt){
 const [,,,,x,y,u,v]=cameraSites[i],dx=u-x,dy=v-y,len=Math.hypot(dx,dy),a=u-dx*4/len,b=v-dy*4/len
 return '<span class="sceneShot"><img alt="'+alt+'" src="'+shotFile(i)+'"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="#14352e" stroke-width="1.6" stroke-dasharray="3 1.5"/><path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="#ffda78" stroke-width=".85" stroke-dasharray="3 1.5"/><path d="M'+u+' '+v+' L'+(a-2.2*dy/len)+' '+(b+2.2*dx/len)+' L'+(a+2.2*dy/len)+' '+(b-2.2*dx/len)+'Z" fill="#ffda78" stroke="#14352e" stroke-width=".4"/></svg><span class="spotDot" style="left:'+x+'%;top:'+y+'%"></span><span class="hereTag" style="left:'+x+'%;top:'+y+'%">'+standLabel+'</span></span>'
}
if(document.getElementById('diagram')){
 const filter=document.createElement('button')
 filter.textContent=photoTitle
 filter.setAttribute('aria-pressed','false')
 $('filters').append(filter)
 const labels=foreign?[L[18],L[44],L[43],tr('更樓|Gatehouse|門楼|문루|ซุ้มประตู|Cổng')]:shotLabels
 const keys=['spot-lake-pavilion','spot-zhongshan-bridge','spot-wangyue-pavilion','spot-gatehouse']
 function showShots(i){
 clearTrace()
 if(mapBox.classList.contains('enlarged'))$('zoomMap').click()
 for(const b of $('filters').children)b.setAttribute('aria-pressed',b===filter)
 $('pins').hidden=true
 $('guideWalk').hidden=false
 $('guideWalk').textContent=photoTitle+'　／　'+simNote
 const layer=document.createElementNS(NS,'g');layer.classList.add('trace','shotLayer')
 const [x,y,u,v]=cameraSites[i],angle=Math.atan2(v-y,u-x)*180/Math.PI
 layer.innerHTML='<g transform="translate('+(75+x)+' '+(64+y)+') rotate('+angle+')"><path d="M18 -9L90 -35V35L18 9Z" fill="#fac453" fill-opacity=".55"/><path d="M28 0H74M61 -10L74 0L61 10" fill="none" stroke="#893c17" stroke-width="6"/></g>'
 const panel=$('places');panel.replaceChildren()
 const buttons=document.createElement('div');buttons.className='cameraChoices'
 labels.forEach((name,j)=>{
 const [cx,cy]=cameraSites[j],b=document.createElement('button')
 b.textContent=name;b.setAttribute('aria-pressed',i===j);b.onclick=()=>showShots(j);buttons.append(b)
 const g=document.createElementNS(NS,'g')
 g.setAttribute('transform','translate('+(75+cx)+' '+(64+cy)+')')
 g.setAttribute('aria-label',name);g.style.cursor='pointer'
 g.innerHTML='<circle r="'+(i===j?32:26)+'" stroke="white" stroke-width="4" fill="'+(i===j?'#ab4029':'#184936')+'"/><path d="M-15 -8H-7L-4 -13H4L7 -8H15V12H-15Z" fill="none" stroke="white" stroke-width="3"/><circle r="6" cy="2" stroke="white" fill="none" stroke-width="3"/>'
 g.onclick=()=>{showShots(j);showMapInfo(mainSVG.querySelectorAll('.shotLayer > g')[j+1],name,'<p>'+(foreign?name:cameraSites[j][8])+'</p>'+panel.lastElementChild.outerHTML)};layer.append(g)
 })
 mainSVG.append(layer);panel.append(buttons)
 panel.insertAdjacentHTML('beforeend',viewPhoto(i,labels[i])+'<p>'+(foreign?labels[i]:cameraSites[i][8])+'</p><a href="#'+keys[i]+'">'+tr('看拍攝成品與技巧|Photo guide|撮影ガイド|촬영 안내|คู่มือถ่ายภาพ|Hướng dẫn chụp')+'</a>')
 panel.scrollTop=0
 }
 window.openPhotoGuide=showShots;filter.onclick=()=>showShots(0)
 const entry=new URLSearchParams(location.search).get('camera')
 if(entry!==null&&/^[0-3]$/.test(entry)&&location.hash==='#guide')showShots(+entry)
}