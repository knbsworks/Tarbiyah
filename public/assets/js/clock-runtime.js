
/* Tarbiyah live clock runtime · Al-Yawm display preferences v2.17 */
/* ══ LIVE CLOCK — settings-aware ══ */
(function(){
  const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const MONTHS_AR_SHORT = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

  /* ── Clock settings state ── */
  const DISPLAY_PREF_VERSION = 2;
  const CLK = {
    format:    '12',   // '12' or '24'
    seconds:   true,   // include seconds when digital time is shown
    analog:    false,  // Al-Yawm analog clock — hidden by default
    secHand:   true,   // sweeping hand when analog clock is shown
    digital:   false,  // Al-Yawm digital time — hidden by default
    gregorian: false,  // Al-Yawm Gregorian date — hidden by default
    hijri:     false,  // Al-Yawm Hijri date — hidden by default
    displayPrefVersion: DISPLAY_PREF_VERSION
  };

  function loadClockSettings(){
    let parsed = null;
    try{
      const raw = localStorage.getItem('trb_clock');
      if(raw){ parsed=JSON.parse(raw); Object.assign(CLK,parsed); }
    }catch(e){}

    /* v2 introduces four independent Al-Yawm visibility choices.
       Older builds showed these elements by default, so migrate once to the
       new clean default instead of inheriting stale implicit visibility. */
    if(!parsed || Number(parsed.displayPrefVersion||0) < DISPLAY_PREF_VERSION){
      CLK.analog=false;
      CLK.digital=false;
      CLK.gregorian=false;
      CLK.hijri=false;
      CLK.displayPrefVersion=DISPLAY_PREF_VERSION;
      saveClockSettings();
    }
    /* Remove the retired combined calendar selector state from older builds. */
    if(Object.prototype.hasOwnProperty.call(CLK,'calendar')) delete CLK.calendar;
    applyClockSettings();
  }

  function saveClockSettings(){
    try{ localStorage.setItem('trb_clock', JSON.stringify(CLK)); }catch(e){}
  }

  function applyClockSettings(){
    const wrap = document.getElementById('heroClockWrap');
    const analog = document.getElementById('heroAnalog');
    const digitalGroup = document.getElementById('heroDigital');
    const timeRow = document.getElementById('heroTimeRow');
    const gregorian = document.getElementById('heroDigitalDate');
    const hijri = document.getElementById('heroHijriDate');
    const secHand = document.getElementById('hcSecond');

    const anyDigitalContent = !!(CLK.digital || CLK.gregorian || CLK.hijri);
    const anyClockContent = !!(CLK.analog || anyDigitalContent);

    if(wrap) wrap.hidden = !anyClockContent;
    if(analog) analog.hidden = !CLK.analog;
    if(digitalGroup) digitalGroup.hidden = !anyDigitalContent;
    if(timeRow) timeRow.hidden = !CLK.digital;
    if(gregorian) gregorian.hidden = !CLK.gregorian;
    if(hijri) hijri.hidden = !CLK.hijri;
    if(secHand) secHand.style.display = CLK.secHand ? '' : 'none';

    const fmt = document.getElementById('clockFormatSelect');
    if(fmt) fmt.value = CLK.format;

    const switches = [
      ['clockSecondsToggle',CLK.seconds],
      ['clockAnalogToggle',CLK.analog],
      ['clockDigitalToggle',CLK.digital],
      ['clockGregorianToggle',CLK.gregorian],
      ['clockHijriToggle',CLK.hijri],
      ['clockSecHandToggle',CLK.secHand]
    ];
    switches.forEach(([id,on])=>{
      const control=document.getElementById(id);
      if(!control) return;
      control.classList.toggle('on',!!on);
      control.setAttribute('aria-checked',String(!!on));
    });

    if(typeof window.syncSettingsHubSummary==='function') window.syncSettingsHubSummary();
  }

  /* Expose settings functions globally */
  window.saveClockSetting = function(key, val){
    if(key==='format') CLK.format = val;
    saveClockSettings(); applyClockSettings();
  };
  window.toggleClockSeconds = function(){
    CLK.seconds = !CLK.seconds; saveClockSettings(); applyClockSettings();
  };
  window.toggleClockAnalog = function(){
    CLK.analog = !CLK.analog; saveClockSettings(); applyClockSettings();
  };
  window.toggleClockSecHand = function(){
    CLK.secHand = !CLK.secHand; saveClockSettings(); applyClockSettings();
  };
  window.toggleClockDigital = function(){
    CLK.digital = !CLK.digital; saveClockSettings(); applyClockSettings();
  };
  window.toggleClockGregorian = function(){
    CLK.gregorian = !CLK.gregorian; saveClockSettings(); applyClockSettings();
  };
  window.toggleClockHijri = function(){
    CLK.hijri = !CLK.hijri; saveClockSettings(); applyClockSettings();
  };

  /* Build tick marks once */
  const ticksEl = document.getElementById('hcTicks');
  if(ticksEl){
    for(let i=0;i<60;i++){
      const isMaj = i%5===0;
      const rad   = (i*6-90)*Math.PI/180;
      const r1 = isMaj ? 48 : 51, r2 = 54;
      const x1=60+Math.cos(rad)*r1, y1=60+Math.sin(rad)*r1;
      const x2=60+Math.cos(rad)*r2, y2=60+Math.sin(rad)*r2;
      const line=document.createElementNS('http://www.w3.org/2000/svg','line');
      line.setAttribute('x1',x1); line.setAttribute('y1',y1);
      line.setAttribute('x2',x2); line.setAttribute('y2',y2);
      line.setAttribute('stroke', isMaj?'rgba(201,168,76,.6)':'rgba(201,168,76,.18)');
      line.setAttribute('stroke-width', isMaj?'1.8':'0.8');
      line.setAttribute('stroke-linecap','round');
      ticksEl.appendChild(line);
    }
  }

  /* Gregorian → Hijri conversion */
  function toHijri(date){
    const jd = Math.floor((date.getTime()/86400000)+2440587.5);
    const z  = jd - 1948438 + 10632;
    const n  = Math.floor((z-1)/10631);
    const r  = z - 10631*n + 354;
    const j  = Math.floor((10985-r)/5316)*Math.floor(50*r/17719)
              + Math.floor(r/5670)*Math.floor(43*r/15238);
    const rr = r - Math.floor((30-j)/15)*Math.floor(17719*j/50)
              - Math.floor(j/16)*Math.floor(15238*j/43)+29;
    const m  = Math.floor(24*rr/709);
    const d  = rr - Math.floor(709*m/24);
    const y  = 30*n + j - 29;
    const monthsAr = ['مُحَرَّم','صَفَر','رَبِيعُ الأَوَّل','رَبِيعُ الثَّانِي',
                       'جُمَادَى الأُولَى','جُمَادَى الثَّانِيَة','رَجَب','شَعْبَان',
                       'رَمَضَان','شَوَّال','ذُو الْقَعْدَة','ذُو الْحِجَّة'];
    return { d, m, y, mName: monthsAr[m-1]||'' };
  }

  /*
   * Position SVG hands by writing their endpoints directly instead of relying
   * on SVG/CSS transform rotation. This is deliberately geometry-based so the
   * clock works consistently on desktop Chrome, Android Chrome and installed
   * PWA/WebView contexts.
   */
  function positionHand(id, deg, frontLength, backLength){
    const el = document.getElementById(id);
    if(!el) return;
    const rad = deg * Math.PI / 180;
    const sin = Math.sin(rad), cos = Math.cos(rad);
    const back = backLength || 0;
    el.setAttribute('x1', (60 - sin * back).toFixed(3));
    el.setAttribute('y1', (60 + cos * back).toFixed(3));
    el.setAttribute('x2', (60 + sin * frontLength).toFixed(3));
    el.setAttribute('y2', (60 - cos * frontLength).toFixed(3));
    /* Clear any stale transform left by an older cached runtime. */
    el.removeAttribute('transform');
    el.style.removeProperty('transform');
  }

  let _lastHijriMin = -1;
  let _cachedHijri  = '';

    /* ── Digital time — per-digit locked cells ── */
    const _d = [
      document.getElementById('hcd0'), document.getElementById('hcd1'),
      document.getElementById('hcd2'), document.getElementById('hcd3'),
      document.getElementById('hcd4'), document.getElementById('hcd5'),
    ];
    const _sepSec = document.getElementById('hcdSepSec');
    const ampmEl  = document.getElementById('heroDigitalAmpm');

    /* Pixel-lock digit cells — explicitly load Cinzel then measure */
    (function lockDigitWidth(){
      function measure(){
        const refEl = _d[0];
        const computedSize = refEl ? window.getComputedStyle(refEl).fontSize : '22px';
        const tester = document.createElement('span');
        tester.style.cssText = "font-family:'Cinzel',serif;font-weight:700;font-size:" + computedSize + ";visibility:hidden;position:absolute;top:0;left:0;white-space:nowrap;";
        document.body.appendChild(tester);
        let maxW = 0;
        for(let d = 0; d <= 9; d++){
          tester.textContent = String(d);
          maxW = Math.max(maxW, tester.getBoundingClientRect().width);
        }
        document.body.removeChild(tester);
        if(maxW > 0){
          const px = Math.ceil(maxW) + 'px';
          _d.forEach(el => { if(el){ el.style.minWidth = px; el.style.width = px; } });
        }
      }
      /* Force Cinzel to load, then measure, then re-measure after paint */
      if(document.fonts && document.fonts.load){
        document.fonts.load("700 22px 'Cinzel'").then(()=>{
          measure();
          setTimeout(measure, 300); /* re-measure after first paint to be safe */
        }).catch(()=>{ setTimeout(measure, 500); });
      }else{
        setTimeout(measure, 250);
      }
    })();

    function tick(){
    const now = new Date();
    const h=now.getHours(), mi=now.getMinutes(), s=now.getSeconds(), ms=now.getMilliseconds();

    /* ── Analog hands ── */
    if(CLK.analog){
      const secDeg = (s + ms/1000) * 6;
      const minDeg = (mi + (s + ms/1000)/60) * 6;
      const hrDeg  = ((h%12) + mi/60) * 30;
      positionHand('hcHour',   hrDeg, 32, 0);
      positionHand('hcMinute', minDeg, 40, 0);
      if(CLK.secHand) positionHand('hcSecond', secDeg, 44, 8);
    }

    /* ── Digital time — write one digit at a time ── */
    if(_d[0]){
      let hDisp = h, ampmStr = '';
      if(CLK.format !== '24'){
        ampmStr = h >= 12 ? 'PM' : 'AM';
        hDisp = h % 12 || 12;
      }
      const hh = String(hDisp).padStart(2,'0');
      const mm = String(mi).padStart(2,'0');
      const ss = String(s).padStart(2,'0');
      _d[0].textContent = hh[0]; _d[1].textContent = hh[1];
      _d[2].textContent = mm[0]; _d[3].textContent = mm[1];
      _d[4].textContent = ss[0]; _d[5].textContent = ss[1];
      /* Show/hide seconds — use visibility so width is always reserved */
      const secVisible = CLK.seconds;
      if(_sepSec) _sepSec.style.visibility = secVisible ? 'visible' : 'hidden';
      _d[4].style.visibility = secVisible ? 'visible' : 'hidden';
      _d[5].style.visibility = secVisible ? 'visible' : 'hidden';
      if(ampmEl) ampmEl.textContent = ampmStr;
    }

    /* ── Gregorian date ── */
    const dateEl = document.getElementById('heroDigitalDate');
    if(dateEl && CLK.gregorian){
      dateEl.textContent = `${DAYS[now.getDay()]} · ${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
    }

    /* ── Hijri date — recalculate once per minute ── */
    const hijEl = document.getElementById('heroHijriDate');
    if(hijEl && CLK.hijri && (mi !== _lastHijriMin || _cachedHijri === '')){
      _lastHijriMin = mi;
      const hij = toHijri(now);
      _cachedHijri = hij.mName ? `${hij.d} ${hij.mName} ${hij.y} هـ` : '';
      hijEl.textContent = _cachedHijri;
    }
  }

  let _clockLastFrame = 0;
  function clockLoop(ts){
    if(!document.hidden && (!ts || ts - _clockLastFrame >= 33)){
      _clockLastFrame = ts || performance.now();
      tick();
    }
    requestAnimationFrame(clockLoop);
  }

  /* Load settings then start. tick() paints immediately; the interval is a
     low-cost fallback for mobile browsers that may temporarily throttle rAF. */
  loadClockSettings();
  tick();
  clockLoop();
  setInterval(function(){ if(!document.hidden) tick(); }, 1000);

  /* Re-apply settings whenever settings panel opens */
  const _origOpen = window.openSettings;
  window.openSettings = function(){
    if(_origOpen) _origOpen();
    applyClockSettings();
  };
})();
