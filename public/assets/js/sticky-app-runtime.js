
/* ── SOURCE SCRIPT: inline-script-16 ── */
/* ── Main Player Settings ── */
var _lrAutoPlay = false;
var _lrSleepTimer = null;

function lrNpToggleSettings(e) {
  e.stopPropagation();
  var panel = document.getElementById('lrNpSettingsPanel');
  var btn   = document.getElementById('lrNpSettingsBtn');
  var open  = panel.classList.toggle('open');
  btn.classList.toggle('active', open);
  if (open) {
    // Position panel above the button using fixed coords
    var rect = btn.getBoundingClientRect();
    var panelW = window.innerWidth <= 400 ? 220 : window.innerWidth <= 640 ? 240 : 260;
    var top = rect.top - 8; // will be adjusted after open
    panel.style.width = panelW + 'px';
    // Temporarily show to measure height
    panel.style.visibility = 'hidden';
    requestAnimationFrame(function() {
      var panelH = panel.offsetHeight;
      var left = Math.max(8, Math.min(rect.right - panelW, window.innerWidth - panelW - 8));
      var topPos = rect.top - panelH - 8;
      // If not enough room above, show below
      if (topPos < 8) topPos = rect.bottom + 8;
      panel.style.top  = topPos + 'px';
      panel.style.left = left + 'px';
      panel.style.visibility = 'visible';
    });
    setTimeout(function() {
      document.addEventListener('click', lrNpOutsideClose, { once: true });
    }, 10);
  }
}

function lrNpOutsideClose(e) {
  var wrap = document.getElementById('lrNpSettingsWrap');
  if (wrap && !wrap.contains(e.target)) lrNpCloseSettings();
}

function lrNpCloseSettings() {
  document.getElementById('lrNpSettingsPanel').classList.remove('open');
  document.getElementById('lrNpSettingsBtn').classList.remove('active');
}

function lrNpSetSpeed(s) {
  // Apply to both audio elements if they exist
  ['globalAudio','lrAudio','spAudio'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.playbackRate = s;
  });
  // Also try window.lrAudio directly
  if (window.lrAudio) window.lrAudio.playbackRate = s;

  document.querySelectorAll('.lrsp-speed-btn').forEach(function(b) {
    b.classList.toggle('active', parseFloat(b.textContent) === s);
  });
}

function lrNpToggleAutoPlay() {
  _lrAutoPlay = !_lrAutoPlay;
  var sw = document.getElementById('lrAutoPlaySwitch');
  if (sw) sw.classList.toggle('on', _lrAutoPlay);
  // Hook into existing lrNext if available
  if (window._lrAutoPlayEnabled !== undefined) window._lrAutoPlayEnabled = _lrAutoPlay;
}

function lrNpSetSleep(mins) {
  if (_lrSleepTimer) clearTimeout(_lrSleepTimer);
  var label = document.getElementById('lrSleepLabel');
  if (!mins || mins === '0') {
    if (label) label.textContent = 'Off';
    return;
  }
  var ms = parseInt(mins) * 60000;
  if (label) label.textContent = mins + ' min';
  _lrSleepTimer = setTimeout(function() {
    // Pause all known audio
    ['globalAudio','lrAudio','spAudio'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.pause();
    });
    if (window.lrAudio) window.lrAudio.pause();
    if (label) label.textContent = 'Off (paused)';
  }, ms);
}

;

/* ── SOURCE SCRIPT: inline-script-17 ── */
/* ── Translation Style Switch ── */
var _lrTrStyle = 'wbw'; /* 'wbw' | 'full' */

function lrNpSetTrStyle(style) {
  _lrTrStyle = style;
  /* Update button states */
  document.getElementById('lrTrStyleWbw').classList.toggle('active', style === 'wbw');
  document.getElementById('lrTrStyleFull').classList.toggle('active', style === 'full');

  var wbwPanel  = document.getElementById('lrNpAyahPanel');
  var fullPanel = document.getElementById('lrNpAyahFullPanel');
  var btn       = document.getElementById('lrNpAyahBtn');
  var card      = document.getElementById('lrNowPlaying');
  var isOpen    = btn && btn.classList.contains('active');

  if (!isOpen) return; /* panels already closed, nothing to swap */

  if (style === 'wbw') {
    if (fullPanel) fullPanel.classList.remove('visible');
    if (wbwPanel)  wbwPanel.classList.add('visible');
  } else {
    if (wbwPanel)  wbwPanel.classList.remove('visible');
    if (fullPanel) fullPanel.classList.add('visible');
    /* Populate if empty */
    lrNpRenderFullAyah();
  }
  if (card) { card.classList.remove('no-ayah'); card.classList.add('has-ayah'); }
}

function lrNpRenderFullAyah(wordsOverride) {
  var keyEl = document.getElementById('lrNpFullKey');
  var arEl  = document.getElementById('lrNpFullAr');
  var enEl  = document.getElementById('lrNpFullEn');
  if (!arEl) return;

  var verseKey = (typeof _spCurrentAyah !== 'undefined') ? _spCurrentAyah : null;
  var words    = wordsOverride || null;

  if (!words && verseKey) {
    var surahNum = verseKey.split(':')[0];
    words = (typeof _trCache !== 'undefined' && _trCache[surahNum])
            ? _trCache[surahNum][verseKey] : null;
  }

  if (keyEl) keyEl.textContent = verseKey || '';

  if (words && words.length) {
    arEl.textContent = words.map(function(w){ return w.ar; }).join(' ');
    enEl.textContent = words.map(function(w){ return w.en; }).join(' ');
  } else {
    arEl.textContent = '';
    enEl.textContent = verseKey ? 'Translation loading…' : 'Play a Quran track to begin.';
  }
  [arEl, enEl].forEach(function(el) {
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
  });
}

/* ── Override lrNpToggleAyah to respect style setting ── */
var _origLrNpToggleAyah = typeof lrNpToggleAyah === 'function' ? lrNpToggleAyah : null;
function lrNpToggleAyah() {
  var wbwPanel  = document.getElementById('lrNpAyahPanel');
  var fullPanel = document.getElementById('lrNpAyahFullPanel');
  var btn       = document.getElementById('lrNpAyahBtn');
  var card      = document.getElementById('lrNowPlaying');
  if (!wbwPanel) return;

  var open = !btn.classList.contains('active');
  btn.classList.toggle('active', open);

  if (open) {
    if (_lrTrStyle === 'full') {
      wbwPanel.classList.remove('visible');
      fullPanel.classList.add('visible');
      lrNpRenderFullAyah();
    } else {
      fullPanel.classList.remove('visible');
      wbwPanel.classList.add('visible');
    }
    if (card) { card.classList.remove('no-ayah'); card.classList.add('has-ayah'); }
  } else {
    wbwPanel.classList.remove('visible');
    fullPanel.classList.remove('visible');
    if (card) { card.classList.add('no-ayah'); card.classList.remove('has-ayah'); }
  }
}

/* lrNpBuildWordUnits patched inline — no override needed */

;

/* ── SOURCE SCRIPT: tarbiyah-v61-runtime-refinements ── */
(function(){
  'use strict';

  // Preserve visitors who briefly used earlier internal key names.
  try{
    if(!localStorage.getItem('trb_name') && localStorage.getItem('hn_name')){
      const legacyName=localStorage.getItem('hn_name');
      try{ JSON.parse(legacyName); localStorage.setItem('trb_name',legacyName); }
      catch(_e){ localStorage.setItem('trb_name',JSON.stringify(legacyName)); }
    }
    if(!localStorage.getItem('trb_clock') && localStorage.getItem('tarbiyah_clock')){
      localStorage.setItem('trb_clock', localStorage.getItem('tarbiyah_clock'));
    }
  }catch(_e){}

  function improveSemantics(){
    const labels={
      hnImportFile:'Import progress backup',
      hnmNameInput:'Your display name',
      lrSearchInput:'Search Qurʾān tracks',
      prayerMethodSelect:'Prayer calculation method',
      clockFormatSelect:'Clock format',
      skyFreqSlider:'Shooting star frequency',
      skySpeedSlider:'Shooting star speed',
      skyTrailSlider:'Shooting star trail length',
      skyBrightSlider:'Sky brightness',
      skyDensSlider:'Star density',
      skyGoldSlider:'Gold star balance'
    };
    document.querySelectorAll('input,select,textarea').forEach(control=>{
      if(control.hasAttribute('aria-label') || control.hasAttribute('aria-labelledby')) return;
      let label=labels[control.id] || control.placeholder || '';
      if(!label){
        const row=control.closest('.nsd-row,.trb-settings-row,.trb-atmos-control,.wxp-row,.lrsp-row');
        const title=row&&row.querySelector('.nsd-row-title,.trb-settings-label,.trb-atmos-control-copy label,.trb-atmos-control-copy>span,.wxp-label,.lrsp-row-title');
        label=title&&title.textContent.trim();
      }
      if(label) control.setAttribute('aria-label',label);
    });

    const excluded='.legal-overlay,#settingsOverlay,.wn-overlay,.combo-focus-overlay,.rmodal-overlay,.install-overlay,.scholar-modal-overlay,.dial-modal-overlay,.trb-explore-overlay,.quick-jump-overlay';
    document.querySelectorAll('[onclick]:not(button):not(a):not(input):not(select):not(textarea)').forEach(el=>{
      if(el.matches(excluded) || el.querySelector('button,a,input,select,textarea')) return;
      if(!el.hasAttribute('role')) el.setAttribute('role','button');
      if(!el.hasAttribute('tabindex')) el.tabIndex=0;
    });
    document.querySelectorAll('[role="button"],[role="switch"]').forEach(el=>{
      if(!el.hasAttribute('tabindex') && !/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) el.tabIndex=0;
    });
    document.querySelectorAll('.legal-overlay,.wn-overlay,.rmodal-overlay,.combo-focus-overlay,.install-overlay,.scholar-modal-overlay,.dial-modal-overlay,.quick-jump-overlay').forEach(el=>{
      el.setAttribute('role','dialog');
      el.setAttribute('aria-modal','true');
    });
  }

  document.addEventListener('keydown',event=>{
    if(event.key!=='Enter' && event.key!==' ') return;
    const target=event.target.closest('[role="button"],[role="switch"]');
    if(!target || /^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    target.click();
  },true);

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',improveSemantics,{once:true});
  else improveSemantics();
})();

;

/* ── SOURCE SCRIPT: learn-pwa-v63-script ── */
(function(){
  'use strict';
  window.showLearnPane = function(name, btn){
    document.querySelectorAll('[data-learn-content]').forEach(function(p){
      var active = p.getAttribute('data-learn-content') === name;
      p.classList.toggle('active', active);
      p.hidden = !active;
    });
    document.querySelectorAll('[data-learn-pane]').forEach(function(b){
      var active = b.getAttribute('data-learn-pane') === name;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if(btn) btn.focus({preventScroll:true});
  };

  var deferredInstall = null;
  function isStandalone(){ return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; }
  function isIOS(){ return /iphone|ipad|ipod/i.test(navigator.userAgent); }
  function isAndroid(){ return /android/i.test(navigator.userAgent); }
  function stepsForDevice(){
    if(isIOS()) return [
      'Open Tarbiyah in Safari.',
      'Tap the Share button.',
      'Choose “Add to Home Screen”, then tap Add.'
    ];
    if(isAndroid()) return [
      'Use Chrome or another browser that supports web-app installation.',
      'Tap Install below. If no prompt appears, open the browser menu.',
      'Choose “Install app” or “Add to Home screen”.'
    ];
    return [
      'Use Chrome, Edge, or another install-capable browser.',
      'Tap Install below, or use the install icon in the address bar.',
      'Confirm the installation when your browser asks.'
    ];
  }
  function installState(){
    return {
      installed:isStandalone(),
      canPrompt:!!deferredInstall && !isIOS(),
      platform:isIOS()?'iOS':(isAndroid()?'Android':'Desktop'),
      steps:stepsForDevice().slice()
    };
  }
  function signalInstallState(){
    try{window.dispatchEvent(new CustomEvent('tarbiyahinstallstatechange',{detail:installState()}));}catch(_e){}
  }
  window.getTarbiyahInstallState=function(){ return installState(); };
  window.requestTarbiyahInstall=async function(){
    if(isStandalone()) return {status:'installed',state:installState()};
    if(!deferredInstall) return {status:'manual',state:installState()};
    var promptEvent=deferredInstall; deferredInstall=null;
    var outcome='dismissed';
    try{
      promptEvent.prompt();
      var choice=await promptEvent.userChoice;
      outcome=choice&&choice.outcome?choice.outcome:'dismissed';
    }catch(_e){ outcome='error'; }
    signalInstallState();
    return {status:outcome,state:installState()};
  };

  function renderInstallModal(already){
    var lead=document.getElementById('installLead'), box=document.getElementById('installSteps'), primary=document.getElementById('installPrimary');
    if(!box || !primary) return;
    box.textContent='';
    if(already){
      if(lead) lead.textContent='Tarbiyah is already running as an installed app on this device.';
      primary.hidden=true;
      ['You can open Tarbiyah directly from your home screen or app launcher.'].forEach(function(t,i){var d=document.createElement('div');d.className='install-step';d.innerHTML='<b>'+(i+1)+'</b><span></span>';d.querySelector('span').textContent=t;box.appendChild(d);});
      return;
    }
    if(lead) lead.textContent='Open Tarbiyah like a normal app, directly from your home screen.';
    primary.hidden = isIOS() || !deferredInstall;
    primary.textContent='Install Tarbiyah';
    stepsForDevice().forEach(function(t,i){var d=document.createElement('div');d.className='install-step';var b=document.createElement('b');b.textContent=String(i+1);var s=document.createElement('span');s.textContent=t;d.appendChild(b);d.appendChild(s);box.appendChild(d);});
  }
  window.openInstallModal=function(){var o=document.getElementById('installOverlay');if(!o)return;renderInstallModal(isStandalone());o.classList.add('open');o.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';};
  window.closeInstallModal=function(){var o=document.getElementById('installOverlay');if(!o)return;o.classList.remove('open');o.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';};
  window.triggerNativeInstall=async function(){
    await window.requestTarbiyahInstall();
    renderInstallModal(isStandalone());
  };
  window.installTarbiyah=async function(){
    if(isStandalone()){window.openInstallModal();return;}
    if(deferredInstall){await window.triggerNativeInstall();return;}
    window.openInstallModal();
  };
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredInstall=e;signalInstallState();});
  window.addEventListener('appinstalled',function(){deferredInstall=null;renderInstallModal(true);signalInstallState();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){window.closeInstallModal();}});

  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){navigator.serviceWorker.register('/service-worker.js',{scope:'/'}).catch(function(){});});
  }
})();

;

/* ── SOURCE SCRIPT: tarbiyah-v64-script ── */
/* ══════════════════════════════════════════════════════════════
   v6.4 — Daily Guidance · Prayer Companion · Qurʾān Progress
   All personal progress below is localStorage-only.
══════════════════════════════════════════════════════════════ */

/* ── Daily Qurʾānic reflection below the Ṣalāh Progress reveal band ── */
const SALAH_DAILY_VERSES=[
  {ar:'فَاذْكُرُونِي أَذْكُرْكُمْ',en:'Remember Me; I will remember you.',ref:'Al-Baqarah · 2:152'},
  {ar:'إِنَّ مَعَ الْعُسْرِ يُسْرًا',en:'With hardship comes ease.',ref:'Ash-Sharḥ · 94:6'},
  {ar:'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',en:'Allah is with the patient.',ref:'Al-Baqarah · 2:153'},
  {ar:'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ',en:'My success is only through Allah.',ref:'Hūd · 11:88'},
  {ar:'وَقُل رَّبِّ زِدْنِي عِلْمًا',en:'My Lord, increase me in knowledge.',ref:'Ṭā Hā · 20:114'},
  {ar:'وَاللَّهُ خَيْرٌ حَافِظًا',en:'Allah is the best guardian.',ref:'Yūsuf · 12:64'},
  {ar:'إِنَّ رَبِّي قَرِيبٌ مُجِيبٌ',en:'My Lord is near and responsive.',ref:'Hūd · 11:61'},
  {ar:'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',en:'Allah is sufficient for us, and He is the best disposer of affairs.',ref:'Āl ʿImrān · 3:173'},
  {ar:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',en:'Surely in the remembrance of Allah do hearts find rest.',ref:'Ar-Raʿd · 13:28'},
  {ar:'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',en:'Allah does not burden a soul beyond what it can bear.',ref:'Al-Baqarah · 2:286'},
  {ar:'وَلَا تَهِنُوا وَلَا تَحْزَنُوا',en:'Do not lose heart, and do not grieve.',ref:'Āl ʿImrān · 3:139'},
  {ar:'لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',en:'Do not despair of the mercy of Allah.',ref:'Az-Zumar · 39:53'},
  {ar:'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',en:'Whoever relies upon Allah, then He is sufficient for them.',ref:'Aṭ-Ṭalāq · 65:3'},
  {ar:'إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ',en:'Indeed, I am with you both; I hear and I see.',ref:'Ṭā Hā · 20:46'},
  {ar:'ادْعُونِي أَسْتَجِبْ لَكُمْ',en:'Call upon Me; I will respond to you.',ref:'Ghāfir · 40:60'},
  {ar:'وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ',en:'Seek help through patience and prayer.',ref:'Al-Baqarah · 2:45'},
  {ar:'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ',en:'We send down from the Qurʾān that which is healing and mercy.',ref:'Al-Isrāʾ · 17:82'},
  {ar:'إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَالَّذِينَ هُم مُّحْسِنُونَ',en:'Allah is with those who are mindful of Him and those who do good.',ref:'An-Naḥl · 16:128'},
  {ar:'وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا',en:'Those who strive for Us, We will surely guide them to Our ways.',ref:'Al-ʿAnkabūt · 29:69'},
  {ar:'إِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ',en:'I am near. I answer the call of the caller when they call upon Me.',ref:'Al-Baqarah · 2:186'},
  {ar:'أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ',en:'Is Allah not sufficient for His servant?',ref:'Az-Zumar · 39:36'},
  {ar:'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',en:'He is with you wherever you are.',ref:'Al-Ḥadīd · 57:4'},
  {ar:'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',en:'Your Lord will surely give to you, and you will be satisfied.',ref:'Aḍ-Ḍuḥā · 93:5'},
  {ar:'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً',en:'Our Lord, do not let our hearts deviate after You have guided us, and grant us mercy from Yourself.',ref:'Āl ʿImrān · 3:8'}
];
let salahQuoteOffset=0;
function salahDailyVerse(offset=salahQuoteOffset){
  const d=new Date();
  const key=(d.getFullYear()*372)+((d.getMonth()+1)*31)+(d.getDate()*17);
  const base=Math.abs(key)%SALAH_DAILY_VERSES.length;
  return SALAH_DAILY_VERSES[(base+offset)%SALAH_DAILY_VERSES.length];
}
function renderSalahDailyVerse(){
  const verse=salahDailyVerse();
  const ar=document.getElementById('salahQuoteArabic');
  const en=document.getElementById('salahQuoteEnglish');
  const ref=document.getElementById('salahQuoteReference');
  if(ar) ar.textContent=verse.ar;
  if(en) en.textContent=`“${verse.en}”`;
  if(ref) ref.textContent=verse.ref;
}
/* v2.49 · "Ink-to-light" quote transition
   leave  : old verse blurs, lifts 6px and fades (~340ms)
   swap   : text replaced while invisible; container height eases to the new verse
   enter  : Arabic → English → reference arrive 120ms apart, then one gold hairline settles under them
   auto   : advances every 12s; paused on hover/focus, hidden tab, flipped card, and for reduced-motion users */
const SALAH_QUOTE_AUTO_MS=12000;
let salahQuoteBusy=false, salahQuoteAutoTimer=null;
function salahQuoteReducedMotion(){
  try{ return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(_e){ return false; }
}
function cycleSalahDailyVerse(opts){
  const auto=!!(opts&&opts.auto===true);
  const quote=document.getElementById('salahDailyQuote');
  if(salahQuoteBusy) return;
  if(!quote){
    salahQuoteOffset=(salahQuoteOffset+1)%SALAH_DAILY_VERSES.length;
    renderSalahDailyVerse();
    return;
  }
  salahQuoteBusy=true;
  const reduced=salahQuoteReducedMotion();
  // Screen readers: announce taps, stay silent for automatic changes.
  quote.setAttribute('aria-live',auto?'off':'polite');
  quote.classList.remove('is-entering','is-changing');
  quote.style.height=quote.offsetHeight+'px';          // freeze height so nothing below jumps
  quote.classList.add('is-leaving');

  setTimeout(function(){
    const oldH=parseFloat(quote.style.height)||quote.offsetHeight;
    salahQuoteOffset=(salahQuoteOffset+1)%SALAH_DAILY_VERSES.length;
    renderSalahDailyVerse();
    quote.style.height='auto';
    const newH=quote.offsetHeight;
    quote.style.height=oldH+'px';
    void quote.offsetHeight;
    if(!reduced && Math.abs(newH-oldH)>1){
      quote.style.transition='height .5s cubic-bezier(.16,1,.3,1)';
    }
    quote.style.height=newH+'px';
    quote.classList.remove('is-leaving');
    void quote.offsetWidth;
    quote.classList.add('is-entering');
    setTimeout(function(){
      quote.classList.remove('is-entering');
      quote.style.height='';
      quote.style.transition='';
      quote.setAttribute('aria-live','polite');
      salahQuoteBusy=false;
    },reduced?260:1150);
  },reduced?160:360);
  scheduleSalahQuoteAuto();
}
function scheduleSalahQuoteAuto(){
  clearTimeout(salahQuoteAutoTimer);
  if(salahQuoteReducedMotion()) return;                 // no unprompted motion/content change
  salahQuoteAutoTimer=setTimeout(function tick(){
    const quote=document.getElementById('salahDailyQuote');
    const flip=document.getElementById('adhanFlipCard');
    const paused=document.hidden||!quote||quote.matches(':hover')||quote.matches(':focus-visible')||(flip&&flip.classList.contains('flipped'));
    if(paused){ salahQuoteAutoTimer=setTimeout(tick,2500); return; }
    cycleSalahDailyVerse({auto:true});
  },SALAH_QUOTE_AUTO_MS);
}
function updateAdhanPrayerSummary(forcedCount){
  let count=Number.isFinite(forcedCount)?forcedCount:0;
  if(!Number.isFinite(forcedCount)){
    try{
      const log=pcLoad(), today=log[pcDateKey()]||{};
      count=PC_NAMES.reduce((n,k)=>n+(today[k]?1:0),0);
    }catch(e){ count=0; }
  }
  const countEl=document.getElementById('adhanPrayerDoneCount');
  const dots=[...document.querySelectorAll('#adhanPrayerDots i')];
  if(countEl) countEl.textContent=`${count}/5`;
  dots.forEach((d,i)=>d.classList.toggle('done',i<count));

  renderSalahDailyVerse();
}

(function bindSalahDailyQuote(){
  const quote=document.getElementById('salahDailyQuote');
  if(!quote)return;
  quote.addEventListener('click',function(){cycleSalahDailyVerse();});
  quote.addEventListener('keydown',function(e){
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault();
      cycleSalahDailyVerse();
    }
  });
  scheduleSalahQuoteAuto();
  quote.addEventListener('animationend',function(){quote.classList.remove('is-changing');});
})();

/* ── Prayer Companion ── */
const PC_KEY='trb_prayer_log_v1', PC_NAMES=['fajr','dhuhr','asr','maghrib','isha'];
function pcDateKey(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function pcLoad(){try{const v=JSON.parse(localStorage.getItem(PC_KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(e){return{}}}
function pcSave(log){
  const keys=Object.keys(log).sort().slice(-40), trimmed={}; keys.forEach(k=>{if(/^\d{4}-\d{2}-\d{2}$/.test(k)) trimmed[k]=log[k]});
  try{localStorage.setItem(PC_KEY,JSON.stringify(trimmed))}catch(e){}
}
function pcTogglePrayer(name){if(!PC_NAMES.includes(name))return;const log=pcLoad(),key=pcDateKey(),day=log[key]||{};day[name]=!day[name];log[key]=day;pcSave(log);pcRender();}
function pcRender(){
  const log=pcLoad(), today=log[pcDateKey()]||{}; let count=0;
  PC_NAMES.forEach(n=>{const done=!!today[n];if(done)count++;const b=document.querySelector(`.pc-prayer[data-prayer="${n}"]`);if(b){b.classList.toggle('done',done);b.setAttribute('aria-pressed',done?'true':'false')}});
  const num=document.getElementById('pcProgressNum'), ring=document.getElementById('pcProgressRing'), title=document.getElementById('pcProgressTitle'), sub=document.getElementById('pcProgressSub');
  if(num)num.textContent=`${count}/5`; if(ring)ring.style.background=`conic-gradient(var(--gold) ${count*72}deg,rgba(201,168,76,.09) ${count*72}deg)`;
  if(title)title.textContent=count===5?'Alḥamdulillāh — five checked':count===0?'Begin with Fajr':`${count} of 5 checked today`;
  if(sub)sub.textContent=count===5?'Keep the heart present; acceptance belongs to Allah alone.':count===0?'No prayers checked yet today.':'Continue gently through the day.';
  updateAdhanPrayerSummary(count);
  const week=document.getElementById('pcWeek'); if(week){week.innerHTML='';for(let i=6;i>=0;i--){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-i);const day=log[pcDateKey(d)]||{};const c=PC_NAMES.reduce((a,n)=>a+(day[n]?1:0),0);const item=document.createElement('div');item.className='pc-day';const dot=document.createElement('span');dot.className=`pc-day-dot l${c}`;dot.title=`${c}/5 checked`;const lbl=document.createElement('span');lbl.textContent=d.toLocaleDateString(undefined,{weekday:'short'}).slice(0,2);item.append(dot,lbl);week.appendChild(item)}}
}

/* ── Qurʾān Progress ── */
const QP_RESUME='trb_qp_resume', QP_BOOKMARKS='trb_qp_bookmarks', QP_FAVS='trb_qp_favorites', QP_HISTORY='trb_qp_history';
let _qpLastSave=0;
function qpJson(key, fallback){try{const v=JSON.parse(localStorage.getItem(key)||'null');return v??fallback}catch(e){return fallback}}
function qpSet(key,v){try{localStorage.setItem(key,JSON.stringify(v))}catch(e){}}
function qpKnownTrack(id){return (typeof LR_TRACKS!=='undefined')?LR_TRACKS.find(t=>t.id===id):null}
function qpNotify(message){ if(window.tarModalToast) window.tarModalToast(message); else console.warn(message); }
function qpCurrentTrack(){return (typeof _lrCurrentIdx!=='undefined'&&_lrCurrentIdx>=0&&typeof LR_TRACKS!=='undefined')?LR_TRACKS[_lrCurrentIdx]:null}
function qpSaveResume(force=false){
  const t=qpCurrentTrack(); if(!t||t.cat!=='quran'||typeof _lrAudio==='undefined')return; const now=Date.now(); if(!force&&now-_qpLastSave<5000)return; _qpLastSave=now;
  const time=Math.max(0,Number(_lrAudio.currentTime)||0), dur=Math.max(0,Number(_lrAudio.duration)||0);
  qpSet(QP_RESUME,{trackId:t.id,time:Math.floor(time),duration:Math.floor(dur),savedAt:now}); qpRender();
}
function qpNoteTrack(t){
  if(!t||t.cat!=='quran')return; let hist=qpJson(QP_HISTORY,[]); if(!Array.isArray(hist))hist=[]; hist=hist.filter(x=>x&&x.trackId!==t.id); hist.unshift({trackId:t.id,at:Date.now()}); qpSet(QP_HISTORY,hist.slice(0,8)); qpRender();
}
function qpResumeLast(){
  const r=qpJson(QP_RESUME,null); if(!r||!r.trackId)return; const t=qpKnownTrack(r.trackId); if(!t)return; const idx=LR_TRACKS.indexOf(t); lrPlay(idx);
  const seek=Math.max(0,Math.min(Number(r.time)||0,Number(r.duration)||Number.MAX_SAFE_INTEGER));
  if(typeof _lrAudio!=='undefined'){const apply=()=>{if(Number.isFinite(_lrAudio.duration)&&seek<_lrAudio.duration-2)_lrAudio.currentTime=seek;}; if(_lrAudio.readyState>=1)apply(); else _lrAudio.addEventListener('loadedmetadata',apply,{once:true});}
}
function qpBookmarkCurrent(){
  const t=qpCurrentTrack(); if(!t||t.cat!=='quran'){qpNotify('Play a Qurʾān recitation first.');return;} let list=qpJson(QP_BOOKMARKS,[]);if(!Array.isArray(list))list=[];
  const ay=typeof _spCurrentAyah!=='undefined'&&_spCurrentAyah?String(_spCurrentAyah).replace(/[^0-9:]/g,'').slice(0,12):'';
  const key=t.id+'|'+ay; const exists=list.some(x=>x&&x.key===key); if(exists)list=list.filter(x=>x&&x.key!==key); else list.unshift({key,trackId:t.id,ayah:ay,at:Date.now()}); qpSet(QP_BOOKMARKS,list.slice(0,16)); qpRender();
}
function qpFavoriteCurrent(){
  const t=qpCurrentTrack(); if(!t||t.cat!=='quran'){qpNotify('Play a Qurʾān recitation first.');return;} let fav=qpJson(QP_FAVS,[]);if(!Array.isArray(fav))fav=[]; fav=fav.filter(x=>typeof x==='string'&&qpKnownTrack(x)); fav=fav.includes(t.id)?fav.filter(x=>x!==t.id):[t.id,...fav].slice(0,12); qpSet(QP_FAVS,fav); qpRender();
}
function qpPlaySaved(id){const t=qpKnownTrack(id);if(t)lrPlay(LR_TRACKS.indexOf(t));}
function qpRemove(kind,key){if(kind==='bookmark'){let a=qpJson(QP_BOOKMARKS,[]);qpSet(QP_BOOKMARKS,Array.isArray(a)?a.filter(x=>x&&x.key!==key):[])}else if(kind==='favorite'){let a=qpJson(QP_FAVS,[]);qpSet(QP_FAVS,Array.isArray(a)?a.filter(x=>x!==key):[])}qpRender();}
function qpItem(track,sub,removeKind,removeKey){
  const row=document.createElement('div');row.className='qp-item';const main=document.createElement('div');main.className='qp-item-main';main.style.cursor='pointer';main.onclick=()=>qpPlaySaved(track.id);const b=document.createElement('b');b.textContent=track.title;const sm=document.createElement('small');sm.textContent=sub||track.reciter;main.append(b,sm);row.appendChild(main);if(removeKind){const x=document.createElement('button');x.type='button';x.textContent='×';x.title='Remove';x.onclick=()=>qpRemove(removeKind,removeKey);row.appendChild(x)}return row;
}
function qpRender(){
  if(typeof LR_TRACKS==='undefined')return; const r=qpJson(QP_RESUME,null), card=document.getElementById('qpResumeCard'), title=document.getElementById('qpResumeTitle'), meta=document.getElementById('qpResumeMeta'), fill=document.getElementById('qpResumeFill'), btn=document.getElementById('qpContinueBtn');
  const rt=r&&r.trackId?qpKnownTrack(r.trackId):null; if(rt){card?.classList.remove('empty');if(title)title.textContent=rt.title;if(meta)meta.textContent=`${rt.reciter} · ${lrFmtTime(r.time||0)}${r.duration?' of '+lrFmtTime(r.duration):''}`;if(fill)fill.style.width=(r.duration?Math.min(100,(r.time/r.duration)*100):0)+'%';if(btn)btn.disabled=false}else{card?.classList.add('empty');if(btn)btn.disabled=true;if(fill)fill.style.width='0%'}
  const current=qpCurrentTrack(), fav=qpJson(QP_FAVS,[]), favBtn=document.getElementById('qpFavoriteBtn'); if(favBtn){const active=current&&Array.isArray(fav)&&fav.includes(current.id);favBtn.classList.toggle('active',!!active);favBtn.textContent=active?'♥ Favourited':'♡ Favourite'}
  const saved=document.getElementById('qpSavedList'); if(saved){saved.innerHTML='';let added=0;let bm=qpJson(QP_BOOKMARKS,[]);if(Array.isArray(bm))bm.slice(0,6).forEach(x=>{const t=x&&qpKnownTrack(x.trackId);if(t){saved.appendChild(qpItem(t,x.ayah?`Āyah ${x.ayah} · bookmark`:'Sūrah bookmark','bookmark',x.key));added++}});if(Array.isArray(fav))fav.slice(0,6).forEach(id=>{const t=qpKnownTrack(id);if(t){saved.appendChild(qpItem(t,`${t.reciter} · favourite`,'favorite',id));added++}});if(!added){const e=document.createElement('div');e.className='qp-empty';e.textContent='Nothing saved yet.';saved.appendChild(e)}}
  const hist=document.getElementById('qpHistoryList'); if(hist){hist.innerHTML='';let h=qpJson(QP_HISTORY,[]),added=0;if(Array.isArray(h))h.slice(0,6).forEach(x=>{const t=x&&qpKnownTrack(x.trackId);if(t){hist.appendChild(qpItem(t,t.reciter));added++}});if(!added){const e=document.createElement('div');e.className='qp-empty';e.textContent='Your recent Qurʾān listening will appear here.';hist.appendChild(e)}}
}

/* Attach progress hooks without changing the existing player architecture. */
document.addEventListener('DOMContentLoaded',()=>{pcRender();setTimeout(qpRender,0)});
window.addEventListener('beforeunload',()=>qpSaveResume(true));
if(typeof _lrAudio!=='undefined'){
  _lrAudio.addEventListener('timeupdate',()=>qpSaveResume(false));
  _lrAudio.addEventListener('pause',()=>qpSaveResume(true));
  _lrAudio.addEventListener('ended',()=>qpSaveResume(true));
}
