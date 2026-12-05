
/* ── SOURCE SCRIPT: inline-script-13 ── */
function showComboComplete(){
  document.getElementById('comboCompleteOverlay').classList.add('open');
}
function closeComboFocus(){
  if(window._sfStop) window._sfStop();
  document.getElementById('comboFocusOverlay').classList.remove('open');
  document.body.style.overflow = '';
  activeCombo = null;
  document.querySelectorAll('.combo-btn').forEach(b => b.classList.remove('active'));
}

function closeComboComplete(e){
  if(e && e.target !== document.getElementById('comboCompleteOverlay')) return;
  if(window._sfStop) window._sfStop();
  document.getElementById('comboCompleteOverlay').classList.remove('open');
  /* Close focus overlay */
  document.getElementById('comboFocusOverlay').classList.remove('open');
  document.body.style.overflow = '';
  /* Mark active combo button as completed */
  document.querySelectorAll('.combo-btn.active').forEach(btn => {
    btn.classList.remove('active');
    btn.classList.add('combo-btn-done');
  });
  activeCombo = null;
}

;

/* ── SOURCE SCRIPT: inline-script-14 ── */
(function(){
  let _sfRaf, _sfCtx, _sfCanvas, _sfCtxOver, _sfCanvasOver;
  let _sfStars=[], _sfStar=null, _sfNextAt=0;

  function sfInit(){
    _sfCanvas    = document.getElementById('comboFocusStars');
    _sfCanvasOver= document.getElementById('comboFocusStarsOver');
    if(!_sfCanvas || !_sfCanvasOver) return;
    _sfCtx     = _sfCanvas.getContext('2d');
    _sfCtxOver = _sfCanvasOver.getContext('2d');
    sfResize();
    _sfStars = Array.from({length:55}, ()=>({
      x: Math.random(), y: Math.random(),
      r: Math.random()*.7+.15,
      o: Math.random()*.35+.07,
      tw: Math.random()*4+3,
      t:  Math.random()*6.28
    }));
    _sfNextAt = Date.now() + 1000;
    sfLoop();
  }

  function sfResize(){
    const dpr = devicePixelRatio || 1;
    [_sfCanvas, _sfCanvasOver].forEach(c=>{
      if(!c) return;
      c.width  = c.offsetWidth  * dpr;
      c.height = c.offsetHeight * dpr;
      c.getContext('2d').setTransform(dpr,0,0,dpr,0,0);
    });
  }

  function sfSpawn(){
    const w = _sfCanvas.offsetWidth;
    const h = _sfCanvas.offsetHeight;
    const crossing = Math.random() < .4;
    const angle = Math.PI/5 + (Math.random()-.5)*(Math.PI/10);
    const len   = w * (.5 + Math.random()*.5);
    const sx = crossing ? Math.random()*w*.45 : Math.random()*w*.9;
    const sy = crossing ? -h*.05 + Math.random()*h*.2 : Math.random()*h*.35;
    const duration = 2800 + Math.random()*1800;
    _sfStar = {
      sx, sy,
      dx: Math.cos(angle)*len,
      dy: Math.sin(angle)*len,
      prog: 0,
      speed: 1/(duration/(1000/60)),
      tailLen: .28+Math.random()*.12,
      bright: .75+Math.random()*.25,
      crossing
    };
  }

  function drawStar(ctx, s, eased, alpha){
    const hx = s.sx + s.dx * eased;
    const hy = s.sy + s.dy * eased;
    const tailProg = Math.max(0, eased - s.tailLen);
    const tx = s.sx + s.dx * tailProg;
    const ty = s.sy + s.dy * tailProg;

    const grad = ctx.createLinearGradient(tx,ty,hx,hy);
    grad.addColorStop(0,   `rgba(201,168,76,0)`);
    grad.addColorStop(.4,  `rgba(230,210,160,${alpha*.25*s.bright})`);
    grad.addColorStop(.78, `rgba(245,230,200,${alpha*.7*s.bright})`);
    grad.addColorStop(1,   `rgba(255,248,220,${alpha*s.bright})`);

    ctx.beginPath();
    ctx.moveTo(tx,ty);
    ctx.lineTo(hx,hy);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.stroke();

    const glow = ctx.createRadialGradient(hx,hy,0,hx,hy,5);
    glow.addColorStop(0, `rgba(255,252,235,${alpha*s.bright})`);
    glow.addColorStop(.4,`rgba(245,220,150,${alpha*s.bright*.4})`);
    glow.addColorStop(1, `rgba(201,168,76,0)`);
    ctx.beginPath();
    ctx.arc(hx,hy,5,0,Math.PI*2);
    ctx.fillStyle = glow;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(hx,hy,1.1,0,Math.PI*2);
    ctx.fillStyle = `rgba(255,255,255,${alpha*s.bright})`;
    ctx.fill();
  }

  function sfLoop(){
    if(!_sfCanvas||!_sfCtx) return;
    const w = _sfCanvas.offsetWidth, h = _sfCanvas.offsetHeight;
    const wo= _sfCanvasOver.offsetWidth, ho = _sfCanvasOver.offsetHeight;
    const now = Date.now();

    _sfCtx.clearRect(0,0,w,h);
    _sfCtxOver.clearRect(0,0,wo,ho);

    /* Twinkling background stars */
    const t = now/1000;
    _sfStars.forEach(s=>{
      const o = s.o*(.65+.35*Math.sin(t/s.tw+s.t));
      _sfCtx.beginPath();
      _sfCtx.arc(s.x*w,s.y*h,s.r,0,Math.PI*2);
      _sfCtx.fillStyle=`rgba(245,230,192,${o})`;
      _sfCtx.fill();
    });

    if(_sfStar){
      const s = _sfStar;
      s.prog += s.speed;
      if(s.prog>=1){
        _sfStar=null;
        _sfNextAt = now + 3500 + Math.random()*3500;
      } else {
        const eased = s.prog<.5 ? 2*s.prog*s.prog : 1-Math.pow(-2*s.prog+2,2)/2;
        const alpha = s.prog<.08 ? s.prog/.08 : s.prog>.82 ? (1-s.prog)/.18 : 1;
        /* crossing stars draw on top canvas, others behind */
        drawStar(s.crossing ? _sfCtxOver : _sfCtx, s, eased, alpha);
      }
    } else if(now>=_sfNextAt){
      sfSpawn();
    }

    _sfRaf = requestAnimationFrame(sfLoop);
  }

  function sfStart(){
    if(_sfRaf) return;
    sfInit();
    _sfNextAt = Date.now() + 1000;
  }

  function sfStop(){
    cancelAnimationFrame(_sfRaf);
    _sfRaf=null; _sfStar=null;
    if(_sfCtx&&_sfCanvas) _sfCtx.clearRect(0,0,_sfCanvas.offsetWidth,_sfCanvas.offsetHeight);
    if(_sfCtxOver&&_sfCanvasOver) _sfCtxOver.clearRect(0,0,_sfCanvasOver.offsetWidth,_sfCanvasOver.offsetHeight);
  }

  window._sfStart = sfStart;
  window._sfStop  = sfStop;
})();
