/* Tarbiyah · Daily Prayers live sync + seven-session / five-visible carousel
   r5: after Morning ends, default view is the five obligatory prayers.
   Tahajjud is one step to the left; Morning is one step to the right. */
(function(){
  'use strict';

  const map={
    tahajjud:{time:'ptime-tahajjud',dur:'pdur-befajr',stop:'ys-befajr',road:'befajr'},
    fajr:{time:'ptime-fajr',dur:'pdur-fajr',stop:'ys-fajr',road:'fajr'},
    morning:{time:'ptime-sunrise',dur:'pdur-morn',stop:'ys-morn',road:'morn'},
    zuhr:{time:'ptime-zuhr',dur:'pdur-zuhr',stop:'ys-zuhr',road:'zuhr'},
    asr:{time:'ptime-asr',dur:'pdur-asr',stop:'ys-asr',road:'asr'},
    maghrib:{time:'ptime-maghrib',dur:'pdur-magh',stop:'ys-magh',road:'magh'},
    isha:{time:'ptime-isha',dur:'pdur-isha',stop:'ys-isha',road:'isha'}
  };

  const earlyOrder=['tahajjud','fajr','morning','zuhr','asr','maghrib','isha'];
  const mainFiveOrder=['tahajjud','fajr','zuhr','asr','maghrib','isha','morning'];
  const visibleDesktop=5;
  const maxStart=2;
  let activeOrder=earlyOrder.slice();
  let windowStart=0;
  let lastFocusKey='';
  let currentMode='';
  let resizeRAF=0;

  const desktop=()=>window.matchMedia('(min-width:1200px)').matches;
  const clampStart=n=>Math.max(0,Math.min(maxStart,n));

  function dateText(){
    const d=new Date();
    const w=d.toLocaleDateString('en-US',{weekday:'short'}).toUpperCase();
    const m=d.toLocaleDateString('en-US',{month:'short'}).toUpperCase();
    return `${w}, ${m} ${String(d.getDate()).padStart(2,'0')}, ${d.getFullYear()}`;
  }

  function cleanDuration(s){
    return String(s||'').replace(/\s+/g,' ').trim().replace(/^in\s+/i,'').replace(/\s+left$/i,'');
  }

  function els(){
    return {
      section:document.getElementById('daily-prayers'),
      viewport:document.querySelector('[data-dp-viewport]'),
      track:document.querySelector('[data-dp-track]'),
      prev:document.querySelector('[data-dp-prev]'),
      next:document.querySelector('[data-dp-next]')
    };
  }

  function reorder(order){
    const {track}=els();
    if(!track)return;
    order.forEach(key=>{
      const panel=track.querySelector(`.dp-panel[data-prayer="${key}"]`);
      if(panel)track.appendChild(panel);
    });
    activeOrder=order.slice();
  }

  function applyWindow(start,animate=true){
    const {track,prev,next}=els();
    if(!track)return;
    windowStart=clampStart(start);
    if(desktop()){
      const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.style.transition=animate&&!reduce?'transform .48s cubic-bezier(.22,.82,.22,1)':'none';
      track.style.transform=`translate3d(-${windowStart*(100/7)}%,0,0)`;
    }else{
      track.style.transition='none';
      track.style.transform='none';
    }
    if(prev)prev.disabled=windowStart<=0;
    if(next)next.disabled=windowStart>=maxStart;
  }

  function scrollMobileByPanel(direction){
    const {viewport}=els();
    if(!viewport)return;
    const panel=viewport.querySelector('.dp-panel');
    if(!panel)return;
    const amount=panel.getBoundingClientRect().width;
    viewport.scrollBy({left:direction*amount,behavior:'smooth'});
  }

  function positionAround(key,animate=true){
    const idx=activeOrder.indexOf(key);
    if(idx<0)return;
    const start=clampStart(idx-2);
    if(desktop()){
      applyWindow(start,animate);
    }else{
      const {viewport}=els();
      const panel=document.querySelector(`.dp-panel[data-prayer="${key}"]`);
      if(viewport&&panel){
        viewport.scrollTo({left:Math.max(0,panel.offsetLeft-12),behavior:animate?'smooth':'auto'});
      }
    }
  }

  function isMorningOver(){
    /* Prayer runtime exposes Dhuhr after accurate/estimated timings load.
       Morning in Al-Yawm runs Sunrise -> Dhuhr, so Dhuhr is the exact boundary. */
    const t=window._adhanTimes&&window._adhanTimes.dhuhr;
    if(t&&Number.isFinite(t.h)&&Number.isFinite(t.m)){
      const now=new Date();
      return now.getHours()*60+now.getMinutes() >= t.h*60+t.m;
    }
    /* Safe fallback while timing data is still loading. */
    return ['zuhr','asr','maghrib','isha'].some(key=>{
      const stop=document.getElementById(map[key].stop);
      return !!(stop&&stop.classList.contains('now'));
    });
  }

  function setMode(mode,animate=false){
    if(mode===currentMode)return false;
    const {section,viewport}=els();
    currentMode=mode;
    if(section)section.dataset.dpMode=mode;

    if(mode==='main-five'){
      /* Exactly five obligatory prayers are visible at the default middle position:
         [Tahajjud] ← Fajr · Zuhr · Asr · Maghrib · Isha → [Morning] */
      reorder(mainFiveOrder);
      if(desktop())applyWindow(1,animate);
      else{
        const fajr=document.querySelector('.dp-panel[data-prayer="fajr"]');
        if(viewport&&fajr)viewport.scrollTo({left:fajr.offsetLeft,behavior:animate?'smooth':'auto'});
      }
    }else{
      reorder(earlyOrder);
      if(desktop())applyWindow(0,animate);
      else if(viewport)viewport.scrollTo({left:0,behavior:animate?'smooth':'auto'});
    }
    return true;
  }

  function sync(){
    document.querySelectorAll('[data-dp-date]').forEach(el=>{el.textContent=dateText();});
    let nowKey='';
    let nextKey='';

    Object.entries(map).forEach(([key,cfg])=>{
      const panel=document.querySelector(`.dp-panel[data-prayer="${key}"]`);
      if(!panel)return;
      const srcTime=document.getElementById(cfg.time);
      const srcDur=document.getElementById(cfg.dur);
      const stop=document.getElementById(cfg.stop);
      const outTime=panel.querySelector('[data-dp-time]');
      const outStatus=panel.querySelector('[data-dp-status]');
      const time=(srcTime&&srcTime.textContent||'').trim();
      const dur=cleanDuration(srcDur&&srcDur.textContent||'');
      const isNow=!!(stop&&stop.classList.contains('now'));
      const isNext=!!(stop&&stop.classList.contains('next'));

      panel.classList.toggle('is-now',isNow);
      panel.classList.toggle('is-next',isNext);
      if(isNow)nowKey=key;
      if(isNext)nextKey=key;
      if(outTime&&time&&time!=='—')outTime.textContent=time;
      if(outStatus){
        if(isNow)outStatus.textContent=dur?`NOW · ${dur}`:'NOW';
        else if(isNext)outStatus.textContent=dur?`Upcoming · ${dur}`:'Upcoming';
        else outStatus.textContent=dur||'—';
      }
    });

    const mode=isMorningOver()?'main-five':'early';
    const changed=setMode(mode,true);
    const focusKey=nowKey||nextKey;

    /* Before Dhuhr, automatically keep the current session comfortably in view.
       After Dhuhr, preserve the main-five default and any arrow choice the user makes. */
    if(mode==='early'&&!changed&&focusKey&&focusKey!==lastFocusKey){
      lastFocusKey=focusKey;
      positionAround(focusKey,true);
    }else if(focusKey){
      lastFocusKey=focusKey;
    }
  }

  window.openDailyPrayer=function(key){
    const cfg=map[key];
    if(!cfg)return;
    if(typeof window.tarbiyahScrollToSection==='function'){
      window.tarbiyahScrollToSection('yawm',{updateHash:true});
      setTimeout(()=>{if(typeof window.roadToggle==='function')window.roadToggle(cfg.road);},560);
    }else{
      document.getElementById('yawm')?.scrollIntoView({behavior:'smooth',block:'start'});
      setTimeout(()=>{if(typeof window.roadToggle==='function')window.roadToggle(cfg.road);},560);
    }
  };

  function initCarousel(){
    const {viewport,prev,next}=els();
    if(!viewport)return;

    if(prev)prev.addEventListener('click',()=>{
      if(desktop())applyWindow(windowStart-1,true);
      else scrollMobileByPanel(-1);
    });
    if(next)next.addEventListener('click',()=>{
      if(desktop())applyWindow(windowStart+1,true);
      else scrollMobileByPanel(1);
    });

    viewport.addEventListener('keydown',ev=>{
      if(ev.key==='ArrowLeft'){
        ev.preventDefault();
        if(desktop())applyWindow(windowStart-1,true); else scrollMobileByPanel(-1);
      }else if(ev.key==='ArrowRight'){
        ev.preventDefault();
        if(desktop())applyWindow(windowStart+1,true); else scrollMobileByPanel(1);
      }else if(ev.key==='Home'&&desktop()){
        ev.preventDefault();applyWindow(0,true);
      }else if(ev.key==='End'&&desktop()){
        ev.preventDefault();applyWindow(maxStart,true);
      }
    });

    setMode(isMorningOver()?'main-five':'early',false);

    window.addEventListener('resize',()=>{
      cancelAnimationFrame(resizeRAF);
      resizeRAF=requestAnimationFrame(()=>{
        if(desktop())applyWindow(windowStart,false);
        else if(currentMode==='main-five'){
          const fajr=document.querySelector('.dp-panel[data-prayer="fajr"]');
          if(fajr)viewport.scrollTo({left:fajr.offsetLeft,behavior:'auto'});
        }else if(lastFocusKey){
          positionAround(lastFocusKey,false);
        }
      });
    },{passive:true});
  }

  function init(){
    initCarousel();
    sync();
    setTimeout(sync,240);
    setTimeout(sync,1100);
    setInterval(sync,1000);
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
