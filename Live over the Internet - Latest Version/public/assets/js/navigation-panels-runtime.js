
/* ── Fixed-header-safe section navigation (desktop navbar) ── */
(function(){
  const nav=document.getElementById('mainNav');
  if(!nav||nav.dataset.anchorOffsetBound==='1')return;
  nav.dataset.anchorOffsetBound='1';
  nav.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest('a[href^="#"]');
    if(!a||!nav.contains(a))return;
    const raw=a.getAttribute('href')||'';
    const id=decodeURIComponent(raw.slice(1));
    if(!id||!document.getElementById(id))return;
    if(typeof window.tarbiyahScrollToSection!=='function')return;
    e.preventDefault();
    window.tarbiyahScrollToSection(id,{updateHash:true});
  });
})();


/* ── Navbar active state is owned by quick-jump-runtime.js. ──
   Keeping one section tracker prevents competing observers from highlighting
   a stale/adjacent section during precise boundary transitions. */

;

/* ── SOURCE SCRIPT: tarbiyah-book-navbar-sync ── */
(function(){
  const icons = {
    '#yawm':'<svg class="book-nav-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.8 11.1 12 4.2l8.2 6.9" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.6 10.4V20h12.8v-9.6M9.5 20v-5.7h5V20" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/></svg>',
    '#listen':'<svg class="book-nav-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.8 5.8c3.2-.9 5.9-.35 8.2 1.35v11.7c-2.3-1.7-5-2.25-8.2-1.35V5.8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M20.2 5.8c-3.2-.9-5.9-.35-8.2 1.35v11.7c2.3-1.7 5-2.25 8.2-1.35V5.8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 7.15v11.7" stroke="currentColor" stroke-width="1.15"/></svg>',
    '#dhikr':'<svg class="book-nav-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="11.3" r="6.4" stroke="currentColor" stroke-width="1.3" stroke-dasharray="1.2 2.4" stroke-linecap="round"/><circle cx="12" cy="4.9" r="1.05" fill="currentColor"/><path d="M12 17.7v3.1m-1.65 0h3.3" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>',
    '#dua':'<svg class="book-nav-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.2 12.6V7.8c0-1 .6-1.7 1.4-1.7.7 0 1.2.5 1.2 1.3v3.4-5c0-1 .6-1.7 1.4-1.7.8 0 1.3.6 1.3 1.5v5.2-4.1c0-.9.6-1.6 1.4-1.6.8 0 1.3.6 1.3 1.5v4.7-2.6c0-.9.6-1.6 1.4-1.6.8 0 1.3.6 1.3 1.5v5.3c0 3.8-2.6 6.3-6.3 6.3-3.6 0-6.2-2.2-7.1-5.2l-.7-2.2c-.3-.9.1-1.8 1-2 .8-.2 1.5.2 1.9.9l1.1 1.9Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg>',
    '#learn':'<svg class="book-nav-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3.4 8.7 8.6-4.1 8.6 4.1-8.6 4.1-8.6-4.1Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.4 10.2v5.1c3.25 2.2 7.95 2.2 11.2 0v-5.1M20.6 8.7v6.2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>'
  };
  Object.entries(icons).forEach(([href,svg])=>{
    const a=document.querySelector('#mainNav .nav-links a[href="'+href+'"]');
    if(a && !a.querySelector('.book-nav-icon')) a.insertAdjacentHTML('afterbegin',svg);
  });

  const prayerKeys=['fajr','dhuhr','asr','maghrib','isha'];
  function txt(id){const el=document.getElementById(id);return el?(el.textContent||'').trim():'';}
  function syncPrayerRail(){
    prayerKeys.forEach(k=>{
      const out=document.getElementById('book-'+k), src=document.getElementById('adt-'+k), pill=document.getElementById('adp-'+k);
      if(out && src) out.textContent=(src.textContent||'—').trim();
      const slot=out?.closest('.book-prayer');
      if(slot && pill){slot.classList.toggle('is-next',pill.classList.contains('adhan-next'));slot.classList.toggle('is-active',pill.classList.contains('adhan-active'));}
    });
    const ct=document.getElementById('bookClockTime'), ca=document.getElementById('bookClockAmpm');
    if(ct) ct.textContent=txt('adhanClockTime')||'—';
    if(ca) ca.textContent=txt('adhanClockAmpm');
  }
  function syncDates(){
    const now=new Date();
    const g=document.getElementById('bookGregorianDate');
    const en=document.getElementById('bookHijriDate');
    if(g) g.textContent=new Intl.DateTimeFormat(undefined,{weekday:'short',day:'numeric',month:'short',year:'numeric'}).format(now);

    let english='—';
    try{
      const parts=new Intl.DateTimeFormat('en-u-ca-islamic',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(now);
      const get=t=>parts.find(p=>p.type===t)?.value||'';
      const m=parseInt(get('month'),10);
      const months=['','Muḥarram','Ṣafar','Rabīʿ al-Awwal','Rabīʿ al-Thānī','Jumādā al-Ūlā','Jumādā al-Ākhirah','Rajab','Shaʿbān','Ramaḍān','Shawwāl','Dhū al-Qaʿdah','Dhū al-Ḥijjah'];
      english=`${get('day')} ${months[m]||get('month')} ${get('year')} AH`;
    }catch(e){
      try{ english=new Intl.DateTimeFormat('en-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(now); }catch(_e){}
    }
    if(en) en.textContent=english;
  }
  syncDates();syncPrayerRail();
  setInterval(()=>{syncDates();syncPrayerRail();},1000);
  const target=document.getElementById('adhanPills');
  if(target) new MutationObserver(syncPrayerRail).observe(target,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
})();

;

/* ── SOURCE SCRIPT: tarbiyah-navbar-professional-final-js-v5 ── */
(function(){
  const keys=['fajr','dhuhr','asr','maghrib','isha'];
  const labels={fajr:'Fajr',dhuhr:'Ẓuhr',asr:'ʿAṣr',maghrib:'Maghrib',isha:'ʿIshāʾ'};

  // Give each prayer cell a stable status line. Only the upcoming prayer exposes it.
  keys.forEach(k=>{
    const out=document.getElementById('book-'+k);
    const slot=out && out.closest('.book-prayer');
    if(slot && !slot.querySelector('.book-prayer-status')){
      const status=document.createElement('span');
      status.className='book-prayer-status';
      status.setAttribute('aria-live','polite');
      slot.appendChild(status);
    }
  });

  function syncUpcoming(){
    keys.forEach(k=>{
      const pill=document.getElementById('adp-'+k);
      const slot=document.getElementById('book-'+k)?.closest('.book-prayer');
      const status=slot?.querySelector('.book-prayer-status');
      if(!slot || !status) return;
      const next=!!pill?.classList.contains('adhan-next');
      slot.classList.toggle('is-next',next);
      slot.classList.toggle('is-active',!!pill?.classList.contains('adhan-active'));
      const active=!!pill?.classList.contains('adhan-active');
      slot.classList.toggle('is-active',active);
      if(active){
        status.textContent='NOW';
        slot.setAttribute('aria-label',labels[k]+' current prayer period, now');
      }else if(next){
        const cd=(document.getElementById('adc-'+k)?.textContent||'').trim();
        status.textContent=cd ? 'Upcoming · '+cd : 'Upcoming';
        slot.setAttribute('aria-label',labels[k]+' upcoming'+(cd?' in '+cd.replace(/ left$/,'') : ''));
      }else{
        status.textContent='';
        slot.removeAttribute('aria-label');
      }
    });
  }
  syncUpcoming();
  setInterval(syncUpcoming,500);
  const pills=document.getElementById('adhanPills');
  if(pills) new MutationObserver(syncUpcoming).observe(pills,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
})();

;

/* ── SOURCE SCRIPT: tarbiyah-quicklinks-row-icons-v15 ── */
(function(){
  const root=document.getElementById('navLinksDropdown'); if(!root) return;
  const icons={
    'Scholars':'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="2.7"/><path d="M7.4 19v-.9a4.6 4.6 0 0 1 9.2 0v.9M6 5h4M14 5h4"/></svg>',
    'Adhkār Sets':'<svg viewBox="0 0 24 24"><path d="M17.7 17.2a7.4 7.4 0 1 0-11.4 0"/><circle cx="12" cy="4.5" r="1"/><circle cx="18" cy="8" r="1"/><circle cx="18" cy="14" r="1"/><circle cx="6" cy="8" r="1"/><circle cx="6" cy="14" r="1"/></svg>',
    'Tasbīḥ':'<svg viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="16" rx="3"/><rect x="9" y="7" width="6" height="3" rx="1"/><circle cx="12" cy="15" r="2"/></svg>',
    'Hasanāt':'<svg viewBox="0 0 24 24"><path d="M12 20c-4.1-2.3-7-5-7-8.7A4 4 0 0 1 12 8.7a4 4 0 0 1 7 2.6c0 3.7-2.9 6.4-7 8.7Z"/></svg>',
    'Fasting Companion':'<svg viewBox="0 0 24 24"><path d="M15.6 4.2a7.7 7.7 0 1 0 4.2 11.9 8.3 8.3 0 0 1-4.2-11.9Z"/><path d="m18.3 5.3.5 1.1 1.2.2-.9.8.3 1.2-1.1-.6-1.1.6.2-1.2-.9-.8 1.3-.2Z"/></svg>',
    'Hijri Calendar':'<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M7 3.5v3M17 3.5v3M4 9h16"/><path d="M15 12a3.4 3.4 0 1 0 1.8 5.2A3.7 3.7 0 0 1 15 12Z"/></svg>',
    'Get in Touch':'<svg viewBox="0 0 24 24"><path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/></svg>',
    "What's New":'<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="8"/></svg>',
    'Install Tarbiyah':'<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 19h14"/></svg>',
    'Site Info':'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.01"/></svg>'
  };
  root.querySelectorAll('.nsd-row').forEach(row=>{
    if(row.querySelector('.ql-row-icon')) return;
    const t=row.querySelector('.nsd-row-title'); if(!t) return;
    const key=Object.keys(icons).find(k=>t.textContent.trim().startsWith(k));
    if(!key) return;
    row.insertAdjacentHTML('afterbegin','<span class="ql-row-icon" aria-hidden="true">'+icons[key]+'</span>');
  });
})();

;

/* ── SOURCE SCRIPT: tarbiyah-panels-v21-outside-close ── */
/* One canonical outside-tap rule for Settings, Atmosphere, and Quick Links.
   A tap inside the active panel (or on its own trigger) does nothing; any other tap closes it. */
(function(){
  if(window.__tarbiyahUnifiedPanelOutsideCloseV21) return;
  window.__tarbiyahUnifiedPanelOutsideCloseV21=true;
  document.addEventListener('click',function(e){
    const target=e.target;
    if(!target || !target.closest) return;

    const settingsOverlay=document.getElementById('settingsOverlay');
    const settingsSheet=settingsOverlay&&settingsOverlay.querySelector('#settingsSheet');
    if(settingsOverlay&&settingsOverlay.classList.contains('open')){
      const insideSettings=settingsSheet&&settingsSheet.contains(target);
      const onSettingsTrigger=!!target.closest('.nav-settings-trigger,.mobile-settings-launcher');
      if(!insideSettings&&!onSettingsTrigger) closeSettings();
    }

    const wxPanel=document.getElementById('trbAtmosphere');
    const wxCard=document.getElementById('trbAtmosphereDialog');
    const wxTrigger=target.closest('.nav-atmosphere-action,#navWeatherBtn');
    if(wxPanel&&wxPanel.classList.contains('open')){
      const insideWeather=wxCard&&wxCard.contains(target);
      if(!insideWeather&&!wxTrigger) closeWeather();
    }

    const linksIcon=document.getElementById('navLinksIcon');
    const linksPanel=document.getElementById('navLinksDropdown');
    const linksTrigger=linksIcon&&linksIcon.querySelector('.nav-explore-trigger');
    if(linksIcon&&linksIcon.classList.contains('open')){
      const insideLinks=linksPanel&&linksPanel.contains(target);
      const onLinksTrigger=linksTrigger&&linksTrigger.contains(target);
      if(!insideLinks&&!onLinksTrigger) closeNavLinks();
    }
  },false);
})();
