/* Sketch Days / Art history catalogue. Keep new units here; inactive units have
   no navigation target until their lessons are ready.
   Use distinct historical plates and original exercises for different topics;
   compare image content and provenance across units before each release.
   Use public collections worldwide only when the particular image is reusable,
   and label the source, creator, date and license.
   Each new published unit must include its own bilingual Art History & Travel Aesthetics
   page via history-travel.html?unit=NN. Add its verified destinations and unique licensed
   images to history-travel-data.js, set travel:true below, and follow history-travel-rules.md. */
(function () {
 const groups = [
 { title:['第一週｜起源與古典文明','Week 1 · Origins & classical civilizations'], units:[
  {name:['最初的痕跡','The Earliest Marks'],href:'history.html',readKey:'hibiRead',travel:true},
  {name:['文明的誕生','The Dawn of Civilization'],href:'history-unit-02.html',readKey:'hibiHistoryRead02',travel:true},
  {name:['理想之美','Classical Beauty'],href:'history-unit-03.html',readKey:'hibiHistoryRead03',travel:true},{name:['帝國的藝術','Art of Empire'],href:'history-unit-04.html',readKey:'hibiHistoryRead04',travel:true},{name:['東方的藝術智慧','Eastern Art Traditions'],href:'history-unit-05.html',readKey:'hibiHistoryRead05',travel:true},{name:['神聖的光','Sacred Light'],href:'history-unit-06.html',readKey:'hibiHistoryRead06',travel:true},{name:['通往天空的建築','Reaching for the Sky'],href:'history-unit-07.html',readKey:'hibiHistoryRead07',travel:true}]},
 {title:['第二週｜文藝復興至十九世紀','Week 2 · Renaissance to the 19th century'],units:[
  {name:['人的重新發現','Renaissance'],href:'history-unit-08.html',readKey:'hibiHistoryRead08',travel:true},{name:['光影與戲劇','Baroque'],href:'history-unit-09.html',readKey:'hibiHistoryRead09',travel:true},{name:['優雅與理性','Rococo & Neoclassicism'],href:'history-unit-10.html',readKey:'hibiHistoryRead10',travel:true},{name:['情感與自然','Romanticism'],href:'history-unit-11.html',readKey:'hibiHistoryRead11',travel:true},{name:['真實的日常','Realism'],href:'history-unit-12.html',readKey:'hibiHistoryRead12',travel:true},{name:['捕捉光的瞬間','Impressionism'],href:'history-unit-13.html',readKey:'hibiHistoryRead13',travel:true},{name:['超越眼睛所見','Post-Impressionism']}]},
 {title:['第三週｜現代與當代藝術','Week 3 · Modern & contemporary art'],units:[
  {name:['色彩與情緒','Fauvism & Expressionism']},{name:['解構世界','Cubism']},{name:['無形的藝術','Abstract Art']},{name:['夢境與反叛','Dada & Surrealism']},{name:['自由與流行','Abstract Expressionism & Pop Art']},{name:['藝術走出畫框','Contemporary Art']},{name:['未來的藝術','Future of Art']}]}
 ];
 function safeRead(key){try{const a=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(a)?new Set(a.filter(i=>Number.isInteger(i)&&i>=0&&i<7)).size:0}catch{return 0}}
 function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
 const two=n=>String(n).padStart(2,'0');
 // The history pages rebuild their header on every language change. Add the
 // cross-course link on each menu render, preserving existing active links.
 function ensureCourseNav(en){
   const nav=document.querySelector('header nav#nav');
   if(!nav)return;
   let link=nav.querySelector('a[href="appreciation.html"]');
   if(!link){link=document.createElement('a');link.setAttribute('href','appreciation.html');nav.appendChild(link)}
   link.textContent=en?'Art appreciation':'藝術鑑賞';
 }
 function mountTravelLink(active,en){
   const tabs=document.getElementById('topics');
   if(!tabs||!groups.flatMap(g=>g.units)[active-1]?.travel)return;
   let link=document.getElementById('history-travel-link');
   if(!link){link=document.createElement('a');link.id='history-travel-link';link.className='history-travel-link';tabs.insertAdjacentElement('afterend',link)}
   link.href='history-travel.html?unit='+two(active);
   link.innerHTML='<span>'+ (en?'Art History &amp; Travel Aesthetics':'藝術史與旅行美學') +'</span><span aria-hidden="true">↗</span>';
 }
 function renderMenu(menu,active,lang){
   const en=lang==='en'||lang===1;
   ensureCourseNav(en);
   const t=x=>x[en?1:0];
   const str=(zh,eng)=>en?eng:zh;
   menu.classList.add('unit-select');
   menu.setAttribute('aria-label',str('藝術史單元選單','Art history unit menu'));
   menu.innerHTML='<summary>'+esc(str('全部單元 · 第 '+two(active)+' 單元','All units · Unit '+two(active)))+'<span aria-hidden="true">⌄</span></summary><div class="unit-list">'+groups.map((group,w)=>'<details '+(Math.floor((active-1)/7)===w?'open':'')+'><summary>'+esc(t(group.title))+'<span aria-hidden="true">⌄</span></summary>'+group.units.map((item,i)=>{
     const n=w*7+i+1, label=two(n)+'　'+t(item.name);
     if(item.href){const count=safeRead(item.readKey);return '<a class="unit-item'+(n===active?' live':'')+'" '+(n===active?'aria-current="page" ':'')+'href="'+item.href+'">'+esc(label)+' <em>'+count+'/7</em></a>'}
     return '<span class="unit-item upcoming">'+esc(label)+'<em>'+str('待推出','Upcoming')+'</em></span>'
   }).join('')+'</details>').join('')+'</div>';
   // Refresh the forward link after the lesson finishes rebuilding its footer.
   // When future units launch, older pages need no HTML rewrite.
   queueMicrotask(()=>{
     mountTravelLink(active,en);
     const next=groups.flatMap(g=>g.units)[active];
     const footer=document.getElementById('unit-next');
     if(!next?.href||!footer)return;
     const placeholder=footer.querySelector('span');
     if(!placeholder)return;
     const link=document.createElement('a');
     link.href=next.href;
     link.textContent=en?'Unit '+two(active+1)+' · '+t(next.name)+' →':'第 '+two(active+1)+' 單元｜'+t(next.name)+' →';
     placeholder.replaceWith(link);
   });
   const current=menu.querySelector('[aria-current=page]');
   if(current)current.addEventListener('click',e=>{e.preventDefault();menu.open=false});
 }
 function mountFirst(head,en){
   if(!head)return;
   const prev=head.querySelector('.history-unit-controls');if(prev)prev.remove();
   const controls=document.createElement('div');controls.className='history-unit-controls';
   controls.innerHTML='<details class="unit-select" id="first-unit-menu"></details><a class="history-next-unit" href="history-unit-02.html">'+(en?'Next unit · The Dawn of Civilization →':'下一單元｜文明的誕生 →')+'</a>';
   head.appendChild(controls);renderMenu(controls.querySelector('details'),1,en?1:0);
 }
 // Scope styling to the catalogue; no changes to the original lesson or its controls.
 const style=document.createElement('style');
 style.textContent=`
header nav#nav{flex-wrap:wrap}@media(max-width:840px){header{flex-wrap:wrap}header nav#nav{gap:12px}}@media(max-width:600px){header nav#nav{gap:10px 15px;font-size:14px;justify-content:center}}
.history-travel-link{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;width:fit-content;max-width:100%;margin:-9px 0 22px;padding:10px 17px;border:1px solid #c9d0bf;border-radius:14px;background:#ecefe6;color:#254f40;font-size:15px;font-weight:700;text-decoration:none;line-height:1.5}.history-travel-link:hover{background:#dfe7d9;color:#254f40}.history-travel-link:focus-visible{outline:2px solid #a4512a;outline-offset:3px}@media(max-width:600px){.history-travel-link{width:100%;margin:-3px 0 17px;padding:10px 13px}}
.history-unit-controls{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:14px 0 4px}.history-next-unit{border:1px solid #cdd0be;border-radius:15px;padding:8px 14px;color:#254f40;font-weight:bold;background:#f5f1e6}.unit-select{position:relative;min-width:220px}.unit-select summary{list-style:none;border:1px solid #cdd0be;border-radius:14px;padding:9px 14px;cursor:pointer;background:#f5f1e6;font-size:14px;display:flex;justify-content:space-between;gap:20px}.unit-select summary::-webkit-details-marker{display:none}.unit-list{position:absolute;left:0;z-index:5;top:calc(100% + 8px);width:360px;max-width:89vw;background:#fcfaf3;border:1px solid #deded1;box-shadow:0 8px 24px #243f351c;border-radius:17px;padding:10px;max-height:65vh;overflow-y:auto}.head-row .unit-list{left:auto;right:0}.unit-list details{border-bottom:1px solid #e5dfcf}.unit-list details:last-child{border-bottom:0}.unit-list details summary{background:none;border:0;font-weight:bold;padding:10px 8px}.unit-item{display:flex;justify-content:space-between;align-items:center;padding:9px 12px;gap:8px;font-size:14px;border-radius:10px;width:100%;text-align:left}.unit-item.live{background:#254f40;color:white;font-weight:bold}.unit-item.upcoming{color:#8a887b;cursor:default}.unit-item em{font-style:normal;font-size:11px;white-space:nowrap}.unit-item:not(.upcoming):hover{color:#a4512a}.unit-item.live:hover{color:#fff}@media(max-width:600px){.history-unit-controls{display:block}.history-next-unit{display:block;margin-top:8px;text-align:center;font-size:14px}.unit-select{min-width:0;width:100%}.unit-list{width:100%;max-width:none}.head-row .unit-list{right:0;left:0}}
 `;
 document.head.appendChild(style);
 document.addEventListener('click',e=>{document.querySelectorAll('.unit-select[open]').forEach(menu=>{if(!menu.contains(e.target))menu.open=false})});
 window.HistoryCatalog={groups,renderMenu,mountFirst,safeRead};
})();

