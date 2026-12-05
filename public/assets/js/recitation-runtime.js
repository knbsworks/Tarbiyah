
/* ── SOURCE SCRIPT: inline-script-03 ── */
'use strict';

/* ── CURSOR ── */
const $cur = document.getElementById('cursor');
const $ring = document.getElementById('cursorRing');
let mx=-200,my=-200,rx=-200,ry=-200;
const hasMouse = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
if(hasMouse){
  document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;$cur.style.left=mx+'px';$cur.style.top=my+'px';});
  (function loop(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;$ring.style.left=rx+'px';$ring.style.top=ry+'px';requestAnimationFrame(loop);})();
  document.querySelectorAll('a,button').forEach(el=>{
    el.addEventListener('mouseenter',()=>{$cur.classList.add('big');$ring.classList.add('big');});
    el.addEventListener('mouseleave',()=>{$cur.classList.remove('big');$ring.classList.remove('big');});
  });
}

/* ── MOBILE TOUCH RIPPLE ── */
if(!hasMouse){
  document.addEventListener('touchstart', function(e){
    const t = e.touches[0];
    const ripple = document.createElement('div');
    ripple.className = 'touch-ripple';
    ripple.style.left = t.clientX + 'px';
    ripple.style.top  = t.clientY + 'px';
    document.body.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  }, {passive:true});
}

/* ── GEO CANVAS (Islamic geometric pattern) ── */
const cnv=document.getElementById('geo-canvas'),ctx2=cnv.getContext('2d');
let W2,H2;
function resizeGeo(){W2=cnv.width=window.innerWidth;H2=cnv.height=window.innerHeight;drawBg();}
function drawStar(x,y,r,pts,col){ctx2.beginPath();for(let i=0;i<pts*2;i++){const a=i*Math.PI/pts-Math.PI/2,rad=i%2===0?r:r*.42;i===0?ctx2.moveTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad):ctx2.lineTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad);}ctx2.closePath();ctx2.strokeStyle=col;ctx2.lineWidth=0.7;ctx2.stroke();}
function drawBg(){ctx2.clearRect(0,0,W2,H2);const sp=Math.max(90,Math.min(150,W2/9));for(let x=0;x<=W2+sp;x+=sp)for(let y=0;y<=H2+sp;y+=sp){drawStar(x,y,sp*.35,8,'rgba(201,168,76,0.9)');drawStar(x+sp/2,y+sp/2,sp*.21,6,'rgba(201,168,76,0.6)');}}
resizeGeo();
let rt2;window.addEventListener('resize',()=>{clearTimeout(rt2);rt2=setTimeout(resizeGeo,200);});

/* ── BACK TO TOP ── */
(function(){
  const btn=document.getElementById('backToTop');
  window.addEventListener('scroll',()=>{
    const scrolled = window.scrollY + window.innerHeight;
    const total = document.documentElement.scrollHeight;
    btn.classList.toggle('visible', scrolled >= total - 200);
  },{passive:true});
})();

/* ── DIAL MODAL + ZOOM + DRAG ── */

// ── Preview scale: fit dial fully into section with margin ──
(function(){
  function scalePreview(){
    var wrap  = document.getElementById('dialPreviewWrap');
    var outer = document.getElementById('the-dial');
    if(!wrap || !outer) return;

    // Reset transform so we measure natural sizes
    outer.style.transform = 'none';
    outer.style.left      = '';
    outer.style.position  = '';

    // The dial SVG arcs bleed outside yd-dial-container by ~10-15%.
    // Measure the container (the clamp-sized square) then add 15% for bleed.
    var container = outer.querySelector('.yd-dial-container');
    var baseSize  = (container && container.offsetWidth > 10)
                    ? container.offsetWidth : (outer.offsetWidth || 360);
    var dialSize  = baseSize * 1.42; // account for arc bleed (Tahajjud arc)

    // Available width = minaret-body (the content between the gold lines)
    // Fall back through ancestors until we find something sized
    var minaretBody = wrap.closest('.minaret-body') ||
                      document.querySelector('.yawm-section')
                        && document.querySelector('.yawm-section').closest('.minaret-body');
    var availW = minaretBody ? minaretBody.offsetWidth
               : (document.getElementById('ySchedRoot') || wrap).offsetWidth
               || window.innerWidth;

    // Equal padding: 6% on each side = 88% usable
    var usable = availW * 0.88;
    var scale  = Math.min(1, usable / dialSize);

    // Position outer absolutely inside wrap so we control its left edge precisely
    // Centre it: left = (availW - dialSize*scale) / 2
    var scaledSize = dialSize * scale;
    var leftOffset = (availW - scaledSize) / 2;

    outer.style.position        = 'relative';
    outer.style.transform       = 'scale(' + scale + ')';
    outer.style.transformOrigin = 'center top';
    // NOTE: do NOT set pointerEvents:'none' here — it blocks dial period clicks.
    // Click interactivity is managed per-layer in CSS (ydL2 gets pointer-events:auto).
    outer.style.pointerEvents   = '';
    // Ensure the outer itself is centred within the wrap
    outer.style.marginLeft  = 'auto';
    outer.style.marginRight = 'auto';
    outer.style.display     = 'block';

    // Set wrap height so page flow is correct — no overlap with next section
    // Extra clearance accounts for arc bleed (arcs extend ~15% beyond the container)
    // plus breathing room before the pill row
    wrap.style.height = Math.ceil(baseSize * scale + 100) + 'px';
  }

  window.addEventListener('resize', scalePreview, {passive:true});
  [200, 600, 1200, 2000, 3500].forEach(function(t){ setTimeout(scalePreview, t); });
})();

// ═══════════════════════════════════════════
// DIAL MODAL
// ═══════════════════════════════════════════
var _mScale = 1;
var _mStep  = 0.15, _mMin = 0.3, _mMax = 3.0;

var _mDragOn = false, _mDX = 0, _mDY = 0, _mSL = 0, _mST = 0;
var _mWasDrag = false;

// ── open ──
window.openDialModal = function(){
  var ov = document.getElementById('dialModalOverlay');
  if(!ov || ov.classList.contains('open')) return;
  ov.style.display = 'flex';
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ ov.classList.add('open'); }); });
  document.body.style.overflow = 'hidden';
  var nav = document.getElementById('mainNav');
  if(nav){ nav.style.transition='opacity .25s'; nav.style.opacity='0'; /* nav pointer-events intentionally kept active */; }

  _mScale = 1;
  _mMoveToModal();
  _mInitInteractions();
  setTimeout(_mFit, 80);
  setTimeout(_mFit, 300);
  setTimeout(_mFit, 700);
};

// ── close ──
window.closeDialModal = function(e){
  if(e && e.type==='click'){
    if(_mWasDrag) return;
    var ov = document.getElementById('dialModalOverlay');
    if(e.target !== ov && !(e.target.closest && e.target.closest('.dial-modal-close'))) return;
  }
  var ov = document.getElementById('dialModalOverlay');
  if(!ov || !ov.classList.contains('open')) return;

  ov.classList.remove('open');
  document.body.style.overflow = '';
  var nav = document.getElementById('mainNav');
  if(nav){ nav.style.opacity='1'; nav.style.pointerEvents='auto'; }
  setTimeout(function(){
    ov.style.display = 'none';
    _mMoveToPreview();
    _mScale = 1;
  }, 350);
};
document.addEventListener('keydown', function(e){ if(e.key==='Escape') window.closeDialModal({type:'click',target:document.getElementById('dialModalOverlay')}); });

// ── move dial DOM ──
function _mMoveToModal(){
  var src  = document.querySelector('#the-dial .yd-dial-outer-inner');
  var dest = document.getElementById('dialStage');
  if(!src || !dest) return;
  var c = src.querySelector('.yd-dial-container');
  if(c && !dest.querySelector('.yd-dial-container')) dest.appendChild(c);
}
function _mMoveToPreview(){
  var src  = document.querySelector('#the-dial .yd-dial-outer-inner');
  var dest = document.getElementById('dialStage');
  if(!src || !dest) return;
  var c = dest.querySelector('.yd-dial-container');
  if(c) src.appendChild(c);
}

// ── fit: scale so full dial (with arc bleed) fills the viewport ──
function _mFit(){
  var stage = document.getElementById('dialStage');
  var body  = document.getElementById('dialModalBody');
  if(!stage||!body) return;
  var c = stage.querySelector('.yd-dial-container');
  if(!c||c.offsetWidth<10){ requestAnimationFrame(_mFit); return; }

  // Stage natural size = container + 80px padding each side
  var pad  = 80;
  var natW = c.offsetWidth  + pad*2;
  var natH = c.offsetHeight + pad*2;
  var bw   = body.clientWidth  || 500;
  var bh   = body.clientHeight || 500;

  _mScale = Math.min(1, (bw*0.97)/natW, (bh*0.97)/natH);
  _mScale = Math.max(_mMin, _mScale);
  _mApply();
  _mUI();
  // After fit, scroll body so stage is visually centred
  var sw = natW * _mScale;
  var sh = natH * _mScale;
  // stage.left/top is already set by _mApply to (sizerW-sw)/2 etc.
  // We want viewport centre = stage centre
  // stage centre in scroll-space = stageLeft + sw/2
  // scroll so that point is at body viewport centre
  var stageL = parseInt(stage.style.left) || 0;
  var stageT = parseInt(stage.style.top)  || 0;
  body.scrollLeft = Math.max(0, stageL + sw/2 - bw/2);
  body.scrollTop  = Math.max(0, stageT + sh/2 - bh/2);
}

function _mApply(){
  var stage = document.getElementById('dialStage');
  var body  = document.getElementById('dialModalBody');
  if(!stage||!body) return;
  var c = stage.querySelector('.yd-dial-container');
  if(!c) return;

  // Measure from dial container — reliable regardless of inner padding quirks
  var pad  = 80;
  var natW = c.offsetWidth  + pad*2;
  var natH = c.offsetHeight + pad*2;
  stage.style.width  = natW + 'px';
  stage.style.height = natH + 'px';
  stage.style.transform       = 'scale('+_mScale+')';
  stage.style.transformOrigin = 'top left';
  stage.style.position        = 'absolute';

  var sw = Math.round(natW * _mScale);
  var sh = Math.round(natH * _mScale);
  var bw = body.clientWidth  || 500;
  var bh = body.clientHeight || 500;

  // Sizer: exactly the scroll canvas — body.clientSize when dial fits, scaled size when zoomed
  var sizer = document.getElementById('dialSizer');
  if(!sizer){
    sizer = document.createElement('div');
    sizer.id='dialSizer';
    sizer.style.cssText='position:absolute;top:0;left:0;pointer-events:none;';
    body.insertBefore(sizer, stage);
  }
  var sizerW = Math.max(bw, sw);
  var sizerH = Math.max(bh, sh);
  sizer.style.width  = sizerW+'px';
  sizer.style.height = sizerH+'px';

  // Centre stage within sizer
  stage.style.left = Math.round((sizerW-sw)/2)+'px';
  stage.style.top  = Math.round((sizerH-sh)/2)+'px';

  body.style.position = 'relative';
  body.style.overflow = 'auto';
}

function _mUI(){
  var zl = document.getElementById('dialZoomLabel');
  var bo = document.getElementById('dialZoomOut');
  var bi = document.getElementById('dialZoomIn');
  if(zl) zl.textContent = Math.round(_mScale*100)+'%';
  if(bo) bo.style.opacity = _mScale <= _mMin ? '.3' : '';
  if(bi) bi.style.opacity = _mScale >= _mMax ? '.3' : '';
}

// ── zoom buttons ──
window.dialZoom = function(dir){
  _mScale = Math.min(_mMax, Math.max(_mMin, +(_mScale + dir*_mStep).toFixed(2)));
  _mApply(); _mUI();
};
window.dialZoomReset = function(){ _mFit(); };

// ── interactions ──
function _mInitInteractions(){
  var body = document.getElementById('dialModalBody');
  if(!body || body.dataset.mInit) return;
  body.dataset.mInit = '1';

  // Mouse drag
  body.addEventListener('mousedown', function(e){
    _mDragOn=true; _mWasDrag=false;
    _mDX=e.clientX; _mDY=e.clientY;
    _mSL=body.scrollLeft; _mST=body.scrollTop;
    body.style.cursor='grabbing'; body.style.userSelect='none';
    // Only suppress default on the drag background — not on clickable arc/path
    // elements, because e.preventDefault() on mousedown cancels the 'click' event.
    var t = e.target;
    var isArc = t && t.tagName && (t.tagName==='path' || t.tagName==='g' || t.tagName==='text');
    if(!isArc) e.preventDefault();
  });

  // Touch
  var tX=0,tY=0,tL=0,tT=0,tPinch=0;
  body.addEventListener('touchstart', function(e){
    if(e.touches.length===1){
      tX=e.touches[0].clientX; tY=e.touches[0].clientY;
      tL=body.scrollLeft; tT=body.scrollTop; _mWasDrag=false;
    }
    if(e.touches.length===2)
      tPinch=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,
                        e.touches[0].clientY-e.touches[1].clientY);
  },{passive:false});
  body.addEventListener('touchmove', function(e){
    e.preventDefault();
    if(e.touches.length===1){
      var dx=e.touches[0].clientX-tX, dy=e.touches[0].clientY-tY;
      if(Math.abs(dx)>4||Math.abs(dy)>4) _mWasDrag=true;
      body.scrollLeft=tL-dx; body.scrollTop=tT-dy;
    }
    if(e.touches.length===2){
      var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,
                       e.touches[0].clientY-e.touches[1].clientY);
      _mScale=Math.min(_mMax,Math.max(_mMin,+(_mScale+(d-tPinch)/120).toFixed(3)));
      tPinch=d; _mApply(); _mUI();
    }
  },{passive:false});

  // Prevent browser pinch on card
  var card=document.getElementById('dialModalCard');
  if(card) card.addEventListener('touchmove',function(e){if(e.touches.length>=2)e.preventDefault();},{passive:false});

  // Wheel zoom — focus on pointer
  body.addEventListener('wheel', function(e){
    e.preventDefault();
    var stage = document.getElementById('dialStage');
    if(!stage) return;
    var old = _mScale;
    _mScale = Math.min(_mMax, Math.max(_mMin, +(_mScale + (e.deltaY<0?0.12:-0.12)).toFixed(3)));
    if(_mScale===old) return;
    // Focal point in body scroll-space
    var br  = body.getBoundingClientRect();
    var px  = e.clientX - br.left + body.scrollLeft;
    var py  = e.clientY - br.top  + body.scrollTop;
    // Stage position before scale
    var sl  = stage.offsetLeft;
    var st  = stage.offsetTop;
    // Content point under pointer (in unscaled stage coords)
    var cx  = (px - sl) / old;
    var cy  = (py - st) / old;
    _mApply();
    // After _mApply stage has moved — scroll to keep focal point fixed
    var sl2 = stage.offsetLeft;
    var st2 = stage.offsetTop;
    body.scrollLeft = sl2 + cx * _mScale - (e.clientX - br.left);
    body.scrollTop  = st2 + cy * _mScale - (e.clientY - br.top);
    _mUI();
  },{passive:false});

  window.addEventListener('resize', _mFit, {passive:true});
}

// Global mouse handlers
document.addEventListener('mousemove', function(e){
  if(!_mDragOn) return;
  var dx=e.clientX-_mDX, dy=e.clientY-_mDY;
  if(Math.abs(dx)>4||Math.abs(dy)>4) _mWasDrag=true;
  var body=document.getElementById('dialModalBody');
  if(body){ body.scrollLeft=_mSL-dx; body.scrollTop=_mST-dy; }
});
document.addEventListener('mouseup', function(){
  if(!_mDragOn) return;
  _mDragOn=false;
  var body=document.getElementById('dialModalBody');
  if(body){ body.style.cursor=''; body.style.userSelect=''; }
  setTimeout(function(){ _mWasDrag=false; }, 50);
});

/* ── Preview scale: shrink dial to fit screen width ── */

/* ── SCROLL REVEAL ── */
const revObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');revObs.unobserve(e.target);}});},{threshold:0.05});
document.querySelectorAll('.reveal-el').forEach(el=>revObs.observe(el));

/* ── DHIKR INFO TOGGLE ── */
function toggleDhikrInfo(){
  const panel  = document.getElementById('dhikrInfoPanel');
  const toggle = document.getElementById('dhikrInfoToggle');
  const isOpen = panel.classList.contains('open');
  panel.classList.toggle('open', !isOpen);
  toggle.classList.toggle('open', !isOpen);
  toggle.setAttribute('aria-expanded', String(!isOpen));
  panel.setAttribute('aria-hidden', String(isOpen));
}
function dipTab(idx, btn){
  document.querySelectorAll('.dip-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.dip-pane').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('dipPane'+idx).classList.add('active');
  const body = document.querySelector('.dip-body');
  if(body) body.scrollTop = 0;
}

/* ── SWIPE to switch tabs in dhikr info panel ── */
(function(){
  let tx=0, ty=0;
  const totalTabs = 5;
  function currentTabIdx(){
    const tabs = document.querySelectorAll('.dip-tab');
    for(let i=0;i<tabs.length;i++) if(tabs[i].classList.contains('active')) return i;
    return 0;
  }
  function goToTab(idx){
    if(idx < 0 || idx >= totalTabs) return;
    const tabs = document.querySelectorAll('.dip-tab');
    dipTab(idx, tabs[idx]);
  }
  document.addEventListener('touchstart', e=>{
    const panel = document.getElementById('dhikrInfoPanel');
    if(!panel || !panel.classList.contains('open')) return;
    if(!panel.contains(e.target)) return;
    tx = e.touches[0].clientX;
    ty = e.touches[0].clientY;
  }, {passive:true});
  document.addEventListener('touchend', e=>{
    const panel = document.getElementById('dhikrInfoPanel');
    if(!panel || !panel.classList.contains('open')) return;
    if(!panel.contains(e.changedTouches[0].target)) return;
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if(Math.abs(dx) < 40 || Math.abs(dy) > Math.abs(dx)) return;
    const cur = currentTabIdx();
    if(dx < 0) goToTab(cur + 1); // swipe left → next tab
    else        goToTab(cur - 1); // swipe right → prev tab
  }, {passive:true});
})();

/* ── DHIKR ── */
const DHIKRS=[
  {ar:'سُبْحَانَ ٱللَّهِ',                         tr:'SubḥānAllāh',                          en:'Glory be to Allah',                        goal:33,  hadith:'"SubḥānAllāh fills the scales." — Ṣaḥīḥ Muslim 223'},
  {ar:'ٱلْحَمْدُ لِلَّهِ',                          tr:'AlḥamduLillāh',                        en:'All praise is due to Allah',                goal:33,  hadith:'"AlḥamduLillāh fills what is between the heavens and the earth." — Ṣaḥīḥ Muslim 223'},
  {ar:'ٱللَّهُ أَكْبَرُ',                            tr:'Allāhu Akbar',                         en:'Allah is the Greatest',                     goal:34,  hadith:'"The most beloved words to Allah are four: SubḥānAllāh, AlḥamduLillāh, Lā ilāha illAllāh, Allāhu Akbar." — Muslim 2137'},
  {ar:'لَا إِلَٰهَ إِلَّا ٱللَّهُ',                 tr:'Lā ilāha illAllāh',                    en:'There is no god but Allah',                 goal:100, hadith:'"The best dhikr is Lā ilāha illAllāh." — Sunan al-Tirmidhī 3383'},
  {ar:'أَسْتَغْفِرُ ٱللَّهَ',                        tr:'Astaghfirullāh',                       en:'I seek forgiveness from Allah',             goal:100, hadith:'"By Allah, I seek forgiveness more than seventy times a day." — Bukhārī 6307'},
  {ar:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',           tr:'Allāhumma ṣalli ʿalā Muḥammad',        en:'O Allah, send blessings upon Muḥammad ﷺ',  goal:100, hadith:'"Whoever sends one blessing upon me, Allah sends ten upon him." — Muslim 408'},
  {ar:'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',   tr:'Lā ḥawla wa lā quwwata illā billāh',   en:'No power except with Allah',                goal:100, hadith:'"A treasure from the treasures of Paradise." — Bukhārī 4205'},
  {ar:'سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ',              tr:'SubḥānAllāhi wa biḥamdihī',            en:'Glory be to Allah and all praise is His',   goal:100, hadith:'"Light on the tongue, heavy on the scales, beloved to the Most Merciful." — Bukhārī 6682'},
];

const COMBOS={
  tahajjud:{
    name:'Tahajjud — Night Vigil',
    hadith:'"In the last third of the night, Allah descends and calls: Who will ask of Me, that I may give? Who will seek My forgiveness, that I may forgive?" — Bukhārī 1145',
    checklist:[
      {type:'check', ar:'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ', en:'Seek refuge from Shayṭān before you begin', note:'Recite before opening prayer'},
      {type:'check', ar:'سُورَةُ الْفَاتِحَة', en:'Sūrah al-Fātiḥah — the Opening', note:'Begin every rakʿah with it'},
      {type:'check', ar:'صَلَاةُ اللَّيْلِ — ٢ رَكْعَة', en:'Perform 2–8 rakʿāt of Tahajjud', note:'Pray 2 rakʿāt at a time — then rest or continue'},
      {type:'counter', ar:'أَسْتَغْفِرُ ٱللَّهَ', en:'Astaghfirullāh — ×70', note:'Seek forgiveness in the sacred last third', idx:4, goal:70},
      {type:'counter', ar:'لَا إِلَٰهَ إِلَّا ٱللَّهُ', en:'Lā ilāha illAllāh — ×100', note:'Affirm His oneness in the stillness of night', idx:3, goal:100},
      {type:'counter', ar:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', en:'Ṣalawāt upon the Prophet ﷺ — ×100', note:'Send blessings upon him in the blessed hour', idx:5, goal:100},
      {type:'check', ar:'دُعَاءٌ مِنَ الْقَلْبِ', en:'Open your heart in duʿāʾ — ask for everything', note:'This is the most accepted time for supplication'},
    ],
    steps:[
      {idx:4, goal:70,  label:'أَسْتَغْفِرُ ٱللَّهَ'},
      {idx:3, goal:100, label:'لَا إِلَٰهَ إِلَّا ٱللَّهُ'},
      {idx:5, goal:100, label:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ'},
    ]
  },
  morning:{
    name:'Morning Adhkār — After Fajr',
    hadith:'"Whoever says SubḥānAllāhi wa biḥamdihī one hundred times in the morning and evening — no one will come on the Day of Resurrection with anything better." — Muslim 2692',
    checklist:[
      {type:'check', ar:'آيَةُ الْكُرْسِيّ', en:'Āyat al-Kursī — Al-Baqarah 2:255', note:'Recite once after Fajr — your protection begins here'},
      {type:'check', ar:'سُورَةُ الْإِخْلَاص', en:'Sūrah al-Ikhlāṣ', note:'×3 — equal to reciting a third of the Qurʾān'},
      {type:'check', ar:'سُورَةُ الْفَلَق', en:'Sūrah al-Falaq', note:'×3 — seek refuge from all that lurks in creation'},
      {type:'check', ar:'سُورَةُ النَّاس', en:'Sūrah al-Nās', note:'×3 — seek refuge from the whisperer in hearts'},
      {type:'check', ar:'سَيِّدُ الِاسْتِغْفَار', en:'Sayyid al-Istighfār — the Master of Forgiveness', note:'×1 with full presence of heart — Bukhārī 6306'},
      {type:'counter', ar:'سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ', en:'SubḥānAllāhi wa biḥamdihī — ×100', note:'The best dhikr of the morning', idx:7, goal:100},
      {type:'counter', ar:'سُبْحَانَ ٱللَّهِ', en:'SubḥānAllāh — ×33', note:'Glory be to Allah', idx:0, goal:33},
      {type:'counter', ar:'ٱلْحَمْدُ لِلَّهِ', en:'AlḥamduLillāh — ×33', note:'All praise belongs to Allah', idx:1, goal:33},
      {type:'counter', ar:'ٱللَّهُ أَكْبَرُ', en:'Allāhu Akbar — ×34', note:'Allah is the Greatest', idx:2, goal:34},
      {type:'counter', ar:'أَسْتَغْفِرُ ٱللَّهَ', en:'Astaghfirullāh — ×100', note:'Begin your day with a clean slate', idx:4, goal:100},
      {type:'counter', ar:'لَا إِلَٰهَ إِلَّا ٱللَّهُ', en:'Lā ilāha illAllāh — ×100', note:'Seal your morning with tawḥīd', idx:3, goal:100},
    ],
    steps:[
      {idx:7, goal:100, label:'سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ'},
      {idx:0, goal:33,  label:'سُبْحَانَ ٱللَّهِ'},
      {idx:1, goal:33,  label:'ٱلْحَمْدُ لِلَّهِ'},
      {idx:2, goal:34,  label:'ٱللَّهُ أَكْبَرُ'},
      {idx:4, goal:100, label:'أَسْتَغْفِرُ ٱللَّهَ'},
      {idx:3, goal:100, label:'لَا إِلَٰهَ إِلَّا ٱللَّهُ'},
    ]
  },
  prayer:{
    name:'Post-Prayer Tasbīḥ',
    hadith:'"Whoever glorifies Allah 33 times, praises Him 33 times, and magnifies Him 33 times after every prayer, then completes one hundred with the prescribed tahlīl — his sins will be forgiven, even if they are as the foam of the sea." — Muslim 597a',
    checklist:[
      {type:'check', ar:'آيَةُ الْكُرْسِيّ', en:'Āyat al-Kursī — Al-Baqarah 2:255', note:'×1 after every obligatory prayer — Nasāʾī'},
      {type:'check', ar:'أَسْتَغْفِرُ اللَّهَ (×٣)', en:'Astaghfirullāh — ×3', note:'Say it immediately after the salām — Muslim 591'},
      {type:'check', ar:'اللَّهُمَّ أَنْتَ السَّلَامُ', en:'Allāhumma anta al-Salām wa minka al-Salām', note:'O Allah, You are Peace and from You is Peace — Muslim 591'},
      {type:'counter', ar:'سُبْحَانَ ٱللَّهِ', en:'SubḥānAllāh — ×33', note:'Glory be to Allah', idx:0, goal:33},
      {type:'counter', ar:'ٱلْحَمْدُ لِلَّهِ', en:'AlḥamduLillāh — ×33', note:'All praise belongs to Allah', idx:1, goal:33},
      {type:'counter', ar:'ٱللَّهُ أَكْبَرُ', en:'Allāhu Akbar — ×33', note:'Allah is the Greatest', idx:2, goal:33},
      {type:'check', ar:'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ…', en:'Lā ilāha illAllāh waḥdahu lā sharīka lah — to complete', note:'×1 — Muslim 597a'},
    ],
    steps:[
      {idx:0, goal:33, label:'سُبْحَانَ ٱللَّهِ'},
      {idx:1, goal:33, label:'ٱلْحَمْدُ لِلَّهِ'},
      {idx:2, goal:33, label:'ٱللَّهُ أَكْبَرُ'},
    ]
  },
  duha:{
    name:'Ḍuḥā — The Forenoon Prayer',
    hadith:'"Every morning a charity is due for every joint of your body. Two rakʿāt of the Ḍuḥā prayer suffices for all of that." — Muslim 720',
    checklist:[
      {type:'check', ar:'صَلَاةُ الضُّحَى — ٢ رَكْعَة', en:'Perform 2–12 rakʿāt of Ṣalāt al-Ḍuḥā', note:'Begins when the sun has risen a spear\'s length above the horizon'},
      {type:'counter', ar:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', en:'Ṣalawāt upon the Prophet ﷺ — ×100', note:'Illuminate your morning with blessings upon him', idx:5, goal:100},
      {type:'counter', ar:'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', en:'Lā ḥawla wa lā quwwata illā billāh — ×100', note:'A treasure from the treasures of Paradise — Bukhārī 7386', idx:6, goal:100},
      {type:'counter', ar:'لَا إِلَٰهَ إِلَّا ٱللَّهُ', en:'Lā ilāha illAllāh — ×100', note:'The greatest of all words', idx:3, goal:100},
      {type:'check', ar:'الدُّعَاء', en:'Personal duʿāʾ after Ḍuḥā', note:'Ask Allah in your own words; no fixed wording is required'},
    ],
    steps:[
      {idx:5, goal:100, label:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ'},
      {idx:6, goal:100, label:'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ'},
      {idx:3, goal:100, label:'لَا إِلَٰهَ إِلَّا ٱللَّهُ'},
    ]
  },
  asr:{
    name:'ʿAṣr Adhkār — The Afternoon Hour',
    hadith:'"Guard strictly the prayers, especially the middle prayer — and stand before Allah in devout obedience." — Al-Baqarah 2:238',
    checklist:[
      {type:'check', ar:'صَلَاةُ الْعَصْرِ — ٤ رَكَعَات', en:'Perform the 4 obligatory rakʿāt of ʿAṣr', note:'The middle prayer — do not let it pass you by'},
      {type:'check', ar:'آيَةُ الْكُرْسِيّ', en:'Āyat al-Kursī after ʿAṣr', note:'×1 — seal your prayer with the greatest āyah'},
      {type:'counter', ar:'أَسْتَغْفِرُ ٱللَّهَ', en:'Astaghfirullāh — ×100', note:'Let your deeds ascend with repentance', idx:4, goal:100},
      {type:'counter', ar:'لَا إِلَٰهَ إِلَّا ٱللَّهُ', en:'Lā ilāha illAllāh — ×100', note:'The word that outweighs all of creation', idx:3, goal:100},
      {type:'counter', ar:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', en:'Ṣalawāt upon the Prophet ﷺ — ×100', note:'He who sends one blessing receives ten in return', idx:5, goal:100},
      {type:'counter', ar:'سُبْحَانَ ٱللَّهِ', en:'SubḥānAllāh — ×33', note:'Glory be to Allah', idx:0, goal:33},
      {type:'counter', ar:'ٱلْحَمْدُ لِلَّهِ', en:'AlḥamduLillāh — ×33', note:'All praise belongs to Allah', idx:1, goal:33},
      {type:'counter', ar:'ٱللَّهُ أَكْبَرُ', en:'Allāhu Akbar — ×34', note:'Allah is the Greatest', idx:2, goal:34},
    ],
    steps:[
      {idx:4, goal:100, label:'أَسْتَغْفِرُ ٱللَّهَ'},
      {idx:3, goal:100, label:'لَا إِلَٰهَ إِلَّا ٱللَّهُ'},
      {idx:5, goal:100, label:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ'},
      {idx:0, goal:33,  label:'سُبْحَانَ ٱللَّهِ'},
      {idx:1, goal:33,  label:'ٱلْحَمْدُ لِلَّهِ'},
      {idx:2, goal:34,  label:'ٱللَّهُ أَكْبَرُ'},
    ]
  },
  evening:{
    name:'Evening Adhkār — After Maghrib',
    hadith:'"Whoever says SubḥānAllāhi wa biḥamdihī one hundred times in the evening — no one will come on the Day of Resurrection with anything better than him." — Muslim 2692',
    checklist:[
      {type:'check', ar:'آيَةُ الْكُرْسِيّ', en:'Āyat al-Kursī — Al-Baqarah 2:255', note:'×1 after Maghrib — your evening shield'},
      {type:'check', ar:'سُورَةُ الْإِخْلَاص', en:'Sūrah al-Ikhlāṣ', note:'×3 — equal to a third of the Qurʾān'},
      {type:'check', ar:'سُورَةُ الْفَلَق', en:'Sūrah al-Falaq', note:'×3 — protection from the evil of what He created'},
      {type:'check', ar:'سُورَةُ النَّاس', en:'Sūrah al-Nās', note:'×3 — protection from the whisperer who withdraws'},
      {type:'check', ar:'سَيِّدُ الِاسْتِغْفَار', en:'Sayyid al-Istighfār — evening version', note:'×1 — if you die this night, you enter Paradise — Bukhārī 6306'},
      {type:'counter', ar:'سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ', en:'SubḥānAllāhi wa biḥamdihī — ×100', note:'The best dhikr of the evening', idx:7, goal:100},
      {type:'counter', ar:'سُبْحَانَ ٱللَّهِ', en:'SubḥānAllāh — ×33', note:'Glory be to Allah', idx:0, goal:33},
      {type:'counter', ar:'ٱلْحَمْدُ لِلَّهِ', en:'AlḥamduLillāh — ×33', note:'All praise belongs to Allah', idx:1, goal:33},
      {type:'counter', ar:'ٱللَّهُ أَكْبَرُ', en:'Allāhu Akbar — ×34', note:'Allah is the Greatest', idx:2, goal:34},
      {type:'counter', ar:'أَسْتَغْفِرُ ٱللَّهَ', en:'Astaghfirullāh — ×100', note:'Close your day with repentance', idx:4, goal:100},
      {type:'counter', ar:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', en:'Ṣalawāt upon the Prophet ﷺ — ×100', note:'End your day with love for him ﷺ', idx:5, goal:100},
    ],
    steps:[
      {idx:7, goal:100, label:'سُبْحَانَ ٱللَّهِ وَبِحَمْدِهِ'},
      {idx:0, goal:33,  label:'سُبْحَانَ ٱللَّهِ'},
      {idx:1, goal:33,  label:'ٱلْحَمْدُ لِلَّهِ'},
      {idx:2, goal:34,  label:'ٱللَّهُ أَكْبَرُ'},
      {idx:4, goal:100, label:'أَسْتَغْفِرُ ٱللَّهَ'},
      {idx:5, goal:100, label:'اَللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ'},
    ]
  },
  sleep:{
    name:'Sleep Adhkār — Before Rest',
    hadith:'Before sleep, the Prophet ﷺ recited the three Quls, blew into his hands, and wiped his body (Bukhārī 5017). He also taught SubḥānAllāh 33, AlḥamduLillāh 33, and Allāhu Akbar 34 (Bukhārī 5362).',
    checklist:[
      {type:'check', ar:'الْوُضُوء', en:'Make wuḍūʾ before sleeping', note:'Sunnah of the Prophet ﷺ — Bukhārī 247'},
      {type:'check', ar:'آيَةُ الْكُرْسِيّ', en:'Āyat al-Kursī — Al-Baqarah 2:255', note:'×1 — an angel will guard you until morning'},
      {type:'check', ar:'سُورَةُ الْإِخْلَاص', en:'Sūrah al-Ikhlāṣ — blow into cupped hands', note:'×3 — then wipe over your entire body three times'},
      {type:'check', ar:'سُورَةُ الْفَلَق', en:'Sūrah al-Falaq', note:'×3 — blow into cupped hands and wipe'},
      {type:'check', ar:'سُورَةُ النَّاس', en:'Sūrah al-Nās', note:'×3 — blow into cupped hands and wipe'},
      {type:'check', ar:'سُورَةُ الْبَقَرَة — آخِرُ آيَتَيْن', en:'Last 2 āyāt of Sūrah al-Baqarah', note:'×1 — they will suffice you this night — Bukhārī 5009'},
      {type:'counter', ar:'سُبْحَانَ ٱللَّهِ', en:'SubḥānAllāh — ×33', note:'Glory be to Allah', idx:0, goal:33},
      {type:'counter', ar:'ٱلْحَمْدُ لِلَّهِ', en:'AlḥamduLillāh — ×33', note:'All praise belongs to Allah', idx:1, goal:33},
      {type:'counter', ar:'ٱللَّهُ أَكْبَرُ', en:'Allāhu Akbar — ×34', note:'Allah is the Greatest — completing 100', idx:2, goal:34},
      {type:'counter', ar:'أَسْتَغْفِرُ ٱللَّهَ', en:'Astaghfirullāh — ×3', note:'Seek forgiveness before you close your eyes', idx:4, goal:3},
      {type:'counter', ar:'لَا إِلَٰهَ إِلَّا ٱللَّهُ', en:'Lā ilāha illAllāh — ×10', note:'Let tawḥīd be the last on your tongue', idx:3, goal:10},
      {type:'check', ar:'النَّوْمُ عَلَى الشِّقِّ الْأَيْمَن', en:'Lie on your right side — facing the Qiblah if you can', note:'Sunnah — Bukhārī 247'},
    ],
    steps:[
      {idx:0, goal:33,  label:'سُبْحَانَ ٱللَّهِ'},
      {idx:1, goal:33,  label:'ٱلْحَمْدُ لِلَّهِ'},
      {idx:2, goal:34,  label:'ٱللَّهُ أَكْبَرُ'},
      {idx:4, goal:3,   label:'أَسْتَغْفِرُ ٱللَّهَ'},
      {idx:3, goal:10,  label:'لَا إِلَٰهَ إِلَّا ٱللَّهُ'},
    ]
  },
};

const CIRC=2*Math.PI*82;
let dhikrIdx=0,dhikrCount=0,dhikrGoal=33,dhikrSets=0,dhikrTotal=0;
let activeCombo=null,comboStep=0,comboStepSets=[],comboTotalSets=0;
/* ── Vibration: robust cross-browser implementation ──
   - navigator.vibrate requires a user gesture first on some Android browsers
   - iOS Safari permanently blocks it — we detect and hide the toggle
   - Chrome on Android sometimes needs the page to have been interacted with
   - We wrap every call in try/catch to silently fail if blocked             */
// Vibration: simply check API existence — don't test-call it.
// navigator.vibrate(0) returns false on some Android/Chrome versions
// even when vibration works perfectly, causing the button to hide wrongly.
// iOS is the only platform where the API is truly blocked.
const _isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
const _vibSupported = ('vibrate' in navigator) && !_isIOS;

let vibrationOn = _vibSupported; // default ON if supported
const progEl=document.getElementById('dhikrProgress');
if(progEl){ progEl.style.strokeDasharray=CIRC; progEl.style.strokeDashoffset=CIRC; }
const comboProgEl=document.getElementById('comboDhikrProgress');
if(comboProgEl){ comboProgEl.style.strokeDasharray=CIRC; comboProgEl.style.strokeDashoffset=CIRC; }
try{
  try{ const saved = localStorage.getItem('tarbiyah_vib'); if(saved === 'off') vibrationOn = false; else if(saved === 'on') vibrationOn = _vibSupported; }catch(e){}
}catch(e){}

function _vib(pattern){
  if(!vibrationOn || !_vibSupported) return;
  try{ navigator.vibrate(pattern); }catch(e){}
}

function toggleVibration(){
  vibrationOn = !vibrationOn;
  try{ localStorage.setItem('tarbiyah_vib', vibrationOn ? 'on' : 'off'); }catch(e){}
  const vt = document.getElementById('vibToggle');
  if(vt){ vt.classList.toggle('on', vibrationOn); vt.setAttribute('aria-checked', vibrationOn); }
  if(vibrationOn){ try{ navigator.vibrate([30, 20, 30]); }catch(e){} }
}

let effectOn=true;
try{if(localStorage.getItem('trb_effect')==='off')effectOn=false;}catch(e){}
function toggleEffect(){
  effectOn=!effectOn;
  try{localStorage.setItem('trb_effect',effectOn?'on':'off');}catch(e){}
  const et=document.getElementById('effectToggle');
  if(et){ et.classList.toggle('on',effectOn); et.setAttribute('aria-checked', effectOn); }
}
setTimeout(()=>{
  const et=document.getElementById('effectToggle');
  if(et){ et.classList.toggle('on',effectOn); et.setAttribute('aria-checked', effectOn); }
},0);

function selectDhikr(i,btn){
  activeCombo=null;
  document.querySelectorAll('.combo-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('comboProgressWrap').style.display='none';
  document.querySelectorAll('.dtab').forEach(t=>t.classList.remove('active'));
  document.querySelector('.dhikr-controls').classList.remove('combo-active');
  _hideChecklist();
  btn.classList.add('active');
  _loadDhikr(i);
}

function _resetDhikrRing(){
  const isCombo = !!activeCombo;
  const ring = document.getElementById(isCombo ? 'comboDhikrRingEl' : 'dhikrRingEl');
  const hint = document.getElementById(isCombo ? 'comboDhikrTapHint' : 'dhikrTapHint');
  if(ring) ring.classList.remove('complete');
  if(hint){ hint.classList.remove('complete'); hint.textContent='tap to count'; }
}

function _loadDhikr(i){
  dhikrIdx=i; dhikrCount=0; dhikrSets=0; dhikrTotal=0; dhikrGoal=DHIKRS[i].goal;
  document.getElementById('dhikrArabic').textContent=DHIKRS[i].ar;
  document.getElementById('dhikrEnglish').textContent=DHIKRS[i].tr+' — '+DHIKRS[i].en;
  document.getElementById('dhikrHadith').textContent=DHIKRS[i].hadith;
  document.getElementById('dhikrGoal').textContent=DHIKRS[i].goal;
  document.getElementById('dhikrSetsNum').textContent=0;
  document.getElementById('dhikrTotalNum').textContent=0;
  _resetDhikrRing();
  updateDhikrUI();
}

function startCombo(key, triggerBtn){
  activeCombo=COMBOS[key]; comboStep=0;
  comboStepSets=activeCombo.steps.map(()=>0);
  comboTotalSets=0;
  document.querySelectorAll('.combo-btn').forEach(b=>b.classList.remove('active'));
  const btn = triggerBtn || (typeof event !== 'undefined' && event && event.currentTarget) || null;
  if(btn) btn.classList.add('active');
  document.querySelectorAll('.dtab').forEach(t=>t.classList.remove('active'));
  document.getElementById('comboProgressWrap').style.display='block';
  renderComboSteps();
  _loadComboStep(0);
  document.getElementById('dhikrHadith').textContent=activeCombo.hadith;

  /* Open focus overlay */
  const focusName = document.getElementById('comboFocusName');
  if(focusName) focusName.textContent = activeCombo.name || '';
  document.getElementById('comboFocusOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  /* Start shooting stars */
  setTimeout(()=>{ if(window._sfStart) window._sfStart(); }, 350);

  /* render checklist — one item at a time */
  const cl = document.getElementById('comboChecklist');
  const clTitle = document.getElementById('comboChecklistTitle');
  cl.classList.add('active');
  clTitle.textContent = activeCombo.name;
  window._checkItems = activeCombo.checklist ? activeCombo.checklist.filter(item => item.type === 'check') : [];
  window._checkPos = 0;
  renderCurrentCheckItem();
  updateChecklistProgress();
}

function renderCurrentCheckItem(){
  const items  = window._checkItems || [];
  const pos    = window._checkPos  || 0;
  const total  = items.length;
  const stepsTotal = activeCombo ? activeCombo.steps.length : 0;
  const doneSteps  = activeCombo ? comboStepSets.filter(s=>s>0).length : 0;
  const totalAll   = total + stepsTotal;
  const doneAll    = items.filter(i=>i._done).length + doneSteps;
  const pct = totalAll > 0 ? Math.round((doneAll/totalAll)*100) : 0;

  const clItems = document.getElementById('comboChecklistItems');
  const clTitle = document.getElementById('comboChecklistTitle');
  const comboCounterWrap  = document.getElementById('comboCounterWrap');
  const comboProgressWrap = document.getElementById('comboProgressWrap');
  if(!clItems) return;

  /* Single unified progress bar — all on one line */
  clTitle.innerHTML = `
    <div class="combo-prog-row">
      <span class="check-step-label">${doneAll} <span style="opacity:.4;font-weight:400">/ ${totalAll}</span></span>
      <div class="combo-checklist-progress-track" style="flex:1;margin:0 .8rem">
        <div class="combo-checklist-progress-bar" id="comboChecklistProgressBar" style="width:${pct}%"></div>
      </div>
      <span class="check-step-label" style="opacity:.45;font-weight:400">${pct}%</span>
    </div>`;

  /* All check items done — reveal dhikr counter */
  if(pos >= total){
    clItems.innerHTML = `<div class="check-all-done">✦ All recitations complete — dhikr below</div>`;
    if(comboCounterWrap) comboCounterWrap.style.display='';
    if(comboProgressWrap) comboProgressWrap.style.display='block';
    /* Scroll to top of the checklist panel smoothly */
    setTimeout(()=>{
      const cl = document.getElementById('comboChecklist');
      if(cl) cl.scrollIntoView({behavior:'smooth', block:'start'});
    }, 100);
    return;
  }

  if(comboCounterWrap) comboCounterWrap.style.display='none';
  if(comboProgressWrap) comboProgressWrap.style.display='none';

  const item     = items[pos];
  const hasModal = Object.keys(RECITATION_MAP).includes(item.ar);
  const isDone   = !!item._done;

  clItems.innerHTML = `
    <div class="combo-checklist-item${hasModal?' has-modal':''}${isDone?' done':''}" id="cli-cur">
      <div class="combo-checklist-text" style="flex:1;">
        <span class="combo-checklist-ar">${item.ar}</span>
        <span class="combo-checklist-en">${item.en}</span>
        <span class="combo-checklist-note">${item.note}</span>
      </div>
      ${hasModal?`<span class="clc-view-btn" onclick="openRModal('${item.ar.replace(/'/g,"\\'")}')">View</span>`:''}
    </div>
    <div class="check-nav" id="checkNav">
      ${pos>0?`<button type="button" class="check-nav-back" onclick="checkNavBack()">← Back</button>`:'<span></span>'}
      ${isDone
        ? `<button type="button" class="check-nav-next" onclick="checkNavNext()">Next →</button>`
        : `<button type="button" class="check-nav-done" onclick="markCheckDone()">Done</button>`}
    </div>`;
}

function markCheckDone(){
  const items = window._checkItems || [];
  const pos   = window._checkPos  || 0;
  if(pos >= items.length) return;
  /* lock this step as done */
  items[pos]._done = true;
  if(window.hnEarn) hnEarn(HN.checklistItem);
  updateChecklistProgress();
  renderCurrentCheckItem(); /* re-render to show ✓ and Next → */
}

function checkNavNext(){
  const items = window._checkItems || [];
  const pos   = window._checkPos  || 0;
  /* only advance if current step is done */
  if(!items[pos] || !items[pos]._done) return;
  window._checkPos = pos + 1;
  updateChecklistProgress();
  renderCurrentCheckItem();
}

function checkNavBack(){
  window._checkPos = Math.max(0, (window._checkPos||0) - 1);
  renderCurrentCheckItem();
}

function updateChecklistProgress(){
  renderCurrentCheckItem(); /* re-render updates the single progress bar */
}

function _hideChecklist(){
  document.getElementById('comboChecklist').classList.remove('active');
}

function renderComboSteps(){
  const checkCount = activeCombo.checklist ? activeCombo.checklist.filter(i=>i.type==='check').length : 0;
  const total      = activeCombo.steps.length;
  const stepNum    = checkCount + comboStep + 1;
  const totalNum   = checkCount + total;
  const allDone    = comboStep >= total || (comboStepSets[total-1] > 0);

  /* Update progress bar */
  const doneSteps = comboStepSets.filter(s=>s>0).length;
  const clDone    = (window._checkItems||[]).filter(i=>i._done).length;
  const clTotal   = (window._checkItems||[]).length;
  const totalAll  = clTotal + total;
  const doneAll   = clDone + doneSteps;
  const pct = totalAll > 0 ? Math.round((doneAll/totalAll)*100) : 0;
  const bar = document.getElementById('comboChecklistProgressBar');
  if(bar) bar.style.width = pct + '%';

  document.getElementById('comboSteps').innerHTML = allDone
    ? ``
    : `<div class="combo-step-label-row">
        <button type="button" class="combo-step-back-btn" onclick="goComboStepBack()">← Back</button>
      </div>`;

  if(allDone) showComboComplete();

  /* Show step number above Arabic phrase */
  const arEl = document.getElementById('comboDhikrArabic');
  if(arEl && !allDone){
    arEl.innerHTML = `<span class="combo-phrase-step">${stepNum}<span style="opacity:.4"> / ${totalNum}</span></span>${activeCombo.steps[comboStep] ? DHIKRS[activeCombo.steps[comboStep].idx]?.ar || '' : ''}`;
  }
}

function goComboStepBack(){
  if(comboStep <= 0){
    /* Go back to the last checklist item */
    const checks = window._checkItems || [];
    if(checks.length > 0){
      /* Step back to last check item, mark it undone so user can re-confirm */
      window._checkPos = checks.length - 1;
      checks[checks.length - 1]._done = false;
      renderCurrentCheckItem();
    }
    return;
  }
  comboStep--;
  _loadComboStep(comboStep);
  renderComboSteps();
  _resetDhikrRing();
  updateDhikrUI();
}

function _loadComboStep(step){
  const s=activeCombo.steps[step];
  dhikrIdx=s.idx; dhikrCount=0; dhikrGoal=s.goal; dhikrTotal=0;
  /* Use combo-specific elements */
  const g = id => document.getElementById(id);
  if(g('comboDhikrArabic'))   g('comboDhikrArabic').textContent   = DHIKRS[s.idx].ar;
  if(g('comboDhikrEnglish'))  g('comboDhikrEnglish').textContent  = DHIKRS[s.idx].tr+' — '+DHIKRS[s.idx].en;
  if(g('comboDhikrGoal'))     g('comboDhikrGoal').textContent     = s.goal;
  if(g('comboDhikrSetsNum'))  g('comboDhikrSetsNum').textContent  = comboTotalSets;
  if(g('comboDhikrTotalNum')) g('comboDhikrTotalNum').textContent = 0;
  _resetDhikrRing();
  updateDhikrUI();
}

function setGoal(g){
  activeCombo=null;
  document.querySelectorAll('.combo-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('comboProgressWrap').style.display='none';
  document.querySelector('.dhikr-controls').classList.remove('combo-active');
  dhikrGoal=g; dhikrCount=0;
  document.getElementById('dhikrGoal').textContent=g;
  _resetDhikrRing();
  updateDhikrUI();
}

function decrementDhikr(){
  if(dhikrCount <= 0) return;
  dhikrCount--;
  updateDhikrUI();
  _vib(10);
}

function resetDhikr(){
  dhikrCount=0; dhikrSets=0; dhikrTotal=0;
  document.getElementById('dhikrSetsNum').textContent=0;
  document.getElementById('dhikrTotalNum').textContent=0;
  _resetDhikrRing();
  if(activeCombo){
    comboStepSets=activeCombo.steps.map(()=>0);
    comboTotalSets=0;
    comboStep=0;
    renderComboSteps();
    _loadComboStep(0);
  }
  updateDhikrUI();
}

function tapDhikr(){
  const isCombo = !!activeCombo;
  const ring=document.getElementById(isCombo ? 'comboDhikrRingEl' : 'dhikrRingEl');
  const hint=document.getElementById(isCombo ? 'comboDhikrTapHint' : 'dhikrTapHint');

  /* ── Already complete: advance on next tap ── */
  if(dhikrCount>=dhikrGoal){
    if(activeCombo && comboStep<activeCombo.steps.length-1){
      /* mark this step done and move to next */
      comboStepSets[comboStep]=(comboStepSets[comboStep]||0)+1;
      updateChecklistProgress();
      comboStep++;
      renderComboSteps();
      _loadComboStep(comboStep);
      _vib([40,20,40]);
    } else if(activeCombo){
      /* last step done */
      comboStepSets[comboStep]=(comboStepSets[comboStep]||0)+1;
      comboTotalSets++;
      if(window.hnEarn) hnEarn(HN.comboComplete);
      const setsEl = document.getElementById('comboDhikrSetsNum');
      if(setsEl) setsEl.textContent=comboTotalSets;
      updateChecklistProgress();
      renderComboSteps();
      _vib([60,30,60,30,100]);
      const hint2 = document.getElementById('comboDhikrTapHint');
      if(hint2) hint2.textContent = 'complete ✦ بَارَكَ اللَّهُ فِيكَ';
    } else {
      /* normal mode — next set */
      dhikrSets++;
      dhikrCount=0;
      document.getElementById('dhikrSetsNum').textContent=dhikrSets;
      _resetDhikrRing();
      _vib([40,20,40]);
      updateDhikrUI();
    }
    return;
  }

  /* ── Normal tap ── */
  dhikrCount++;
  dhikrTotal++;
  if(window.hnEarn) hnEarn(HN.dhikrTap, document.getElementById('dhikrRingEl'));
  ring.style.transform='scale(.96)';
  setTimeout(()=>ring.style.transform='',130);
  document.getElementById('dhikrTotalNum').textContent=dhikrTotal;
  _vib(18);

  /* ── Phrase / set complete ── */
  if(dhikrCount>=dhikrGoal){
    ring.classList.add('complete');
    hint.classList.add('complete');
    if(activeCombo){
      comboStepSets[comboStep]=(comboStepSets[comboStep]||0)+1;
      renderComboSteps();
      updateChecklistProgress();
      hint.textContent = comboStep<activeCombo.steps.length-1 ? 'tap → next phrase' : 'complete ✦ tap to restart';
    } else {
      hint.textContent='tap → next set';
    }
    _vib([60,30,60,30,120]);
  }

  updateDhikrUI();
}

function updateDhikrUI(){
  const isCombo = !!activeCombo;
  const countEl = document.getElementById(isCombo ? 'comboDhikrCount' : 'dhikrCount');
  const prog    = document.getElementById(isCombo ? 'comboDhikrProgress' : 'dhikrProgress');
  if(countEl) countEl.textContent = dhikrCount;
  if(prog){ prog.style.strokeDasharray=CIRC; prog.style.strokeDashoffset=CIRC-(CIRC*Math.min(dhikrCount/dhikrGoal,1)); }
}

/* init vibration button */
(function(){
  const btn = document.getElementById('vibToggle');
  if(!btn) return;
  if(!_vibSupported){
    btn.style.display = 'none'; // hide only on iOS
    return;
  }
  // Always show the button on Android, set its state
  btn.style.display = '';
  btn.classList.toggle('on', vibrationOn);
})();

document.addEventListener('keydown',e=>{
  if(e.code==='Space'&&!['INPUT','TEXTAREA','BUTTON'].includes(document.activeElement.tagName)){
    e.preventDefault();tapDhikr();
  }
});


/* ── SKY CANVAS ── */
(function(){
  const SKY_KEY = 'tarbiyah_sky';
  const DEFAULTS = { vis:true, freq:2, speed:2, trail:2, bright:2, dens:2, gold:1 };
  const FREQ_LABELS  = ['Rare','Occasional','Moderate','Often','Constant'];
  const SPEED_LABELS = ['Slow','Relaxed','Normal','Fast','Very Fast'];
  const TRAIL_LABELS = ['Short','Brief','Normal','Long','Very Long'];
  const BRITE_LABELS = ['Dim','Soft','Normal','Bright','Vivid'];
  const DENS_LABELS  = ['Sparse','Light','Normal','Dense','Very Dense'];
  const GOLD_LABELS  = ['None','Some','Balanced','Mostly Gold','All Gold'];
  let SKY = Object.assign({}, DEFAULTS);
  function loadSky(){ try{ const s=JSON.parse(localStorage.getItem(SKY_KEY)||'{}'); Object.assign(SKY,s); }catch(e){} }
  function saveSky(){ try{ localStorage.setItem(SKY_KEY,JSON.stringify(SKY)); }catch(e){} }
  const FREQ_BASE_MS = [22000, 10000, 9000, 5000, 2500];
  function nextInterval(){ const b=FREQ_BASE_MS[SKY.freq]; return SKY.freq===2?b+Math.random()*8000:b+Math.random()*b*0.3; }
  const SPEED_MUL = [0.5, 0.75, 1, 1.4, 2];
  const TRAIL_LEN = [18, 26, 36, 55, 90];
  const BRITE_MUL = [0.5, 0.75, 1, 1.45, 2];
  const DENS_DIV  = [9500, 7000, 5500, 4000, 2800];
  const GOLD_FRAC = [0, 0.10, 0.25, 0.55, 0.85];
  const canvas=document.getElementById('sky-canvas');
  const ctx=canvas.getContext('2d');
  let W,H,stars=[],shooters=[],lastShoot=0,nextShootIn=9000+Math.random()*8000;

  function buildStars(){
    stars=[];
    const total=Math.floor((W*H)/DENS_DIV[SKY.dens]);
    const goldFrac=GOLD_FRAC[SKY.gold];
    for(let i=0;i<total;i++){
      const roll=Math.random(); let tier;
      if(roll<0.55) tier=0; else if(roll<0.80) tier=1;
      else if(roll<0.93) tier=2; else if(roll<0.98) tier=3; else tier=4;
      const gold=Math.random()<goldFrac; const cross=tier>=3;
      stars.push({x:Math.random()*W,y:Math.random()*H,tier,gold,cross,
        r:[0.15+Math.random()*.25,0.3+Math.random()*.3,0.5+Math.random()*.4,0.9+Math.random()*.5,1.4+Math.random()*.6][tier],
        base:[0.03+Math.random()*.06,0.08+Math.random()*.10,0.15+Math.random()*.15,0.28+Math.random()*.2,0.45+Math.random()*.25][tier],
        amp:[0.02,0.05,0.10,0.18,0.28][tier],
        speed:[0.0008+Math.random()*.001,0.001+Math.random()*.0015,0.0015+Math.random()*.002,0.002+Math.random()*.002,0.003+Math.random()*.002][tier],
        phase:Math.random()*Math.PI*2});
    }
  }

  function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; buildStars(); }

  function drawStar(s,a){
    const af=Math.min(1,a*BRITE_MUL[SKY.bright]);
    if(s.cross){
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=s.gold?`rgba(201,168,76,${af})`:`rgba(240,232,215,${af})`;ctx.fill();
      const arm=s.r*(s.tier===4?4.5:3.2);
      const fade=s.gold?`rgba(201,168,76,${af*0.4})`:`rgba(240,232,215,${af*0.35})`;
      const gh=ctx.createLinearGradient(s.x-arm,s.y,s.x+arm,s.y);
      gh.addColorStop(0,'rgba(0,0,0,0)');gh.addColorStop(.5,fade);gh.addColorStop(1,'rgba(0,0,0,0)');
      ctx.beginPath();ctx.moveTo(s.x-arm,s.y);ctx.lineTo(s.x+arm,s.y);
      ctx.strokeStyle=gh;ctx.lineWidth=s.tier===4?.9:.6;ctx.stroke();
      const gv=ctx.createLinearGradient(s.x,s.y-arm,s.x,s.y+arm);
      gv.addColorStop(0,'rgba(0,0,0,0)');gv.addColorStop(.5,fade);gv.addColorStop(1,'rgba(0,0,0,0)');
      ctx.beginPath();ctx.moveTo(s.x,s.y-arm);ctx.lineTo(s.x,s.y+arm);
      ctx.strokeStyle=gv;ctx.lineWidth=s.tier===4?.9:.6;ctx.stroke();
    } else {
      ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=s.gold?`rgba(201,168,76,${af})`:`rgba(228,220,205,${af})`;ctx.fill();
    }
  }

  function spawnShooter(){
    const sm=SPEED_MUL[SKY.speed];
    const fromLeft=Math.random()<0.5;
    const startX=fromLeft?-80:W+80; const startY=Math.random()*H*0.55;
    const ang=fromLeft?(Math.PI/9+Math.random()*Math.PI/9):(Math.PI-Math.PI/9-Math.random()*Math.PI/9);
    const spd=(6+Math.random()*5)*sm;
    shooters.push({x:startX,y:startY,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,
      alpha:0,life:0,maxLife:Math.floor((160+Math.random()*120)/spd),trail:[]});
  }

  let lastFrame=0;
  function draw(ts){
    requestAnimationFrame(draw);
    if(document.hidden || ts-lastFrame<33) return;
    lastFrame=ts;
    ctx.clearRect(0,0,W,H);
    if(!SKY.vis) return;
    const t=ts*.001; const tl=TRAIL_LEN[SKY.trail];
    stars.forEach(s=>{ const a=Math.max(0,s.base+Math.sin(t*s.speed*60+s.phase)*s.amp); drawStar(s,a); });
    if(ts-lastShoot>nextShootIn){ spawnShooter(); lastShoot=ts; nextShootIn=nextInterval(); }
    shooters=shooters.filter(s=>s.life<s.maxLife+45);
    shooters.forEach(s=>{
      s.trail.push({x:s.x,y:s.y}); if(s.trail.length>tl) s.trail.shift();
      s.x+=s.vx; s.y+=s.vy; s.life++;
      if(s.life<12) s.alpha=s.life/12;
      else if(s.life>s.maxLife) s.alpha=Math.max(0,1-(s.life-s.maxLife)/45);
      else s.alpha=1;
      if(s.trail.length<2) return;
      const g=ctx.createLinearGradient(s.trail[0].x,s.trail[0].y,s.x,s.y);
      g.addColorStop(0,'rgba(255,252,240,0)');
      g.addColorStop(0.55,`rgba(240,228,190,${s.alpha*.18})`);
      g.addColorStop(1,`rgba(255,252,245,${s.alpha*.95})`);
      ctx.beginPath();ctx.moveTo(s.trail[0].x,s.trail[0].y);
      s.trail.forEach(p=>ctx.lineTo(p.x,p.y));ctx.lineTo(s.x,s.y);
      ctx.strokeStyle=g;ctx.lineWidth=1.1;ctx.lineCap='round';ctx.stroke();
      ctx.beginPath();ctx.arc(s.x,s.y,1.6,0,Math.PI*2);
      ctx.fillStyle=`rgba(255,252,240,${s.alpha})`;ctx.fill();
      const glow=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,7);
      glow.addColorStop(0,`rgba(255,248,220,${s.alpha*.3})`);glow.addColorStop(1,'rgba(0,0,0,0)');
      ctx.beginPath();ctx.arc(s.x,s.y,7,0,Math.PI*2);ctx.fillStyle=glow;ctx.fill();
    });
  }

  window.skyToggleVis=function(){
    SKY.vis=!SKY.vis;
    const el=document.getElementById('skyVisToggle');
    if(el){el.classList.toggle('on',SKY.vis);el.setAttribute('aria-checked',SKY.vis);}
    if(!SKY.vis) ctx.clearRect(0,0,W,H);
    saveSky();
  };

  window.skyApply=function(rebuildStars){
    SKY.freq  =+document.getElementById('skyFreqSlider').value;
    SKY.speed =+document.getElementById('skySpeedSlider').value;
    SKY.trail =+document.getElementById('skyTrailSlider').value;
    SKY.bright=+document.getElementById('skyBrightSlider').value;
    SKY.dens  =+document.getElementById('skyDensSlider').value;
    SKY.gold  =+document.getElementById('skyGoldSlider').value;
    document.getElementById('skyFreqLabel').textContent  =FREQ_LABELS[SKY.freq];
    document.getElementById('skySpeedLabel').textContent =SPEED_LABELS[SKY.speed];
    document.getElementById('skyTrailLabel').textContent =TRAIL_LABELS[SKY.trail];
    document.getElementById('skyBrightLabel').textContent=BRITE_LABELS[SKY.bright];
    document.getElementById('skyDensLabel').textContent  =DENS_LABELS[SKY.dens];
    document.getElementById('skyGoldLabel').textContent  =GOLD_LABELS[SKY.gold];
    nextShootIn=nextInterval();
    if(rebuildStars) buildStars();
    saveSky();
  };

  window.skyLaunchNow=function(){ if(SKY.vis) spawnShooter(); };

  window.skyResetDefaults=function(){
    SKY = Object.assign({}, DEFAULTS);
    ['freq','speed','trail','bright','dens','gold'].forEach((k,i)=>{
      const id=['skyFreqSlider','skySpeedSlider','skyTrailSlider','skyBrightSlider','skyDensSlider','skyGoldSlider'][i];
      const el=document.getElementById(id); if(el) el.value=SKY[k];
    });
    document.getElementById('skyFreqLabel').textContent  =FREQ_LABELS[SKY.freq];
    document.getElementById('skySpeedLabel').textContent =SPEED_LABELS[SKY.speed];
    document.getElementById('skyTrailLabel').textContent =TRAIL_LABELS[SKY.trail];
    document.getElementById('skyBrightLabel').textContent=BRITE_LABELS[SKY.bright];
    document.getElementById('skyDensLabel').textContent  =DENS_LABELS[SKY.dens];
    document.getElementById('skyGoldLabel').textContent  =GOLD_LABELS[SKY.gold];
    nextShootIn=nextInterval();
    buildStars();
    saveSky();
  };

  function syncSkyUI(){
    const keys=['freq','speed','trail','bright','dens','gold'];
    const ids=['skyFreqSlider','skySpeedSlider','skyTrailSlider','skyBrightSlider','skyDensSlider','skyGoldSlider'];
    ids.forEach((id,i)=>{const el=document.getElementById(id);if(el)el.value=SKY[keys[i]];});
    const el2=document.getElementById('skyVisToggle');
    if(el2){el2.classList.toggle('on',SKY.vis);el2.setAttribute('aria-checked',SKY.vis);}
    document.getElementById('skyFreqLabel').textContent  =FREQ_LABELS[SKY.freq];
    document.getElementById('skySpeedLabel').textContent =SPEED_LABELS[SKY.speed];
    document.getElementById('skyTrailLabel').textContent =TRAIL_LABELS[SKY.trail];
    document.getElementById('skyBrightLabel').textContent=BRITE_LABELS[SKY.bright];
    document.getElementById('skyDensLabel').textContent  =DENS_LABELS[SKY.dens];
    document.getElementById('skyGoldLabel').textContent  =GOLD_LABELS[SKY.gold];
  }
  const _origOpenSky=window.openSettings;
  window.openSettings=function(){if(_origOpenSky)_origOpenSky();syncSkyUI();};

  loadSky();
  window.addEventListener('resize',resize);
  resize();
  requestAnimationFrame(draw);
})();

/* ── SIMPLE COUNTER ── */
(function(){
  const SC_CIRC = 2*Math.PI*90;
  let scCount=0, scGoal=33, scSets=0, scTotal=0, scHistory=[];
  const progEl = document.getElementById('scProg');
  progEl.style.strokeDasharray = SC_CIRC;
  progEl.style.strokeDashoffset = SC_CIRC;

  function scRender(){
    const num = document.getElementById('scNum');
    const zone = document.getElementById('scTapZone');
    num.textContent = scCount;
    document.getElementById('scSets').textContent = scSets;
    document.getElementById('scTotal').textContent = scTotal;
    const frac = scGoal>0 ? Math.min(scCount/scGoal,1) : 0;
    progEl.style.strokeDashoffset = SC_CIRC - SC_CIRC*frac;
    const done = scGoal>0 && scCount>=scGoal;
    zone.classList.toggle('sc-done', done);
    progEl.classList.toggle('done', done);
  }

  window.scTap = function(){
    const zone = document.getElementById('scTapZone');

    /* already at goal — next tap starts new set */
    if(scGoal>0 && scCount>=scGoal){
      scCount=0;
      zone.classList.remove('sc-done');
      document.getElementById('scProg').classList.remove('done');
      _vib([40,20,40]);
      scRender();
      return;
    }

    scHistory.push(scCount);
    if(scHistory.length>50) scHistory.shift();
    scCount++; scTotal++;
    if(window.hnEarn) hnEarn(HN.tasbihTap, document.getElementById('scTapZone'));
    _vib(18);

    const num = document.getElementById('scNum');
    num.classList.remove('bump','hue1','hue2','hue3'); void num.offsetWidth; num.classList.add('bump');
    const hues=['hue1','hue2','hue3'];
    num.classList.add(hues[scCount % 3]);

    if(scGoal>0 && scCount>=scGoal){
      scSets++;
      if(window.hnEarn) hnEarn(HN.tasbihSet, document.getElementById('scTapZone'));
      _vib([50,25,50,25,100]);
    }

    scRender();
  };

  window.scUndo = function(){
    if(scCount===0 && scHistory.length===0) return;
    if(scGoal>0 && scCount>=scGoal){
      /* undo from completed state — just step back one */
      scCount--;
      scTotal = Math.max(0, scTotal-1);
      scSets = Math.max(0, scSets-1);
    } else if(scHistory.length>0){
      const prev = scHistory.pop();
      scTotal = Math.max(0, scTotal-1);
      scCount = prev;
    }
    _vib(25);
    scRender();
  };

  window.scReset = function(){
    scCount=0; scSets=0; scTotal=0; scHistory=[];
    document.getElementById('scTapZone').classList.remove('sc-done');
    document.getElementById('scProg').classList.remove('done');
    scRender();
  };

  window.scSetGoal = function(g, btn){
    document.querySelectorAll('.sc-goal-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    scGoal=g; scCount=0; scHistory=[];
    progEl.style.strokeDashoffset = SC_CIRC;
    scRender();
  };

  /* space bar triggers simple counter when dhikr section not focused */
  document.addEventListener('keydown', e=>{
    if(e.code==='Space' && !['INPUT','TEXTAREA','BUTTON'].includes(document.activeElement.tagName)){
      e.preventDefault();
      const counterSec = document.getElementById('counter');
      const dhikrSec = document.getElementById('dhikr');
      const scrollY = window.scrollY;
      const dhikrBottom = dhikrSec.getBoundingClientRect().bottom + scrollY;
      if(scrollY > dhikrBottom) scTap(); else tapDhikr();
    }
  });

  scRender();
})();

/* ── ANALOG CLOCKS for Al-Yawm ── */
/* ── ANALOG CLOCKS + REAL PRAYER TIMES ── */
function makeClock(h, m){
  const cx=27, cy=27, r=24;
  const toXY=(deg,len)=>{
    const rad=(deg-90)*Math.PI/180;
    return [cx+Math.cos(rad)*len, cy+Math.sin(rad)*len];
  };
  const hDeg=((h%12)+m/60)*30;
  const mDeg=m*6;
  const [hx,hy]=toXY(hDeg,13);
  const [mx2,my2]=toXY(mDeg,18);
  // iOS style: only 12 hour markers, varying length
  let ticks='';
  for(let i=0;i<12;i++){
    const isQuarter=(i%3===0);
    const inner=isQuarter?r-5.5:r-3.5;
    const outer=r-0.5;
    const [x1,y1]=toXY(i*30,inner);
    const [x2,y2]=toXY(i*30,outer);
    ticks+=`<line class="${isQuarter?'yctM':'yct'}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }
  return `<svg class="yawm-clock" viewBox="0 0 54 54" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="clockFace${h}${m}" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f0f0f2"/>
      </radialGradient>
    </defs>
    <circle class="ycf" cx="${cx}" cy="${cy}" r="${r}" fill="url(#clockFace${h}${m})"/>
    ${ticks}
    <line class="ych" x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}"/>
    <line class="ycm" x1="${cx}" y1="${cy}" x2="${mx2.toFixed(1)}" y2="${my2.toFixed(1)}"/>
    <circle class="ycc-gold" cx="${cx}" cy="${cy}" r="2.8"/>
    <circle class="ycc" cx="${cx}" cy="${cy}" r="1.4"/>
  </svg>`;
}

function parseTime(t){ // "04:30 (PKT)" or "04:30"
  const m=t.match(/(\d+):(\d+)/);
  return m?{h:parseInt(m[1]),m:parseInt(m[2])}:{h:0,m:0};
}
function fmt12(h,m){
  const ampm=h>=12?'PM':'AM';
  const hh=((h%12)||12);
  return `${hh}:${String(m).padStart(2,'0')} ${ampm}`;
}

function updateClockEl(id,h,m){
  const el=document.getElementById(id);
  if(!el) return;
  // remove old clock if any
  const old=el.querySelector('.yawm-clock');
  if(old) old.remove();
  el.insertAdjacentHTML('beforeend',makeClock(h,m));
}

function updateBadge(id, text){
  const el=document.getElementById(id);
  if(!el) return;
  el.classList.remove('loading');
  el.innerHTML=`<span class="badge-dot"></span>${text}`;
}

function updatePTime(id, text){
  const el=document.getElementById(id);
  if(el) el.textContent=text;
}

function escapeDisplayText(value){
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

async function loadPrayerTimes(lat, lon, defaultName){
  // Reverse geocode for city name (skip if defaultName provided)
  try{
    if(defaultName){
      // Use provided name directly — no network call needed
      if(window.hnSetLocation) hnSetLocation(defaultName);
      const locEl = document.getElementById('hnLocationLine');
      if(locEl) locEl.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:middle;flex-shrink:0;margin-right:.25rem" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="rgba(201,168,76,.85)"/><circle cx="12" cy="9" r="2.5" fill="rgba(10,28,18,1)"/></svg>' + defaultName + ' <span style="opacity:.45;font-size:.85em">(default)</span>';
      const adEl = document.getElementById('adhanLocation');
      if(adEl) adEl.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:middle;flex-shrink:0;margin-right:.25rem" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="rgba(201,168,76,.85)"/><circle cx="12" cy="9" r="2.5" fill="rgba(10,28,18,1)"/></svg>' + defaultName;
    } else {
      const geo = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
      const gd = await geo.json();
      const city = gd.address.city || gd.address.town || gd.address.village || gd.address.county || 'Your Location';
      const country = gd.address.country || '';
      const locationStr = country ? `${city}, ${country}` : city;
      if(window.hnSetLocation) hnSetLocation(locationStr);
      const locEl = document.getElementById('hnLocationLine');
      if(locEl) locEl.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:middle;flex-shrink:0;margin-right:.25rem" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="rgba(201,168,76,.85)"/><circle cx="12" cy="9" r="2.5" fill="rgba(10,28,18,1)"/></svg>' + escapeDisplayText(locationStr);
      const adEl = document.getElementById('adhanLocation');
      if(adEl) adEl.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:middle;flex-shrink:0;margin-right:.25rem" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="rgba(201,168,76,.85)"/><circle cx="12" cy="9" r="2.5" fill="rgba(10,28,18,1)"/></svg>' + escapeDisplayText(locationStr);
    }
  } catch(e){
    // Geocode failed — still show default name if available
    if(defaultName){
      const locEl = document.getElementById('hnLocationLine');
      if(locEl) locEl.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:middle;flex-shrink:0;margin-right:.25rem" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="rgba(201,168,76,.85)"/><circle cx="12" cy="9" r="2.5" fill="rgba(10,28,18,1)"/></svg>' + defaultName + ' <span style="opacity:.45;font-size:.85em">(default)</span>';
    }
  }

  try{
    const today=new Date();
    const ts=Math.floor(today.getTime()/1000);
    window._lastLat = lat; window._lastLon = lon;
    let pMethod = 2;
    try{ const sm = localStorage.getItem('tarbiyah_pmethod'); if(sm) pMethod = parseInt(sm)||2; }catch(e){}
    const url=`https://api.aladhan.com/v1/timings/${ts}?latitude=${lat}&longitude=${lon}&method=${pMethod}`;
    const res=await fetch(url, {mode:'cors'});
    const data=await res.json();
    if(!data || !data.data || !data.data.timings) throw new Error('API error');
    const t=data.data.timings;
    if(window.updateTarbiyahHijriAndFasting) window.updateTarbiyahHijriAndFasting(data.data.date, t);

    const fajr=parseTime(t.Fajr);
    const sunrise=parseTime(t.Sunrise);
    const zuhr=parseTime(t.Dhuhr);
    const asr=parseTime(t.Asr);
    const maghrib=parseTime(t.Maghrib);
    const isha=parseTime(t.Isha);
    // Preferred Tahajjud window: beginning of the last third of the night.
    // Islamic night runs from Maghrib to Fajr; Tahajjud itself remains permissible after ʿIshāʾ until Fajr.
    const maghribTotal=maghrib.h*60+maghrib.m;
    const fajrTotal=fajr.h*60+fajr.m+(fajr.h<12?1440:0);
    const nightDur=fajrTotal-maghribTotal;
    const tahajjudTotal=maghribTotal+Math.round(nightDur*2/3);
    const tahajjud={h:Math.floor((tahajjudTotal%1440)/60), m:tahajjudTotal%60};
    window._tahajjudStart=tahajjud;
    const bookTahajjud=document.getElementById('book-tahajjud');
    if(bookTahajjud) bookTahajjud.textContent=fmt12(tahajjud.h,tahajjud.m);

    updateClockEl('period-befajr', tahajjud.h, tahajjud.m);
    updateClockEl('period-fajr',   fajr.h,    fajr.m);
    updateClockEl('period-morn',   sunrise.h, sunrise.m);
    updateClockEl('period-zuhr',   zuhr.h,    zuhr.m);
    updateClockEl('period-asr',    asr.h,     asr.m);
    updateClockEl('period-magh',   maghrib.h, maghrib.m);
    updateClockEl('period-isha',   isha.h,    isha.m);

    updatePTime('ptime-tahajjud', `${fmt12(tahajjud.h,tahajjud.m)} – ${fmt12(fajr.h,fajr.m)}`);
    updatePTime('ptime-fajr',    `${fmt12(fajr.h,fajr.m)} – ${fmt12(sunrise.h,sunrise.m)}`);
    updatePTime('ptime-sunrise', `${fmt12(sunrise.h,sunrise.m)} – ${fmt12(zuhr.h,zuhr.m)}`);
    updatePTime('ptime-zuhr',    `${fmt12(zuhr.h,zuhr.m)} – ${fmt12(asr.h,asr.m)}`);
    updatePTime('ptime-asr',     `${fmt12(asr.h,asr.m)} – ${fmt12(maghrib.h,maghrib.m)}`);
    updatePTime('ptime-maghrib', `${fmt12(maghrib.h,maghrib.m)} – ${fmt12(isha.h,isha.m)}`);
    updatePTime('ptime-isha',    `${fmt12(isha.h,isha.m)} – Midnight`);
    // Update tree branch time labels


    updateBadge('pbadge-tahajjud', `Tahajjud · ${fmt12(tahajjud.h,tahajjud.m)}`);
    updateBadge('pbadge-fajr',    `Fajr · ${fmt12(fajr.h,fajr.m)}`);
    updateBadge('pbadge-sunrise', `Sunrise · ${fmt12(sunrise.h,sunrise.m)}`);
    updateBadge('pbadge-zuhr',    `Ẓuhr · ${fmt12(zuhr.h,zuhr.m)}`);
    updateBadge('pbadge-asr',     `ʿAṣr · ${fmt12(asr.h,asr.m)}`);
    updateBadge('pbadge-maghrib', `Maghrib · ${fmt12(maghrib.h,maghrib.m)}`);
    updateBadge('pbadge-isha',    `ʿIshāʾ · ${fmt12(isha.h,isha.m)}`);

    // ── Populate Aḏān bar ──
    const adhanTimes = {
      fajr:    { h:fajr.h,     m:fajr.m     },
      dhuhr:   { h:zuhr.h,     m:zuhr.m     },
      asr:     { h:asr.h,      m:asr.m      },
      maghrib: { h:maghrib.h,  m:maghrib.m  },
      isha:    { h:isha.h,     m:isha.m      },
    };
    window._adhanTimes = adhanTimes;
    Object.entries(adhanTimes).forEach(([key, {h, m}]) => {
      const el = document.getElementById('adt-' + key);
      if(el) el.textContent = fmt12(h, m);
    });
    _updateAdhanActive();

    // ── Populate in-card Aḏān times (5 prayers only) ──
    const cardAdhanMap = {
      fajr:   { h:fajr.h,    m:fajr.m    },
      zuhr:   { h:zuhr.h,    m:zuhr.m    },
      asr:    { h:asr.h,     m:asr.m     },
      magh:   { h:maghrib.h, m:maghrib.m },
      isha:   { h:isha.h,    m:isha.m    },
    };
    Object.entries(cardAdhanMap).forEach(([stopKey, {h, m}]) => {
      const el = document.getElementById('yadt-' + stopKey);
      if(el) el.textContent = fmt12(h, m);
    });;

    yawmAutoExpand({befajr:tahajjud, fajr, morn:sunrise, zuhr, asr, magh:maghrib, isha});

  } catch(e){
    // Silently use estimated times — show approximate badges
    const approx=[
      {id:'pbadge-tahajjud', label:'Tahajjud · ~2:30 AM'},
      {id:'pbadge-fajr',     label:'Fajr · ~4:00 AM'},
      {id:'pbadge-sunrise',  label:'Sunrise · ~6:30 AM'},
      {id:'pbadge-zuhr',     label:'Ẓuhr · ~12:30 PM'},
      {id:'pbadge-asr',      label:'ʿAṣr · ~3:30 PM'},
      {id:'pbadge-maghrib',  label:'Maghrib · ~6:15 PM'},
      {id:'pbadge-isha',     label:'ʿIshāʾ · ~8:00 PM'},
    ];
    approx.forEach(({id,label})=>updateBadge(id, label));
    const bookTahajjud=document.getElementById('book-tahajjud');
    if(bookTahajjud && (bookTahajjud.textContent||'').trim()==='—') bookTahajjud.textContent='~2:30 AM';
    const locEl=document.getElementById('hnLocationLine');
    if(locEl && locEl.innerHTML.includes('Locating')) locEl.innerHTML='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" style="display:inline-block;vertical-align:middle;flex-shrink:0;margin-right:.25rem" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="rgba(201,168,76,.85)"/><circle cx="12" cy="9" r="2.5" fill="rgba(10,28,18,1)"/></svg>Allow location for accurate times';
  }
}

function insertClocks(){
  // render static clocks first
  const defaults=[
    {id:'period-befajr',h:2, m:30},
    {id:'period-fajr',  h:4, m:0 },
    {id:'period-morn',  h:6, m:30},
    {id:'period-zuhr',  h:12,m:30},
    {id:'period-asr',   h:15,m:30},
    {id:'period-magh',  h:18,m:15},
    {id:'period-isha',  h:20,m:0 },
  ];
  defaults.forEach(p=>{
    const el=document.getElementById(p.id);
    if(el) el.insertAdjacentHTML('beforeend',makeClock(p.h,p.m));
  });
  // Start privately with the documented default. Precise location is requested
  // only after the visitor deliberately chooses Refresh Location in Settings.
  loadPrayerTimes(34.0837, 74.7973, 'Srinagar, Kashmir');
}
document.addEventListener('DOMContentLoaded', insertClocks);


/* ── YAWM ROAD ── */
function roadToggle(key){
  const stop   = document.getElementById('ys-' + key);
  const drawer = document.getElementById('yd-' + key);
  const isOpen = stop && stop.classList.contains('active');

  document.querySelectorAll('.yawm-stop').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.ysched-drawer').forEach(d => d.classList.remove('open'));

  if(!isOpen && stop && drawer){
    stop.classList.add('active');
    drawer.classList.add('open');
    // sync time
    const timeMap={befajr:'tahajjud',fajr:'fajr',morn:'sunrise',zuhr:'zuhr',asr:'asr',magh:'maghrib',isha:'isha'};
    const ptEl = document.getElementById('ptime-'+(timeMap[key]||key));
    const dtEl = document.getElementById('dtime-'+key);
    if(ptEl && dtEl) dtEl.textContent = ptEl.textContent;
    setTimeout(()=>drawer.scrollIntoView({behavior:'smooth',block:'nearest'}),60);
  }
}

/* ── AL-YAWM: live current period tracker ── */
let _yawmTimes = null; // set by prayer API

function yawmAutoExpand(prayerTimes){
  if(prayerTimes) _yawmTimes = prayerTimes;
  _yawmActivateNow();
  // Feed prayer times to the geometric dial
  if(typeof ydApplyTimes === 'function') ydApplyTimes(prayerTimes);
}

function _yawmActivateNow(){
  const now  = new Date();
  const mins = now.getHours()*60 + now.getMinutes();
  let key = null;

  // Clear all duration labels first
  document.querySelectorAll('.yawm-card-duration').forEach(el => el.textContent = '');

  if(_yawmTimes){
    const t   = _yawmTimes;
    const toM = ({h,m}) => h*60+m;
    const befajr=toM(t.befajr), fajr=toM(t.fajr), morn=toM(t.morn);
    const zuhr=toM(t.zuhr), asr=toM(t.asr), magh=toM(t.magh), isha=toM(t.isha);

    if     (mins >= befajr && mins < fajr)  key='befajr';
    else if(mins >= fajr   && mins < morn)  key='fajr';
    else if(mins >= morn   && mins < zuhr)  key='morn';
    else if(mins >= zuhr   && mins < asr)   key='zuhr';
    else if(mins >= asr    && mins < magh)  key='asr';
    else if(mins >= magh   && mins < isha)  key='magh';
    else                                    key='isha';

    // Period end times map
    const periodEnd = {
      befajr: fajr, fajr: morn, morn: zuhr,
      zuhr: asr, asr: magh, magh: isha,
      isha: befajr + (befajr < isha ? 1440 : 0)
    };

    // Format minutes into "Xh Ym" or "Ym"
    const fmtDur = (m) => {
      const h = Math.floor(m/60), rm = m%60;
      if(h > 0 && rm > 0) return `${h}h ${rm}m`;
      if(h > 0) return `${h}h`;
      return `${rm}m`;
    };

    const PERIOD_ORDER = ['befajr','fajr','morn','zuhr','asr','magh','isha'];
    const nextKey = PERIOD_ORDER[(PERIOD_ORDER.indexOf(key) + 1) % PERIOD_ORDER.length];

    // NOW — remaining time in current period
    let endM = periodEnd[key];
    if(endM < mins) endM += 1440; // midnight wrap
    const remaining = endM - mins;
    const nowDur = document.getElementById('pdur-' + key);
    if(nowDur) nowDur.textContent = ` · ${fmtDur(remaining)} remaining`;

    // UPCOMING — time until next period starts
    let nextStart = periodEnd[key]; // next period starts when current ends
    if(nextStart < mins) nextStart += 1440;
    const startsIn = nextStart - mins;
    const nextDur = document.getElementById('pdur-' + nextKey);
    if(nextDur) nextDur.textContent = ` · starts in ${fmtDur(startsIn)}`;
  }

  if(!key) return;

  const PERIOD_ORDER = ['befajr','fajr','morn','zuhr','asr','magh','isha'];
  const nextKey = PERIOD_ORDER[(PERIOD_ORDER.indexOf(key) + 1) % PERIOD_ORDER.length];

  // Clear all now/next states
  document.querySelectorAll('.yawm-stop').forEach(s => {
    s.classList.remove('now','next');
    const badge = s.querySelector('.yawm-now-badge');
    if(badge) badge.style.display = 'none';
    const dot = s.querySelector('.yawm-dot');
    if(dot) dot.style.removeProperty('border-color');
  });

  // Mark current period — gold
  const stop  = document.getElementById('ys-' + key);
  const badge = document.getElementById('now-' + key);
  if(stop){
    stop.classList.add('now');
    const manuallyOpen = [...document.querySelectorAll('.yawm-stop.active')]
      .some(s => !s.classList.contains('now'));
    if(!manuallyOpen){
      document.querySelectorAll('.yawm-stop').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.ysched-drawer').forEach(d => d.classList.remove('open'));
      stop.classList.add('active');
      const drawer = document.getElementById('yd-' + key);
      if(drawer){
        drawer.classList.add('open');
        const timeMap={befajr:'tahajjud',fajr:'fajr',morn:'sunrise',zuhr:'zuhr',asr:'asr',magh:'maghrib',isha:'isha'};
        const ptEl = document.getElementById('ptime-'+(timeMap[key]||key));
        const dtEl = document.getElementById('dtime-'+key);
        if(ptEl && dtEl) dtEl.textContent = ptEl.textContent;
      }
    }
  }
  if(badge) badge.style.display = '';

  // Mark next period — red breath
  const nextStop = document.getElementById('ys-' + nextKey);
  if(nextStop && !nextStop.classList.contains('now')){
    nextStop.classList.add('next');
  }
}

// Re-check every minute so the active slot updates live
document.addEventListener('DOMContentLoaded', () => {
  _yawmActivateNow();
  setInterval(_yawmActivateNow, 60000);
  _updateAdhanActive();
  setInterval(_updateAdhanActive, 1000); // tick every second for countdown
  setTimeout(()=>{ try{ pcRender(); }catch(e){ if (typeof updateAdhanPrayerSummary === 'function') updateAdhanPrayerSummary(0); } }, 0);
});

/* ── Aḏān flip band toggle ── */
function toggleAdhanFlip(){
  const card = document.getElementById('adhanFlipCard');
  if(card) card.classList.toggle('flipped');
}

/* ── Aḏān bar live clock — ticks every second ── */
(function(){
  function _tickAdhanClock(){
    const now = new Date();
    let h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = ((h % 12) || 12);
    const pad = n => String(n).padStart(2,'0');
    const timeEl = document.getElementById('adhanClockTime');
    const ampmEl = document.getElementById('adhanClockAmpm');
    if(timeEl) timeEl.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
    if(ampmEl) ampmEl.textContent = ampm;
  }
  _tickAdhanClock();
  setInterval(_tickAdhanClock, 1000);
})();
function _updateAdhanActive(){
  const t = window._adhanTimes;
  if(!t) return;
  const now  = new Date();
  const mins = now.getHours()*60 + now.getMinutes();
  const secs = now.getSeconds();
  const totalMins = mins; // minutes since midnight
  const ORDER = ['fajr','dhuhr','asr','maghrib','isha'];
  // Map pill key → in-card key
  const CARD_KEY = { fajr:'fajr', dhuhr:'zuhr', asr:'asr', maghrib:'magh', isha:'isha' };
  const toM = ({h,m}) => h*60+m;
  const times = ORDER.map(k => toM(t[k]));

  // Format countdown — show hours + minutes if > 60m, else minutes + seconds
  const fmtCountdown = (diffMins, diffSecs) => {
    const totalSecs = diffMins * 60 - secs;
    if(totalSecs <= 0) return '';
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    if(h > 0) return `${h}h ${m}m left`;
    if(m >= 5) return `${m}m left`;
    return `${m}m ${String(s).padStart(2,'0')}s left`;
  };

  // Clear all countdowns and states
  ORDER.forEach(k => {
    const p = document.getElementById('adp-'+k);
    if(p){ p.classList.remove('adhan-active','adhan-next'); }
    const cd = document.getElementById('adc-'+k);
    if(cd) cd.textContent = '';
    const cdk = CARD_KEY[k];
    const cardCd = document.getElementById('yadc-'+cdk);
    if(cardCd) cardCd.textContent = '';
  });

  // Find next upcoming adhan
  let nextIdx = -1;
  for(let i = 0; i < times.length; i++){
    if(totalMins < times[i]){ nextIdx = i; break; }
  }
  if(nextIdx === -1) nextIdx = 0;

  const activeIdx = nextIdx === 0 ? times.length - 1 : nextIdx - 1;

  // Mark active
  // Between midnight and Fajr the running period is still the previous night's ʿIshāʾ,
  // so the "now" marker must stay on it (previously it vanished after 12:00 AM).
  const activeCalledToday = true;
  if(activeCalledToday){
    const activeEl = document.getElementById('adp-' + ORDER[activeIdx]);
    if(activeEl) activeEl.classList.add('adhan-active');
  }

  // Mark next + inject countdown
  const nextEl = document.getElementById('adp-' + ORDER[nextIdx]);
  if(nextEl) nextEl.classList.add('adhan-next');

  // Compute minutes until next adhan
  let minsUntil = times[nextIdx] - totalMins;
  if(minsUntil <= 0) minsUntil += 1440; // wrap midnight

  const countdownStr = fmtCountdown(minsUntil, secs);
  if(countdownStr){
    // Pill countdown
    const pillCd = document.getElementById('adc-' + ORDER[nextIdx]);
    if(pillCd) pillCd.textContent = countdownStr;
    // In-card countdown
    const cardKey = CARD_KEY[ORDER[nextIdx]];
    const cardCd = document.getElementById('yadc-' + cardKey);
    if(cardCd) cardCd.textContent = countdownStr;
  }
}


/* ── GO-COMBO: called from Al-Yawm action buttons ── */
function goCombo(key){
  const btn = [...document.querySelectorAll('.combo-btn')]
    .find(b => b.getAttribute('onclick') === `startCombo('${key}')`);
  startCombo(key, btn || null);
  document.getElementById('dhikr').scrollIntoView({behavior:'smooth', block:'start'});
}

/* ── HASANĀT SYSTEM ── */
(function(){

  // Motivational interface weights only; these are not a calculation of divine reward.
  const HN = {
    dhikrTap: 10,       // per tap — 1 good deed × 10 (Tirmidhī 2910)
    tasbihTap: 10,      // per tap — 1 good deed × 10 (Tirmidhī 2910)
    comboComplete: 500, // full combo completed — significant milestone
    checklistItem: 100, // reciting Āyat al-Kursī, Sūrah etc. — conservative letter × 10
    tasbihSet: 100,     // completing a tasbīḥ set — 33 × letters × 10 (Muslim 597)
  };
  window.HN = HN; // expose for all call sites

  // Storage keys
  const KEY_NAME    = 'trb_name';
  const KEY_TODAY   = 'trb_hn_today';
  const KEY_WEEK    = 'trb_hn_week';
  const KEY_ALLTIME = 'trb_hn_alltime';
  const KEY_STREAK  = 'trb_hn_streak';
  const KEY_LASTDAY = 'trb_hn_lastday';
  const KEY_WEEKSTART = 'trb_hn_weekstart';

  function todayStr(){
  const _d=new Date();
  return _d.getFullYear()+'-'+String(_d.getMonth()+1).padStart(2,'0')+'-'+String(_d.getDate()).padStart(2,'0');
}
  function weekStart(){
  const _w=new Date(); _w.setDate(_w.getDate()-_w.getDay());
  return _w.getFullYear()+'-'+String(_w.getMonth()+1).padStart(2,'0')+'-'+String(_w.getDate()).padStart(2,'0');
}

  function load(key, def){ try{ const v=localStorage.getItem(key); return v!==null?JSON.parse(v):def; }catch(e){return def;} }
  function save(key, val){ try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){} }

  // State
  let hnName   = load(KEY_NAME, '');
  let hnToday  = load(KEY_TODAY, 0);
  let hnWeek   = load(KEY_WEEK, 0);
  let hnAllTime= load(KEY_ALLTIME, 0);
  let hnStreak = load(KEY_STREAK, 0);
  let lastDay  = load(KEY_LASTDAY, '');
  let wkStart  = load(KEY_WEEKSTART, weekStart());

  // Day/week rollover
  function checkRollover(){
    const today = todayStr();
    const thisWeek = weekStart();
    if(lastDay !== today){
      if(lastDay){
        // check if yesterday — maintains streak
        const prev = new Date(); prev.setDate(prev.getDate()-1);
        const yStr = prev.getFullYear() + '-' +
      String(prev.getMonth()+1).padStart(2,'0') + '-' +
      String(prev.getDate()).padStart(2,'0');
        if(lastDay === yStr){
          hnStreak++; // consecutive day
        } else {
          hnStreak = 0; // gap — streak broken
        }
      } else {
        hnStreak = 1; // first ever use
      }
      hnToday = 0;
      lastDay = today;
      save(KEY_TODAY, 0);
      save(KEY_LASTDAY, today);
      save(KEY_STREAK, hnStreak);
    }
    if(wkStart !== thisWeek){
      hnWeek = 0; wkStart = thisWeek;
      save(KEY_WEEK, 0);
      save(KEY_WEEKSTART, thisWeek);
    }
  }

  function addHn(amount, tapEl){
    checkRollover();
    if(hnStreak === 0){ hnStreak = 1; save(KEY_STREAK, 1); }
    hnToday   += amount;
    hnWeek    += amount;
    hnAllTime += amount;
    save(KEY_TODAY,   hnToday);
    save(KEY_WEEK,    hnWeek);
    save(KEY_ALLTIME, hnAllTime);
    save(KEY_STREAK,  hnStreak);
    renderHn();
    showBurst(amount, tapEl);
  }

  window.hnEarn = function(amount, tapEl){ addHn(amount, tapEl); };

  function setText(id, val){ const el=document.getElementById(id); if(el) el.textContent=val; }
  function renderHn(){
    const todayStr = hnToday.toLocaleString();
    const weekStr  = hnWeek.toLocaleString();
    const allStr   = hnAllTime.toLocaleString();
    // summary chips — always visible
    setText('hnToday',   todayStr);
    setText('hnWeek',    weekStr);
    setText('hnAllTime', allStr);
    setText('hnStreak',  hnStreak);
    // full cards inside collapsible
    setText('hnTodayFull',   todayStr);
    setText('hnWeekFull',    weekStr);
    setText('hnAllTimeFull', allStr);
    setText('hnStreakFull',  hnStreak);
    // name — inside collapsible only
    const nameEl = document.getElementById('hnUsername');
    const tagEl  = document.getElementById('hnNameTag');
    if(nameEl) nameEl.textContent = hnName || 'Your Hasanāt';
    if(tagEl){ tagEl.textContent = hnName; tagEl.style.display = hnName ? 'inline-block' : 'none'; }
  }

  function showBurst(amount, tapEl){
    if(!effectOn) return;
    // find tap origin — use element if given, else center of viewport
    let cx, cy;
    if(tapEl){
      const r = tapEl.getBoundingClientRect();
      cx = r.left + r.width/2;
      cy = r.top + r.height/2;
    } else {
      cx = window.innerWidth/2;
      cy = window.innerHeight/2;
    }
    // random-direction burst
    const el = document.createElement('div');
    el.className = 'hn-burst smoke';
    el.textContent = `+${amount}`;
    // pick a random angle (full 360°) and random distance 45–75px
    const angle  = Math.random() * Math.PI * 2;
    const dist   = 45 + Math.random() * 30;
    const bx = Math.round(Math.cos(angle) * dist);
    const by = Math.round(Math.sin(angle) * dist);
    el.style.setProperty('--bx', bx + 'px');
    el.style.setProperty('--by', by + 'px');
    el.style.left = (cx - 18) + 'px';
    el.style.top  = (cy - 10) + 'px';
    document.body.appendChild(el);
    setTimeout(()=>el.remove(), 1150);
  }


  // ── Onboarding / required name ──
  window.hnSaveName = async function(){
    const input = document.getElementById('hnmNameInput');
    const btn = document.getElementById('hnmSaveBtn');
    const status = document.getElementById('hnmSaveStatus');
    const name = input.value.replace(/\s+/g,' ').trim();
    if(!name){ status.textContent='Please enter your name to continue.'; status.className='hnm-save-status error'; return input.focus(); }
    if(name.length>40){ status.textContent='Please keep the name to 40 characters or fewer.'; status.className='hnm-save-status error'; return input.focus(); }
    btn.disabled=true; status.textContent='Saving securely…'; status.className='hnm-save-status';
    try{
      const res=await fetch('/api/visitor-name',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},credentials:'same-origin',body:JSON.stringify({name})});
      const data=await res.json().catch(()=>({}));
      if(!res.ok||!data.ok) throw new Error(data.error||'Unable to save your name.');
      hnName=name; save(KEY_NAME,name);
      status.textContent='Saved.'; status.className='hnm-save-status success';
      const o=document.getElementById('hnmOverlay'); o.classList.remove('open','from-settings'); setTimeout(()=>{o.style.display='none';},420);
      renderHn();
    }catch(err){
      status.textContent='Could not save your name. Check your connection and try again.'; status.className='hnm-save-status error'; input.focus();
    }finally{ btn.disabled=false; }
  };
  window.hnCancelNameChange=function(){
    const o=document.getElementById('hnmOverlay');
    const c=document.getElementById('hnmCancelBtn');
    const fromSettings=!!(o&&o.classList.contains('from-settings'));
    const cancelVisible=!!(c&&getComputedStyle(c).display!=='none');
    if(!hnName && !fromSettings && !cancelVisible) return;
    const s=document.getElementById('hnmSaveStatus'); if(s){s.textContent='';s.className='hnm-save-status';}
    if(o){ o.classList.remove('open','from-settings'); setTimeout(()=>{o.style.display='none';},420); }
  };
  window.hnChangeName=function(){
    document.getElementById('hnmNameInput').value=hnName;
    const o2=document.getElementById('hnmOverlay');
    const fromSettings=!!(o2&&o2.classList.contains('from-settings'));
    const c=document.getElementById('hnmCancelBtn'); if(c)c.style.display=(hnName||fromSettings)?'':'none';
    const s=document.getElementById('hnmSaveStatus'); if(s){s.textContent='';s.className='hnm-save-status';}
    if(o2){ o2.style.display='flex'; requestAnimationFrame(()=>requestAnimationFrame(()=>o2.classList.add('open'))); } setTimeout(()=>document.getElementById('hnmNameInput').focus(),300);
  };
  document.getElementById('hnmNameInput').addEventListener('keydown',e=>{ if(e.key==='Enter') window.hnSaveName(); });

  // ── Export / Import ──
  window.hnExport = function(){
    const data = { name:hnName, today:hnToday, week:hnWeek, allTime:hnAllTime, streak:hnStreak, lastDay, weekStart:wkStart, exported: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null,2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `tarbiyah-hasanat-${todayStr()}.json`;
    a.click();
  };
  function hnToast(message){ if(window.tarModalToast) window.tarModalToast(message); else console.warn(message); }
  function hnConfirm(message, options){
    if(window.tarModalConfirm) return window.tarModalConfirm(message, options);
    console.warn(message);
    return Promise.resolve(false);
  }
  window.hnImportTrigger = function(){ document.getElementById('hnImportFile').click(); };
  window.hnImport = function(e){
    const file = e.target.files[0]; if(!file) return;
    if(file.size > 262144){ hnToast('Backup file is too large.'); e.target.value=''; return; }
    const reader = new FileReader();
    reader.onload = ev => {
      try{
        const d = JSON.parse(ev.target.result);
        if(!d || typeof d !== 'object' || Array.isArray(d)) throw new Error('Invalid backup');
        const safeNum = v => { const n = Number(v); return Number.isFinite(n) ? Math.max(0, Math.min(Math.floor(n), 1000000000000)) : 0; };
        const safeDate = v => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) ? v : '';
        hnName    = typeof d.name === 'string' ? d.name.trim().slice(0,80) : '';
        hnToday   = safeNum(d.today);
        hnWeek    = safeNum(d.week);
        hnAllTime = safeNum(d.allTime);
        hnStreak  = Math.min(safeNum(d.streak), 100000);
        lastDay   = safeDate(d.lastDay);
        wkStart   = safeDate(d.weekStart) || weekStart();
        save(KEY_NAME, hnName); save(KEY_TODAY, hnToday); save(KEY_WEEK, hnWeek);
        save(KEY_ALLTIME, hnAllTime); save(KEY_STREAK, hnStreak);
        save(KEY_LASTDAY, lastDay); save(KEY_WEEKSTART, wkStart);
        renderHn();
        hnToast('✓ Progress restored — بَارَكَ اللَّهُ فِيكَ');
      } catch(err){ hnToast('Could not read file. Please use a valid Tarbiyah export file.'); }
      finally { e.target.value=''; }
    };
    reader.onerror = () => { hnToast('Could not read the selected file.'); e.target.value=''; };
    reader.readAsText(file);
  };
  window.hnReset = function(skipConfirm){
    const doReset = () => {
      hnToday=0; hnWeek=0; hnAllTime=0; hnStreak=0; lastDay=''; wkStart=weekStart();
      [KEY_TODAY,KEY_WEEK,KEY_ALLTIME,KEY_STREAK,KEY_LASTDAY,KEY_WEEKSTART].forEach(k=>{ try{localStorage.removeItem(k);}catch(e){} });
      renderHn();
    };
    if(skipConfirm){ doReset(); return; }
    hnConfirm('Reset all Hasanāt data? This cannot be undone.', {
      title:'Reset progress', okText:'Reset', cancelText:'Cancel', danger:true, icon:'!'
    }).then(ok => { if(ok) doReset(); });
  };

  // ── Location display ──
  window.hnSetLocation = function(city){
    const el = document.getElementById('hnLocationLine');
    if(el) el.textContent = '' + city;
  };

  // ── Init ──
  checkRollover();
  renderHn();
  // Worker enforces the first-entry name gate server-side; this remains as a fallback.
  if(!hnName){
    const o=document.getElementById('hnmOverlay');
    const c=document.getElementById('hnmCancelBtn'); if(c)c.style.display='none';
    if(o){
      o.classList.remove('from-settings');
      o.style.display='flex';
      requestAnimationFrame(()=>requestAnimationFrame(()=>{o.classList.add('open');setTimeout(()=>document.getElementById('hnmNameInput').focus(),200);}));
    }
  }

})();

/* ── Hasanat panel toggle ── */
window.toggleHnPanel = function(){
  const panel = document.getElementById('hnCollapsible');
  const btn   = document.getElementById('hnCollapseBtn');
  if(!panel) return;
  const isOpen = panel.classList.contains('open');
  panel.classList.toggle('open', !isOpen);
  if(btn) btn.classList.toggle('open', !isOpen);
  // ensure inner reveal-els are visible
  if(!isOpen) panel.querySelectorAll('.reveal-el').forEach(el => el.classList.add('vis'));
};

const RECITATIONS = {
  'ayat-al-kursi': {
    eyebrow: 'Al-Baqarah 2:255',
    title: 'Āyat al-Kursī — The Throne Verse',
    arabic: `ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ`,
    transliteration: `Allāhu lā ilāha illā huwal-ḥayyul-qayyūm. Lā ta'khudhuhū sinatun wa lā nawm. Lahū mā fis-samāwāti wa mā fil-arḍ. Man dhallladhī yashfa'u 'indahū illā bi-idhnih. Ya'lamu mā bayna aydīhim wa mā khalfahum. Wa lā yuḥīṭūna bi-shay'im-min 'ilmihī illā bimā shā'. Wasi'a kursiyyuhus-samāwāti wal-arḍ. Wa lā ya'ūduhū ḥifẓuhumā. Wa huwal-'aliyyul-'aẓīm.`,
    translation: `Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursī extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.`,
    note: `Recite once after every obligatory prayer and before sleeping. Whoever recites it after the obligatory prayer, nothing prevents him from entering Paradise except death.`,
    virtue: `"Whoever recites Āyat al-Kursī after every obligatory prayer — nothing stands between him and Paradise except death." — Ibn al-Sunnī · Nasāʾī · Authenticated by al-Albānī`,
    ref: 'Al-Baqarah 2:255',
    words: [
      {ar:'ٱللَّهُ',en:'Allah'},{ar:'لَآ',en:'—'},{ar:'إِلَٰهَ',en:'god'},{ar:'إِلَّا',en:'but'},{ar:'هُوَ',en:'He'},null,
      {ar:'ٱلْحَىُّ',en:'the Ever-Living'},{ar:'ٱلْقَيُّومُ',en:'the Sustainer'},null,
      {ar:'لَا',en:'not'},{ar:'تَأْخُذُهُۥ',en:'overtakes Him'},{ar:'سِنَةٌ',en:'drowsiness'},{ar:'وَلَا',en:'nor'},{ar:'نَوْمٌ',en:'sleep'},null,
      {ar:'لَّهُۥ',en:'to Him'},{ar:'مَا',en:'whatever'},{ar:'فِى',en:'in'},{ar:'ٱلسَّمَٰوَٰتِ',en:'the heavens'},{ar:'وَمَا',en:'and whatever'},{ar:'فِى',en:'in'},{ar:'ٱلْأَرْضِ',en:'the earth'},null,
      {ar:'مَن',en:'who'},{ar:'ذَا',en:'is it'},{ar:'ٱلَّذِى',en:'that'},{ar:'يَشْفَعُ',en:'intercedes'},{ar:'عِندَهُۥٓ',en:'with Him'},{ar:'إِلَّا',en:'except'},{ar:'بِإِذْنِهِۦ',en:'by His permission'},null,
      {ar:'يَعْلَمُ',en:'He knows'},{ar:'مَا',en:'what'},{ar:'بَيْنَ',en:'before'},{ar:'أَيْدِيهِمْ',en:'them'},{ar:'وَمَا',en:'and what'},{ar:'خَلْفَهُمْ',en:'after them'},null,
      {ar:'وَسِعَ',en:'extends'},{ar:'كُرْسِيُّهُ',en:'His Kursī'},{ar:'ٱلسَّمَٰوَٰتِ',en:'the heavens'},{ar:'وَٱلْأَرْضَ',en:'and the earth'},null,
      {ar:'وَهُوَ',en:'and He is'},{ar:'ٱلْعَلِىُّ',en:'the Most High'},{ar:'ٱلْعَظِيمُ',en:'the Most Great'},
    ],
  },
  'surah-ikhlas': {
    eyebrow: 'Sūrah 112',
    title: 'Sūrah al-Ikhlāṣ — Pure Sincerity',
    arabic: `بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\nقُلْ هُوَ ٱللَّهُ أَحَدٌ ﴿١﴾\nٱللَّهُ ٱلصَّمَدُ ﴿٢﴾\nلَمْ يَلِدْ وَلَمْ يُولَدْ ﴿٣﴾\nوَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ ﴿٤﴾`,
    transliteration: `Bismillāhir-raḥmānir-raḥīm\nQul huwa Allāhu aḥad.\nAllāhuṣ-ṣamad.\nLam yalid wa lam yūlad.\nWa lam yakun lahū kufuwan aḥad.`,
    translation: `In the name of Allah, the Most Gracious, the Most Merciful.\nSay: He is Allah, the One.\nAllah, the Eternal Refuge.\nHe neither begets nor is born.\nNor is there to Him any equivalent.`,
    note: `Recite ×3 in the morning, evening, and before sleeping — blown into cupped hands and wiped over the body.`,
    virtue: `"Whoever recites Qul Huwa Allāhu Aḥad ten times, Allah will build for him a palace in Paradise." — Aḥmad · "It is equivalent to one-third of the Quran." — Bukhārī 5013`,
    ref: 'Sūrah al-Ikhlāṣ 112:1–4',
    words: [
      {ar:'بِسْمِ',en:'In the name of'},{ar:'ٱللَّهِ',en:'Allah'},{ar:'ٱلرَّحْمَٰنِ',en:'the Most Gracious'},{ar:'ٱلرَّحِيمِ',en:'the Most Merciful'},null,
      {ar:'قُلْ',en:'Say'},{ar:'هُوَ',en:'He is'},{ar:'ٱللَّهُ',en:'Allah'},{ar:'أَحَدٌ',en:'One'},null,
      {ar:'ٱللَّهُ',en:'Allah'},{ar:'ٱلصَّمَدُ',en:'the Eternal Refuge'},null,
      {ar:'لَمْ',en:'not'},{ar:'يَلِدْ',en:'He begets'},{ar:'وَلَمْ',en:'and not'},{ar:'يُولَدْ',en:'was He born'},null,
      {ar:'وَلَمْ',en:'and not'},{ar:'يَكُن',en:'is there'},{ar:'لَّهُۥ',en:'to Him'},{ar:'كُفُوًا',en:'equivalent'},{ar:'أَحَدٌۢ',en:'anyone'},
    ],
  },
  'surah-falaq': {
    eyebrow: 'Sūrah 113',
    title: 'Sūrah al-Falaq — The Daybreak',
    arabic: `بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ﴿١﴾\nمِن شَرِّ مَا خَلَقَ ﴿٢﴾\nوَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾\nوَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِى ٱلْعُقَدِ ﴿٤﴾\nوَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾`,
    transliteration: `Bismillāhir-raḥmānir-raḥīm\nQul a'ūdhu bi-rabbil-falaq.\nMin sharri mā khalaq.\nWa min sharri ghāsiqin idhā waqab.\nWa min sharrin-naffāthāti fil-'uqad.\nWa min sharri ḥāsidin idhā ḥasad.`,
    translation: `In the name of Allah, the Most Gracious, the Most Merciful.\nSay: I seek refuge in the Lord of daybreak.\nFrom the evil of that which He created.\nFrom the evil of darkness when it settles.\nFrom the evil of the blowers in knots.\nFrom the evil of an envier when he envies.`,
    note: `Recite ×3 morning, evening, and before sleeping alongside Sūrah al-Ikhlāṣ and al-Nās. These three are the Muʿawwidhatān — the seeking-refuge sūrahs.`,
    virtue: `"The Prophet ﷺ would recite the three Quls each morning and evening, blow into his hands and wipe over his entire body." — Abu Dāwūd 5082 · Bukhārī 5748`,
    ref: 'Sūrah al-Falaq 113:1–5',
    words: [
      {ar:'بِسْمِ',en:'In the name of'},{ar:'ٱللَّهِ',en:'Allah'},{ar:'ٱلرَّحْمَٰنِ',en:'the Most Gracious'},{ar:'ٱلرَّحِيمِ',en:'the Most Merciful'},null,
      {ar:'قُلْ',en:'Say'},{ar:'أَعُوذُ',en:'I seek refuge'},{ar:'بِرَبِّ',en:'in the Lord of'},{ar:'ٱلْفَلَقِ',en:'daybreak'},null,
      {ar:'مِن',en:'from'},{ar:'شَرِّ',en:'the evil of'},{ar:'مَا',en:'that which'},{ar:'خَلَقَ',en:'He created'},null,
      {ar:'وَمِن',en:'and from'},{ar:'شَرِّ',en:'the evil of'},{ar:'غَاسِقٍ',en:'darkness'},{ar:'إِذَا',en:'when'},{ar:'وَقَبَ',en:'it settles'},null,
      {ar:'وَمِن',en:'and from'},{ar:'شَرِّ',en:'the evil of'},{ar:'ٱلنَّفَّٰثَٰتِ',en:'the blowers'},{ar:'فِى',en:'in'},{ar:'ٱلْعُقَدِ',en:'the knots'},null,
      {ar:'وَمِن',en:'and from'},{ar:'شَرِّ',en:'the evil of'},{ar:'حَاسِدٍ',en:'an envier'},{ar:'إِذَا',en:'when'},{ar:'حَسَدَ',en:'he envies'},
    ],
  },
  'surah-nas': {
    eyebrow: 'Sūrah 114',
    title: 'Sūrah al-Nās — Mankind',
    arabic: `بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ﴿١﴾\nمَلِكِ ٱلنَّاسِ ﴿٢﴾\nإِلَٰهِ ٱلنَّاسِ ﴿٣﴾\nمِن شَرِّ ٱلْوَسْوَاسِ ٱلْخَنَّاسِ ﴿٤﴾\nٱلَّذِى يُوَسْوِسُ فِى صُدُورِ ٱلنَّاسِ ﴿٥﴾\nمِنَ ٱلْجِنَّةِ وَٱلنَّاسِ ﴿٦﴾`,
    transliteration: `Bismillāhir-raḥmānir-raḥīm\nQul a'ūdhu bi-rabbin-nās.\nMalikin-nās.\nIlāhin-nās.\nMin sharril-waswāsil-khannās.\nAlladhī yuwaswisu fī ṣudūrin-nās.\nMinal-jinnati wan-nās.`,
    translation: `In the name of Allah, the Most Gracious, the Most Merciful.\nSay: I seek refuge in the Lord of mankind.\nThe Sovereign of mankind.\nThe God of mankind.\nFrom the evil of the retreating whisperer.\nWho whispers in the breasts of mankind.\nFrom among the jinn and mankind.`,
    note: `Recite ×3 morning, evening, and before sleeping. The final sūrah of the Quran — a complete shield against the whispers of Shayṭān.`,
    virtue: `"No one can protect himself from Shayṭān with anything better than reciting the Muʿawwidhatayn — al-Falaq and al-Nās." — al-Ḥākim`,
    ref: 'Sūrah al-Nās 114:1–6',
    words: [
      {ar:'بِسْمِ',en:'In the name of'},{ar:'ٱللَّهِ',en:'Allah'},{ar:'ٱلرَّحْمَٰنِ',en:'the Most Gracious'},{ar:'ٱلرَّحِيمِ',en:'the Most Merciful'},null,
      {ar:'قُلْ',en:'Say'},{ar:'أَعُوذُ',en:'I seek refuge'},{ar:'بِرَبِّ',en:'in the Lord of'},{ar:'ٱلنَّاسِ',en:'mankind'},null,
      {ar:'مَلِكِ',en:'the Sovereign of'},{ar:'ٱلنَّاسِ',en:'mankind'},null,
      {ar:'إِلَٰهِ',en:'the God of'},{ar:'ٱلنَّاسِ',en:'mankind'},null,
      {ar:'مِن',en:'from'},{ar:'شَرِّ',en:'the evil of'},{ar:'ٱلْوَسْوَاسِ',en:'the whisperer'},{ar:'ٱلْخَنَّاسِ',en:'the retreating'},null,
      {ar:'ٱلَّذِى',en:'who'},{ar:'يُوَسْوِسُ',en:'whispers'},{ar:'فِى',en:'in'},{ar:'صُدُورِ',en:'the breasts of'},{ar:'ٱلنَّاسِ',en:'mankind'},null,
      {ar:'مِنَ',en:'from among'},{ar:'ٱلْجِنَّةِ',en:'the jinn'},{ar:'وَٱلنَّاسِ',en:'and mankind'},
    ],
  },
  'sayyid-istighfar': {
    eyebrow: 'Bukhārī 6306',
    title: 'Sayyid al-Istighfār — Master of Forgiveness',
    arabic: `اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ`,
    transliteration: `Allāhumma anta rabbī lā ilāha illā ant. Khalaqtanī wa ana 'abduk. Wa ana 'alā 'ahdika wa wa'dika mastṭa't. A'ūdhu bika min sharri mā ṣana't. Abū'u laka bini'matika 'alayy. Wa abū'u bidhambī. Faghfir lī fa-innahū lā yaghfirudh-dhunūba illā ant.`,
    translation: `O Allah, You are my Lord. There is no god but You. You created me and I am Your servant. I am upon Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge before You Your favour upon me and I acknowledge my sin — so forgive me, for verily no one forgives sins except You.`,
    note: `Recite once in the morning with full conviction, and once in the evening. If a person says this in the morning with conviction and dies before evening — he is from the people of Paradise. Same if said in the evening.`,
    virtue: `"This is the master of seeking forgiveness. Whoever says it in the morning with certainty and dies that day before the evening — he is from the people of Paradise." — Bukhārī 6306`,
    ref: 'Bukhārī 6306 · ʿAn Shaddād ibn Aws رضي الله عنه',
    words: [
      {ar:'ٱللَّهُمَّ',en:'O Allah'},{ar:'أَنْتَ',en:'You are'},{ar:'رَبِّي',en:'my Lord'},null,
      {ar:'لَا',en:'no'},{ar:'إِلَٰهَ',en:'god'},{ar:'إِلَّا',en:'but'},{ar:'أَنْتَ',en:'You'},null,
      {ar:'خَلَقْتَنِي',en:'You created me'},{ar:'وَأَنَا',en:'and I am'},{ar:'عَبْدُكَ',en:'Your servant'},null,
      {ar:'وَأَنَا',en:'and I am'},{ar:'عَلَىٰ',en:'upon'},{ar:'عَهْدِكَ',en:'Your covenant'},{ar:'وَوَعْدِكَ',en:'and promise'},{ar:'مَا',en:'as'},{ar:'اسْتَطَعْتُ',en:'best I can'},null,
      {ar:'أَعُوذُ',en:'I seek refuge'},{ar:'بِكَ',en:'in You'},{ar:'مِنْ',en:'from'},{ar:'شَرِّ',en:'the evil of'},{ar:'مَا',en:'what'},{ar:'صَنَعْتُ',en:'I have done'},null,
      {ar:'أَبُوءُ',en:'I acknowledge'},{ar:'لَكَ',en:'to You'},{ar:'بِنِعْمَتِكَ',en:'Your favour'},{ar:'عَلَيَّ',en:'upon me'},null,
      {ar:'وَأَبُوءُ',en:'and I confess'},{ar:'بِذَنْبِي',en:'my sin'},null,
      {ar:'فَاغْفِرْ',en:'so forgive'},{ar:'لِي',en:'me'},{ar:'فَإِنَّهُ',en:'for verily'},{ar:'لَا',en:'no one'},{ar:'يَغْفِرُ',en:'forgives'},{ar:'الذُّنُوبَ',en:'sins'},{ar:'إِلَّا',en:'except'},{ar:'أَنْتَ',en:'You'},
    ],
  },
  'fatiha': {
    eyebrow: 'Sūrah 1',
    title: 'Sūrah al-Fātiḥah — The Opening',
    arabic: `بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ﴿١﴾\nٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ ﴿٢﴾\nٱلرَّحْمَٰنِ ٱلرَّحِيمِ ﴿٣﴾\nمَٰلِكِ يَوْمِ ٱلدِّينِ ﴿٤﴾\nإِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾\nٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ ﴿٦﴾\nصِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ ﴿٧﴾`,
    transliteration: `Bismillāhir-raḥmānir-raḥīm.\nAl-ḥamdu lillāhi rabbil-'ālamīn.\nAr-raḥmānir-raḥīm.\nMāliki yawmid-dīn.\nIyyāka na'budu wa iyyāka nasta'īn.\nIhdinaṣ-ṣirāṭal-mustaqīm.\nṢirāṭalladhīna an'amta 'alayhim ghayril-maghḍūbi 'alayhim wa laḍ-ḍāllīn.`,
    translation: `In the name of Allah, the Most Gracious, the Most Merciful.\nAll praise is due to Allah, Lord of all the worlds.\nThe Most Gracious, the Most Merciful.\nMaster of the Day of Judgement.\nYou alone we worship, and You alone we ask for help.\nGuide us to the straight path.\nThe path of those upon whom You have bestowed favour, not of those who have earned anger nor of those who are astray.`,
    note: `The opening of every rakʿāt of prayer. Called Umm al-Kitāb — the Mother of the Book. No prayer is valid without it.`,
    virtue: `"There is no prayer for one who does not recite the Opening of the Book." — Bukhārī 756 · "It is a healing for every disease." — al-Dārimī`,
    ref: 'Sūrah al-Fātiḥah 1:1–7',
    words: [
      {ar:'بِسْمِ',en:'In the name of'},{ar:'ٱللَّهِ',en:'Allah'},{ar:'ٱلرَّحْمَٰنِ',en:'the Most Gracious'},{ar:'ٱلرَّحِيمِ',en:'the Most Merciful'},null,
      {ar:'ٱلْحَمْدُ',en:'All praise'},{ar:'لِلَّهِ',en:'to Allah'},{ar:'رَبِّ',en:'Lord of'},{ar:'ٱلْعَٰلَمِينَ',en:'all worlds'},null,
      {ar:'ٱلرَّحْمَٰنِ',en:'the Most Gracious'},{ar:'ٱلرَّحِيمِ',en:'the Most Merciful'},null,
      {ar:'مَٰلِكِ',en:'Master of'},{ar:'يَوْمِ',en:'the Day of'},{ar:'ٱلدِّينِ',en:'Judgement'},null,
      {ar:'إِيَّاكَ',en:'You alone'},{ar:'نَعْبُدُ',en:'we worship'},{ar:'وَإِيَّاكَ',en:'and You alone'},{ar:'نَسْتَعِينُ',en:'we ask for help'},null,
      {ar:'ٱهْدِنَا',en:'guide us'},{ar:'ٱلصِّرَٰطَ',en:'to the path'},{ar:'ٱلْمُسْتَقِيمَ',en:'the straight'},null,
      {ar:'صِرَٰطَ',en:'the path of'},{ar:'ٱلَّذِينَ',en:'those'},{ar:'أَنْعَمْتَ',en:'You favoured'},{ar:'عَلَيْهِمْ',en:'upon them'},{ar:'غَيْرِ',en:'not of'},{ar:'ٱلْمَغْضُوبِ',en:'those angered'},{ar:'عَلَيْهِمْ',en:'upon'},{ar:'وَلَا',en:'nor'},{ar:'ٱلضَّآلِّينَ',en:'the astray'},
    ],
  },
  'baqarah-last2': {
    eyebrow: 'Al-Baqarah 2:285–286',
    title: 'Last Two Āyāt of Sūrah al-Baqarah',
    arabic: `ءَامَنَ ٱلرَّسُولُ بِمَآ أُنزِلَ إِلَيْهِ مِن رَّبِّهِۦ وَٱلْمُؤْمِنُونَ ۚ كُلٌّ ءَامَنَ بِٱللَّهِ وَمَلَٰٓئِكَتِهِۦ وَكُتُبِهِۦ وَرُسُلِهِۦ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِۦ ۚ وَقَالُوا۟ سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ ٱلْمَصِيرُ ﴿٢٨٥﴾ لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا ٱكْتَسَبَتْ ۗ رَبَّنَا لَا تُؤَاخِذْنَآ إِن نَّسِينَآ أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَآ إِصْرًا كَمَا حَمَلْتَهُۥ عَلَى ٱلَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِۦ ۖ وَٱعْفُ عَنَّا وَٱغْفِرْ لَنَا وَٱرْحَمْنَآ ۚ أَنتَ مَوْلَىٰنَا فَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَٰفِرِينَ ﴿٢٨٦﴾`,
    transliteration: `Āmanar-rasūlu bimā unzila ilayhi mir-rabbihī wal-mu'minūn... (full transliteration) ...Rabbana lā tu'ākhidhnā in nasīnā aw akhṭa'nā. Rabbanā wa lā taḥmil 'alaynā iṣran kamā ḥamaltahū 'alal-ladhīna min qablinā. Rabbanā wa lā tuḥammilnā mā lā ṭāqata lanā bih. Wa'fu 'annā waghfir lanā warḥamnā. Anta mawlānā fanṣurnā 'alal-qawmil-kāfirīn.`,
    translation: `The Messenger has believed in what was revealed to him from his Lord, and so have the believers. All of them have believed in Allah, His angels, His books, and His messengers... Allah does not burden a soul beyond that it can bear. For it is what it has earned, and against it is what it has brought upon itself. "Our Lord, do not impose blame upon us if we have forgotten or erred. Our Lord, and lay not upon us a burden like that which You laid upon those before us. Our Lord, and burden us not with that which we have no ability to bear. And pardon us; and forgive us; and have mercy upon us. You are our protector, so give us victory over the disbelieving people."`,
    note: `Recite before sleeping. These two āyāt were given to the Prophet ﷺ as a gift from beneath the Throne of Allah on the night of Miʿrāj.`,
    virtue: `"Whoever recites the last two āyāt of Sūrah al-Baqarah at night, they will be sufficient for him." — Bukhārī 5009 · Muslim 808`,
    ref: 'Al-Baqarah 2:285–286',
    words: [
      {ar:'آمَنَ',en:'believed'},{ar:'الرَّسُولُ',en:'the Messenger'},{ar:'بِمَآ',en:'in what'},{ar:'أُنزِلَ',en:'was revealed'},{ar:'إِلَيْهِ',en:'to him'},{ar:'مِن',en:'from'},{ar:'رَّبِّهِۦ',en:'his Lord'},null,
      {ar:'لَا',en:'not'},{ar:'يُكَلِّفُ',en:'burdens'},{ar:'اللَّهُ',en:'Allah'},{ar:'نَفْسًا',en:'a soul'},{ar:'إِلَّا',en:'except'},{ar:'وُسْعَهَا',en:'its capacity'},null,
      {ar:'رَبَّنَا',en:'Our Lord'},{ar:'لَا',en:'do not'},{ar:'تُؤَاخِذْنَآ',en:'take us to account'},{ar:'إِن',en:'if'},{ar:'نَّسِينَآ',en:'we forget'},{ar:'أَوْ',en:'or'},{ar:'أَخْطَأْنَا',en:'we err'},null,
      {ar:'وَاعْفُ',en:'and pardon'},{ar:'عَنَّا',en:'us'},{ar:'وَاغْفِرْ',en:'and forgive'},{ar:'لَنَا',en:'us'},{ar:'وَارْحَمْنَآ',en:'and have mercy on us'},{ar:'أَنتَ',en:'You are'},{ar:'مَوْلَىٰنَا',en:'our Protector'},
    ],
  },
  'allahuma-anta-salam': {
    eyebrow: 'After Prayer',
    title: 'Post-Salām Taslīm Dhikr',
    arabic: `اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ`,
    transliteration: `Allāhumma antas-salāmu wa minkas-salām. Tabārakta yā dhal-jalāli wal-ikrām.`,
    translation: `O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of majesty and honour.`,
    note: `Recite immediately after giving salām at the end of every prayer, before moving.`,
    virtue: `"The Prophet ﷺ would seek forgiveness three times then say this after every prayer." — Muslim 591`,
    ref: 'Muslim 591 · ʿAn Thawbān رضي الله عنه',
    words: [
      {ar:'ٱللَّهُمَّ',en:'O Allah'},{ar:'أَنْتَ',en:'You are'},{ar:'السَّلَامُ',en:'Peace'},null,
      {ar:'وَمِنكَ',en:'and from You'},{ar:'السَّلَامُ',en:'comes peace'},null,
      {ar:'تَبَارَكْتَ',en:'Blessed are You'},{ar:'يَا',en:'O'},{ar:'ذَا',en:'Possessor of'},{ar:'الْجَلَالِ',en:'Majesty'},{ar:'وَالْإِكْرَامِ',en:'and Honour'},
    ],
  },
  'tahlil-complete': {
    eyebrow: 'After Prayer',
    title: 'Closing Tahlīl — After 100 Tasbīḥāt',
    arabic: `لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ`,
    transliteration: `Lā ilāha illallāhu waḥdahū lā sharīka lah. Lahul-mulku wa lahul-ḥamdu wa huwa 'alā kulli shay'in qadīr.`,
    translation: `There is no god but Allah alone, with no partner. To Him belongs all sovereignty and all praise, and He is over all things competent.`,
    note: `Said once after SubḥānAllāh, AlḥamduLillāh, and Allāhu Akbar 33 times each, completing one hundred after the prayer.`,
    virtue: `"Whoever says this after every prayer — his sins will be forgiven even if they are like the foam of the sea." — Muslim 597a`,
    ref: 'Muslim 597a',
    words: [
      {ar:'لَا',en:'No'},{ar:'إِلَٰهَ',en:'god'},{ar:'إِلَّا',en:'but'},{ar:'اللَّهُ',en:'Allah'},{ar:'وَحْدَهُ',en:'alone'},{ar:'لَا',en:'no'},{ar:'شَرِيكَ',en:'partner'},{ar:'لَهُ',en:'for Him'},null,
      {ar:'لَهُ',en:'to Him'},{ar:'الْمُلْكُ',en:'all sovereignty'},{ar:'وَلَهُ',en:'and to Him'},{ar:'الْحَمْدُ',en:'all praise'},null,
      {ar:'وَهُوَ',en:'and He is'},{ar:'عَلَىٰ',en:'over'},{ar:'كُلِّ',en:'all'},{ar:'شَيْءٍ',en:'things'},{ar:'قَدِيرٌ',en:'capable'},
    ],
  },
  'dua-duha': {
    eyebrow: 'Ṣalāt al-Ḍuḥā',
    title: 'A Common Duʿāʾ After Ḍuḥā',
    arabic: `اللَّهُمَّ إِنَّ الضُّحَىٰ ضُحَاؤُكَ، وَالْبَهَاءَ بَهَاؤُكَ، وَالْجَمَالَ جَمَالُكَ، وَالْقُوَّةَ قُوَّتُكَ، وَالْقُدْرَةَ قُدْرَتُكَ، وَالْعِصْمَةَ عِصْمَتُكَ. اللَّهُمَّ إِنْ كَانَ رِزْقِي فِي السَّمَاءِ فَأَنْزِلْهُ، وَإِنْ كَانَ فِي الْأَرْضِ فَأَخْرِجْهُ، وَإِنْ كَانَ بَعِيدًا فَقَرِّبْهُ، وَإِنْ كَانَ قَرِيبًا فَيَسِّرْهُ، وَإِنْ كَانَ قَلِيلًا فَكَثِّرْهُ، وَإِنْ كَانَ كَثِيرًا فَبَارِكْ لِي فِيهِ`,
    transliteration: `Allāhumma innad-duḥā duḥā'uka, wal-bahā'a bahā'uka, wal-jamāla jamāluka, wal-quwwata quwwatuka, wal-qudrata qudratuka, wal-'iṣmata 'iṣmatuk. Allāhumma in kāna rizqī fis-samā'i fa-anzilhu, wa in kāna fil-arḍi fa-akhrijah, wa in kāna ba'īdan fa-qarribhu, wa in kāna qarīban fa-yassirhu, wa in kāna qalīlan fa-kaththirhu, wa in kāna kathīran fa-bārik lī fīh.`,
    translation: `O Allah, the Ḍuḥā is Your Ḍuḥā, the splendour is Your splendour, the beauty is Your beauty, the strength is Your strength, the power is Your power, and the protection is Your protection. O Allah, if my sustenance is in the sky — send it down; if it is in the earth — bring it out; if it is far — bring it near; if it is near — make it easy; if it is little — increase it; and if it is abundant — bless it for me.`,
    note: `This commonly circulated wording may be used as a general supplication because its meaning is sound; it is not presented here as a fixed Prophetic formula for Ḍuḥā.`,
    virtue: `Make sincere personal duʿāʾ after prayer without attributing a fixed wording or special promise unless it is established by a reliable source.`,
    ref: 'General supplication · no fixed Prophetic wording',
    words: [
      {ar:'اللَّهُمَّ',en:'O Allah'},{ar:'إِنَّ',en:'indeed'},{ar:'الضُّحَىٰ',en:'the Ḍuḥā'},{ar:'ضُحَاؤُكَ',en:'is Your Ḍuḥā'},null,
      {ar:'وَالْبَهَاءَ',en:'the splendour'},{ar:'بَهَاؤُكَ',en:'is Your splendour'},{ar:'وَالْجَمَالَ',en:'the beauty'},{ar:'جَمَالُكَ',en:'is Your beauty'},null,
      {ar:'وَالْقُوَّةَ',en:'the strength'},{ar:'قُوَّتُكَ',en:'is Your strength'},{ar:'وَالْقُدْرَةَ',en:'the power'},{ar:'قُدْرَتُكَ',en:'is Your power'},null,
      {ar:'إِنْ',en:'if'},{ar:'كَانَ',en:'is'},{ar:'رِزْقِي',en:'my provision'},{ar:'فِى',en:'in'},{ar:'السَّمَاءِ',en:'the sky'},{ar:'فَأَنْزِلْهُ',en:'send it down'},null,
      {ar:'وَإِنْ',en:'and if'},{ar:'كَانَ',en:'is'},{ar:'فِى',en:'in'},{ar:'الْأَرْضِ',en:'the earth'},{ar:'فَأَخْرِجْهُ',en:'bring it out'},null,
      {ar:'وَإِنْ',en:'and if'},{ar:'كَانَ',en:'is'},{ar:'قَلِيلًا',en:'little'},{ar:'فَكَثِّرْهُ',en:'increase it'},{ar:'وَإِنْ',en:'and if'},{ar:'كَانَ',en:'is'},{ar:'كَثِيرًا',en:'abundant'},{ar:'فَبَارِكْ',en:'then bless'},{ar:'لِي',en:'for me'},{ar:'فِيهِ',en:'in it'},
    ],
  },
  'wudu': {
    eyebrow: 'Purification',
    title: 'Wuḍūʾ — Ritual Purification',
    arabic: `بِسْمِ اللَّهِ\n\nأَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ\n\nاللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ`,
    transliteration: `Bismillāh (at start)\n\nAshhadu an lā ilāha illallāhu waḥdahū lā sharīka lah. Wa ashhadu anna Muḥammadan 'abduhū wa rasūluh (after completing wuḍūʾ)\n\nAllāhummaj'alnī minat-tawwābīna waj'alnī minal-mutaṭahhirīn`,
    translation: `In the name of Allah. (begin)\n\nI bear witness that there is no god but Allah alone, with no partner. And I bear witness that Muḥammad is His servant and messenger. (after wuḍūʾ)\n\nO Allah, make me among those who repent and among those who purify themselves.`,
    note: `Say Bismillāh before beginning. After completing, recite the shahādah and the duʿāʾ. The eight gates of Paradise are opened for the one who perfects wuḍūʾ and says this.`,
    virtue: `"Whoever makes wuḍūʾ and does it well, then says the shahādah — the eight gates of Paradise are opened for him to enter from whichever he wishes." — Muslim 234`,
    ref: 'Muslim 234 · Tirmidhī 55',
    words: [
      {ar:'بِسْمِ',en:'In the name of'},{ar:'اللَّهِ',en:'Allah'},null,
      {ar:'أَشْهَدُ',en:'I bear witness'},{ar:'أَنْ',en:'that'},{ar:'لَا',en:'no'},{ar:'إِلَٰهَ',en:'god'},{ar:'إِلَّا',en:'but'},{ar:'اللَّهُ',en:'Allah'},null,
      {ar:'وَأَشْهَدُ',en:'and I bear witness'},{ar:'أَنَّ',en:'that'},{ar:'مُحَمَّدًا',en:'Muḥammad'},{ar:'عَبْدُهُ',en:'His servant'},{ar:'وَرَسُولُهُ',en:'and messenger'},null,
      {ar:'اللَّهُمَّ',en:'O Allah'},{ar:'اجْعَلْنِي',en:'make me'},{ar:'مِنَ',en:'among'},{ar:'التَّوَّابِينَ',en:'those who repent'},{ar:'وَاجْعَلْنِي',en:'and make me'},{ar:'مِنَ',en:'among'},{ar:'الْمُتَطَهِّرِينَ',en:'those who purify'},
    ],
  },
  'audhubillah': {
    eyebrow: 'Seeking Refuge',
    title: 'Taʿawwudh — Seeking Refuge in Allah',
    arabic: `أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ`,
    transliteration: `A'ūdhu billāhi minash-shayṭānir-rajīm.`,
    translation: `I seek refuge in Allah from the accursed Shayṭān.`,
    note: `Said before beginning any recitation of Quran, before prayer, and at the start of any act of worship. Allah commands it in the Quran: "So when you recite the Quran, seek refuge in Allah from Shayṭān the expelled." (16:98)`,
    virtue: `"Seek refuge in Allah from Shayṭān — for there is no other who can repel his whisperings except Allah." — Al-Naḥl 16:98`,
    ref: 'Al-Naḥl 16:98 · Bukhārī 3282',
    words: [
      {ar:'أَعُوذُ',en:'I seek refuge'},{ar:'بِاللَّهِ',en:'in Allah'},{ar:'مِنَ',en:'from'},{ar:'الشَّيْطَانِ',en:'Shayṭān'},{ar:'الرَّجِيمِ',en:'the accursed'},
    ],
  },
  'sleep-right-side': {
    eyebrow: 'Sunnah of Sleep',
    title: 'Sleeping on the Right Side — Adab al-Nawm',
    arabic: `اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا`,
    transliteration: `Allāhumma bismika amūtu wa aḥyā.`,
    translation: `O Allah, in Your name I die and I live.`,
    note: `Place your right hand under your right cheek and lie on your right side facing the qiblah if possible. Say this duʿāʾ as you close your eyes. When you wake, say: "AlḥamduLillāhil-ladhī aḥyānā ba'da mā amātanā wa ilayhin-nushūr."`,
    virtue: `"The Prophet ﷺ when he went to bed would put his right hand under his cheek and say: Allāhumma qinī 'adhābaka yawma tab'athu 'ibādak." — Abu Dāwūd 5045 · Bukhārī 6314`,
    ref: 'Bukhārī 6314 · Abu Dāwūd 5045',
    words: [
      {ar:'اللَّهُمَّ',en:'O Allah'},{ar:'بِاسْمِكَ',en:'in Your name'},{ar:'أَمُوتُ',en:'I die'},{ar:'وَأَحْيَا',en:'and I live'},
    ],
  },
  'dua-heart': {
    eyebrow: 'Tahajjud',
    title: 'Duʿāʾ from the Heart — The Night Conversation',
    arabic: `رَبَّنَا ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْءَاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ`,
    transliteration: `Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā 'adhāban-nār.`,
    translation: `Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.`,
    note: `The last third of the night is the greatest time for personal duʿāʾ. Pour your heart out to Allah — ask for your deen, your family, your sustenance, your health, forgiveness for your sins, and the wellbeing of the Muslim ummah. Allah is closer to you than your jugular vein.`,
    virtue: `"In the last third of the night, our Lord descends to the lowest heaven and says: Who will call upon Me that I may answer him? Who will ask of Me that I may give? Who will seek forgiveness that I may forgive?" — Bukhārī 1145`,
    ref: 'Al-Baqarah 2:201 · Bukhārī 1145',
    words: [
      {ar:'رَبَّنَا',en:'Our Lord'},{ar:'آتِنَا',en:'give us'},{ar:'فِى',en:'in'},{ar:'الدُّنْيَا',en:'this world'},{ar:'حَسَنَةً',en:'good'},null,
      {ar:'وَفِى',en:'and in'},{ar:'الْآخِرَةِ',en:'the Hereafter'},{ar:'حَسَنَةً',en:'good'},null,
      {ar:'وَقِنَا',en:'and protect us'},{ar:'عَذَابَ',en:'from the punishment of'},{ar:'النَّارِ',en:'the Fire'},
    ],
  },
};

/* Map checklist arabic keys to recitation IDs */
const RECITATION_MAP = {
  'آيَةُ الْكُرْسِيّ': 'ayat-al-kursi',
  'سُورَةُ الْإِخْلَاص': 'surah-ikhlas',
  'سُورَةُ الْإِخْلَاص — blow into cupped hands': 'surah-ikhlas',
  'سُورَةُ الْفَلَق': 'surah-falaq',
  'سُورَةُ النَّاس': 'surah-nas',
  'سَيِّدُ الِاسْتِغْفَار': 'sayyid-istighfar',
  'سُورَةُ الْفَاتِحَة': 'fatiha',
  'سُورَةُ الْبَقَرَة — آخِرُ آيَتَيْن': 'baqarah-last2',
  'اللَّهُمَّ أَنْتَ السَّلَامُ': 'allahuma-anta-salam',
  'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ…': 'tahlil-complete',
  'دُعَاءُ الضُّحَى': 'dua-duha',
  'الْوُضُوء': 'wudu',
  'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ': 'audhubillah',
  'النَّوْمُ عَلَى الشِّقِّ الْأَيْمَن': 'sleep-right-side',
  'دُعَاءٌ مِنَ الْقَلْبِ': 'dua-heart',
  'أَسْتَغْفِرُ اللَّهَ (×٣)': 'istighfar-3',
};

function openRModal(ar) {
  const key = RECITATION_MAP[ar];
  if(!key) return;
  const data = RECITATIONS[key];
  if(!data) return;

  document.getElementById('rmodalEyebrow').textContent = data.eyebrow;
  document.getElementById('rmodalTitle').textContent = data.title;

  const arLines = data.arabic.split('\n').map(s=>s.trim()).filter(Boolean);
  const trLines = data.transliteration.split('\n').map(s=>s.trim()).filter(Boolean);
  const enLines = data.translation.split('\n').map(s=>s.trim()).filter(Boolean);
  const max = Math.max(arLines.length, enLines.length);

  // FRONT: Arabic only — clean reading like mushaf
  let frontHTML = '';
  for(let i=0; i<arLines.length; i++){
    frontHTML += `<div class="rmodal-verse-row"><span class="rmodal-arabic">${arLines[i]}</span></div>`;
    if(i < arLines.length-1) frontHTML += '<div class="rmodal-verse-sep"></div>';
  }

  // BACK: transliteration + full translation line by line
  let backHTML = '';
  for(let i=0; i<max; i++){
    backHTML += `<div class="rmodal-verse-row">
      ${trLines[i] ? `<span class="rmodal-transliteration">${trLines[i]}</span>` : ''}
      ${enLines[i] ? `<span class="rmodal-translation">${enLines[i]}</span>` : ''}
    </div>`;
    if(i < max-1) backHTML += '<div class="rmodal-verse-sep"></div>';
  }

  document.getElementById('rmodalBody').innerHTML = `
    <div class="rmodal-flip-tab">
      <button type="button" class="rmodal-flip-tab-btn active" id="rflipBtnFront" onclick="rmodalFlip(false)">Arabic</button>
      <button type="button" class="rmodal-flip-tab-btn" id="rflipBtnBack" onclick="rmodalFlip(true)">Transliteration · Meaning</button>
    </div>
    <div class="rmodal-flip-wrap" id="rmodalFlipWrap" onclick="rmodalFlipToggle()">
      <div class="rmodal-flip-inner">
        <div class="rmodal-flip-front">${frontHTML}</div>
        <div class="rmodal-flip-back">${backHTML}</div>
      </div>
      <span class="rmodal-flip-hint">↺ tap card to flip</span>
    </div>
    <span class="rmodal-section-title">How to recite</span>
    <p class="rmodal-note">${data.note}</p>
    <div class="rmodal-virtue">${data.virtue}</div>
    <span class="rmodal-ref">${data.ref}</span>
    <button type="button" class="rmodal-done-btn" onclick="doneRModal(this)">✓ &nbsp; Done</button>
  `;

  document.getElementById('rmodalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('rmodalOverlay').dataset.pendingAr = ar;
}

function rmodalFlipToggle(){
  const wrap = document.getElementById('rmodalFlipWrap');
  if(!wrap) return;
  const flipped = wrap.classList.toggle('flipped');
  document.getElementById('rflipBtnFront').classList.toggle('active', !flipped);
  document.getElementById('rflipBtnBack').classList.toggle('active', flipped);
}

function rmodalFlip(toBack){
  const wrap = document.getElementById('rmodalFlipWrap');
  if(!wrap) return;
  wrap.classList.toggle('flipped', toBack);
  document.getElementById('rflipBtnFront').classList.toggle('active', !toBack);
  document.getElementById('rflipBtnBack').classList.toggle('active', toBack);
}

function closeRModal(e) {
  if(e && e.target !== document.getElementById('rmodalOverlay')) return;
  document.getElementById('rmodalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function doneRModal(btn) {
  /* Mark current wizard checklist item as done */
  const items = window._checkItems || [];
  const pos   = window._checkPos  || 0;
  if(items[pos] && !items[pos]._done){
    items[pos]._done = true;
    if(window.hnEarn) hnEarn(HN.checklistItem);
  }

  document.getElementById('rmodalOverlay').classList.remove('open');
  document.body.style.overflow = '';

  /* Re-render to show ✓ done state and update progress bar */
  renderCurrentCheckItem();
}
