const el=id=>document.getElementById(id)
const entries=[
[1900,'公園原本在車站？','市區改正計畫原將公園安排在今日臺中車站一帶。隨著鐵路用地調整，公園轉往現址。從後來的街圖，可以追尋公園與車站在市街中的關係。','1916','參考圖　1916 年臺中街實測圖，臺中廳印行'],
[1903,'公園開放的第一天','10 月 28 日，臺中公園落成啟用。天然水塘經過整理成為池景，當時湖上還沒有今天最醒目的雙尖亭頂。','1916','開園十三年後的市街樣貌　1916 年臺中街實測圖'],
[1908,'火車通了，湖上多了一座亭','為迎接縱貫鐵路全線通車典禮，臺中在池中建了一座供貴賓休憩的亭子。明信片上兩道尖頂和臨水的窗戶，記錄了早期的樣貌。','past','國立臺灣歷史博物館藏　推測 1908–1945 年間'],
[1945,'湖、橋與公園的新名字','公園改稱中山公園，第一橋與第二橋分別改名中山橋、中正橋。戰後，池子有了「日月湖」的名字，池上的亭也被叫作「湖心亭」。','card','改名前的園景　臺中市役所明信片，推測 1911–1945 年間'],
[1999,'通車記憶成為市定古蹟','湖心亭見證鐵路通車，也是臺中市民共同的城市地標。市府指定它為市定古蹟，為後續保存與修繕建立依據。','3','後期影像　臺中市政府，2023 年'],
[2000,'重新叫做臺中公園','4 月，公園恢復「臺中公園」之名。今天查詢古蹟資料，依然會讀到「中山公園湖心亭」，兩個名字記錄了同一座公園的不同時期。','3','後期影像　臺中市政府，2023 年'],
[2022,'細看百年木構的修繕','文資處啟動湖心亭與中山橋修繕。從屋頂天溝到橋上木構件，定期維護讓往後的遊客仍能從湖畔看見雙亭的輪廓。','3','湖心亭近景　臺中市政府，2023 年']]
if(foreign)entries.forEach((r,i)=>{const j=[68,70,57,72,74,76,78][i];r[1]=L[j];r[2]=L[i===2?59:j+1];r[4]=['1916 · '+L[82],'1916 · '+L[82],'NMTH · 1908–1945','NMTH · 1911–1945',...Array(3).fill(L[89]+' · 2023')][i]})
let current=2
function show(i){
 current=i
 const [year,title,story,image,legend]=entries[i]
 el('year').textContent=year;el('topic').textContent=title;el('tale').textContent=story
 el('photo').src=image+'.jpg';el('photo').alt=el('legend').textContent=legend
 Array.from(el('timeline').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 el('more').textContent=i===entries.length-1?txt(68,'回到第一年')+' ↺':txt(55,'下一個年代')+' →'
}
entries.forEach(([year],i)=>{const b=document.createElement('button');b.textContent=year;b.onclick=()=>show(i);el('timeline').append(b)})
show(current);el('more').onclick=()=>show((current+1)%entries.length)
document.querySelector('input').oninput=e=>e.target.parentNode.style.setProperty('--pos',e.target.value+'%')
const museum='https://collections.nmth.gov.tw/CollectionContent.aspx?a=132&rno='
const gallery=[['past','老照片｜湖心亭近景','1908–1945 年間','國立臺灣歷史博物館藏《臺中公園》明信片影像，2001.008.0865，公眾領域。',museum+'2001.008.0865'],['card','明信片｜池上行舟','1911–1945 年間','國立臺灣歷史博物館藏《臺中市役所發行臺中公園》，2002.007.0168，公眾領域。',museum+'2002.007.0168'],['1916','地圖｜臺中街實測圖','1916 年','臺中廳印行，Wikimedia Commons，公眾領域。','https://commons.wikimedia.org/wiki/File:Map_of_Taichu_City_1916.jpg']]
if(foreign)gallery.forEach((r,i)=>{r[1]=L[80+i];r[2]=r[2].replace('年間','').replace('年','');r[3]=['NMTH · 2001.008.0865','NMTH · 2002.007.0168','Wikimedia Commons · 1916'][i]+' · Public Domain'})
const viewer=document.querySelector('dialog')
gallery.forEach(([file,name,date,source,url])=>{
 const btn=document.createElement('button')
 btn.innerHTML='<img alt="" src="'+file+'.jpg"><small>'+date+'</small>'+name+'　↗'
 btn.onclick=()=>{
 let back=false
 const paint=()=>{el('large').src=back?'back.jpg':file+'.jpg';el('large').alt=name+(back?'背面':'');el('flip').textContent=back?txt(66,'翻到正面'):txt(64,'翻到背面')}
 el('flip').hidden=file!=='card';el('flip').onclick=()=>{back=!back;paint()}
 el('credit').innerHTML=source+' <a href="'+url+'">'+txt(35,"館藏來源")+' ↗</a>';paint()
 viewer.classList.remove('big');el('zoom').textContent=txt(65,'放大原圖');viewer.showModal()
 }
 el('gallery').append(btn)
})
el('close').onclick=()=>viewer.close()
el('zoom').onclick=()=>el('zoom').textContent=viewer.classList.toggle('big')?txt(67,'縮小'):txt(65,'放大原圖')

const enlarge=document.createElement('button')
enlarge.className='fullPhoto'
el('photo').before(enlarge);enlarge.append(el('photo'));enlarge.title=txt(65,'放大原圖')
enlarge.onclick=()=>{
const [,title,,file,legend]=entries[current]
if(file!=='3'){el('gallery').children[['past','card','1916'].indexOf(file)].click();return}
viewer.classList.remove('big');el('zoom').textContent=txt(65,'放大原圖');el('large').src='3.jpg';el('large').alt=title;el('flip').hidden=true;el('credit').textContent=legend;viewer.showModal()
}
