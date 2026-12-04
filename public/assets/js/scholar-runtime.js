
/* ── Scholar modal ── */

/* ══ SCHOLARS SWIPE SYSTEM ══ */
const SCHOLAR_ORDER = ['israr','mawdudi','ishaq','sahil','noaman'];
const SCHOLAR_OVERLAY_MAP = {
  israr:   'scholarModalOverlay',
  mawdudi: 'mawdudiModalOverlay',
  ishaq:   'ishaqModalOverlay',
  sahil:   'sahilModalOverlay',
  noaman:  'noamanModalOverlay'
};
let _currentScholar = null;

function openScholarModal(id) {
  _closeAllScholars(false);
  _currentScholar = id;
  const overlayId = SCHOLAR_OVERLAY_MAP[id];
  if (!overlayId) return;
  const overlay = document.getElementById(overlayId);
  if (!overlay) return;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  _updateSwipeNav(id);
}

function _closeAllScholars(restoreScroll=true) {
  Object.values(SCHOLAR_OVERLAY_MAP).forEach(id => document.getElementById(id)?.classList.remove('open'));
  if (restoreScroll) { document.body.style.overflow = ''; _currentScholar = null; }
}

function closeScholarModal()  { _closeAllScholars(); }
function closeMawdudiModal()  { _closeAllScholars(); }
function closeIshaqModal()    { _closeAllScholars(); }
function closeSahilModal()    { _closeAllScholars(); }
function closeNoamanModal()   { _closeAllScholars(); }

function _scholarNav(dir) {
  const idx = SCHOLAR_ORDER.indexOf(_currentScholar);
  if (idx === -1) return;
  const next = SCHOLAR_ORDER[(idx + dir + SCHOLAR_ORDER.length) % SCHOLAR_ORDER.length];
  openScholarModal(next);
}

function _updateSwipeNav(id) {
  const overlay = document.getElementById(SCHOLAR_OVERLAY_MAP[id]);
  if (!overlay) return;
  const idx = SCHOLAR_ORDER.indexOf(id);
  const prevName = _scholarDisplayName(SCHOLAR_ORDER[(idx - 1 + SCHOLAR_ORDER.length) % SCHOLAR_ORDER.length]);
  const nextName = _scholarDisplayName(SCHOLAR_ORDER[(idx + 1) % SCHOLAR_ORDER.length]);
  const prevBtn = overlay.querySelector('.sm-prev-btn');
  const nextBtn = overlay.querySelector('.sm-next-btn');
  const counter = overlay.querySelector('.sm-scholar-counter');
  if (prevBtn) { prevBtn.querySelector('.sm-arrow').textContent = '←'; prevBtn.setAttribute('title', prevName); }
  if (nextBtn) { nextBtn.querySelector('.sm-arrow').textContent = '→'; nextBtn.setAttribute('title', nextName); }
  if (counter) counter.textContent = (idx + 1) + ' / ' + SCHOLAR_ORDER.length;
  // Scroll modal to top on switch
  const modal = overlay.querySelector('.scholar-modal');
  if (modal) modal.scrollTop = 0;
}

function _scholarDisplayName(id) {
  const names = { israr:'Dr. Israr Ahmed', mawdudi:'Sayyid Mawdudi', ishaq:'Maulana Ishaq Madni', sahil:'Sahil Adeem', noaman:'Nouman Ali Khan' };
  return names[id] || id;
}

// Touch swipe support
(function() {
  let _tsx = 0, _tsy = 0;
  document.addEventListener('touchstart', function(e) {
    _tsx = e.touches[0].clientX; _tsy = e.touches[0].clientY;
  }, {passive:true});
  document.addEventListener('touchend', function(e) {
    if (!_currentScholar) return;
    const dx = e.changedTouches[0].clientX - _tsx;
    const dy = e.changedTouches[0].clientY - _tsy;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 55) {
      _scholarNav(dx < 0 ? 1 : -1);
    }
  }, {passive:true});
})();

// Keyboard arrow nav
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') _closeAllScholars();
  if (_currentScholar) {
    if (e.key === 'ArrowRight') _scholarNav(1);
    if (e.key === 'ArrowLeft')  _scholarNav(-1);
  }
});
