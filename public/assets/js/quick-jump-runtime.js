/* ── Tarbiyah section sync: exact visual-region tracking for Quick Jump + navbar ── */
(function(){
  const sections=[
    ['yawm','Al-Yawm'],
    ['daily-prayers','Daily Prayers'],
    ['listen','Qurʾān'],
    ['dhikr','Dhikr'],
    ['dua','Duʿāʾ'],
    ['counter','Tasbīḥ'],
    ['hasanat','Hasanāt'],
    ['fasting','Fasting'],
    ['hijri','Hijri Calendar'],
    ['learn','Learn Ṣalāh'],
    ['scholars','Scholars'],
    ['products','Products by KnB\'s'],
    ['contact','Contact']
  ];

  /* Keep the tracker line identical to the clearance used by section jumps.
     This prevents a clicked section from still showing the previous section. */
  const SECTION_CLEARANCE=14;

  const launcher=document.getElementById('quickJumpLauncher');
  const current=document.getElementById('quickJumpCurrent');
  const overlay=document.getElementById('quickJumpOverlay');
  const mainNav=document.getElementById('mainNav');
  if(!launcher||!current||!overlay)return;

  const sectionEls=sections
    .map(([id,label])=>({id,label,el:document.getElementById(id)}))
    .filter(item=>item.el);

  const navLinks=Array.from(document.querySelectorAll('#mainNav .nav-links a[href^="#"]'))
    .filter(a=>sectionEls.some(item=>a.getAttribute('href')==='#'+item.id));
  const jumpLinks=Array.from(document.querySelectorAll('.quick-jump-item[data-section]'));

  let activeId='';
  let raf=0;

  function navBottom(){
    if(!mainNav)return 0;
    const rect=mainNav.getBoundingClientRect();
    return Math.max(0,Math.min(window.innerHeight,rect.bottom));
  }

  /* Minaret-based sections visually begin at their decorative frame and end at
     the bottom of the matching minaret body. Standalone sections use themselves.
     This gives each mapped section a real start AND end instead of assuming the
     previous section continues until the next known section begins. */
  function regionFor(el){
    if(!el)return null;
    const body=el.closest&&el.closest('.minaret-body');
    if(body){
      const frame=body.previousElementSibling;
      if(frame&&frame.classList&&frame.classList.contains('minaret-frame')){
        return {startEl:frame,endEl:body};
      }
    }
    return {startEl:el,endEl:el};
  }

  function documentTop(el){
    return (window.scrollY||document.documentElement.scrollTop||0)+el.getBoundingClientRect().top;
  }

  function documentBottom(el){
    return (window.scrollY||document.documentElement.scrollTop||0)+el.getBoundingClientRect().bottom;
  }

  function regions(){
    return sectionEls.map(item=>{
      const region=regionFor(item.el)||{startEl:item.el,endEl:item.el};
      return {
        id:item.id,
        label:item.label,
        el:item.el,
        startEl:region.startEl,
        endEl:region.endEl,
        start:documentTop(region.startEl),
        end:documentBottom(region.endEl)
      };
    }).filter(item=>item.end>item.start).sort((a,b)=>a.start-b.start);
  }

  /* The reading line sits exactly where section jumps place a section's visual
     start: navbar bottom + 14px. A mapped section is active only while this line
     is physically inside that section's own visual region. Unknown/unmapped
     regions (for example Home, Quote, footer/gaps) deliberately resolve to blank. */
  function resolveActiveSection(){
    const list=regions();
    if(!list.length)return '';
    const scrollY=window.scrollY||document.documentElement.scrollTop||0;
    const probe=scrollY+navBottom()+SECTION_CLEARANCE;

    let match='';
    for(const item of list){
      if(probe>=item.start&&probe<item.end)match=item.id;
      if(item.start>probe)break;
    }
    return match;
  }

  function setCurrent(id){
    const found=sections.find(s=>s[0]===id);

    navLinks.forEach(a=>{
      const isActive=!!found&&a.getAttribute('href')==='#'+found[0];
      a.classList.toggle('nav-active',isActive);
      if(isActive)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });

    jumpLinks.forEach(a=>{
      const isActive=!!found&&a.dataset.section===found[0];
      a.classList.toggle('active',isActive);
      if(isActive)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });

    if(!found){
      const changed=activeId!==''||current.textContent!=='';
      activeId='';
      current.textContent='';
      launcher.classList.add('quick-jump-unknown');
      launcher.setAttribute('aria-label','Quick Jump — no mapped section');
      if(changed){
        try{
          document.dispatchEvent(new CustomEvent('tarbiyah:sectionchange',{detail:{id:'',label:''}}));
        }catch(_e){}
      }
      return;
    }

    launcher.classList.remove('quick-jump-unknown');
    if(activeId!==found[0]||current.textContent!==found[1]){
      activeId=found[0];
      current.textContent=found[1];
      launcher.setAttribute('aria-label','Quick Jump — current section: '+found[1]);
      try{
        document.dispatchEvent(new CustomEvent('tarbiyah:sectionchange',{detail:{id:found[0],label:found[1]}}));
      }catch(_e){}
    }
  }

  function update(){
    raf=0;
    const y=window.scrollY||document.documentElement.scrollTop||0;
    launcher.classList.toggle('visible',y>Math.max(420,window.innerHeight*.55));
    setCurrent(resolveActiveSection());
  }

  function scheduleUpdate(){
    if(raf)return;
    raf=requestAnimationFrame(update);
  }

  function syncAnchorClearance(){
    document.documentElement.style.setProperty('--trb-anchor-nav-h',Math.ceil(navBottom())+'px');
  }

  function scrollToSection(id,options){
    const item=sectionEls.find(s=>s.id===id)||{id,el:document.getElementById(id)};
    if(!item||!item.el)return false;
    syncAnchorClearance();
    const region=regionFor(item.el);
    const anchorEl=(region&&region.startEl)||item.el;
    const target=Math.max(0,(window.scrollY||document.documentElement.scrollTop||0)+anchorEl.getBoundingClientRect().top-navBottom()-SECTION_CLEARANCE);
    const reduceMotion=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const opts=options||{};
    if(opts.updateHash&&window.location.hash!=='#'+id){
      try{history.pushState(null,'','#'+id);}catch(_e){}
    }
    window.scrollTo({top:target,behavior:opts.behavior||(reduceMotion?'auto':'smooth')});
    scheduleUpdate();
    return true;
  }

  window.tarbiyahScrollToSection=function(id,options){return scrollToSection(id,options||{});};

  window.openQuickJump=function(){
    update();
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden','false');
    document.documentElement.classList.add('quick-jump-lock');
    document.body.classList.add('quick-jump-lock');
    setTimeout(()=>overlay.querySelector('.quick-jump-item.active')?.focus({preventScroll:true}),60);
  };

  window.closeQuickJump=function(){
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden','true');
    document.documentElement.classList.remove('quick-jump-lock');
    document.body.classList.remove('quick-jump-lock');
  };

  launcher.addEventListener('click',window.openQuickJump);
  jumpLinks.forEach(a=>a.addEventListener('click',function(e){
    const id=this.dataset.section;
    if(!document.getElementById(id))return;
    e.preventDefault();
    window.closeQuickJump();
    requestAnimationFrame(()=>scrollToSection(id,{updateHash:true}));
  }));

  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&overlay.classList.contains('open'))window.closeQuickJump();
  });

  window.addEventListener('scroll',scheduleUpdate,{passive:true});
  window.addEventListener('resize',()=>{syncAnchorClearance();scheduleUpdate();},{passive:true});
  window.addEventListener('orientationchange',()=>{syncAnchorClearance();scheduleUpdate();},{passive:true});
  window.addEventListener('hashchange',()=>setTimeout(()=>{
    const id=decodeURIComponent((location.hash||'').slice(1));
    if(id&&document.getElementById(id)&&sectionEls.some(item=>item.id===id))scrollToSection(id,{behavior:'auto'});
    else scheduleUpdate();
  },0));
  window.addEventListener('pageshow',scheduleUpdate,{passive:true});
  window.addEventListener('load',()=>{
    syncAnchorClearance();
    const id=decodeURIComponent((location.hash||'').slice(1));
    if(id&&document.getElementById(id)&&sectionEls.some(item=>item.id===id))setTimeout(()=>scrollToSection(id,{behavior:'auto'}),80);
    scheduleUpdate();
  },{once:true,passive:true});

  /* Recalculate after fonts, cards, Quran panels or other dynamic content alter geometry. */
  if('ResizeObserver' in window){
    const ro=new ResizeObserver(scheduleUpdate);
    sectionEls.forEach(item=>{
      ro.observe(item.el);
      const region=regionFor(item.el);
      if(region&&region.startEl!==item.el)ro.observe(region.startEl);
      if(region&&region.endEl!==item.el&&region.endEl!==region.startEl)ro.observe(region.endEl);
    });
    if(mainNav)ro.observe(mainNav);
  }
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(scheduleUpdate).catch(()=>{});

  syncAnchorClearance();
  update();
})();
