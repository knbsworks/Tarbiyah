/* TARBIYAH official — curated mobile navigation */
(function () {
  'use strict';

  const nav = document.getElementById('mobileBottomNav');
  if (!nav) return;

  const sectionItems = Array.from(nav.querySelectorAll('[data-mobile-section]'));
  const exploreItem = nav.querySelector('[data-mobile-action="explore"]');
  let activeLockUntil = 0;

  const orderedSections = [
    ['yawm', 'yawm'],
    ['daily-prayers', 'yawm'],
    ['listen', 'listen'],
    ['dhikr', 'dhikr'],
    ['dua', 'dua'],
    ['counter', 'explore'],
    ['hasanat', 'explore'],
    ['fasting', 'explore'],
    ['hijri', 'explore'],
    ['learn', 'explore'],
    ['scholars', 'explore'],
    ['contact', 'explore']
  ];

  function isPhone() {
    return window.matchMedia('(max-width: 767px), (max-width: 1000px) and (orientation: landscape) and (max-height: 520px)').matches;
  }

  function setActive(key) {
    sectionItems.forEach(item => {
      const active = item.dataset.mobileSection === key;
      item.classList.toggle('active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    if (exploreItem) {
      const active = key === 'explore';
      exploreItem.classList.toggle('active', active);
      if (active) exploreItem.setAttribute('aria-current', 'page');
      else exploreItem.removeAttribute('aria-current');
    }
  }

  function updateFromScroll() {
    if (!isPhone()) return;
    if (Date.now() < activeLockUntil) return;
    const marker = Math.min(window.innerHeight * .34, 210);
    let active = 'yawm';
    for (const [id, key] of orderedSections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= marker) active = key;
    }
    setActive(active);
  }

  sectionItems.forEach(item => {
    item.addEventListener('click', function (event) {
      const id = this.dataset.mobileSection;
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      activeLockUntil = Date.now() + 900;
      setActive(id);
      if (typeof window.tarbiyahScrollToSection === 'function') {
        window.tarbiyahScrollToSection(id, { updateHash: true });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(updateFromScroll, 930);
    });
  });

  if (exploreItem) {
    exploreItem.addEventListener('click', function () {
      if (typeof window.openExplorePanel === 'function') window.openExplorePanel();
      activeLockUntil = 0;
      setActive('explore');
      this.setAttribute('aria-expanded', 'true');
    });
  }

  const exploreOverlay = document.getElementById('exploreOverlay');
  if (exploreOverlay && exploreItem) {
    new MutationObserver(function () {
      const open = exploreOverlay.classList.contains('open');
      exploreItem.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open) updateFromScroll();
    }).observe(exploreOverlay, { attributes: true, attributeFilter: ['class'] });
  }

  /* Hide the fixed bar while typing so it never competes with the software keyboard. */
  document.addEventListener('focusin', function (event) {
    if (!isPhone()) return;
    if (event.target && event.target.matches && event.target.matches('input, textarea, select, [contenteditable="true"]')) {
      document.body.classList.add('mobile-nav-input-focus');
    }
  });
  document.addEventListener('focusout', function (event) {
    if (!isPhone()) return;
    if (event.target && event.target.matches && event.target.matches('input, textarea, select, [contenteditable="true"]')) {
      setTimeout(function () {
        const a = document.activeElement;
        if (!a || !a.matches || !a.matches('input, textarea, select, [contenteditable="true"]')) {
          document.body.classList.remove('mobile-nav-input-focus');
        }
      }, 80);
    }
  });

  /* Manual scrolling should immediately take ownership back from a tapped smooth jump. */
  window.addEventListener('wheel', function () { activeLockUntil = 0; }, { passive: true });
  window.addEventListener('touchstart', function () { activeLockUntil = 0; }, { passive: true });

  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () { updateFromScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateFromScroll, { passive: true });
  window.addEventListener('orientationchange', updateFromScroll, { passive: true });

  updateFromScroll();
})();
