/* Tarbiyah v37 · official modal runtime
   - stops modal click-through globally
   - adds Escape/focus polish
   - provides Tarbiyah-styled toasts and mini confirmations
*/
(function(){
  'use strict';

  var OVERLAY_SEL = [
    '#settingsOverlay','.wn-overlay','.install-overlay','.legal-overlay','.hnm-overlay',
    '.rmodal-overlay','.dial-modal-overlay','.scholar-modal-overlay','.combo-focus-overlay',
    '.combo-complete-overlay','.trb-explore-overlay','.quick-jump-overlay','#trbAtmosphere'
  ].join(',');
  var SURFACE_SEL = [
    '#settingsSheet','.wn-sheet','.install-box','.legal-box','.hnm-box','.rmodal',
    '.dial-modal-flipper','.dial-modal-card','.scholar-modal','.combo-focus-card',
    '.combo-complete-card','.trb-explore-dialog','.quick-jump-sheet','#trbAtmosphereDialog',
    '.trb-settings-confirm','.tar-mini-dialog'
  ].join(',');
  var CLOSE_SEL = [
    '.trb-settings-close','.wn-close','.install-close','.legal-close',
    '.rmodal-close','.dial-modal-close','.scholar-modal-close','.combo-focus-close',
    '.trb-explore-close','.quick-jump-close','.trb-atmos-close','.tar-mini-close'
  ].join(',');

  var closeFns = {
    settingsOverlay: function(){ if(window.closeSettings) window.closeSettings(); },
    wnOverlay: function(){ if(window.closeWn) window.closeWn(); },
    installOverlay: function(){ if(window.closeInstallModal) window.closeInstallModal(); },
    termsModal: function(){ if(window.closeLegalModal) window.closeLegalModal('termsModal'); },
    disclaimerModal: function(){ if(window.closeLegalModal) window.closeLegalModal('disclaimerModal'); },
    hnmOverlay: function(){ var o=document.getElementById('hnmOverlay'); if(o){o.classList.remove('open');o.setAttribute('aria-hidden','true');} },
    rmodalOverlay: function(){ if(window.closeRModal) window.closeRModal({target:document.getElementById('rmodalOverlay')}); },
    dialModalOverlay: function(){ if(window.closeDialModal) window.closeDialModal({type:'click',target:document.getElementById('dialModalOverlay')}); },
    mawdudiModalOverlay: function(){ if(window.closeMawdudiModal) window.closeMawdudiModal(); },
    ishaqModalOverlay: function(){ if(window.closeIshaqModal) window.closeIshaqModal(); },
    sahilModalOverlay: function(){ if(window.closeSahilModal) window.closeSahilModal(); },
    noamanModalOverlay: function(){ if(window.closeNoamanModal) window.closeNoamanModal(); },
    scholarModalOverlay: function(){ if(window.closeScholarModal) window.closeScholarModal(); },
    comboFocusOverlay: function(){ if(window.closeComboFocus) window.closeComboFocus(); },
    comboCompleteOverlay: function(){ if(window.closeComboComplete) window.closeComboComplete({target:document.getElementById('comboCompleteOverlay')}); },
    exploreOverlay: function(){ if(window.closeExplorePanel) window.closeExplorePanel(); },
    quickJumpOverlay: function(){ if(window.closeQuickJump) window.closeQuickJump(); },
    trbAtmosphere: function(){ if(window.closeWeather) window.closeWeather(); }
  };

  function isOpen(el){
    if(!el) return false;
    if(el.classList.contains('open')) return true;
    var s = el.style && el.style.display;
    return s && s !== 'none' && getComputedStyle(el).pointerEvents !== 'none' && getComputedStyle(el).visibility !== 'hidden';
  }
  function openLayers(){
    return Array.prototype.filter.call(document.querySelectorAll(OVERLAY_SEL), isOpen);
  }
  function updateBodyState(){
    var any = openLayers().length > 0 || !!document.querySelector('.tar-mini-overlay.open');
    document.body.classList.toggle('tar-modal-open', any);
  }
  function closeLayer(el){
    if(!el) return false;
    var fn = closeFns[el.id];
    if(typeof fn === 'function') { fn(); return true; }
    el.classList.remove('open');
    el.setAttribute('aria-hidden','true');
    return true;
  }
  function closeTopLayer(){
    var layers = openLayers();
    if(!layers.length) return false;
    var top = layers[layers.length-1];
    return closeLayer(top);
  }

  function stopEvent(e){ e.stopPropagation(); }
  function bindSurfaceAndClose(el){
    if(!el || el.__tarV37Bound) return;
    el.__tarV37Bound = true;
    el.addEventListener('click', stopEvent);
    el.addEventListener('pointerdown', stopEvent);
    el.addEventListener('touchstart', stopEvent, {passive:true});
  }
  function bindClose(btn){
    if(!btn || btn.__tarV37CloseBound) return;
    btn.__tarV37CloseBound = true;
    btn.addEventListener('click', function(e){ e.stopPropagation(); }, false);
    btn.addEventListener('pointerdown', function(e){ e.stopPropagation(); }, false);
    btn.addEventListener('touchstart', function(e){ e.stopPropagation(); }, {passive:true});
  }
  function enhanceLayer(el){
    if(!el) return;
    if(!el.hasAttribute('data-tarbiyah-layer')) el.setAttribute('data-tarbiyah-layer','v37');
    if(!el.hasAttribute('aria-hidden')) el.setAttribute('aria-hidden', isOpen(el) ? 'false' : 'true');
    var surface = el.querySelector(SURFACE_SEL);
    if(surface){
      bindSurfaceAndClose(surface);
      if(!surface.hasAttribute('tabindex')) surface.setAttribute('tabindex','-1');
    }
  }
  function enhanceAll(){
    document.querySelectorAll(OVERLAY_SEL).forEach(enhanceLayer);
    document.querySelectorAll(SURFACE_SEL).forEach(bindSurfaceAndClose);
    document.querySelectorAll(CLOSE_SEL).forEach(bindClose);
    updateBodyState();
  }

  // Keep aria-hidden and body state synced even for inline legacy open/close functions.
  var mo = new MutationObserver(function(records){
    var shouldEnhance = false;
    records.forEach(function(r){
      if(r.type === 'childList') shouldEnhance = true;
      if(r.type === 'attributes'){
        var el = r.target;
        if(el && el.matches && el.matches(OVERLAY_SEL)){
          var nextHidden = isOpen(el) ? 'false' : 'true';
          if(el.getAttribute('aria-hidden') !== nextHidden) el.setAttribute('aria-hidden', nextHidden);
          var surface = el.querySelector(SURFACE_SEL);
          if(isOpen(el) && surface){
            setTimeout(function(){ try{ surface.focus({preventScroll:true}); }catch(_){} }, 60);
          }
        }
      }
    });
    if(shouldEnhance) enhanceAll();
    updateBodyState();
  });

  function ensureToastStack(){
    var stack = document.querySelector('.tar-toast-stack');
    if(stack) return stack;
    stack = document.createElement('div');
    stack.className = 'tar-toast-stack';
    stack.setAttribute('aria-live','polite');
    stack.setAttribute('aria-atomic','true');
    document.body.appendChild(stack);
    return stack;
  }
  function toast(message, opts){
    opts = opts || {};
    var stack = ensureToastStack();
    var node = document.createElement('div');
    node.className = 'tar-toast';
    node.innerHTML = '<span class="tar-toast-icon">✦</span><span class="tar-toast-text"></span>';
    node.querySelector('.tar-toast-text').textContent = String(message || '');
    stack.appendChild(node);
    var life = Math.max(1800, opts.duration || 3200);
    setTimeout(function(){
      node.style.animation = 'tarToastOut .2s ease forwards';
      setTimeout(function(){ node.remove(); }, 240);
    }, life);
    return node;
  }

  function miniConfirm(message, options){
    options = options || {};
    return new Promise(function(resolve){
      var overlay = document.createElement('div');
      overlay.className = 'tar-mini-overlay';
      overlay.innerHTML = ''+
        '<div class="tar-mini-dialog" role="alertdialog" aria-modal="true" aria-labelledby="tarMiniTitle" tabindex="-1">'+
        '  <div class="tar-mini-top">'+
        '    <span class="tar-mini-mark">'+(options.icon || '☾')+'</span>'+
        '    <div class="tar-mini-title" id="tarMiniTitle"></div>'+
        '    <button class="tar-mini-close" type="button" aria-label="Close">✕</button>'+
        '  </div>'+
        '  <p class="tar-mini-message"></p>'+
        '  <div class="tar-mini-actions">'+
        '    <button class="tar-mini-btn cancel" type="button"></button>'+
        '    <button class="tar-mini-btn primary" type="button"></button>'+
        '  </div>'+
        '</div>';
      overlay.querySelector('.tar-mini-title').textContent = options.title || 'Confirm action';
      overlay.querySelector('.tar-mini-message').textContent = String(message || '');
      overlay.querySelector('.cancel').textContent = options.cancelText || 'Cancel';
      var ok = overlay.querySelector('.primary');
      ok.textContent = options.okText || 'Continue';
      if(options.danger) ok.classList.add('danger');
      function done(value){
        overlay.classList.remove('open');
        setTimeout(function(){ overlay.remove(); updateBodyState(); resolve(value); }, 180);
      }
      overlay.addEventListener('click', function(e){ if(e.target === overlay) done(false); });
      overlay.querySelector('.tar-mini-dialog').addEventListener('click', function(e){ e.stopPropagation(); });
      overlay.querySelector('.tar-mini-close').addEventListener('click', function(e){ e.stopPropagation(); done(false); });
      overlay.querySelector('.cancel').addEventListener('click', function(e){ e.stopPropagation(); done(false); });
      ok.addEventListener('click', function(e){ e.stopPropagation(); done(true); });
      function esc(e){ if(e.key === 'Escape'){ e.preventDefault(); document.removeEventListener('keydown', esc, true); done(false); } }
      document.addEventListener('keydown', esc, true);
      document.body.appendChild(overlay);
      requestAnimationFrame(function(){ overlay.classList.add('open'); updateBodyState(); try{ overlay.querySelector('.tar-mini-dialog').focus({preventScroll:true}); }catch(_){} });
    });
  }

  function init(){
    enhanceAll();
    mo.observe(document.documentElement, {subtree:true, childList:true, attributes:true, attributeFilter:['class','style']});
    document.addEventListener('keydown', function(e){
      if(e.key !== 'Escape' || e.defaultPrevented) return;
      var mini = document.querySelector('.tar-mini-overlay.open');
      if(mini) return;
      if(closeTopLayer()) e.preventDefault();
    });
    window.tarModalToast = toast;
    window.tarModalConfirm = miniConfirm;
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
