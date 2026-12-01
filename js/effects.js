/* effects.js — Fondo animado, confeti, corazones, cursor, sonidos sintetizados.
   Todo se adapta a dispositivos de poca potencia y al modo de movimiento reducido. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store } = NOS;

  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false, addEventListener() {} };
  const lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 2);

  const fx = (NOS.fx = {
    lowPower,
    reduced() {
      const s = store.state.settings.reduceMotion;
      return s === null ? mq.matches : !!s;
    },
    applyMotion() {
      document.documentElement.classList.toggle('reduce-motion', fx.reduced());
      ambient.resize();
    }
  });

  /* ================= SONIDOS (WebAudio, sin archivos) ================= */
  let actx = null;
  function ctx() {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (actx.state === 'suspended') actx.resume();
    return actx;
  }
  let masterNode = null;
  function master(c) {
    if (!masterNode) {
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 20; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.2;
      const g = c.createGain(); g.gain.value = 1.6; comp.connect(g); g.connect(c.destination); masterNode = comp;
    }
    return masterNode;
  }
  function tone(freq, dur, type, vol, delay) {
    const c = ctx(); if (!c) return;
    const t0 = c.currentTime + (delay || 0);
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime((vol || 0.12) * (store.state.settings.volume + 0.2), t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master(c)); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  /* Ruido filtrado (roces, clics, telas) y barridos de tono (resortes) */
  let noiseBuf = null;
  function noise(dur, vol, delay, type, freq, q) {
    const c = ctx(); if (!c) return;
    if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const t0 = c.currentTime + (delay || 0), src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = noiseBuf; src.loop = true; f.type = type || 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = q || 1;
    const v = (vol || 0.1) * (store.state.settings.volume + 0.2);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + Math.min(0.02, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(master(c)); src.start(t0); src.stop(t0 + dur + 0.05);
  }
  function sweep(f0, f1, dur, type, vol, delay, lp) {
    const c = ctx(); if (!c) return;
    const t0 = c.currentTime + (delay || 0), o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
    o.type = type || 'sawtooth'; o.frequency.setValueAtTime(f0, t0); o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
    f.type = 'lowpass'; f.frequency.value = lp || 700;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime((vol || 0.1) * (store.state.settings.volume + 0.2), t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(f); f.connect(g); g.connect(master(c)); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  const SFX = {
    /* interruptor de la lámpara */
    switch: () => { noise(0.03, 0.76, 0, 'highpass', 2500, 1); tone(1500, 0.03, 'square', 0.29); tone(700, 0.06, 'square', 0.25, 0.05); noise(0.04, 0.50, 0.05, 'highpass', 1800, 1); },
    /* resorte de la cama: chirrido + golpe sordo */
    creak: () => { const f = 150 + Math.random() * 90; sweep(f, f * (1.2 + Math.random() * 0.4), 0.14 + Math.random() * 0.08, 'sawtooth', 0.32, 0, 650); sweep(f * 1.5, f * 1.1, 0.1, 'square', 0.11, 0.05, 900); },
    bed: () => { tone(70, 0.12, 'sine', 0.92); noise(0.09, 0.29, 0, 'lowpass', 300, 0.7); const f = 170 + Math.random() * 80; sweep(f, f * 1.35, 0.16, 'sawtooth', 0.25, 0.02, 600); },
    /* pasos suaves */
    step: () => { tone(95 + Math.random() * 20, 0.08, 'sine', 0.67); noise(0.05, 0.21, 0, 'lowpass', 500, 0.7); },
    /* arrastrar el sillón / agarrar la tela / frotar */
    drag: () => { noise(0.35, 0.38, 0, 'lowpass', 380, 0.8); },
    cloth: () => { noise(0.22, 0.42, 0, 'bandpass', 2200, 0.6); noise(0.18, 0.25, 0.07, 'highpass', 3000, 0.6); },
    rub: () => { noise(0.16, 0.29 + Math.random() * 0.03, 0, 'bandpass', 1800 + Math.random() * 900, 0.5); },
    tap: () => tone(660, 0.09, 'sine', 0.06),
    heart: () => { tone(110, 0.14, 'sine', 0.25); tone(90, 0.18, 'sine', 0.2, 0.12); },
    correct: () => { tone(523, 0.14, 'triangle', 0.14); tone(659, 0.14, 'triangle', 0.14, 0.1); tone(784, 0.26, 'triangle', 0.14, 0.2); },
    wrong: () => { tone(220, 0.2, 'sine', 0.14); tone(185, 0.3, 'sine', 0.14, 0.14); },
    open: () => { tone(392, 0.15, 'triangle', 0.12); tone(587, 0.2, 'triangle', 0.12, 0.1); tone(784, 0.35, 'sine', 0.12, 0.2); },
    chime: () => { [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.5, 'sine', 0.1, i * 0.11)); },
    success: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'triangle', 0.13, i * 0.09)); },
    pop: () => tone(880, 0.08, 'square', 0.05)
  };
  fx.sfx = (name) => { if (store.state.settings.sfx && SFX[name]) { try { SFX[name](); } catch (e) { /* noop */ } } };

  /* ================= FONDO AMBIENTE ================= */
  const ambient = {
    cv: null, c: null, w: 0, h: 0, dpr: 1, stars: [], hearts: [], raf: 0, last: 0, slow: 0, frames: 0, mood: 'default', running: false,
    init() {
      this.cv = document.getElementById('ambient');
      if (!this.cv) return;
      this.c = this.cv.getContext('2d');
      window.addEventListener('resize', () => this.resize());
      document.addEventListener('visibilitychange', () => (document.hidden ? this.stop() : this.start()));
      this.resize(); this.start();
    },
    density() {
      const base = (this.w * this.h) / 9000;
      const k = (lowPower ? 0.5 : 1) * (this.mood === 'finale' ? 1.6 : 1);
      return { stars: Math.min(Math.round(base * k), 260), hearts: Math.round((lowPower ? 5 : 9) * (this.mood === 'finale' ? 1.3 : 1)) };
    },
    resize() {
      if (!this.cv) return;
      this.dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.25 : 2);
      this.w = window.innerWidth; this.h = window.innerHeight;
      this.cv.width = this.w * this.dpr; this.cv.height = this.h * this.dpr;
      this.cv.style.width = this.w + 'px'; this.cv.style.height = this.h + 'px';
      this.c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.seed();
      if (fx.reduced()) { this.stop(); this.draw(0, true); } else if (!this.running) this.start();
    },
    seed() {
      const d = this.density();
      this.stars = Array.from({ length: d.stars }, () => ({ x: Math.random() * this.w, y: Math.random() * this.h, r: Math.random() * 1.3 + 0.25, a: Math.random() * 0.7 + 0.2, s: Math.random() * 1.2 + 0.4, p: Math.random() * 6.28 }));
      this.hearts = Array.from({ length: d.hearts }, () => this.newHeart(true));
    },
    newHeart(anywhere) {
      return { x: Math.random() * this.w, y: anywhere ? Math.random() * this.h : this.h + 30, s: Math.random() * 9 + 6, v: Math.random() * 0.22 + 0.08, a: Math.random() * 0.14 + 0.05, sw: Math.random() * 6.28, hue: Math.random() < 0.7 ? '242,169,197' : '185,165,232' };
    },
    setMood(m) { if (this.mood !== m) { this.mood = m; this.seed(); } },
    start() { if (this.running || fx.reduced() || !this.cv) return; this.running = true; this.last = performance.now(); this.raf = requestAnimationFrame((t) => this.tick(t)); },
    stop() { this.running = false; cancelAnimationFrame(this.raf); },
    tick(t) {
      if (!this.running) return;
      const dt = Math.min(t - this.last, 80); this.last = t;
      /* Si el dispositivo va lento, reducimos partículas automáticamente. */
      this.frames++; if (dt > 34) this.slow++;
      if (this.frames === 90) {
        if (this.slow > 35 && this.stars.length > 40) { this.stars.length = Math.floor(this.stars.length / 2); this.hearts.length = Math.floor(this.hearts.length / 2); }
        this.frames = 0; this.slow = 0;
      }
      this.draw(t, false, dt);
      this.raf = requestAnimationFrame((n) => this.tick(n));
    },
    draw(t, still, dt) {
      const c = this.c; c.clearRect(0, 0, this.w, this.h);
      const fin = this.mood === 'finale';
      for (const s of this.stars) {
        const tw = still ? 1 : 0.55 + 0.45 * Math.sin(t / 1000 * s.s + s.p);
        c.globalAlpha = s.a * tw * (fin ? 1.2 : 1);
        c.fillStyle = '#FFF8F5'; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 6.283); c.fill();
      }
      c.globalAlpha = 1;
      for (const h of this.hearts) {
        if (!still) { h.y -= h.v * (dt / 16) * (fin ? 0.6 : 1); h.sw += 0.01 * (dt / 16); h.x += Math.sin(h.sw) * 0.25; if (h.y < -30) Object.assign(h, this.newHeart(false)); }
        drawHeart(c, h.x, h.y, h.s, 'rgba(' + h.hue + ',' + h.a + ')');
      }
    }
  };
  function drawHeart(c, x, y, s, fill) {
    c.save(); c.translate(x, y); c.scale(s / 16, s / 16); c.fillStyle = fill;
    c.beginPath(); c.moveTo(0, 5); c.bezierCurveTo(-14, -5, -6, -14, 0, -6); c.bezierCurveTo(6, -14, 14, -5, 0, 5); c.fill(); c.restore();
  }
  fx.setMood = (m) => ambient.setMood(m);
  fx.ambient = ambient;

  /* ================= CORAZONES (DOM) ================= */
  let alive = 0;
  fx.burstHearts = function (x, y, n, spread) {
    if (fx.reduced()) n = Math.min(n, 2);
    n = lowPower ? Math.ceil(n / 2) : n;
    for (let i = 0; i < n && alive < 40; i++) {
      const h = document.createElement('span');
      h.className = 'fx-heart'; alive++;
      const ang = Math.random() * Math.PI * 2, dist = (spread || 70) * (0.4 + Math.random());
      h.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--dx:' + Math.cos(ang) * dist + 'px;--dy:' + (Math.sin(ang) * dist - 50) + 'px;--s:' + (10 + Math.random() * 16) + 'px;--r:' + (Math.random() * 60 - 30) + 'deg;--c:' + (Math.random() < 0.3 ? '#B9A5E8' : '#F2A9C5');
      h.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2 0 3.7 1.1 5.3 3 1.6-1.9 3.3-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
      document.body.appendChild(h);
      setTimeout(() => { h.remove(); alive--; }, 1300);
    }
  };
  fx.burstAt = (el, n, spread) => { const r = el.getBoundingClientRect(); fx.burstHearts(r.left + r.width / 2, r.top + r.height / 2, n || 10, spread); };

  /* ================= CONFETI ================= */
  fx.confetti = function (opts) {
    const o = Object.assign({ count: 110, hearts: true }, opts || {});
    if (fx.reduced()) { return; }
    const cv = document.createElement('canvas'); cv.className = 'confetti';
    const w = (cv.width = window.innerWidth), h = (cv.height = window.innerHeight);
    document.body.appendChild(cv);
    const c = cv.getContext('2d');
    const cols = ['#F2A9C5', '#F8DCE8', '#B9A5E8', '#FFF8F5', '#e0709a'];
    const n = lowPower ? Math.floor(o.count / 2) : o.count;
    const ox = o.x != null ? o.x : w / 2, oy = o.y != null ? o.y : h * 0.45;
    const ps = Array.from({ length: n }, () => {
      const a = Math.random() * Math.PI * 2, v = Math.random() * 9 + 3;
      return { x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3, s: Math.random() * 7 + 4, col: cols[(Math.random() * cols.length) | 0], heart: o.hearts && Math.random() < 0.35 };
    });
    const t0 = performance.now();
    (function frame(t) {
      const age = t - t0; c.clearRect(0, 0, w, h);
      ps.forEach((p) => {
        p.vy += 0.22; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        c.globalAlpha = ui.clamp(1 - (age - 1800) / 1200, 0, 1); c.fillStyle = p.col;
        if (p.heart) drawHeart(c, p.x, p.y, p.s * 1.6, p.col);
        else { c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); c.restore(); }
      });
      if (age < 3000) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  };

  /* ================= TOQUE = CORAZONES ================= */
  let lastTouch = 0;
  function initTouchHearts() {
    document.addEventListener('pointerdown', (e) => {
      if (e.target.closest('input,textarea,select,audio,video,[data-no-hearts]')) return;
      const now = performance.now(); if (now - lastTouch < 140) return; lastTouch = now;
      if (e.target.closest('.modal-panel') && !e.target.closest('button')) return;
      fx.burstHearts(e.clientX, e.clientY, 3, 46);
    }, { passive: true });
  }

  /* ================= CURSOR (solo escritorio) ================= */
  function initCursor() {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const dot = document.getElementById('cursorDot'), ring = document.getElementById('cursorRing');
    if (!dot || !ring) return;
    document.documentElement.classList.add('has-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, shown = false;
    window.addEventListener('pointermove', (e) => {
      x = e.clientX; y = e.clientY;
      if (!shown) { shown = true; rx = x; ry = y; dot.style.opacity = ring.style.opacity = 1; }
      dot.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      const hov = !!e.target.closest('a,button,[role=button],input,.mem-card,.letter-card,.gift-box,.polaroid-btn,label');
      ring.classList.toggle('hover', hov);
    }, { passive: true });
    document.addEventListener('pointerdown', () => ring.classList.add('down'));
    document.addEventListener('pointerup', () => ring.classList.remove('down'));
    document.addEventListener('mouseleave', () => { dot.style.opacity = ring.style.opacity = 0; shown = false; });
    (function loop() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  fx.init = function () {
    fx.applyMotion();
    ambient.init();
    initTouchHearts();
    initCursor();
    if (mq.addEventListener) mq.addEventListener('change', () => fx.applyMotion());
  };
})();
