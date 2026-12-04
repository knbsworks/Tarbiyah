
/* ── SOURCE SCRIPT: inline-script-04 ── */
/* ── Legal Modals ── */
function openLegalModal(id){ const el=document.getElementById(id); el.style.display='flex'; requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('open'))); document.body.style.overflow='hidden'; }
function openPrivacyModal(){ openSettingsInformation('privacy-policy'); }
function openTermsModal(){ openLegalModal('termsModal'); }
function openDisclaimerModal(){ openLegalModal('disclaimerModal'); }
function closeLegalModal(id){ const el=document.getElementById(id); el.classList.remove('open'); setTimeout(()=>{ el.style.display='none'; },320); document.body.style.overflow=''; }
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ ['termsModal','disclaimerModal'].forEach(id=>{ const el=document.getElementById(id); if(el&&el.classList.contains('open')) closeLegalModal(id); }); } });

;

/* ── SOURCE SCRIPT: settings-responsive-rebuild ── */
/* ── Settings · isolated responsive workspace ── */
let settingsDetailOpen = null;
let settingsSubViewOpen = null;
let settingsSubViewLastFocus = null;
let settingsLastFocus = null;
let settingsResetLastFocus = null;
let settingsLockedScrollX = 0;
let settingsLockedScrollY = 0;
let settingsScrollGuardActive = false;
let settingsDetailMotionTimer = 0;
let settingsSubViewMotionTimer = 0;
const SETTINGS_MOTION_MS = 270;
const settingsDesktopMedia = window.matchMedia ? window.matchMedia('(min-width: 800px)') : null;

function settingsReducedMotion(){
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function settingsIsDesktop(){
  return !!(settingsDesktopMedia && settingsDesktopMedia.matches);
}

function settingsOverlayEl(){ return document.getElementById('settingsOverlay'); }
function settingsDialogEl(){ return document.getElementById('settingsSheet'); }

function lockSettingsPagePosition(){
  settingsLockedScrollX=window.scrollX||window.pageXOffset||0;
  settingsLockedScrollY=window.scrollY||window.pageYOffset||0;
  settingsScrollGuardActive=true;
  document.documentElement.classList.add('trb-settings-lock');
  document.body.classList.add('trb-settings-lock');
}

function unlockSettingsPagePosition(){
  settingsScrollGuardActive=false;
  document.documentElement.classList.remove('trb-settings-lock');
  document.body.classList.remove('trb-settings-lock');
}

function holdSettingsPagePosition(){
  if(!settingsScrollGuardActive) return;
  const x=window.scrollX||window.pageXOffset||0;
  const y=window.scrollY||window.pageYOffset||0;
  if(Math.abs(x-settingsLockedScrollX)>.5||Math.abs(y-settingsLockedScrollY)>.5){
    window.scrollTo(settingsLockedScrollX,settingsLockedScrollY);
  }
}

function preventSettingsScrollLeak(event){
  const overlay=settingsOverlayEl();
  if(!overlay||overlay.hidden||!overlay.classList.contains('open')) return;
  const target=event.target instanceof Element?event.target:null;
  const scroller=target?.closest('.trb-settings-nav-pane,.trb-settings-detail-scroll,.trb-settings-subview-scroll,.trb-settings-overview');
  if(!scroller) event.preventDefault();
}

function syncSettingsTriggerState(open){
  document.querySelectorAll('.nav-settings-trigger,.mobile-settings-launcher').forEach(el=>{
    el.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

function setSettingsNavCurrent(key){
  document.querySelectorAll('[data-settings-section]').forEach(btn=>{
    if(btn.dataset.settingsSection === key) btn.setAttribute('aria-current','page');
    else btn.removeAttribute('aria-current');
  });
}

function setSettingsBaseInert(parent, inert){
  if(!parent) return;
  const header=parent.querySelector(':scope > .trb-settings-detail-header');
  const scroll=parent.querySelector(':scope > .trb-settings-detail-scroll');
  [header,scroll].forEach(el=>{ if(el) el.inert=!!inert; });
}

function resetSettingsSubViews(){
  window.clearTimeout(settingsSubViewMotionTimer);
  document.querySelectorAll('[data-settings-subview]').forEach(view=>{
    view.hidden=true;
    view.inert=true;
    view.classList.remove('is-leaving');
    view.setAttribute('aria-hidden','true');
    const parent=view.closest('[data-settings-detail]');
    parent?.classList.remove('is-subview-open');
    setSettingsBaseInert(parent,false);
  });
  settingsSubViewOpen=null;
  settingsSubViewLastFocus=null;
}

function resetSettingsDetails(){
  window.clearTimeout(settingsDetailMotionTimer);
  resetSettingsSubViews();
  document.querySelectorAll('[data-settings-detail]').forEach(view=>{
    view.hidden=true;
    view.classList.remove('trb-settings-detail-entering');
    view.setAttribute('aria-hidden','true');
  });
  const dialog=settingsDialogEl();
  if(dialog) dialog.classList.remove('is-detail-open');
  const nav=document.getElementById('settingsHomeView');
  const content=document.getElementById('settingsContent');
  if(nav){nav.inert=false;nav.setAttribute('aria-hidden','false');}
  if(content){
    const desktop=settingsIsDesktop();
    content.inert=!desktop;
    content.setAttribute('aria-hidden',desktop?'false':'true');
  }
  const overview=document.getElementById('settingsOverview');
  if(overview) overview.setAttribute('aria-hidden','false');
  settingsDetailOpen=null;
  setSettingsNavCurrent(null);
}

function openSettingsDetail(key, options){
  resetSettingsSubViews();
  window.clearTimeout(settingsDetailMotionTimer);
  const next=document.getElementById('settingsDetail-'+key);
  const dialog=settingsDialogEl();
  if(!next || !dialog) return;

  document.querySelectorAll('[data-settings-detail]').forEach(view=>{
    const active=view===next;
    view.hidden=!active;
    view.classList.remove('trb-settings-detail-entering');
    view.setAttribute('aria-hidden',active?'false':'true');
  });

  settingsDetailOpen=key;
  setSettingsNavCurrent(key);
  const overview=document.getElementById('settingsOverview');
  if(overview) overview.setAttribute('aria-hidden','true');

  const nav=document.getElementById('settingsHomeView');
  const content=document.getElementById('settingsContent');
  if(!settingsIsDesktop()){
    if(nav){nav.inert=true;nav.setAttribute('aria-hidden','true');}
    if(content){content.inert=false;content.setAttribute('aria-hidden','false');}
    void dialog.offsetWidth;
    dialog.classList.add('is-detail-open');
  }else{
    if(nav){nav.inert=false;nav.setAttribute('aria-hidden','false');}
    if(content){content.inert=false;content.setAttribute('aria-hidden','false');}
    dialog.classList.add('is-detail-open');
  }

  const scroller=next.querySelector('.trb-settings-detail-scroll');
  if(scroller) scroller.scrollTop=0;
  if(key==='atmosphere') syncSettingsSkyPreview();
  if(key==='app') syncSettingsPwaStatus();

  const shouldFocus=!(options&&options.focus===false);
  if(shouldFocus && !settingsIsDesktop()){
    setTimeout(()=>next.querySelector('[data-settings-back]')?.focus({preventScroll:true}),settingsReducedMotion()?20:SETTINGS_MOTION_MS+20);
  }
}

function closeSettingsDetail(){
  if(!settingsDetailOpen) return;
  const previous=settingsDetailOpen;
  const dialog=settingsDialogEl();
  const nav=document.getElementById('settingsHomeView');
  const content=document.getElementById('settingsContent');

  if(settingsIsDesktop()){
    resetSettingsDetails();
    setTimeout(()=>document.querySelector('[data-settings-section="'+previous+'"]')?.focus({preventScroll:true}),30);
    return;
  }

  window.clearTimeout(settingsDetailMotionTimer);
  settingsDetailOpen=null;
  setSettingsNavCurrent(null);
  dialog?.classList.remove('is-detail-open');
  if(nav){nav.inert=false;nav.setAttribute('aria-hidden','false');}
  if(content){content.inert=true;content.setAttribute('aria-hidden','true');}

  const finish=()=>{
    document.querySelectorAll('[data-settings-detail]').forEach(view=>{
      view.hidden=true;
      view.setAttribute('aria-hidden','true');
    });
    document.getElementById('settingsOverview')?.setAttribute('aria-hidden','false');
    try{document.querySelector('[data-settings-section="'+previous+'"]')?.focus({preventScroll:true});}catch(_e){}
  };
  if(settingsReducedMotion()) finish();
  else settingsDetailMotionTimer=window.setTimeout(finish,SETTINGS_MOTION_MS+20);
}

function openSettingsSubView(key, options){
  const next=document.querySelector('[data-settings-subview="'+key+'"]');
  if(!next) return;
  const parent=next.closest('[data-settings-detail]');
  if(!parent) return;
  const parentKey=parent.dataset.settingsDetail;
  if(settingsDetailOpen!==parentKey) openSettingsDetail(parentKey,{focus:false});

  resetSettingsSubViews();
  window.clearTimeout(settingsSubViewMotionTimer);
  settingsSubViewLastFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
  next.hidden=false;
  next.inert=false;
  next.classList.remove('is-leaving');
  next.setAttribute('aria-hidden','false');
  setSettingsBaseInert(parent,true);
  const scroller=next.querySelector('.trb-settings-subview-scroll');
  if(scroller) scroller.scrollTop=0;
  settingsSubViewOpen=key;

  void next.offsetWidth;
  requestAnimationFrame(()=>parent.classList.add('is-subview-open'));

  const shouldFocus=!(options&&options.focus===false);
  if(shouldFocus){
    setTimeout(()=>next.querySelector('[data-settings-subview-back]')?.focus({preventScroll:true}),settingsReducedMotion()?20:SETTINGS_MOTION_MS+20);
  }
}

function closeSettingsSubView(restoreFocus=true){
  if(!settingsSubViewOpen) return;
  const previous=settingsSubViewOpen;
  const view=document.querySelector('[data-settings-subview="'+previous+'"]');
  const parent=view?.closest('[data-settings-detail]');
  const target=settingsSubViewLastFocus;
  settingsSubViewOpen=null;
  settingsSubViewLastFocus=null;
  window.clearTimeout(settingsSubViewMotionTimer);

  if(!view||!parent){
    resetSettingsSubViews();
    return;
  }

  view.inert=true;
  view.setAttribute('aria-hidden','true');
  view.classList.add('is-leaving');
  parent.classList.remove('is-subview-open');
  setSettingsBaseInert(parent,false);

  const finish=()=>{
    view.hidden=true;
    view.classList.remove('is-leaving');
    if(!restoreFocus) return;
    const fallback=document.querySelector('[data-settings-action="'+previous+'"]');
    const focusTarget=target&&document.contains(target)?target:fallback;
    try{focusTarget?.focus({preventScroll:true});}catch(_e){}
  };
  if(settingsReducedMotion()) finish();
  else settingsSubViewMotionTimer=window.setTimeout(finish,SETTINGS_MOTION_MS+20);
}

function openSettingsInformation(key){
  const overlay=settingsOverlayEl();
  const alreadyOpen=!!(overlay&&!overlay.hidden&&overlay.classList.contains('open'));
  if(!alreadyOpen) openSettings();
  openSettingsDetail('privacy',{focus:false});
  openSettingsSubView(key);
}

function openSiteInfo(){
  openSettingsInformation('site-info');
}

function syncSettingsPwaStatus(){
  const el=document.getElementById('settingsPwaStatus');
  if(!el) return;
  const standalone=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone===true;
  el.textContent=standalone?'Installed · running as an app':'Available where supported by your browser';
  const hub=document.getElementById('settingsHubStatus-app');
  if(hub) hub.textContent=standalone?'Installed':'Install & app status';
}

function syncSettingsSkyPreview(){
  const preview=document.getElementById('settingsSkyPreview');
  if(!preview) return;
  const stars=document.getElementById('settingsPreviewStars');
  const meteor=document.getElementById('settingsPreviewMeteor');
  const label=document.getElementById('settingsSkyPreviewLabel');
  const vis=document.getElementById('skyVisToggle')?.classList.contains('on')!==false;
  const freq=+(document.getElementById('skyFreqSlider')?.value||2);
  const speed=+(document.getElementById('skySpeedSlider')?.value||2);
  const trail=+(document.getElementById('skyTrailSlider')?.value||2);
  const bright=+(document.getElementById('skyBrightSlider')?.value||2);
  const dens=+(document.getElementById('skyDensSlider')?.value||2);

  if(stars){
    stars.style.opacity=vis?String(.28+bright*.16):'0';
    const all=[...stars.children];
    const ratio=[.28,.45,.62,.8,1][dens]||.62;
    all.forEach((node,index)=>{ node.hidden=index/all.length>=ratio; });
  }
  if(meteor){
    meteor.style.opacity=vis&&freq>0?String(.28+freq*.1):'0';
    meteor.style.width=(38+trail*18)+'px';
    meteor.style.animationDuration=(4.4-speed*.55)+'s';
  }
  if(label) label.textContent=!vis?'Hidden':(['Quiet','Soft','Balanced','Lively','Vivid'][Math.max(freq,bright,dens)]||'Balanced');
}

function syncSettingsHubSummary(){
  try{
    const pm=document.getElementById('prayerMethodSelect');
    const prayer=document.getElementById('settingsHubStatus-prayer');
    if(prayer&&pm) prayer.textContent=pm.options[pm.selectedIndex]?.text||'Prayer preferences';

    const clock=document.getElementById('settingsHubStatus-clock');
    if(clock){
      const displayIds=['clockAnalogToggle','clockDigitalToggle','clockGregorianToggle','clockHijriToggle'];
      const shown=displayIds.reduce((total,id)=>total+(document.getElementById(id)?.classList.contains('on')?1:0),0);
      clock.textContent=shown===0?'Al-Yawm · all hidden':'Al-Yawm · '+shown+' of 4 shown';
    }

    const experience=document.getElementById('settingsHubStatus-experience');
    if(experience){
      const vib=document.getElementById('vibToggle')?.classList.contains('on');
      const effect=document.getElementById('effectToggle')?.classList.contains('on');
      experience.textContent=(vib?'Haptics on':'Haptics off')+' · '+(effect?'Effects on':'Effects off');
    }

    const atmosphere=document.getElementById('settingsHubStatus-atmosphere');
    if(atmosphere) atmosphere.textContent=document.getElementById('skyVisToggle')?.classList.contains('on')?'Sky enabled':'Sky hidden';

    const progress=document.getElementById('settingsHubStatus-progress');
    if(progress){
      const name=document.getElementById('settingsNameLabel')?.textContent?.trim();
      progress.textContent=name&&name!=='—'&&name!=='Not set'?'Profile · '+name:'Local progress & backups';
    }

    const privacy=document.getElementById('settingsHubStatus-privacy');
    if(privacy) privacy.textContent='Local-first · analytics disclosed';
    const about=document.getElementById('settingsHubStatus-about');
    if(about) about.textContent='v6.6 · Crafted by KnB\'s';
    syncSettingsPwaStatus();
  }catch(_e){}
}

function readTarbiyahName(){
  try{
    const raw=localStorage.getItem('trb_name');
    if(!raw) return '';
    try{return JSON.parse(raw);}catch(_e){return raw;}
  }catch(_e){return '';}
}

function syncSettingsState(){
  const vib=document.getElementById('vibToggle');
  const effect=document.getElementById('effectToggle');
  if(vib && typeof vibrationOn!=='undefined'){
    vib.classList.toggle('on',!!vibrationOn);
    vib.setAttribute('aria-checked',String(!!vibrationOn));
  }
  if(effect && typeof effectOn!=='undefined'){
    effect.classList.toggle('on',!!effectOn);
    effect.setAttribute('aria-checked',String(!!effectOn));
  }

  try{
    const saved=localStorage.getItem('tarbiyah_pmethod');
    const select=document.getElementById('prayerMethodSelect');
    if(saved&&select) select.value=saved;
  }catch(_e){}

  const nameLabel=document.getElementById('settingsNameLabel');
  if(nameLabel) nameLabel.textContent=readTarbiyahName()||'Not set';

  const locLabel=document.getElementById('settingsLocationLabel');
  const locLine=document.getElementById('hnLocationLine');
  if(locLabel&&locLine&&locLine.textContent.trim()) locLabel.textContent=locLine.textContent.trim();

  syncSettingsHubSummary();
  syncSettingsSkyPreview();
}

function openSettings(){
  const overlay=settingsOverlayEl();
  const dialog=settingsDialogEl();
  if(!overlay||!dialog) return;

  if(typeof closeNavLinks==='function') closeNavLinks();
  if(typeof closeWeather==='function') closeWeather();
  if(typeof closeExplorePanel==='function') closeExplorePanel();

  settingsLastFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
  resetSettingsDetails();
  syncSettingsState();

  overlay.hidden=false;
  overlay.setAttribute('aria-hidden','false');
  lockSettingsPagePosition();
  syncSettingsTriggerState(true);

  requestAnimationFrame(()=>{
    overlay.classList.add('open');
    setTimeout(()=>dialog.focus({preventScroll:true}),60);
  });
}

function closeSettings(){
  const overlay=settingsOverlayEl();
  if(!overlay||overlay.hidden) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden','true');
  closeSettingsResetConfirm(false);
  unlockSettingsPagePosition();
  syncSettingsTriggerState(false);

  setTimeout(()=>{
    if(!overlay.classList.contains('open')){
      overlay.hidden=true;
      resetSettingsDetails();
    }
  },230);

  const returnFocus=settingsLastFocus;
  settingsLastFocus=null;
  setTimeout(()=>{
    if(returnFocus&&document.contains(returnFocus)){
      try{returnFocus.focus({preventScroll:true});}catch(_e){}
    }
  },240);
}

function openSettingsNamePanel(){
  const overlay=document.getElementById('hnmOverlay');
  if(overlay) overlay.classList.add('from-settings');
  if(window.hnChangeName) window.hnChangeName();
}

function openSettingsResetConfirm(){
  const overlay=document.getElementById('settingsResetConfirm');
  if(!overlay) return;
  settingsResetLastFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden','false');
  setTimeout(()=>overlay.querySelector('.trb-settings-confirm')?.focus({preventScroll:true}),50);
}

function closeSettingsResetConfirm(restoreFocus=true){
  const overlay=document.getElementById('settingsResetConfirm');
  if(!overlay) return;
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden','true');
  const target=settingsResetLastFocus;
  settingsResetLastFocus=null;
  if(restoreFocus&&target&&document.contains(target)) setTimeout(()=>target.focus({preventScroll:true}),30);
}

function confirmSettingsReset(){
  closeSettingsResetConfirm(false);
  if(window.hnReset) window.hnReset(true);
  setTimeout(syncSettingsState,60);
}

function savePrayerMethod(value){
  try{localStorage.setItem('tarbiyah_pmethod',value);}catch(_e){}
  if(window._lastLat&&window._lastLon&&typeof loadPrayerTimes==='function') loadPrayerTimes(window._lastLat,window._lastLon);
  syncSettingsHubSummary();
}

function refreshLocation(){
  const label=document.getElementById('settingsLocationLabel');
  const button=document.getElementById('settingsLocationRefresh');
  const locLine=document.getElementById('hnLocationLine');
  if(label) label.textContent='Detecting…';
  if(button){button.disabled=true;button.setAttribute('aria-busy','true');}

  const finish=(text)=>{
    if(label&&text) label.textContent=text;
    if(button){button.disabled=false;button.removeAttribute('aria-busy');}
    syncSettingsHubSummary();
  };

  if(!navigator.geolocation){
    finish('Location is not supported by this browser');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    pos=>{
      if(typeof loadPrayerTimes==='function') loadPrayerTimes(pos.coords.latitude,pos.coords.longitude);
      const syncLocation=()=>{
        const current=locLine?.textContent?.trim();
        finish(current&&current!=='Locating…'?current:'Location refreshed');
      };
      setTimeout(syncLocation,700);
    },
    ()=>finish('Location unavailable — keeping the current/default location'),
    {enableHighAccuracy:true,timeout:10000,maximumAge:0}
  );
}

function settingsFocusable(container){
  return [...container.querySelectorAll('button:not([disabled]),select:not([disabled]),input:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])')]
    .filter(el=>!el.hidden&&!el.closest('[inert]')&&!el.closest('[aria-hidden="true"]')&&el.offsetParent!==null);
}

function handleSettingsKeydown(event){
  const overlay=settingsOverlayEl();
  if(!overlay||overlay.hidden||!overlay.classList.contains('open')) return;

  const reset=document.getElementById('settingsResetConfirm');
  if(event.key==='Escape'){
    if(reset?.classList.contains('open')){
      event.preventDefault();
      closeSettingsResetConfirm();
      return;
    }
    const nestedLayer=document.querySelector('#hnmOverlay.open,.install-overlay.open,.legal-overlay.open,.rmodal-overlay.open,.scholar-modal-overlay.open,.dial-modal-overlay.open');
    if(nestedLayer) return;
    if(settingsSubViewOpen){
      event.preventDefault();
      closeSettingsSubView();
      return;
    }
    if(settingsDetailOpen&&!settingsIsDesktop()){
      event.preventDefault();
      closeSettingsDetail();
      return;
    }
    event.preventDefault();
    closeSettings();
    return;
  }

  if(event.key!=='Tab') return;
  const trap=reset?.classList.contains('open')?reset.querySelector('.trb-settings-confirm'):settingsDialogEl();
  if(!trap) return;
  const focusable=settingsFocusable(trap);
  if(!focusable.length){event.preventDefault();trap.focus();return;}
  const first=focusable[0];
  const last=focusable[focusable.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
}

function handleSettingsClick(event){
  const overlay=settingsOverlayEl();
  if(!overlay) return;
  if(event.target===overlay){closeSettings();return;}

  const close=event.target.closest('[data-settings-close]');
  if(close){closeSettings();return;}

  const subBack=event.target.closest('[data-settings-subview-back]');
  if(subBack){closeSettingsSubView();return;}

  const back=event.target.closest('[data-settings-back]');
  if(back){closeSettingsDetail();return;}

  const nav=event.target.closest('[data-settings-section]');
  if(nav){openSettingsDetail(nav.dataset.settingsSection);return;}

  const toggle=event.target.closest('[data-settings-toggle]');
  if(toggle){
    const type=toggle.dataset.settingsToggle;
    if(type==='clock-seconds'&&window.toggleClockSeconds) window.toggleClockSeconds();
    else if(type==='clock-analog'&&window.toggleClockAnalog) window.toggleClockAnalog();
    else if(type==='clock-digital'&&window.toggleClockDigital) window.toggleClockDigital();
    else if(type==='clock-gregorian'&&window.toggleClockGregorian) window.toggleClockGregorian();
    else if(type==='clock-hijri'&&window.toggleClockHijri) window.toggleClockHijri();
    else if(type==='clock-hand'&&window.toggleClockSecHand) window.toggleClockSecHand();
    else if(type==='vibration'&&typeof toggleVibration==='function') toggleVibration();
    else if(type==='effect'&&typeof toggleEffect==='function') toggleEffect();
    else if(type==='sky'&&window.skyToggleVis) window.skyToggleVis();
    setTimeout(()=>{syncSettingsHubSummary();syncSettingsSkyPreview();},0);
    return;
  }

  const action=event.target.closest('[data-settings-action]');
  if(action){
    const name=action.dataset.settingsAction;
    if(name==='refresh-location') refreshLocation();
    else if(name==='edit-name') openSettingsNamePanel();
    else if(name==='export-progress'&&window.hnExport) window.hnExport();
    else if(name==='import-progress'&&window.hnImportTrigger) window.hnImportTrigger();
    else if(name==='reset-progress') openSettingsResetConfirm();
    else if(name==='launch-meteor'&&window.skyLaunchNow) window.skyLaunchNow();
    else if(name==='reset-sky'&&window.skyResetDefaults){window.skyResetDefaults();syncSettingsSkyPreview();syncSettingsHubSummary();}
    else if(name==='install-app'&&window.installTarbiyah) {closeSettings();setTimeout(()=>window.installTarbiyah(),240);}
    else if(name==='privacy-policy') openSettingsSubView('privacy-policy');
    else if(name==='site-info') openSettingsSubView('site-info');
    else if(name==='privacy-contact'){
      closeSettings();
      setTimeout(()=>{
        const target=document.getElementById('contact');
        if(target){
          if(typeof window.tarbiyahScrollToSection==='function') window.tarbiyahScrollToSection('contact',{updateHash:true});
          else target.scrollIntoView({behavior:'smooth',block:'start'});
        }
      },260);
    }
    return;
  }

  if(event.target.closest('[data-settings-reset-cancel]')){closeSettingsResetConfirm();return;}
  if(event.target.closest('[data-settings-reset-confirm]')){confirmSettingsReset();}
}

function handleSettingsChange(event){
  if(event.target.id==='prayerMethodSelect') savePrayerMethod(event.target.value);
  else if(event.target.id==='clockFormatSelect'&&window.saveClockSetting) window.saveClockSetting('format',event.target.value);
  setTimeout(syncSettingsHubSummary,0);
}

function handleSettingsInput(event){
  const slider=event.target.closest('[data-settings-sky-range]');
  if(!slider) return;
  if(window.skyApply) window.skyApply(slider.hasAttribute('data-settings-sky-rebuild'));
  requestAnimationFrame(syncSettingsSkyPreview);
}

function bindSettingsOfficialCursor(dialog){
  if(!dialog||!window.matchMedia||!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const dot=document.getElementById('cursor');
  const ring=document.getElementById('cursorRing');
  if(!dot||!ring) return;
  const interactive='a,button,select,input[type="range"],input[type="file"],[role="button"]';
  const closestInteractive=node=>node instanceof Element?node.closest(interactive):null;

  dialog.addEventListener('mouseover',event=>{
    const current=closestInteractive(event.target);
    if(!current||closestInteractive(event.relatedTarget)===current) return;
    dot.classList.add('big');
    ring.classList.add('big');
  });
  dialog.addEventListener('mouseout',event=>{
    const current=closestInteractive(event.target);
    if(!current||closestInteractive(event.relatedTarget)===current) return;
    dot.classList.remove('big');
    ring.classList.remove('big');
  });
}

(function initSettingsRebuild(){
  const overlay=settingsOverlayEl();
  const dialog=settingsDialogEl();
  if(!overlay||!dialog||overlay.dataset.settingsBound==='1') return;
  overlay.dataset.settingsBound='1';

  // The global Tarbiyah modal guard deliberately stops click bubbling at
  // #settingsSheet. Keep backdrop handling on the overlay, but capture
  // Settings interactions at the dialog itself so buttons remain fully
  // functional without weakening the site's click-through protection.
  overlay.addEventListener('click',event=>{
    if(event.target===overlay) closeSettings();
  });
  dialog.addEventListener('click',handleSettingsClick,true);
  dialog.addEventListener('change',handleSettingsChange);
  dialog.addEventListener('input',handleSettingsInput);
  bindSettingsOfficialCursor(dialog);
  overlay.addEventListener('wheel',preventSettingsScrollLeak,{passive:false});
  overlay.addEventListener('touchmove',preventSettingsScrollLeak,{passive:false});
  window.addEventListener('scroll',holdSettingsPagePosition,{passive:true});
  document.addEventListener('keydown',handleSettingsKeydown);

  if(settingsDesktopMedia&&settingsDesktopMedia.addEventListener){
    settingsDesktopMedia.addEventListener('change',()=>{
      if(!overlay.classList.contains('open')) return;
      if(settingsDetailOpen) openSettingsDetail(settingsDetailOpen,{focus:false});
    });
  }
})();

/* Quick Links compatibility retained; only the Settings workspace was rebuilt. */
function toggleNavLinks(e){
  e.preventDefault();
  const icon=document.getElementById('navLinksIcon');
  if(!icon) return;
  const willOpen=!icon.classList.contains('open');
  if(willOpen){closeSettings();if(typeof closeWeather==='function')closeWeather();}
  icon.classList.toggle('open',willOpen);
  icon.querySelector('a')?.setAttribute('aria-expanded',String(willOpen));
}

function closeNavLinks(){
  const icon=document.getElementById('navLinksIcon');
  if(!icon) return;
  icon.classList.remove('open');
  icon.querySelector('a')?.setAttribute('aria-expanded','false');
}

document.addEventListener('DOMContentLoaded',()=>{
  const overlay=document.getElementById('hnmOverlay');
  if(!overlay) return;
  new MutationObserver(()=>{
    if(!overlay.classList.contains('open')){
      setTimeout(()=>{if(!overlay.classList.contains('open'))overlay.classList.remove('from-settings');},360);
      setTimeout(syncSettingsState,40);
    }
  }).observe(overlay,{attributes:true,attributeFilter:['class']});
});

const _origHnChangeName=window.hnChangeName;
window.hnChangeName=function(){
  if(_origHnChangeName) _origHnChangeName();
  setTimeout(()=>{
    const label=document.getElementById('settingsNameLabel');
    if(label) label.textContent=readTarbiyahName()||'Not set';
    syncSettingsHubSummary();
  },500);
};

/* ── SOURCE SCRIPT: tarbiyah-v65-js ── */
/* ══ v6.5 — Hijri Calendar · Fasting Companion · Authentic Duʿāʾ Library ══ */
(function(){
  'use strict';
  const HM = [
    {en:'Muḥarram',ar:'مُحَرَّم'},{en:'Ṣafar',ar:'صَفَر'},{en:'Rabīʿ al-Awwal',ar:'رَبِيع الأَوَّل'},
    {en:'Rabīʿ al-Thānī',ar:'رَبِيع الثَّانِي'},{en:'Jumādā al-Ūlā',ar:'جُمَادَى الأُولَى'},
    {en:'Jumādā al-Ākhirah',ar:'جُمَادَى الآخِرَة'},{en:'Rajab',ar:'رَجَب'},{en:'Shaʿbān',ar:'شَعْبَان'},
    {en:'Ramaḍān',ar:'رَمَضَان'},{en:'Shawwāl',ar:'شَوَّال'},{en:'Dhul-Qaʿdah',ar:'ذُو الْقَعْدَة'},
    {en:'Dhul-Ḥijjah',ar:'ذُو الْحِجَّة'}
  ];
  let hijriState = null;

  function safeInt(v, fallback){ const n=parseInt(v,10); return Number.isFinite(n)?n:fallback; }
  function localHijriFallback(){
    try{
      const p = new Intl.DateTimeFormat('en-u-ca-islamic',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(new Date());
      const get = t => safeInt(p.find(x=>x.type===t)?.value, 0);
      return {day:get('day'),month:get('month'),year:get('year'),source:'Local estimate'};
    }catch(e){ return {day:1,month:1,year:1448,source:'Local estimate'}; }
  }
  function gregLabel(dateObj){
    if(dateObj?.readable) return dateObj.readable;
    return new Intl.DateTimeFormat(undefined,{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
  }
  function eventsForMonth(month){
    const list=[];
    if(month===1) list.push({day:10,label:'ʿĀshūrāʾ'});
    if(month===9) list.push({day:1,label:'Ramaḍān'});
    if(month===10) list.push({day:1,label:'ʿĪd al-Fiṭr',prohibited:true});
    if(month===12){list.push({day:9,label:'ʿArafah'});list.push({day:10,label:'ʿĪd al-Aḍḥā',prohibited:true});list.push({day:11,label:'Tashrīq',prohibited:true});list.push({day:12,label:'Tashrīq',prohibited:true});list.push({day:13,label:'Tashrīq',prohibited:true});}
    return list;
  }
  function renderHijriGrid(day,month,monthDays,firstWeekday,calendarRows){
    const grid=document.getElementById('hijriGrid'); if(!grid) return;
    grid.textContent='';
    const events=eventsForMonth(month), byDay=new Map(events.map(e=>[e.day,e]));
    for(let i=0;i<firstWeekday;i++){ const blank=document.createElement('span'); blank.className='hijri-blank'; grid.appendChild(blank); }
    const days = calendarRows?.length || monthDays || 30;
    for(let d=1;d<=days;d++){
      const el=document.createElement('span'); el.className='hijri-day'; el.textContent=d;
      if(d===day) el.classList.add('today');
      if([13,14,15].includes(d) && !(month===12 && d===13)) el.classList.add('white-day');
      const ev=byDay.get(d); if(ev){el.classList.add(ev.prohibited?'prohibited':'special');el.title=ev.label;}
      grid.appendChild(el);
    }
  }
  function renderEvents(month){
    const box=document.getElementById('hijriEvents'); if(!box) return; box.textContent='';
    const items=[];
    if(month!==12) items.push({day:'13–15',label:'Ayyām al-Bīḍ'});
    eventsForMonth(month).forEach(e=>items.push({day:e.day,label:e.label}));
    if(month===10) items.push({day:'2–end',label:'Six Shawwāl fasts may be observed'});
    if(!items.length) items.push({day:'☾',label:'Keep an eye on local moon-sighting announcements'});
    items.forEach(e=>{const s=document.createElement('span');s.className='hijri-event';const b=document.createElement('strong');b.textContent=e.day+' ';s.appendChild(b);s.appendChild(document.createTextNode(e.label));box.appendChild(s);});
  }
  async function enrichHijriCalendar(month,year,currentDay){
    try{
      const r=await fetch(`https://api.aladhan.com/v1/hToGCalendar/${month}/${year}`,{mode:'cors'});
      const j=await r.json();
      if(!j || !Array.isArray(j.data) || !j.data.length) return;
      const rows=j.data;
      const firstGreg=rows[0]?.gregorian;
      let firstWeekday=0;
      if(firstGreg?.date){
        const [dd,mm,yy]=firstGreg.date.split('-').map(Number);
        firstWeekday=new Date(yy,mm-1,dd).getDay();
      }
      renderHijriGrid(currentDay,month,rows.length,firstWeekday,rows);
    }catch(e){}
  }
  function updateHijriUI(dateObj){
    const h=dateObj?.hijri;
    const f=localHijriFallback();
    const day=safeInt(h?.day,f.day), month=safeInt(h?.month?.number,f.month), year=safeInt(h?.year,f.year);
    const m=HM[month-1]||{en:h?.month?.en||'Hijri',ar:h?.month?.ar||''};
    hijriState={day,month,year};
    const byId=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
    byId('hijriBigDay',day); byId('hijriMonthName',`${m.en} · ${m.ar}`); byId('hijriYear',`${year} AH`); byId('hijriGregorian',gregLabel(dateObj)); byId('hijriCalTitle',`${m.en} ${year}`);
    const src=document.getElementById('hijriSourcePill'); if(src) src.textContent=h?'AlAdhan calendar':'Local estimate';
    const firstWeekday=(new Date().getDay()-((day-1)%7)+7)%7;
    const monthDays=safeInt(h?.month?.days,30)||30;
    renderHijriGrid(day,month,monthDays,firstWeekday);
    renderEvents(month);
    if(h) enrichHijriCalendar(month,year,day);
    updateFastingStatus(day,month,year,dateObj);
    updateRamadanCountdown(month,year);
  }

  function daysUntilWeekday(target){
    const now=new Date(); const delta=(target-now.getDay()+7)%7; return delta;
  }
  function nextMonThu(){
    const dm=daysUntilWeekday(1), dt=daysUntilWeekday(4);
    let d;
    if(dm===0||dt===0) d=0; else d=Math.min(dm||7,dt||7);
    const x=new Date(); x.setDate(x.getDate()+d);
    return {days:d,label:new Intl.DateTimeFormat(undefined,{weekday:'long',day:'numeric',month:'short'}).format(x)};
  }
  function fastingVerdict(day,month){
    if(month===10&&day===1) return {title:'ʿĪd al-Fiṭr',text:'Fasting is not observed on the day of ʿĪd al-Fiṭr.',status:'Do not fast',cls:'no-fast'};
    if(month===12&&day===10) return {title:'ʿĪd al-Aḍḥā',text:'Fasting is not observed on the day of ʿĪd al-Aḍḥā.',status:'Do not fast',cls:'no-fast'};
    if(month===12&&day>=11&&day<=13) return {title:'Days of Tashrīq',text:'These are days of eating, drinking and remembrance; do not treat them as ordinary voluntary fast days.',status:'Do not fast',cls:'no-fast'};
    if(month===9) return {title:`Ramaḍān · Day ${day}`,text:'Ramaḍān fasting is obligatory for those upon whom it is due; recognised exemptions still apply.',status:'Ramaḍān',cls:'ramadan'};
    const dow=new Date().getDay(), reasons=[];
    if(dow===1) reasons.push('Monday'); if(dow===4) reasons.push('Thursday');
    if([13,14,15].includes(day) && !(month===12&&day===13)) reasons.push('Ayyām al-Bīḍ');
    if(month===1&&day===10) reasons.push('ʿĀshūrāʾ');
    if(month===12&&day===9) reasons.push('ʿArafah (for non-pilgrims)');
    if(reasons.length) return {title:'A recommended voluntary-fast day',text:`Today aligns with ${reasons.join(' + ')}.`,status:'Opportunity',cls:''};
    if(month===10&&day>1) return {title:'Shawwāl',text:'This month includes the Sunnah of six voluntary fasts after Ramaḍān.',status:'Voluntary',cls:''};
    return {title:'No special fast highlighted today',text:'The next Monday/Thursday or white days can be a simple voluntary-fast opportunity.',status:'Optional',cls:''};
  }
  function updateFastingStatus(day,month,year,dateObj){
    const v=fastingVerdict(day,month), title=document.getElementById('fastTodayTitle'), text=document.getElementById('fastTodayText'), status=document.getElementById('fastTodayStatus');
    if(title)title.textContent=v.title;if(text)text.textContent=v.text;if(status){status.textContent=v.status;status.className='fast-status'+(v.cls?' '+v.cls:'');}
    let n=nextMonThu();
    if(v.cls==='no-fast' && n.days===0){
      const now=new Date(), dow=now.getDay(), jump=dow===1?3:4, x=new Date(now); x.setDate(now.getDate()+jump);
      n={days:jump,label:new Intl.DateTimeFormat(undefined,{weekday:'long',day:'numeric',month:'short'}).format(x)};
    }
    const next=document.getElementById('fastNextDay'); const meta=document.getElementById('fastNextMeta');
    if(next) next.textContent=n.days===0?'Today':n.label;
    if(meta) meta.textContent=n.days===0?'Monday / Thursday opportunity today':`${n.days} day${n.days===1?'':'s'} away · Monday / Thursday`;
  }
  async function updateRamadanCountdown(month,year){
    const val=document.getElementById('fastRamadanCountdown'), meta=document.getElementById('fastRamadanMeta'); if(!val)return;
    if(month===9){val.textContent='Ramaḍān is here';if(meta)meta.textContent='Follow your local authority for the exact beginning and end.';return;}
    const targetYear=month<9?year:year+1;
    try{
      const r=await fetch(`https://api.aladhan.com/v1/hToG/01-09-${targetYear}`,{mode:'cors'}); const j=await r.json(); const gd=j?.data?.gregorian?.date;
      if(!gd) throw new Error('date'); const [dd,mm,yy]=gd.split('-').map(Number); const target=new Date(yy,mm-1,dd); const now=new Date(); now.setHours(0,0,0,0); const days=Math.max(0,Math.round((target-now)/86400000));
      val.textContent=days===0?'Expected today':`${days} day${days===1?'':'s'}`; if(meta)meta.textContent=`Calculated start of 1 Ramaḍān ${targetYear} AH · local moon sighting may differ.`;
    }catch(e){
      if(month===8){const approx=Math.max(1,30-(hijriState?.day||1)+1);val.textContent=`≈ ${approx} days`;if(meta)meta.textContent='Shaʿbān estimate · local moon sighting decides.';}
      else{val.textContent='Shown in Shaʿbān';if(meta)meta.textContent='Countdown appears as Ramaḍān approaches.';}
    }
  }
  function updateFastingTimes(t){
    try{
      const f=parseTime(t.Fajr), m=parseTime(t.Maghrib); const a=document.getElementById('fastSuhurTime'), b=document.getElementById('fastIftarTime');
      if(a)a.textContent=fmt12(f.h,f.m); if(b)b.textContent=fmt12(m.h,m.m);
    }catch(e){}
  }
  window.updateTarbiyahHijriAndFasting=function(dateObj,t){ updateHijriUI(dateObj||null); if(t)updateFastingTimes(t); };

  /* Duʿāʾ library — source-first data, all static and local. */
  const DUAS=[
    {id:'both-worlds',type:'Qurʾānic',cat:['quran','guidance'],title:'Good in this world & the next',ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',tr:'Rabbanā ātinā fi’d-dunyā ḥasanatan wa fi’l-ākhirati ḥasanatan wa qinā ʿadhāban-nār.',en:'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',src:'Qurʾān 2:201',url:'https://quran.com/2/201',tags:'good dunya akhirah fire'},
    {id:'steadfast-heart',type:'Qurʾānic',cat:['quran','guidance'],title:'A steadfast heart',ar:'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً إِنَّكَ أَنتَ الْوَهَّابُ',tr:'Rabbanā lā tuzigh qulūbanā baʿda idh hadaytanā wa hab lanā min ladunka raḥmah, innaka anta’l-Wahhāb.',en:'Our Lord, do not let our hearts deviate after You have guided us. Grant us mercy from Yourself; You are the Bestower.',src:'Qurʾān 3:8',url:'https://quran.com/3/8',tags:'heart guidance mercy steadfast'},
    {id:'prayer-family',type:'Qurʾānic',cat:['quran','family'],title:'Steadfast in prayer',ar:'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ',tr:'Rabbi’jʿalnī muqīmaṣ-ṣalāti wa min dhurriyyatī, rabbanā wa taqabbal duʿāʾ.',en:'My Lord, make me an establisher of prayer, and from my descendants as well. Our Lord, accept my supplication.',src:'Qurʾān 14:40',url:'https://quran.com/14/40',tags:'salah children descendants family prayer'},
    {id:'parents',type:'Qurʾānic',cat:['quran','family'],title:'For parents',ar:'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',tr:'Rabbi’rḥamhumā kamā rabbayānī ṣaghīrā.',en:'My Lord, have mercy upon them as they raised me when I was small.',src:'Qurʾān 17:24',url:'https://quran.com/17/24',tags:'parents mother father mercy'},
    {id:'mercy-guidance',type:'Qurʾānic',cat:['quran','guidance'],title:'Mercy & right guidance',ar:'رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا',tr:'Rabbanā ātinā min ladunka raḥmatan wa hayyiʾ lanā min amrinā rashadā.',en:'Our Lord, grant us mercy from Yourself and guide us rightly through our affair.',src:'Qurʾān 18:10',url:'https://quran.com/18/10',tags:'mercy guidance decision affair youth cave'},
    {id:'ease-speech',type:'Qurʾānic',cat:['quran','guidance','distress'],title:'Ease, confidence & clear speech',ar:'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي',tr:'Rabbi’shraḥ lī ṣadrī, wa yassir lī amrī, waḥlul ʿuqdatan min lisānī, yafqahū qawlī.',en:'My Lord, expand my chest, make my task easy, and loosen the knot from my tongue so they may understand my speech.',src:'Qurʾān 20:25–28',url:'https://quran.com/20/25-28',tags:'speech interview anxiety exam ease confidence'},
    {id:'yunus',type:'Qurʾānic',cat:['quran','distress'],title:'In distress & repentance',ar:'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',tr:'Lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn.',en:'There is no deity except You; glory be to You. Indeed, I have been among the wrongdoers.',src:'Qurʾān 21:87',url:'https://quran.com/21/87',tags:'distress yunus repentance forgiveness difficulty'},
    {id:'evil-promptings',type:'Qurʾānic',cat:['quran','distress'],title:'Protection from evil promptings',ar:'رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ ۝ وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ',tr:'Rabbi aʿūdhu bika min hamazāti’sh-shayāṭīn, wa aʿūdhu bika rabbi an yaḥḍurūn.',en:'My Lord, I seek refuge in You from the promptings of devils, and I seek refuge in You, my Lord, from their presence.',src:'Qurʾān 23:97–98',url:'https://quran.com/23/97-98',tags:'shaytan protection whispers evil waswas'},
    {id:'family-comfort',type:'Qurʾānic',cat:['quran','family'],title:'A family that comforts the eyes',ar:'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',tr:'Rabbanā hab lanā min azwājinā wa dhurriyyātinā qurrata aʿyunin wajʿalnā lil-muttaqīna imāmā.',en:'Our Lord, grant us from our spouses and offspring comfort to our eyes, and make us an example for the righteous.',src:'Qurʾān 25:74',url:'https://quran.com/25/74',tags:'marriage spouse children family righteous'},
    {id:'need-provision',type:'Qurʾānic',cat:['quran','distress'],title:'When in need',ar:'رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',tr:'Rabbi innī limā anzalta ilayya min khayrin faqīr.',en:'My Lord, I am truly in need of whatever good You send down to me.',src:'Qurʾān 28:24',url:'https://quran.com/28/24',tags:'rizq provision job need help work'},
    {id:'believers-forgiveness',type:'Qurʾānic',cat:['quran','family','guidance'],title:'Forgiveness for believers',ar:'رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَّحِيمٌ',tr:'Rabbana’ghfir lanā wa li-ikhwāninā alladhīna sabaqūnā bil-īmān, wa lā tajʿal fī qulūbinā ghillan lilladhīna āmanū, rabbanā innaka raʾūfun raḥīm.',en:'Our Lord, forgive us and those believers who preceded us, and leave no resentment in our hearts toward those who believe. Our Lord, You are Most Kind and Merciful.',src:'Qurʾān 59:10',url:'https://quran.com/59/10',tags:'forgive believers heart resentment community'},
    {id:'light-forgiveness',type:'Qurʾānic',cat:['quran','guidance'],title:'Light & forgiveness',ar:'رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',tr:'Rabbanā atmim lanā nūranā wa’ghfir lanā, innaka ʿalā kulli shayʾin qadīr.',en:'Our Lord, perfect our light for us and forgive us. You are truly Most Capable of everything.',src:'Qurʾān 66:8',url:'https://quran.com/66/8',tags:'light forgiveness akhirah'},
    {id:'travel',type:'Qurʾānic · Sunnah use',cat:['quran','sunnah'],title:'Setting out on a journey',ar:'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ ۝ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ',tr:'Subḥāna’lladhī sakhkhara lanā hādhā wa mā kunnā lahu muqrinīn, wa innā ilā rabbinā lamunqalibūn.',en:'Glory be to the One Who has subjected this to us, for we could not have controlled it; and surely to our Lord we will return.',src:'Qurʾān 43:13–14 · Muslim 1342',url:'https://sunnah.com/muslim:1342',tags:'travel car journey vehicle trip'},
    {id:'sleep',type:'Ṣaḥīḥ Sunnah',cat:['sunnah'],title:'Before sleeping',ar:'اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا',tr:'Allāhumma bismika amūtu wa aḥyā.',en:'O Allah, in Your name I die and I live.',src:'Ṣaḥīḥ al-Bukhārī 6314',url:'https://sunnah.com/bukhari:6314',tags:'sleep bed night'},
    {id:'wake',type:'Ṣaḥīḥ Sunnah',cat:['sunnah'],title:'Upon waking',ar:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',tr:'Al-ḥamdu lillāhi’lladhī aḥyānā baʿda mā amātanā wa ilayhi’n-nushūr.',en:'All praise is for Allah Who gave us life after causing us to die, and to Him is the resurrection.',src:'Ṣaḥīḥ al-Bukhārī 6314',url:'https://sunnah.com/bukhari:6314',tags:'wake morning sleep'},
    {id:'toilet',type:'Ṣaḥīḥ Sunnah',cat:['sunnah'],title:'Before entering the toilet',ar:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',tr:'Allāhumma innī aʿūdhu bika mina’l-khubuthi wa’l-khabāʾith.',en:'O Allah, I seek refuge in You from evil and impure things.',src:'Ṣaḥīḥ al-Bukhārī 142',url:'https://sunnah.com/bukhari:142',tags:'toilet bathroom protection'},
    {id:'eat',type:'Ṣaḥīḥ Sunnah',cat:['sunnah'],title:'Before eating',ar:'بِسْمِ اللَّهِ',tr:'Bismillāh.',en:'In the name of Allah.',src:'Ṣaḥīḥ al-Bukhārī 5376',url:'https://sunnah.com/bukhari:5376',tags:'eat food meal bismillah'},
    {id:'after-meal',type:'Ṣaḥīḥ Sunnah',cat:['sunnah'],title:'After eating',ar:'الْحَمْدُ لِلَّهِ كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلَا مُوَدَّعٍ وَلَا مُسْتَغْنًى عَنْهُ، رَبَّنَا',tr:'Al-ḥamdu lillāhi kathīran ṭayyiban mubārakan fīh, ghayra makfiyyin wa lā muwaddaʿin wa lā mustaghnan ʿanhu, rabbanā.',en:'Abundant, pure and blessed praise is for Allah — praise that is neither insufficient nor abandoned nor something we can do without, our Lord.',src:'Ṣaḥīḥ al-Bukhārī 5458',url:'https://sunnah.com/bukhari:5458',tags:'food meal after eating praise'}
  ];
  let duaFilter='all', duaQuery='';
  const FKEY='trb_dua_favs_v1';
  function getFavs(){try{const x=JSON.parse(localStorage.getItem(FKEY)||'[]');return new Set(Array.isArray(x)?x.filter(v=>typeof v==='string'):[]);}catch(e){return new Set();}}
  function saveFavs(s){try{localStorage.setItem(FKEY,JSON.stringify([...s].slice(0,100)));}catch(e){}}
  function matches(d,favs){
    if(duaFilter==='favourites'&&!favs.has(d.id))return false;
    if(duaFilter!=='all'&&duaFilter!=='favourites'&&!d.cat.includes(duaFilter))return false;
    const q=duaQuery.trim().toLowerCase(); if(!q)return true;
    return [d.title,d.tr,d.en,d.tags,d.src].join(' ').toLowerCase().includes(q);
  }
  function renderDuas(){
    const grid=document.getElementById('duaGrid'),empty=document.getElementById('duaEmpty'),count=document.getElementById('duaResultCount'); if(!grid)return;
    const favs=getFavs(), items=DUAS.filter(d=>matches(d,favs)); grid.textContent='';
    items.forEach(d=>{
      const card=document.createElement('article');card.className='dua-card';
      const top=document.createElement('div');top.className='dua-card-top';
      const left=document.createElement('div'); const typ=document.createElement('span');typ.className='dua-card-type';typ.textContent=d.type; const title=document.createElement('h3');title.className='dua-card-title';title.textContent=d.title; left.append(typ,title);
      const fav=document.createElement('button');fav.type='button';fav.className='dua-fav'+(favs.has(d.id)?' saved':'');fav.setAttribute('aria-label',favs.has(d.id)?'Remove from saved du’as':'Save du’a');fav.textContent=favs.has(d.id)?'♥':'♡';fav.onclick=()=>duaToggleFav(d.id);top.append(left,fav);
      const ar=document.createElement('div');ar.className='dua-arabic';ar.textContent=d.ar; const tr=document.createElement('p');tr.className='dua-translit';tr.textContent=d.tr; const en=document.createElement('p');en.className='dua-meaning';en.textContent=d.en;
      const foot=document.createElement('div');foot.className='dua-card-foot'; const src=document.createElement('a');src.className='dua-source';src.href=d.url;src.target='_blank';src.rel='noopener noreferrer';src.textContent=d.src+' ↗'; const copy=document.createElement('button');copy.type='button';copy.className='dua-copy';copy.textContent='Copy';copy.onclick=()=>duaCopy(d,copy);foot.append(src,copy);
      card.append(top,ar,tr,en,foot);grid.appendChild(card);
    });
    if(empty)empty.hidden=items.length!==0;if(count)count.textContent=`${items.length} authentic entr${items.length===1?'y':'ies'}`;
  }
  window.duaSetSearch=v=>{duaQuery=String(v||'');renderDuas();};
  window.duaSetFilter=(f,btn)=>{duaFilter=f;document.querySelectorAll('.dua-filter').forEach(b=>b.classList.toggle('active',b===btn));renderDuas();};
  window.duaToggleFav=id=>{const s=getFavs();s.has(id)?s.delete(id):s.add(id);saveFavs(s);renderDuas();};
  window.duaCopy=async(d,btn)=>{const text=`${d.title}\n${d.ar}\n${d.tr}\n${d.en}\n${d.src}`;try{await navigator.clipboard.writeText(text);const old=btn.textContent;btn.textContent='Copied ✓';setTimeout(()=>btn.textContent=old,1200);}catch(e){}};

  document.addEventListener('DOMContentLoaded',()=>{
    renderDuas();
    /* Render a useful Hijri shell immediately; AlAdhan will replace it when prayer data arrives. */
    if(!hijriState) updateHijriUI(null);
  });
})();

;

/* ── SOURCE SCRIPT: inline-script-07 ── */
window.TARBIYAH_CHANGELOG = [
  {
    version: "v7.8",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"fix", text:"Restored the compact Ṣalāh Progress front and vertically locked the icon, title, divider and reveal hint on desktop and mobile." },
      { type:"clean", text:"Moved the daily reflection below the reveal band as a text-only Qurʾānic verse in Arabic and English with its reference." }
    ]
  },
  {
    version: "v7.7",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"clean", text:"Removed the separate Daily Guidance block beneath the hero clock so the opening screen stays calmer and less repetitive." },
      { type:"clean", text:"Moved the daily reflection onto the front of Ṣalāh Progress as one minimal English-only line that changes each day." }
    ]
  },
  {
    version: "v7.6",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"fix", text:"Restored the live analog/digital clock runtime so the hero clock shows the real time again on phones and desktop." },
      { type:"clean", text:"Reframed Today’s Ṣalāh as a progress reveal: prayed count, five progress dots and a short reminder that changes each day." },
      { type:"fix", text:"Brought the front reveal hint back on mobile and renamed the band Ṣalāh Progress to match what it does." }
    ]
  },
  {
    version: "v7.5",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"clean", text:"Unified Settings, Explore and Atmosphere under one shared Tarbiyah parent-panel shell across desktop and mobile." },
      { type:"fix", text:"Matched panel shade, overlay, dimensions, alignment, header geometry, close controls, edge gaps, shadow and opening motion." }
    ]
  },
  {
    version: "v7.4",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"clean", text:"Rebuilt Atmosphere from the panel root into one responsive Tarbiyah workspace with live scene preview, presets and clean Rain, Sky and Sound controls." },
      { type:"fix", text:"Locked the five prayer-time positions on the Today’s Ṣalāh reverse face while preserving the 3D flip." }
    ]
  },
  {
    version: "v7.3",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"clean", text:"Rebuilt Install Tarbiyah as a native nested Explore page instead of opening the legacy install popup from Explore." },
      { type:"clean", text:"Doubled the desktop Contact-to-Atmosphere separation so the utility group reads more clearly." }
    ]
  },
  {
    version: "v7.2",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"fix", text:"Fixed the Today’s Ṣalāh 3D card so its near-black reverse face reliably shows all five prayer times." },
      { type:"clean", text:"Unified the hover underline across every desktop navigation destination and made the single gold accent slightly stronger." },
      { type:"clean", text:"Kept only the newest What’s New release expanded; every older release now uses the same compact + control with its date aligned right." }
    ]
  },
  {
    version: "v7.1",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"clean", text:"Unified every desktop navigation item around one wordmark-style gold underline, with the duplicate hover accents removed." },
      { type:"clean", text:"Restored the original 3D flip motion for Today’s Ṣalāh while keeping the refined near-black prayer-times reveal." },
      { type:"fix", text:"Standardized What’s New dates and archive expand controls, and stabilized Explore category tracking while the panel is scrolled." }
    ]
  },
  {
    version: "v7.0",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"fix", text:"Fixed What’s New so the nested Explore page slides cleanly without showing the Explore home content underneath it." },
      { type:"fix", text:"Stabilized the mobile Explore content frame so category destinations remain visible instead of collapsing into an empty area." },
      { type:"clean", text:"Removed the parent Settings category slide on desktop while keeping mobile and deeper Privacy/Site Info navigation motion." }
    ]
  },
  {
    version: "v6.9",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"fix", text:"Kept Tahajjud and all five daily prayers in one stable top prayer row so ʿIshāʾ can no longer drop into the navigation." },
      { type:"clean", text:"Replaced the navbar hover with a minimal thin-gold underline and a slight scale-up, with the older tile/glow hover removed from the active interaction." },
      { type:"fix", text:"Normalized Explore again, made Install Tarbiyah a native Explore card on mobile, restored the complete What’s New history, and returned real prayer times on the dark Ṣalāh reveal." }
    ]
  },
  {
    version: "v6.8",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"fix", text:"Aligned Explore with the other main navigation items and balanced the four Explore category pills on phones." },
      { type:"nav", text:"What’s New now opens as a smooth nested Explore page with a matching reverse Back transition." },
      { type:"clean", text:"All eight Settings sections now share one responsive forward/back navigation motion, including Privacy Policy and Site Info." }
    ]
  },
  {
    version: "v6.7",
    day: "Monday",
    date: "7 September 2026",
    changes: [
      { type:"feat", text:"Added Tahajjud to the top prayer rail using the preferred last-third-of-night start." },
      { type:"clean", text:"Unified all main navigation hover states and gave Contact and Atmosphere clearer visual separation." },
      { type:"clean", text:"Simplified What’s New and refined the Today’s Ṣalāh reveal surface for a cleaner, more consistent Tarbiyah experience." }
    ]
  },
  {
    version: "v6.6",
    day: "Sunday",
    date: "7 September 2026",
    changes: [
      { type:"clean", text:"Settings rebuilt for cleaner, consistent use across desktop and mobile." },
      { type:"clean", text:"Privacy Policy and Site Info now live naturally inside Settings." },
      { type:"nav", text:"Explore rebuilt around Core, Worship, Knowledge and Tarbiyah sections." },
      { type:"fix", text:"Corrected the desktop Explore trigger so the rebuilt navigator opens instead of the retired Quick Links menu" },
      { type:"clean", text:"Moved What’s New into Explore itself and rebuilt the release journal to match the current Tarbiyah interface instead of opening a separate legacy sheet" },
      { type:"fix", text:"Added more breathing room around the mobile Explore category pills so Core and Tarbiyah no longer sit too close to the panel edges" },
      { type:"fix", text:"Removed a legacy global nav collision that could cover the Explore header, clip the first content section and distort the category rail" },
      { type:"fix", text:"Normalized the desktop Explore trigger so browser-native grey button chrome no longer appears after closing the panel" },
      { type:"clean", text:"Refined the official Tarbiyah cursor integration and added an emerald-gold themed main website scrollbar" }
    ]
  },
  {
    version: "v6.5",
    day: "Saturday",
    date: "5 September 2026",
    changes: [
      { type:"feat", text:"Added a Hijri Calendar with Islamic dates and useful day markers." },
      { type:"feat", text:"Added a Fasting Companion for suḥūr, ifṭār and sunnah fasting." },
      { type:"feat", text:"Added a searchable authentic Duʿāʾ Library with direct sources." },
      { type:"clean", text:"All three additions use Tarbiyah's existing minaret framing, emerald-gold cards, typography, privacy model, and responsive section rhythm" }
    ]
  },
  {
    version: "v6.4",
    day: "Saturday",
    date: "5 September 2026",
    changes: [
      { type:"feat", text:"Added Daily Guidance — a calm rotating Āyah, authentic Ḥadīth, and Qurʾānic Duʿāʾ card on the home screen" },
      { type:"feat", text:"Added Prayer Companion inside Al-Yawm — five-prayer local check-in, seven-day view, rawātib reference, and post-ṣalāh remembrance" },
      { type:"feat", text:"Added Qurʾān Progress inside Listen & Reflect — continue position, bookmarks, favourite recitations, and recent listening, all stored locally" },
      { type:"clean", text:"New features inherit Tarbiyah's existing minaret, emerald-gold, typography, spacing, privacy, and responsive design language" }
    ]
  },
  {
    version: "v6.3",
    day: "Saturday",
    date: "5 September 2026",
    changes: [
      { type:"feat", text:"Added Learn Ṣalāh & Wuḍūʾ — a responsive evidence-linked guide with step-by-step purification and prayer" },
      { type:"feat", text:"Added essential prayer recitations in Arabic, transliteration and meaning, with direct Qurʾān and authentic Hadith source links" },
      { type:"feat", text:"Tarbiyah is now installable as a Progressive Web App with home-screen installation and a privacy-conscious offline app shell" },
      { type:"nav",  text:"Added Learn and Install Tarbiyah entry points to desktop, mobile and footer navigation" },
      { type:"clean",text:"Updated the privacy disclosure to explain local service-worker caching without changing browser-local progress storage" }
    ]
  },

  {
    version: "v6.2",
    day: "Saturday",
    date: "5 September 2026",
    changes: [
      { type:"clean", text:"Public-release privacy hardening removed personal contact and creator identifiers from the production interface" },
      { type:"fix",   text:"Updated the privacy disclosure for Cloudflare Web Analytics and the privacy-safe public contact channel" },
      { type:"fix",   text:"Hardened external API text rendering and progress-backup import validation" },
      { type:"clean", text:"Removed ineffective browser-side password protection so no password verifier is shipped to visitors" },
      { type:"clean", text:"Prepared restrictive browser security headers for Cloudflare static-asset deployment" }
    ]
  },
  {
    version: "v6.1",
    day: "Friday",
    date: "4 September 2026",
    changes: [
      { type:"perf",  text:"Reduced unnecessary animation work and repeated embedded image data for smoother loading and scrolling" },
      { type:"fix",   text:"Corrected stored-preference key mismatches and preserved compatibility with existing local progress" },
      { type:"fix",   text:"Corrected post-prayer and bedtime dhikr citations and clarified the commonly circulated Ḍuḥā supplication" },
      { type:"clean", text:"Removed analytics and automatic IP location lookup; precise location is now requested only by user action" },
      { type:"clean", text:"Added accessibility semantics, form labels, social metadata, and final small-screen safeguards" }
    ]
  },
  {
    version: "v6.0",
    day: "Wednesday",
    date: "25 March 2026",
    changes: [
      { type:"feat",  text:"Site Information modal completely rebuilt — now includes a dedicated About Tarbiyah section, full External Sources & APIs breakdown, and a Privacy & Data section with visual no-tracking badges" },
      { type:"feat",  text:"External Sources & APIs section added to Site Info — every dependency listed with its domain, purpose, and data behaviour: Quran Foundation CDN, EveryAyah.com, Quran.com API v4, QuranCDN timing API, AlAdhan Prayer API, Google Fonts, and KFGQPC Font Server" },
      { type:"feat",  text:"Privacy & Data section added to Site Info modal — No Cookies · No Analytics · No Ads · No Fingerprinting · No Back-End · No User Accounts pills with plain-language explanation of localStorage-only data storage" },
      { type:"clean", text:"Audio Sources & Attribution panel in Listen & Reflect expanded from 2 entries to 6 — now covers Quran Foundation CDN, EveryAyah, Quran.com API v4, QuranCDN word-timing, AlAdhan, and Google Fonts with accurate per-source descriptions" },
      { type:"clean", text:"Attribution note expanded to explicitly state that GPS coordinates, play history, and word-by-word API calls contain no identifying information and are never logged by this site" },
      { type:"clean", text:"Tech stack tags in Site Info updated — added Quran.com API v4, QuranCDN API, EveryAyah CDN, Web Audio API, Geolocation API, and Single HTML File tags for complete technical transparency" },
      { type:"fix",   text:"Version label corrected from v3.0 to v6.0 in Site Information modal — now accurately reflects the current release" },
      { type:"clean", text:"Design Details row for Audio CDN added to Site Info — shows download.quranicaudio.com/qdc, Word Timing API row shows api.qurancdn.com · per-segment ms, and Atmosphere Engine row added" }
    ]
  },

  {
    version: "v5.5",
    day: "Tuesday",
    date: "24 March 2026",
    changes: [
      { type:"feat",  text:"Non-Sectarian Statement added to Disclaimer — Tarbiyah is explicitly for every Muslim regardless of sect, fiqh, or madhab" },
      { type:"clean", text:"Disclaimer expanded with dedicated 'For Every Muslim' section — clarifies site does not affiliate with or endorse any school of thought, movement, or juristic tradition" },
      { type:"clean", text:"Terms of Use updated — Permitted Use clause now states the site is open to all Muslims regardless of sect, fiqh, or madhab" }
    ]
  },
  {
    version: "v5.4",
    day: "Tuesday",
    date: "24 March 2026",
    changes: [
      { type:"nav",   text:"Scholars restored to nav bar — simple clean link that scrolls directly to the Scholars section, no dropdown" },
      { type:"nav",   text:"Scholars link restored to mobile menu — appears at top of the Explore list with 📚 icon" },
      { type:"clean", text:"Scholars section header rewritten — title changed to 'The Scholars Behind This Site', subtitle now reflects that these scholars personally inspired and motivated the builder to create Tarbiyah" }
    ]
  },
  {
    version: "v5.3",
    day: "Monday",
    date: "23 March 2026",
    changes: [
      { type:"feat",  text:"Aḏān bar now hidden behind a beautiful golden tap band — 🕌 Prayer Times & Aḏān · Tap to reveal — flips vertically to show prayer times" },
      { type:"feat",  text:"Countdown timer added to upcoming Aḏān pill — shows time left in 2h 14m left or 4m 32s left format, ticking every second" },
      { type:"feat",  text:"Countdown also shown inside the Al-Yawm card Aḏān row for the upcoming prayer period" },
      { type:"feat",  text:"Live digital clock added to the Aḏān bar — HH:MM:SS AM/PM ticking every second, gold gradient text" },
      { type:"clean", text:"Golden band text beautified — wider letter-spacing, bright white-gold gradient on title, elegant dot separator between title and hint" },
      { type:"clean", text:"Arrow chevron removed from the tap band — cleaner, less cluttered" },
      { type:"clean", text:"Location icon updated universally — professional gold SVG pin replacing 📍 emoji across all location displays" },
      { type:"nav",   text:"Sunrise removed from Aḏān bar and cards — now strictly the 5 Aḏān prayers: Fajr, Ẓuhr, ʿAṣr, Maghrib, ʿIshāʾ" },
      { type:"fix",   text:"Aḏān active pill no longer shows yesterday's Isha as gold during pre-Fajr hours" },
      { type:"clean", text:"Privacy Policy, Terms of Use, and Disclaimer all updated to 23 March 2026 with full Aḏān accuracy and location permission clauses" }
    ]
  },
  {
    version: "v5.2",
    day: "Monday",
    date: "23 March 2026",
    changes: [
      { type:"feat",  text:"Aḏān timing bar added — fixed below the nav, always visible on every page and screen size" },
      { type:"feat",  text:"All 6 prayer times shown as pills: Fajr, Sunrise, Ẓuhr, ʿAṣr, Maghrib, ʿIshāʾ — pulled directly from GPS location" },
      { type:"feat",  text:"Active prayer pill glows gold, upcoming prayer pill glows red — updates live every minute" },
      { type:"feat",  text:"Aḏān bar location label shows your city and country — same reverse geocode as the rest of the site" },
      { type:"feat",  text:"Period duration added to prayer road cards — NOW card shows time remaining, UPCOMING card shows starts in" },
      { type:"clean", text:"Duration text in elegant italic Cormorant Garamond — gold for Now, red for Upcoming" },
      { type:"nav",   text:"Site Info moved to a separate private route designed for Cloudflare Access authentication" },
      { type:"nav",   text:"Lock icon retained next to Site Info in Quick Links and mobile menu to mark the private area" },
      { type:"clean", text:"Prompt message professionalized — reads: This section is restricted. Please enter your access password or contact the administrator" },
      { type:"fix",   text:"Nav hover color confirmed gold with text-shadow glow — override specificity issue resolved" }
    ]
  },
  {
    version: "v5.1",
    day: "Monday",
    date: "23 March 2026",
    changes: [
      { type:"nav",   text:"Nav bar text and icons changed to white — cleaner, more professional contrast against dark green" },
      { type:"nav",   text:"Weather icon completely redesigned — beautiful sun-behind-cloud with gradient cloud layers and blue rain drops" },
      { type:"nav",   text:"Weather icon is now permanently in the nav bar at all screen sizes — desktop and mobile always visible" },
      { type:"nav",   text:"Utility links (Get in Touch, What's New, Site Info) moved to dedicated Quick Links (⋯) icon — separate from Settings" },
      { type:"nav",   text:"Settings icon replaced with universal sliders icon — instantly recognizable as settings/preferences" },
      { type:"feat",  text:"Digital Clock toggle added to quick settings — show or hide the digital time display independently" },
      { type:"fix",   text:"Calculation Method dropdown text no longer touches the border — padding fixed" },
      { type:"clean", text:"All quick settings toggles now sync properly when the dropdown opens — no stale state" },
      { type:"clean", text:"NOW label appears under the glowing gold dot, UPCOMING label under the red dot on the prayer road" },
      { type:"clean", text:"Upcoming pill label color refined — warm ivory instead of plain white on red background" }
    ]
  },
  {
    version: "v5.0",
    day: "Monday",
    date: "23 March 2026",
    changes: [
      { type:"nav",   text:"Nav bar fully cleaned — utility links removed from bar, now in dedicated Quick Links (⋯) icon dropdown" },
      { type:"nav",   text:"Weather/Atmosphere gets its own permanent colorful icon in nav — always visible on desktop and mobile" },
      { type:"nav",   text:"Settings gear now purely for settings — no more navigation links mixed in" },
      { type:"nav",   text:"Nav link text updated to gold — consistent with site design language" },
      { type:"feat",  text:"Dial period clicks fixed — arc segments on Al-Yawm dial now fully interactive" },
      { type:"feat",  text:"NOW label added under glowing gold dot, UPCOMING label under red dot" },
      { type:"clean", text:"Pill row spacing balanced — pill reads as part of the dial, not the road section" },
      { type:"clean", text:"Side decorator lines added flanking the Tap to Open Dial pill button" },
      { type:"fix",   text:"Mobile view overflow prevented — side lines and pill row clip correctly on all screen sizes" },
      { type:"clean", text:"Bottom separator line added below pill row for clean section transition" }
    ]
  },
  {
    version: "v4.0",
    day: "Thursday",
    date: "19 March 2026",
    changes: [
      { type:"nav",   text:"Menu fully restructured — primary sections separated from utility tools with a visual divider" },
      { type:"nav",   text:"Settings icon in desktop nav opens a live quick-settings dropdown panel inline" },
      { type:"nav",   text:"Quick-settings dropdown exposes all 5 groups: General, Prayer Times, Clock, Progress & Data — with synced toggles and selects" },
      { type:"nav",   text:"Mobile menu reorganised into labelled sections: Explore and Tools & Info, each item with contextual icon" },
      { type:"feat",  text:"What's New is now data-driven — edit the CHANGELOG array and the panel auto-renders, no HTML touching needed" },
      { type:"clean", text:"Nav bar gets backdrop-filter blur, box-shadow depth, and centered-expand underline hover animation" },
      { type:"clean", text:"Hamburger button upgraded with bordered box style that lights up on hover and open state" }
    ]
  },
  {
    version: "v3.0",
    day: "Monday",
    date: "10 March 2026",
    changes: [
      { type:"feat",  text:"Live analog & digital clock with Hijri date on home screen" },
      { type:"feat",  text:"What's New changelog panel" },
      { type:"fix",   text:"Current prayer period now fully accurate — no more fallback guessing before API loads" },
      { type:"fix",   text:"Spine line flash when expanding Al-Yawm drawer eliminated" },
      { type:"fix",   text:"Haptic feedback toggle restored and working on Android" },
      { type:"fix",   text:"Settings gear icon removed from nav bar (Settings now in ☰ menu only)" },
      { type:"fix",   text:"All settings consolidated in one place" },
      { type:"clean", text:"Dead CSS, orphan functions, and div mismatches all resolved" },
      { type:"clean", text:"Clock SVG styles, minaret separator lines fully rendered" }
    ]
  },
  {
    version: "v2.0",
    day: "Friday",
    date: "1 March 2026",
    changes: [
      { type:"feat",  text:"Full responsive system — phones, tablets, desktops, Smart TVs" },
      { type:"feat",  text:"Safe area insets for notch & Dynamic Island devices" },
      { type:"feat",  text:"IP-based location fallback with Srinagar default" },
      { type:"feat",  text:"Prayer method selector in Settings" },
      { type:"feat",  text:"Export / Import / Reset progress backup" },
      { type:"fix",   text:"Vibration detection rewritten — no false negatives on Android Chrome" },
      { type:"fix",   text:"Location accuracy upgraded to GPS with IP fallback chain" }
    ]
  },
  {
    version: "v1.0",
    day: "",
    date: "Initial Release",
    changes: [
      { type:"feat",  text:"Al-Yawm — daily Islamic schedule with live prayer times" },
      { type:"feat",  text:"Dhikr counter with tasbīḥ combos and progress ring" },
      { type:"feat",  text:"Simple Tasbīḥ counter with haptic feedback" },
      { type:"feat",  text:"Hasanāt tracker with streaks and weekly stats" },
      { type:"feat",  text:"Recitation modal with Arabic, transliteration & meaning" },
      { type:"feat",  text:"Night sky canvas background with shooting stars" }
    ]
  }
];
