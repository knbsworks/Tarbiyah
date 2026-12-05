/* Tarbiyah Listen & Reflect · v2.48
   Navigation is intentionally modeled on the Settings runtime.
   Persistent bottom player is never queried or modified here. */
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const q=(s,r=document)=>r.querySelector(s);
  const qa=(s,r=document)=>[...r.querySelectorAll(s)];
  const root=$('lrWorkspace');
  if(!root)return;
  const motion=270;
  const reduce=()=>!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const desktop=()=>!!(window.matchMedia&&window.matchMedia('(min-width:800px)').matches);
  let detailOpen='library', subviewOpen=null, subviewLastFocus=null, deepOpen=false, deepLastFocus=null, timer=0, deepTimer=0;

  function setNavCurrent(key){qa('[data-lr-section]',root).forEach(b=>{const on=b.dataset.lrSection===key;b.classList.toggle('active',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});}
  function setBaseInert(parent,inert){if(!parent)return;[q(':scope > .trb-settings-detail-header',parent),q(':scope > .trb-settings-detail-scroll',parent)].forEach(el=>{if(el)el.inert=!!inert;});}
  function resetDeep(){clearTimeout(deepTimer);const view=$('lrReciterChooser'), parent=$('lrLibrarySubview');if(view){view.hidden=true;view.inert=true;view.classList.remove('is-leaving');view.setAttribute('aria-hidden','true');}parent?.classList.remove('is-deep-open');deepOpen=false;deepLastFocus=null;}
  function resetSubviews(){resetDeep();qa('[data-lr-subview]',root).forEach(v=>{v.hidden=true;v.inert=true;v.classList.remove('is-leaving');v.setAttribute('aria-hidden','true');const p=v.closest('[data-lr-detail]');p?.classList.remove('is-subview-open');setBaseInert(p,false);});subviewOpen=null;subviewLastFocus=null;}

  function openDetail(key,opts={}){
    resetSubviews();clearTimeout(timer);const next=q(`[data-lr-detail="${key}"]`,root);if(!next)return;
    qa('[data-lr-detail]',root).forEach(v=>{const on=v===next;v.hidden=!on;v.setAttribute('aria-hidden',on?'false':'true');});
    detailOpen=key;setNavCurrent(key);root.classList.add('is-detail-open');
    const nav=$('lrHomeView'),content=$('lrSettingsContent');if(nav){nav.inert=!desktop();nav.setAttribute('aria-hidden',desktop()?'false':'true');}if(content){content.inert=false;content.setAttribute('aria-hidden','false');}
    q('.trb-settings-detail-scroll',next)?.scrollTo({top:0});
    if(opts.focus!==false&&!desktop())setTimeout(()=>q('[data-lr-back]',next)?.focus({preventScroll:true}),reduce()?20:motion+20);
  }
  function closeDetail(){if(!detailOpen)return;if(desktop()){openDetail('library',{focus:false});q('[data-lr-section="library"]',root)?.focus({preventScroll:true});return;}const prev=detailOpen;resetSubviews();detailOpen=null;root.classList.remove('is-detail-open');setNavCurrent(null);const nav=$('lrHomeView'),content=$('lrSettingsContent');if(nav){nav.inert=false;nav.setAttribute('aria-hidden','false');}if(content){content.inert=true;content.setAttribute('aria-hidden','true');}setTimeout(()=>{qa('[data-lr-detail]',root).forEach(v=>{v.hidden=true;v.setAttribute('aria-hidden','true');});q(`[data-lr-section="${prev}"]`,root)?.focus({preventScroll:true});},reduce()?0:motion+20);}

  function openSubview(key,trigger){
    const next=q(`[data-lr-subview="${key}"]`,root);if(!next)return;const parent=next.closest('[data-lr-detail]');if(!parent)return;
    resetDeep();qa('[data-lr-subview]',parent).forEach(v=>{v.hidden=true;v.inert=true;v.setAttribute('aria-hidden','true');v.classList.remove('is-leaving');});
    subviewLastFocus=trigger||document.activeElement;next.hidden=false;next.inert=false;next.setAttribute('aria-hidden','false');setBaseInert(parent,true);subviewOpen=key;void next.offsetWidth;requestAnimationFrame(()=>parent.classList.add('is-subview-open'));setTimeout(()=>q('[data-lr-subview-back]',next)?.focus({preventScroll:true}),reduce()?20:motion+20);
  }
  function closeSubview(restore=true){if(!subviewOpen)return;const closingKey=subviewOpen;if(closingKey==='library-browser'&&$('lrSearchInput')?.value&&typeof window.lrClearSearch==='function')window.lrClearSearch();const view=q(`[data-lr-subview="${subviewOpen}"]`,root),parent=view?.closest('[data-lr-detail]'),target=subviewLastFocus;subviewOpen=null;subviewLastFocus=null;if(!view||!parent){resetSubviews();return;}view.inert=true;view.setAttribute('aria-hidden','true');view.classList.add('is-leaving');parent.classList.remove('is-subview-open');setBaseInert(parent,false);const finish=()=>{view.hidden=true;view.classList.remove('is-leaving');if(restore&&target&&document.contains(target))target.focus({preventScroll:true});};if(reduce())finish();else setTimeout(finish,motion+20);}

  function categoryLabel(cat){return {quran:'Qurʾān',dua:'Duʿāʾ',lecture:'Reminders',all:'All'}[cat]||'Library';}
  function categoryPlaceholder(cat){return {quran:'Search Surahs…',dua:'Search Duʿāʾ…',lecture:'Search reminders…',all:'Search library…'}[cat]||'Search…';}
  function activeCategory(){return q('.lr-cat-btn.active',root)?.dataset.lrCategory||'quran';}
  function syncLibraryChrome(){const cat=activeCategory(),h=$('lrLibraryHeading'),input=$('lrSearchInput'),count=$('lrTrackCount'),range=$('lrSurahRanges'),rows=$('lrGrid')?.querySelectorAll('.lr-track').length||0,search=Boolean(input?.value.trim());if(h)h.textContent=categoryLabel(cat);if(input)input.placeholder=categoryPlaceholder(cat);if(count)count.textContent=search?`${rows} result${rows===1?'':'s'}`:(cat==='quran'?'114 Surahs':`${rows} item${rows===1?'':'s'}`);if(range)range.style.display=(cat==='quran'&&!search)?'flex':'none';const qonly=cat==='quran';if($('lrReciterWrap'))$('lrReciterWrap').hidden=!qonly;if($('quranProgress'))$('quranProgress').hidden=!qonly;}
  function openCategory(btn){const cat=btn.dataset.lrCategory;if(!cat)return;if($('lrSearchInput')?.value)window.lrClearSearch?.();qa('.lr-cat-btn',root).forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-selected',on?'true':'false');});if(typeof window.lrFilter==='function')window.lrFilter(cat,btn);syncLibraryChrome();openSubview('library-browser',btn);setTimeout(()=>{$('lrGrid')?.scrollTo({top:0});syncLibraryChrome();},20);}

  function openDeepReciter(){const view=$('lrReciterChooser'),parent=$('lrLibrarySubview');if(!view||!parent)return;deepLastFocus=document.activeElement;view.hidden=false;view.inert=false;view.setAttribute('aria-hidden','false');deepOpen=true;void view.offsetWidth;requestAnimationFrame(()=>parent.classList.add('is-deep-open'));setTimeout(()=>{$('lrReciterSearch')?.focus({preventScroll:true});q('#lrReciterList .lr-reciter-choice[aria-selected="true"]')?.scrollIntoView({block:'nearest'});},reduce()?20:motion+20);$('lrReciterTrigger')?.setAttribute('aria-expanded','true');}
  function closeDeepReciter(restore=true){if(!deepOpen)return;const view=$('lrReciterChooser'),parent=$('lrLibrarySubview'),target=deepLastFocus;deepOpen=false;deepLastFocus=null;if(!view||!parent)return;view.inert=true;view.setAttribute('aria-hidden','true');view.classList.add('is-leaving');parent.classList.remove('is-deep-open');$('lrReciterTrigger')?.setAttribute('aria-expanded','false');const finish=()=>{view.hidden=true;view.classList.remove('is-leaving');if(restore&&target&&document.contains(target))target.focus({preventScroll:true});};if(reduce())finish();else{clearTimeout(deepTimer);deepTimer=setTimeout(finish,motion+20);}}

  function reciterEntries(){try{return Object.entries(LR_RECITERS||{});}catch(_){return[];}}
  function activeReciterKey(){return $('lrReciterSelect')?.value||'alafasy';}
  function syncReciterSummary(key){const meta=reciterEntries().find(([k])=>k===key)?.[1];if(!meta)return;if($('lrReciterTriggerName'))$('lrReciterTriggerName').textContent=meta.label;if($('lrReciterTriggerStyle'))$('lrReciterTriggerStyle').textContent=meta.style||'Recitation';if($('lrSelectedReciter')&&LR_TRACKS?.[_lrSelectedIdx])$('lrSelectedReciter').textContent=LR_TRACKS[_lrSelectedIdx].reciter;qa('#lrReciterList .lr-reciter-choice').forEach(b=>{const on=b.dataset.reciterKey===key;b.setAttribute('aria-selected',on?'true':'false');if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});}
  function buildReciters(){const list=$('lrReciterList');if(!list)return;list.innerHTML='';reciterEntries().forEach(([key,meta])=>{const b=document.createElement('button');b.type='button';b.className='lr-reciter-choice';b.dataset.reciterKey=key;b.dataset.search=`${meta.label||''} ${meta.style||''} ${meta.beta?'beta':''}`.toLowerCase();b.setAttribute('role','option');b.innerHTML='<span class="lr-reciter-choice-copy"><strong class="lr-reciter-choice-name"></strong><span class="lr-reciter-choice-meta"><span class="lr-reciter-style"></span></span></span><span class="lr-reciter-choice-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6.5 12.5 3.5 3.5 7.5-8"></path></svg></span>';b.querySelector('.lr-reciter-choice-name').textContent=meta.label;b.querySelector('.lr-reciter-style').textContent=meta.style||'Recitation';if(meta.beta){const x=document.createElement('span');x.className='lr-reciter-beta';x.textContent='Beta';b.querySelector('.lr-reciter-choice-meta').appendChild(x);}b.addEventListener('click',async()=>{const select=$('lrReciterSelect');if(select)select.value=key;if(typeof window.lrSetReciter==='function')await window.lrSetReciter(key,b);syncReciterSummary(key);closeDeepReciter(true);});list.appendChild(b);});syncReciterSummary(activeReciterKey());}
  function filterReciters(value){const n=String(value||'').trim().toLowerCase();let shown=0;qa('#lrReciterList .lr-reciter-choice').forEach(b=>{const on=!n||(b.dataset.search||'').includes(n);b.hidden=!on;if(on)shown++;});if($('lrReciterEmpty'))$('lrReciterEmpty').hidden=shown!==0;}

  function wrap(name,after){const old=window[name];if(typeof old!=='function'||old.__lr48)return;const fn=function(){const out=old.apply(this,arguments);after?.apply(this,arguments);return out;};fn.__lr48=true;window[name]=fn;}
  function syncSelection(){const t=typeof LR_TRACKS!=='undefined'?LR_TRACKS[_lrSelectedIdx]:null;if($('lrSelectedReciter'))$('lrSelectedReciter').textContent=t?.reciter||'—';const play=$('lrSelectedPlayBtn');if(play){const label=play.querySelector('strong'),icon=play.querySelector('span');const isCurrent=(typeof _lrCurrentIdx!=='undefined'&&_lrCurrentIdx===_lrSelectedIdx),playing=(typeof _lrPlaying!=='undefined'&&_lrPlaying);if(label)label.textContent=isCurrent&&playing?'Pause':'Play';if(icon)icon.textContent=isCurrent&&playing?'Ⅱ':'▶';}qa('#lrGrid .lr-track').forEach(row=>{const on=row.classList.contains('selected');row.setAttribute('aria-selected',on?'true':'false');});}
  function ensureSelectedVisible(){const g=$('lrGrid'),row=q('#lrGrid .lr-track.selected');if(!g||!row)return;row.scrollIntoView({block:'nearest'});}

  qa('[data-lr-section]',root).forEach(b=>b.addEventListener('click',()=>openDetail(b.dataset.lrSection)));
  qa('[data-lr-back]',root).forEach(b=>b.addEventListener('click',closeDetail));
  qa('.lr-cat-btn',root).forEach(b=>b.addEventListener('click',()=>openCategory(b)));
  qa('[data-lr-open-subview]',root).forEach(b=>b.addEventListener('click',()=>openSubview(b.dataset.lrOpenSubview,b)));
  qa('[data-lr-subview-back]',root).forEach(b=>b.addEventListener('click',()=>closeSubview(true)));
  $('lrReciterTrigger')?.addEventListener('click',openDeepReciter);$('lrReciterBack')?.addEventListener('click',()=>closeDeepReciter(true));$('lrReciterSearch')?.addEventListener('input',e=>filterReciters(e.target.value));$('lrReciterSearchClear')?.addEventListener('click',()=>{const i=$('lrReciterSearch');if(i){i.value='';filterReciters('');i.focus();}});

  wrap('lrSetRange',()=>setTimeout(()=>{$('lrGrid')?.scrollTo({top:0});syncLibraryChrome();},0));wrap('lrSearch',()=>setTimeout(()=>{syncSelection();syncLibraryChrome();},0));wrap('lrClearSearch',()=>setTimeout(()=>{syncSelection();syncLibraryChrome();},0));wrap('lrSetReciter',()=>setTimeout(()=>{syncReciterSummary(activeReciterKey());syncSelection();ensureSelectedVisible();syncLibraryChrome();},0));wrap('lrNestedSelectTrack',()=>setTimeout(syncSelection,0));
  $('lrGrid')?.addEventListener('keydown',e=>{const row=e.target.closest('.lr-track');if(!row)return;const rows=qa('.lr-track',$('lrGrid')),i=rows.indexOf(row);if(i<0)return;let n=i;if(e.key==='ArrowDown')n=Math.min(rows.length-1,i+1);else if(e.key==='ArrowUp')n=Math.max(0,i-1);else if(e.key==='Home')n=0;else if(e.key==='End')n=rows.length-1;else return;e.preventDefault();rows[n]?.focus({preventScroll:true});rows[n]?.scrollIntoView({block:'nearest'});});
  $('lrReciterChooser')?.addEventListener('keydown',e=>{const row=e.target.closest('.lr-reciter-choice');if(!row)return;const rows=qa('#lrReciterList .lr-reciter-choice:not([hidden])'),i=rows.indexOf(row);if(i<0)return;let n=i;if(e.key==='ArrowDown')n=Math.min(rows.length-1,i+1);else if(e.key==='ArrowUp')n=Math.max(0,i-1);else if(e.key==='Home')n=0;else if(e.key==='End')n=rows.length-1;else return;e.preventDefault();rows[n]?.focus({preventScroll:true});rows[n]?.scrollIntoView({block:'nearest'});});
  root.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(deepOpen){e.preventDefault();closeDeepReciter(true);return;}if(subviewOpen){e.preventDefault();closeSubview(true);return;}if(detailOpen&&!desktop()){e.preventDefault();closeDetail();}});
  window.matchMedia?.('(min-width:800px)')?.addEventListener?.('change',()=>{if(desktop()){openDetail(detailOpen||'library',{focus:false});}else if(detailOpen){root.classList.add('is-detail-open');}});

  const gridObserver=$('lrGrid')?new MutationObserver(()=>{syncSelection();syncLibraryChrome();}):null;if(gridObserver)gridObserver.observe($('lrGrid'),{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  buildReciters();syncLibraryChrome();
  openDetail('library',{focus:false});
  if(!desktop()){root.classList.remove('is-detail-open');detailOpen=null;setNavCurrent(null);qa('[data-lr-detail]',root).forEach(v=>{v.hidden=true;v.setAttribute('aria-hidden','true');});$('lrSettingsContent').inert=true;$('lrSettingsContent').setAttribute('aria-hidden','true');$('lrHomeView').inert=false;$('lrHomeView').setAttribute('aria-hidden','false');}
  setTimeout(()=>{syncSelection();if(typeof qpRender==='function')qpRender();},0);
})();