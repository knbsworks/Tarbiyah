/* TARBIYAH — VIEWPORT SAFETY RUNTIME v31
   Keeps viewport-dependent UI inside the user's currently visible screen.
   Uses VisualViewport when available and falls back to window dimensions. */
(function () {
  'use strict';

  var root = document.documentElement;
  var vv = window.visualViewport;
  var raf = 0;
  var lastActive = null;

  function px(n) {
    return Math.max(0, Math.round(Number(n) || 0)) + 'px';
  }

  function viewportRect() {
    var v = window.visualViewport;
    if (v) {
      return {
        left: v.offsetLeft || 0,
        top: v.offsetTop || 0,
        width: v.width || window.innerWidth,
        height: v.height || window.innerHeight
      };
    }
    return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
  }

  function setStyle(el, prop, value) {
    if (el.style.getPropertyValue(prop) !== value) el.style.setProperty(prop, value);
  }

  function syncViewportVars() {
    var r = viewportRect();
    root.style.setProperty('--vv-width', px(r.width));
    root.style.setProperty('--vv-height', px(r.height));
    root.style.setProperty('--vv-left', px(r.left));
    root.style.setProperty('--vv-top', px(r.top));
  }

  function syncFloatingHeights() {
    /* Hasanāt widget is not measured as a floating layer. */
  }

  function syncStickyPlayerHeight() {
    var player = document.querySelector('.sticky-player');
    var active = document.body.classList.contains('sp-active') || (player && player.classList.contains('visible'));
    var h = 0;
    if (player && active) {
      var rect = player.getBoundingClientRect();
      h = Math.max(0, Math.min(rect.height, viewportRect().height));
    }
    root.style.setProperty('--sticky-player-height', px(h));
  }

  /* The media-player settings menu is the one free-floating popup whose exact
     top/left coordinates are calculated by legacy runtime code. Clamp those
     coordinates after it opens and whenever the visual viewport changes. */
  function clampFloatingPanel(panel) {
    if (!panel || !panel.classList.contains('open')) return;
    var cs = getComputedStyle(panel);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;

    var vr = viewportRect();
    var edge = 8;
    var rect = panel.getBoundingClientRect();
    var maxW = Math.max(0, vr.width - edge * 2);
    var maxH = Math.max(0, vr.height - edge * 2);

    if (rect.width > maxW) setStyle(panel, 'width', px(maxW));
    setStyle(panel, 'max-height', px(maxH));

    /* Re-read after a possible width/height constraint. */
    rect = panel.getBoundingClientRect();
    var minLeft = vr.left + edge;
    var maxLeft = vr.left + vr.width - rect.width - edge;
    var minTop = vr.top + edge;
    var maxTop = vr.top + vr.height - rect.height - edge;

    var left = Math.min(Math.max(rect.left, minLeft), Math.max(minLeft, maxLeft));
    var top = Math.min(Math.max(rect.top, minTop), Math.max(minTop, maxTop));

    setStyle(panel, 'left', px(left));
    setStyle(panel, 'top', px(top));
  }

  function keepOpenFloatingUiSafe() {
    clampFloatingPanel(document.getElementById('lrNpSettingsPanel'));
  }

  /* If the software keyboard changes the visible viewport while an input is
     focused, reveal that control without forcing ordinary page movement. */
  function revealFocusedControl() {
    var el = document.activeElement;
    if (!el || el === document.body || el === lastActive) return;
    if (!el.matches('input, textarea, select, [contenteditable="true"]')) return;
    lastActive = el;

    requestAnimationFrame(function () {
      var vr = viewportRect();
      var r = el.getBoundingClientRect();
      var topGuard = vr.top + Math.min(96, vr.height * 0.18);
      var bottomGuard = vr.top + vr.height - 16;
      if (r.top < topGuard || r.bottom > bottomGuard) {
        try { el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' }); }
        catch (_) { el.scrollIntoView(false); }
      }
    });
  }

  function refresh() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      syncViewportVars();
      syncStickyPlayerHeight();
      syncFloatingHeights();
      keepOpenFloatingUiSafe();
      revealFocusedControl();
    });
  }

  syncViewportVars();
  syncStickyPlayerHeight();
  syncFloatingHeights();

  window.addEventListener('resize', refresh, { passive: true });
  window.addEventListener('orientationchange', refresh, { passive: true });
  window.addEventListener('focusin', function () { lastActive = null; refresh(); }, true);
  window.addEventListener('focusout', function () { lastActive = null; }, true);

  if (vv) {
    vv.addEventListener('resize', refresh, { passive: true });
    vv.addEventListener('scroll', refresh, { passive: true });
  }

  if ('ResizeObserver' in window) {
    var player = document.querySelector('.sticky-player');
    var ro = new ResizeObserver(refresh);
    if (player) ro.observe(player);
  }

  /* Observe only the few state changes that affect measured geometry.
     Avoid a subtree-wide style observer: progress bars and animations update
     styles frequently and should not trigger layout work. */
  if ('MutationObserver' in window) {
    var mo = new MutationObserver(refresh);
    var body = document.body;
    var player = document.querySelector('.sticky-player');
    var floating = document.getElementById('lrNpSettingsPanel');

    if (body) mo.observe(body, { attributes: true, attributeFilter: ['class'] });
    if (player) mo.observe(player, { attributes: true, attributeFilter: ['class'] });
    if (floating) mo.observe(floating, { attributes: true, attributeFilter: ['class', 'style'] });
  }

  document.addEventListener('DOMContentLoaded', refresh, { once: true });
  window.addEventListener('load', refresh, { once: true });
})();
