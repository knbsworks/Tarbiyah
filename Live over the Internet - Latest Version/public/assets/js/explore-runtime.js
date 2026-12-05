/* Tarbiyah Explore · responsive navigator + native page transitions */
(function(){
  'use strict';

  const MOTION_MS=270;
  let lastFocus=null;
  let lockedX=0,lockedY=0,guard=false;
  let nestedCloseTimer=0;
  let categoryRaf=0,categorySyncTimer=0,categoryLockUntil=0,categoryHoverTimer=0;
  const CATEGORY_IDS=['exploreCore','exploreWorship','exploreKnowledge','exploreTarbiyah'];

  const overlay=()=>document.getElementById('exploreOverlay');
  const dialog=()=>document.getElementById('exploreSheet');
  const content=()=>document.getElementById('exploreContent');
  const homeView=()=>document.getElementById('exploreHomeView');
  const updatesView=()=>document.getElementById('exploreUpdatesView');
  const installView=()=>document.getElementById('exploreInstallView');
  const reducedMotion=()=>window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function focusables(){
    const d=dialog();
    if(!d)return [];
    return Array.from(d.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'))
      .filter(el=>!el.hidden&&!el.closest('[aria-hidden="true"]')&&el.getClientRects().length);
  }

  function syncTrigger(open){
    document.querySelectorAll('[aria-controls="exploreOverlay"],.tablet-explore-launcher,[data-mobile-action="explore"]')
      .forEach(el=>el.setAttribute('aria-expanded',open?'true':'false'));
  }

  function lockPage(){
    lockedX=window.scrollX||0;lockedY=window.scrollY||0;guard=true;
    document.documentElement.classList.add('trb-explore-lock');
    document.body.classList.add('trb-explore-lock');
  }
  function unlockPage(){
    guard=false;
    document.documentElement.classList.remove('trb-explore-lock');
    document.body.classList.remove('trb-explore-lock');
  }
  function holdPage(){
    if(!guard)return;
    const x=window.scrollX||0,y=window.scrollY||0;
    if(Math.abs(x-lockedX)>.5||Math.abs(y-lockedY)>.5)window.scrollTo(lockedX,lockedY);
  }
  function preventLeak(e){
    const o=overlay();
    if(!o||!o.classList.contains('open'))return;
    const target=e.target instanceof Element?e.target:null;
    if(!target?.closest('.trb-explore-page,.trb-explore-rail,.trb-explore-rail-nav'))e.preventDefault();
  }

  function setCurrent(id){
    document.querySelectorAll('[data-explore-jump]').forEach(btn=>{
      if(id&&btn.dataset.exploreJump===id)btn.setAttribute('aria-current','true');
      else btn.removeAttribute('aria-current');
    });
  }

  function syncCurrentFromScroll(force=false){
    const scroller=homeView();
    if(!scroller||content()?.dataset.exploreView)return;
    if(!force&&performance.now()<categoryLockUntil)return;
    const groups=CATEGORY_IDS.map(id=>document.getElementById(id)).filter(Boolean);
    if(!groups.length)return;
    const maxScroll=Math.max(0,scroller.scrollHeight-scroller.clientHeight);
    if(maxScroll-scroller.scrollTop<=3){setCurrent(groups[groups.length-1].id);return;}
    const box=scroller.getBoundingClientRect();
    const anchor=box.top+Math.min(scroller.clientHeight*.34,170);
    let current=groups[0];
    for(const group of groups){
      if(group.getBoundingClientRect().top<=anchor)current=group;
      else break;
    }
    setCurrent(current.id);
  }

  function scheduleCurrentSync(force=false){
    if(categoryRaf)return;
    categoryRaf=requestAnimationFrame(()=>{
      categoryRaf=0;
      syncCurrentFromScroll(force);
    });
  }

  function scrollHomeTo(id){
    const el=document.getElementById(id),scroller=homeView();
    if(!el||!scroller)return;
    window.clearTimeout(categorySyncTimer);
    setCurrent(id);
    const smooth=!reducedMotion();
    categoryLockUntil=performance.now()+(smooth?620:0);
    const scrollerRect=scroller.getBoundingClientRect();
    const elRect=el.getBoundingClientRect();
    const top=Math.max(0,scroller.scrollTop+(elRect.top-scrollerRect.top)-8);
    scroller.scrollTo({top,behavior:smooth?'smooth':'auto'});
    categorySyncTimer=window.setTimeout(()=>{
      categoryLockUntil=0;
      scheduleCurrentSync(true);
    },smooth?640:20);
  }

  function jumpTo(id){
    const c=content();
    if(c?.dataset.exploreView){
      closeNested(false,()=>scrollHomeTo(id));
      return;
    }
    scrollHomeTo(id);
  }

  function bindCursor(){
    const d=dialog(),dot=document.getElementById('cursor'),ring=document.getElementById('cursorRing');
    if(!d||!dot||!ring||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
    d.addEventListener('mouseover',e=>{
      if(!(e.target instanceof Element)||!e.target.closest('a,button'))return;
      dot.classList.add('big');ring.classList.add('big');
    });
    d.addEventListener('mouseout',e=>{
      if(!(e.target instanceof Element)||!e.target.closest('a,button'))return;
      const next=e.relatedTarget instanceof Element?e.relatedTarget.closest('a,button'):null;
      if(next)return;
      dot.classList.remove('big');ring.classList.remove('big');
    });
  }

  function makeEl(tag,className,text){
    const el=document.createElement(tag);
    if(className)el.className=className;
    if(text!=null)el.textContent=text;
    return el;
  }

  function renderUpdates(){
    const list=document.getElementById('exploreUpdatesList');
    const count=document.getElementById('exploreUpdatesCount');
    const log=Array.isArray(window.TARBIYAH_CHANGELOG)?window.TARBIYAH_CHANGELOG:[];
    if(!list)return;
    list.replaceChildren();
    log.forEach((release,index)=>{
      const changes=Array.isArray(release.changes)?release.changes:[];
      const recent=index===0;
      const article=document.createElement(recent?'article':'details');
      article.className=recent?'trb-explore-release':'trb-explore-release trb-explore-release--archive';
      if(!recent){
        const summary=makeEl('summary','trb-explore-release-summary');
        const identity=makeEl('span','trb-explore-release-identity');
        identity.append(makeEl('strong','trb-explore-release-version',release.version||'Release'));
        const toggle=makeEl('span','trb-explore-release-toggle','+');
        toggle.setAttribute('aria-hidden','true');
        const when=makeEl('span','trb-explore-release-date');
        when.append(makeEl('strong','',release.date||''));
        summary.append(identity,toggle,when);
        article.append(summary);
      }else{
        const head=makeEl('header','trb-explore-release-head');
        const identity=makeEl('div','trb-explore-release-identity');
        identity.append(makeEl('strong','trb-explore-release-version',release.version||'Release'));
        if(index===0)identity.append(makeEl('span','trb-explore-release-latest','Latest'));
        const when=makeEl('div','trb-explore-release-date');
        when.append(makeEl('strong','',release.date||''));
        head.append(identity,when);
        article.append(head);
      }
      const ul=makeEl('ul','trb-explore-release-list');
      changes.forEach(change=>{
        const li=makeEl('li','trb-explore-release-item');
        li.append(makeEl('p','',change.text||''));
        ul.append(li);
      });
      article.append(ul);
      list.append(article);
    });
    if(count)count.textContent=log.length?`${log.length} releases · full history`:'No release notes yet';
  }

  function renderInstall(){
    const state=typeof window.getTarbiyahInstallState==='function'
      ?window.getTarbiyahInstallState()
      :{installed:false,canPrompt:false,platform:'Browser',steps:['Use your browser menu and choose Install app or Add to Home screen.']};
    const status=document.getElementById('exploreInstallStatus');
    const platform=document.getElementById('exploreInstallPlatform');
    const lead=document.getElementById('exploreInstallLead');
    const steps=document.getElementById('exploreInstallSteps');
    const primary=document.getElementById('exploreInstallPrimary');
    if(platform)platform.textContent=`TARBIYAH APP · ${state.platform||'Browser'}`;
    if(status){
      status.dataset.state=state.installed?'installed':(state.canPrompt?'ready':'manual');
      status.textContent=state.installed?'Installed':(state.canPrompt?'Ready to install':'Browser steps');
    }
    if(lead){
      lead.textContent=state.installed
        ?'Tarbiyah is already installed on this device and can be opened from your home screen or app launcher.'
        :'Add Tarbiyah to your device and open it like an app, while your local preferences stay with this browser.';
    }
    if(steps){
      steps.replaceChildren();
      const items=state.installed
        ?['Open Tarbiyah directly from your home screen or app launcher.']
        :(Array.isArray(state.steps)&&state.steps.length?state.steps:['Open your browser menu and choose Install app or Add to Home screen.']);
      items.forEach((text,index)=>{
        const row=makeEl('div','trb-explore-install-step');
        row.append(makeEl('span','',String(index+1)),makeEl('p','',text));
        steps.append(row);
      });
    }
    if(primary){
      primary.hidden=!!state.installed||!state.canPrompt;
      primary.disabled=false;
      primary.textContent='Install Tarbiyah';
    }
  }

  async function requestInstall(){
    const primary=document.getElementById('exploreInstallPrimary');
    if(primary){primary.disabled=true;primary.textContent='Opening installer…';}
    try{
      if(typeof window.requestTarbiyahInstall==='function')await window.requestTarbiyahInstall();
    }finally{
      renderInstall();
    }
  }

  function nestedView(name){
    if(name==='updates')return updatesView();
    if(name==='install')return installView();
    return null;
  }

  function resetPages(){
    window.clearTimeout(nestedCloseTimer);
    const c=content(),home=homeView();
    if(c)delete c.dataset.exploreView;
    if(home){home.setAttribute('aria-hidden','false');home.inert=false;home.scrollTop=0;}
    ['updates','install'].forEach(name=>{
      const view=nestedView(name);
      if(view){view.hidden=true;view.setAttribute('aria-hidden','true');view.inert=true;view.scrollTop=0;}
    });
    setCurrent('exploreCore');
  }

  function openNested(name,render){
    const c=content(),home=homeView(),view=nestedView(name);
    if(!c||!home||!view)return;
    window.clearTimeout(nestedCloseTimer);
    ['updates','install'].forEach(other=>{
      const otherView=nestedView(other);
      if(otherView&&otherView!==view){otherView.hidden=true;otherView.inert=true;otherView.setAttribute('aria-hidden','true');}
    });
    if(typeof render==='function')render();
    view.hidden=false;
    view.inert=false;
    view.setAttribute('aria-hidden','false');
    home.inert=true;
    home.setAttribute('aria-hidden','true');
    view.scrollTop=0;
    setCurrent('');
    void view.offsetWidth;
    requestAnimationFrame(()=>{c.dataset.exploreView=name;});
    setTimeout(()=>view.querySelector('[data-explore-updates-back],[data-explore-install-back]')?.focus({preventScroll:true}),reducedMotion()?20:MOTION_MS+20);
  }

  function closeNested(restoreTop=true,after){
    const c=content(),home=homeView();
    if(!c||!home){if(typeof after==='function')after();return;}
    const active=c.dataset.exploreView||'';
    const view=nestedView(active);
    if(!active||!view){if(typeof after==='function')after();return;}
    window.clearTimeout(nestedCloseTimer);
    delete c.dataset.exploreView;
    home.inert=false;
    home.setAttribute('aria-hidden','false');
    view.inert=true;
    view.setAttribute('aria-hidden','true');
    setCurrent('exploreCore');
    if(restoreTop)home.scrollTop=0;
    const finish=()=>{
      if(c.dataset.exploreView!==active)view.hidden=true;
      if(typeof after==='function')after();
    };
    if(reducedMotion())finish();
    else nestedCloseTimer=window.setTimeout(finish,MOTION_MS+20);
  }

  function openUpdates(){ openNested('updates',renderUpdates); }
  function openInstall(){ openNested('install',renderInstall); }

  window.openExplorePanel=function(){
    const o=overlay(),d=dialog();
    if(!o||!d)return;
    lastFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
    lockPage();
    resetPages();
    o.classList.add('open');
    o.setAttribute('aria-hidden','false');
    syncTrigger(true);
    setTimeout(()=>d.querySelector('[data-explore-close]')?.focus({preventScroll:true}),60);
  };

  window.closeExplorePanel=function(opts){
    const o=overlay();
    if(!o)return;
    o.classList.remove('open');
    o.setAttribute('aria-hidden','true');
    syncTrigger(false);
    unlockPage();
    const dot=document.getElementById('cursor'),ring=document.getElementById('cursorRing');
    dot?.classList.remove('big');ring?.classList.remove('big');
    if(!(opts&&opts.restoreFocus===false)){
      setTimeout(()=>{
        try{if(lastFocus&&document.contains(lastFocus))lastFocus.focus({preventScroll:true});}catch(_e){}
      },30);
    }
  };

  function openAfterClose(fn){
    window.closeExplorePanel({restoreFocus:false});
    setTimeout(()=>{if(typeof fn==='function')fn();},40);
  }

  function handleAction(action){
    if(action==='adhkar-sets'){
      window.closeExplorePanel({restoreFocus:false});
      setTimeout(()=>document.querySelector('.dhikr-combo-section')?.scrollIntoView({behavior:reducedMotion()?'auto':'smooth'}),70);
      return;
    }
    if(action==='settings')return openAfterClose(window.openSettings);
    if(action==='atmosphere')return openAfterClose(window.openWeather);
    if(action==='install')return openInstall();
    if(action==='whats-new')return openUpdates();
    if(action==='site-info')return openAfterClose(window.openSiteInfo);
  }

  function onClick(e){
    const d=dialog();if(!d)return;
    const close=e.target.closest('[data-explore-close]');
    if(close){e.preventDefault();window.closeExplorePanel();return;}
    const nestedBack=e.target.closest('[data-explore-updates-back],[data-explore-install-back]');
    if(nestedBack){e.preventDefault();closeNested(true);return;}
    const installPrimary=e.target.closest('[data-explore-install-primary]');
    if(installPrimary){e.preventDefault();requestInstall();return;}
    const jump=e.target.closest('[data-explore-jump]');
    if(jump){e.preventDefault();jumpTo(jump.dataset.exploreJump);return;}
    const action=e.target.closest('[data-explore-action]');
    if(action){e.preventDefault();handleAction(action.dataset.exploreAction);return;}
    const nav=e.target.closest('[data-explore-nav]');
    if(nav){
      const href=nav.getAttribute('href')||'';
      const id=href.charAt(0)==='#'?decodeURIComponent(href.slice(1)):'';
      if(id&&document.getElementById(id)&&typeof window.tarbiyahScrollToSection==='function'){
        e.preventDefault();
        window.closeExplorePanel({restoreFocus:false});
        setTimeout(()=>window.tarbiyahScrollToSection(id,{updateHash:true}),70);
      }else{
        window.closeExplorePanel({restoreFocus:false});
      }
      return;
    }
  }

  function onKey(e){
    const o=overlay();
    if(!o?.classList.contains('open'))return;
    if(e.key==='Escape'){
      e.preventDefault();
      if(content()?.dataset.exploreView)closeNested(true);
      else window.closeExplorePanel();
      return;
    }
    if(e.key!=='Tab')return;
    const list=focusables();if(!list.length)return;
    const first=list[0],last=list[list.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }

  function init(){
    const o=overlay(),d=dialog();
    if(!o||!d||o.dataset.exploreBound==='1')return;
    o.dataset.exploreBound='1';
    resetPages();
    o.addEventListener('click',e=>{if(e.target===o)window.closeExplorePanel();});
    d.addEventListener('click',onClick,true);
    o.addEventListener('wheel',preventLeak,{passive:false});
    o.addEventListener('touchmove',preventLeak,{passive:false});
    window.addEventListener('scroll',holdPage,{passive:true});
    document.addEventListener('keydown',onKey);
    bindCursor();
    window.addEventListener('tarbiyahinstallstatechange',()=>{if(content()?.dataset.exploreView==='install')renderInstall();});

    const home=homeView();
    if(home){
      home.addEventListener('scroll',()=>{
        const rail=d.querySelector('.trb-explore-rail-nav');
        if(rail){
          rail.classList.add('is-scroll-syncing');
          window.clearTimeout(categoryHoverTimer);
          categoryHoverTimer=window.setTimeout(()=>rail.classList.remove('is-scroll-syncing'),150);
        }
        scheduleCurrentSync(false);
      },{passive:true});
      scheduleCurrentSync(true);
    }
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
