(function(){
 'use strict';
 const $=s=>document.getElementById(s), unitParam=new URL(location.href).searchParams.get('unit'), two=n=>String(n).padStart(2,'0');
 const groups=window.HistoryCatalog.groups, data=window.HistoryTravelData;
 const items=groups.flatMap(g=>g.units);
 let available=items.map((a,i)=>({ ...a,n:i+1,key:two(i+1)})).filter(a=>a.href&&a.travel&&Array.isArray(data[a.key])&&data[a.key].length);
 const requested=two(Number(unitParam||1));
 const current=available.find(a=>a.key===requested)||available[0];
 let en=false;try{en=localStorage.hibiLanguage==='en'}catch{}
 const text=(zh,english)=>en?english:zh;
 const tr=a=>a[en?1:0];
 function url(k){return 'history-travel.html?unit='+k}
 function el(tag,cls,copy){const a=document.createElement(tag);if(cls)a.className=cls;if(copy!=null)a.textContent=copy;return a}
 function link(label,href,external=false){let a=el('a','',label);a.href=href;if(external){a.target='_blank';a.rel='noopener noreferrer'}return a}
 function photo(d){
   let f=el('figure'),btn=el('button','photo'),i=el('img');btn.type='button';btn.setAttribute('aria-label',text('放大照片：','Enlarge photo: ')+tr(d.name));i.src=d.img;i.alt=tr(d.caption);i.width=d.width;i.height=d.height;i.loading='eager';btn.append(i,el('span','zoom','+'));btn.onclick=()=>{$('lightbox-title').textContent=tr(d.name);$('lightbox-image').src=d.img;$('lightbox-image').alt=tr(d.caption);$('lightbox-caption').textContent=tr(d.caption)+' · '+d.author+' / '+d.license;$('lightbox').showModal()};f.append(btn,el('p','caption',tr(d.caption)));let credit=el('div','credit');credit.append(document.createTextNode(text('攝影：','Photo: ')+d.author+' · '),link('Wikimedia Commons',d.source,true),document.createTextNode(' · '),link(d.license,d.licenseUrl,true),document.createTextNode(text(' · 調整尺寸',' · Resized')));f.append(credit);return f;
 }
 function render(){
  document.documentElement.lang=en?'en':'zh-Hant';
  document.title=text('一筆日和 · 第 '+current.key+' 單元 · 藝術史與旅行美學','Sketch Days · Unit '+current.key+' · Art History & Travel Aesthetics');
  $('brand').textContent=text('一筆日和','Sketch Days');
  $('nav').replaceChildren(link(text('首頁','Home'),'index.html'),link(text('課程地圖','Course map'),'index.html#map'),link(text('繪畫藝術史','Art history'),current.href),link(text('藝術鑑賞','Art appreciation'),'appreciation.html'));
  $('nav').setAttribute('aria-label',text('網站導覽','Site navigation'));
  $('zh').setAttribute('aria-pressed',String(!en));$('eng').setAttribute('aria-pressed',String(en));
  $('title').textContent=text('藝術史與旅行美學','Art History & Travel Aesthetics');
  $('subtitle').textContent=text('第 '+current.key+' 單元｜'+tr(current.name),'Unit '+current.key+' · '+tr(current.name));
  $('intro').textContent=text('帶著本單元學到的觀察方法，走進遺址、建築與博物館。先看見細節，再讀歷史，最後試著把觀察記錄成速寫或文字。','Take the observation skills from this unit into archaeological sites, buildings and museums. Notice details first, read their history, then record what you see in a sketch or in words.');
  $('back').textContent=text('← 返回第 '+current.key+' 單元七項課題','← Back to Unit '+current.key+' lessons');$('back').href=current.href;
  $('selector-label').textContent=text('切換旅行美學單元','Choose travel unit');
  $('selector').replaceChildren(...available.map(a=>{let o=el('option','',a.key+' · '+tr(a.name));o.value=a.key;o.selected=a.key===current.key;return o}));
  $('selector').onchange=e=>{location.href=url(e.target.value)};
  const list=data[current.key];
  $('destination-list').setAttribute('aria-label',text('景點快速導覽','Destination navigation'));
  $('destination-list').replaceChildren(...list.map(d=>link(tr(d.name),'#place-'+d.key)));
  $('destinations').setAttribute('aria-label',text('旅行美學景點','Travel aesthetics destinations'));
  $('destinations').replaceChildren(...list.map(d=>{
    let a=el('article','dest');a.id='place-'+d.key;
    let t=el('div','details');t.append(el('p','place',tr(d.location)),el('h2','',tr(d.name)),el('h3','',text('歷史與藝術特色','History & artistic features')),el('p','',tr(d.history)));
    let o=el('div','observe');o.append(el('h3','',text('初學者現場觀察指南','On-site observation guide')),el('p','',tr(d.observe)));t.append(o);
    let c=el('div','connect');c.append(el('h3','',text('與本單元課程的連結','Connect to the lesson')),el('p','',tr(d.connect)));t.append(c);
    const links=el('div','links');links.append(link(text('官方網站／館方資料 ↗','Official site / institutional record ↗'),d.official,true),link(text('延伸閱讀 ↗','Further reading ↗'),d.reading,true));t.append(links);a.append(photo(d),t);return a;
  }));
  let idx=available.indexOf(current),f=$('footnav');f.replaceChildren();if(idx>0)f.append(link(text('← 上一單元旅行美學','← Previous travel unit'),url(available[idx-1].key)));f.append(link(text('返回本單元課程','Return to lesson'),current.href));if(idx<available.length-1)f.append(link(text('下一單元旅行美學 →','Next travel unit →'),url(available[idx+1].key)));
  $('note').textContent=text('旅行提醒：照片記錄的是來源所標示的實際場景，部分建築經修復、部分展覽會更換。實際參訪前請以官方網站確認開放、攝影、服裝、預約及安全規範；無法前往時也可利用延伸閱讀進行線上觀察。旅行美學為延伸學習，不影響七項主題的已讀進度。','Travel note: photographs document the scenes identified by their sources. Buildings may have been restored and displays can change. Check official access, photography, dress, booking and safety guidance before visiting; the reading links also support remote study. This supplementary page does not change progress in the seven core topics.');
  $('sources-note').textContent=text('本站引用公開資料，並逐張標註照片作者、來源及授權。','Public sources are credited. Each photograph names its creator, source and license.');
 }
 $('close').onclick=()=>$('lightbox').close();$('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))$('lightbox').close()});
 $('zh').onclick=()=>{en=false;try{localStorage.hibiLanguage='zh'}catch{}render()};
 $('eng').onclick=()=>{en=true;try{localStorage.hibiLanguage='en'}catch{}render()};
 render();
})();
