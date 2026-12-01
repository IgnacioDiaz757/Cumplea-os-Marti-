/* night.js — Mini juego cómico "Una noche cualquiera".
   La parejita se acuesta, se apaga la luz, la cama se mueve, se prende la luz
   y hay que ir detrás del sillón a buscar una remera para limpiarse el sudor. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui } = NOS;

  let root, svg, msg, bar, stage = 'intro', rub = 0, shakeT = null, hearts = null, open = false, timers = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; clearInterval(shakeT); clearInterval(hearts); shakeT = hearts = null; };
  const $ = (s) => root.querySelector(s);

  const SCENE = '' +
    '<svg id="ntSvg" viewBox="0 0 400 560" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Habitación">' +
    '<defs>' +
      '<linearGradient id="ntWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a55"/><stop offset="1" stop-color="#2a1d40"/></linearGradient>' +
      '<radialGradient id="ntGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<g id="ntRoom">' +
      '<rect width="400" height="560" fill="url(#ntWall)"/>' +
      '<rect y="400" width="400" height="160" fill="#4a2f27"/><rect y="396" width="400" height="6" fill="#6a4034"/>' +
      '<g transform="translate(228 0)"><rect x="36" y="56" width="96" height="116" rx="6" fill="#16224a" stroke="#8a6a4a" stroke-width="6"/>' +
      '<circle cx="96" cy="96" r="16" fill="#fff4c9"/><circle cx="104" cy="92" r="14" fill="#16224a"/>' +
      '<path d="M84 140l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff"/>' +
      '<line x1="84" y1="56" x2="84" y2="172" stroke="#8a6a4a" stroke-width="4"/><line x1="36" y1="114" x2="132" y2="114" stroke="#8a6a4a" stroke-width="4"/></g>' +
      /* luz colgante del techo */
      '<ellipse id="ntGlow1" pointer-events="none" cx="200" cy="130" rx="230" ry="220" fill="url(#ntGlow)"/>' +
      '<line x1="200" y1="0" x2="200" y2="74" stroke="#222" stroke-width="3"/>' +
      '<rect x="193" y="72" width="14" height="12" rx="2" fill="#333"/>' +
      '<circle id="ntBulb" cx="200" cy="98" r="15" fill="#fff2b8" stroke="#f0d26a" stroke-width="2"/>' +
      /* puerta de madera (izquierda, detrás de la cama) */
      '<rect x="44" y="194" width="78" height="208" rx="3" fill="#5a3418"/>' +
      '<rect x="50" y="200" width="66" height="202" fill="#8f5c30"/>' +
      '<rect x="58" y="210" width="50" height="76" rx="2" fill="#a06b3b" stroke="#6e4222" stroke-width="2"/>' +
      '<rect x="58" y="296" width="50" height="88" rx="2" fill="#a06b3b" stroke="#6e4222" stroke-width="2"/>' +
      '<circle cx="106" cy="290" r="4.5" fill="#e8c05a" stroke="#b98f2a" stroke-width="1.5"/>' +
      /* interruptor de luz (tecla), a la derecha de la puerta */
      '<g id="ntLamp" class="nt-hit" tabindex="0" role="button" aria-label="Interruptor de luz"><rect x="146" y="296" width="18" height="34" rx="4" fill="#f0ece0" stroke="#bdb8a8" stroke-width="1.5"/><rect id="ntKey" x="150" y="300" width="10" height="13" rx="2" fill="#fff" stroke="#c9c4b4"/><rect x="138" y="286" width="38" height="52" fill="transparent"/></g>' +
    '</g>' +
    /* él (el que se limpia) */
    '<g id="ntGuy" class="nt-guy" tabindex="-1">' +
      '<rect x="-26" y="-10" width="52" height="110" fill="transparent"/>' +
      '<ellipse cx="0" cy="104" rx="26" ry="6" fill="rgba(0,0,0,.3)"/>' +
      '<path d="M-19 -2c-3 26-2 46 3 56l5-2 3 0 3 0 5 2c5-10 6-30 3-56z" fill="#1f1410"/>' +
      '<rect x="-12" y="56" width="10" height="46" rx="4" fill="#e5ac86"/><rect x="2" y="56" width="10" height="46" rx="4" fill="#e5ac86"/>' +
      '<rect x="-15" y="56" width="14" height="26" rx="4" fill="#8fb0dc"/><rect x="1" y="56" width="14" height="26" rx="4" fill="#8fb0dc"/>' +
      '<rect x="-15" y="56" width="30" height="6" rx="3" fill="#6d93c6"/>' +
      '<rect x="-16" y="20" width="32" height="40" rx="10" fill="#fdfbf7" stroke="#e6e0d6" stroke-width="1"/>' +
      '<rect x="-22" y="24" width="8" height="34" rx="4" fill="#e5ac86"/><rect x="14" y="24" width="8" height="34" rx="4" fill="#e5ac86"/>' +
      '<rect x="13" y="50" width="10" height="5" rx="2.5" fill="#7a4a3a"/>' +
      '<circle cx="0" cy="2" r="16" fill="#e5ac86"/><path d="M-17 4c-3-18 7-24 17-24s20 6 17 24c-2-10-8-14-17-14s-15 4-17 14z" fill="#1f1410"/>' +
      '<circle cx="-16" cy="7" r="1.8" fill="#e8c05a"/><circle cx="16" cy="7" r="1.8" fill="#e8c05a"/>' +
      '<circle cx="-6" cy="3" r="2" fill="#1f1410"/><circle cx="6" cy="3" r="2" fill="#1f1410"/><path d="M-5 10q5 3 10 0" fill="none" stroke="#b8526f" stroke-width="2"/>' +
      '<g id="ntSweat"><path class="nt-drop" d="M-24 -4q-3 6 0 8t3-8z" fill="#fff" stroke="#e6e6ef" stroke-width=".8"/><path class="nt-drop" d="M22 -8q-3 6 0 8t3-8z" fill="#fff" stroke="#e6e6ef" stroke-width=".8"/><path class="nt-drop" d="M-8 34q-3 6 0 8t3-8z" fill="#fff" stroke="#e6e6ef" stroke-width=".8"/><path class="nt-drop" d="M10 44q-3 6 0 8t3-8z" fill="#fff" stroke="#e6e6ef" stroke-width=".8"/><path class="nt-drop" d="M-12 -14q-3 6 0 8t3-8z" fill="#fff" stroke="#e6e6ef" stroke-width=".8"/></g>' +
    '</g>' +
    /* sombras en el piso */
    '<ellipse cx="232" cy="440" rx="132" ry="9" fill="rgba(0,0,0,.4)"/><ellipse cx="56" cy="436" rx="54" ry="7" fill="rgba(0,0,0,.4)"/>' +
    /* cama */
    '<g transform="translate(112 104) scale(.78)"><g id="ntBed">' +
      '<rect x="16" y="262" width="18" height="160" rx="6" fill="#6a3d20"/>' +
      '<rect x="34" y="388" width="270" height="22" fill="#7a4a2a"/><rect x="40" y="410" width="10" height="14" fill="#5a3418"/><rect x="290" y="410" width="10" height="14" fill="#5a3418"/>' +
      '<rect x="34" y="352" width="270" height="40" rx="8" fill="#efe6f4"/>' +
      '<ellipse cx="70" cy="344" rx="34" ry="12" fill="#fff"/><ellipse cx="124" cy="344" rx="30" ry="11" fill="#f6eefb"/>' +
      '<circle cx="70" cy="328" r="18" fill="#e8b38f"/><path d="M52 326c0-14 12-22 24-18 8 3 12 10 12 18-8-6-22-8-36 0z" fill="#2a1a14"/>' +
      '<circle cx="124" cy="330" r="18" fill="#f0c4a0"/><path d="M104 328c-2-18 14-26 28-20 8 4 10 12 10 20-8 12-22 2-38 0z" fill="#3a2418"/>' +
      '<path d="M52 350Q80 318 150 326T304 352L304 392L52 392Z" fill="#d9648f"/>' +
      '<path d="M52 350Q80 318 150 326T304 352" fill="none" stroke="#f08db0" stroke-width="4"/>' +
      '<path d="M120 372q30-10 60 0t60 0" fill="none" stroke="#c4527c" stroke-width="3" opacity=".6"/>' +
    '</g></g>' +
    /* remera detrás del sillón */
    '<g id="ntShirt" class="nt-shirt" tabindex="-1" role="button" aria-label="Remera">' +
      '<path d="M0 12l16-12 10 6c4 4 12 4 16 0l10-6 16 12-12 18-10-6v40h-34v-40l-10 6z" fill="#fff"/>' +
      '<path d="M26 6c4 4 12 4 16 0" fill="none" stroke="#ccc" stroke-width="2"/>' +
      '<path d="M0 12l16-12 10 6c4 4 12 4 16 0l10-6 16 12-12 18-10-6v40h-34v-40l-10 6z" fill="none" stroke="#bbb" stroke-width="2"/>' +
    '</g>' +
    /* sillón */
    '<g id="ntCouch" class="nt-hit" tabindex="0" role="button" aria-label="Sillón">' +
      '<rect x="8" y="360" width="96" height="62" rx="12" fill="#b8312a"/>' +
      '<rect x="14" y="316" width="84" height="62" rx="16" fill="#cc3d34"/>' +
      '<rect x="2" y="350" width="24" height="74" rx="12" fill="#98261f"/><rect x="86" y="350" width="24" height="74" rx="12" fill="#98261f"/>' +
      '<rect x="26" y="372" width="60" height="32" rx="9" fill="#df5348"/>' +
      '<rect x="12" y="422" width="10" height="11" fill="#3a2418"/><rect x="90" y="422" width="10" height="11" fill="#3a2418"/>' +
    '</g>' +
    '<rect id="ntDark" width="400" height="560" fill="#05030c" opacity="0" pointer-events="none"/>' +
    '<circle id="ntHint" cx="155" cy="313" r="24" fill="none" stroke="#ffe27a" stroke-width="3" pointer-events="none" style="display:none"/>' +
    '</svg>';

  function say(t, strong) { msg.innerHTML = t; msg.classList.toggle('big', !!strong); msg.classList.remove('pop'); void msg.offsetWidth; msg.classList.add('pop'); }
  const show = (id, v) => { const el = $(id); if (el) el.style.display = v ? '' : 'none'; };

  function setGuy(x, y, scale) { const g = $('#ntGuy'); g.style.setProperty('--gx', x + 'px'); g.style.setProperty('--gy', y + 'px'); g.style.setProperty('--gs', scale || 1); }

  function reset() {
    clearTimers();
    rub = 0; stage = 'bed';
    root.classList.remove('dark');
    svg.classList.remove('shaking', 'cleaned', 'carry');
    $('#ntBed').style.display = ''; $('#ntLamp').classList.add('pulse'); $('#ntHint').style.display = 'none'; setBulb(true);
    $('#ntCouch').style.transform = ''; $('#ntCouch').classList.remove('pulse');
    const sh = $('#ntShirt'); sh.classList.remove('up', 'grabbed', 'pulse', 'wiping'); stopShirt(); sh.setAttribute('tabindex', '-1');
    $('#ntGuy').classList.remove('on'); setGuy(120, 400, 1);
    $('#ntSweat').style.opacity = 1;
    bar.hidden = true; bar.firstElementChild.style.width = '0%';
    $('#ntGuy').style.display = 'none';
    say('Se acuestan, se tapan… Tocá el <b>interruptor</b> de la luz, al lado de la puerta.');
  }

  /* Luz y tecla */
  function setBulb(on) {
    $('#ntBulb').setAttribute('fill', on ? '#fff2b8' : '#6b6252');
    $('#ntBulb').setAttribute('stroke', on ? '#f0d26a' : '#4a4438');
    $('#ntKey').setAttribute('y', on ? 300 : 318);
    $('#ntGlow1').style.opacity = on ? 1 : 0;
  }
  /* Ella se levanta de la cama y camina hasta el interruptor */
  function walkToSwitch(done) {
    const g = $('#ntGuy');
    g.style.transition = 'none'; setGuy(176, 338, 0.95); g.style.display = ''; void g.getBoundingClientRect();
    later(() => { g.style.transition = ''; setGuy(194, 290, 1); [100, 300, 500, 700].forEach((ms) => later(() => NOS.fx.sfx('step'), ms)); }, 80);
    later(done, 1250);
  }

  /* Paso 2: se levanta, apaga la luz, la cama se mueve */
  function lightsOut() {
    if (stage !== 'bed') return;
    stage = 'walk1';
    $('#ntLamp').classList.remove('pulse');
    say('Se levanta a apagar la luz…');
    walkToSwitch(() => {
      NOS.fx.sfx('switch'); setBulb(false);
      root.classList.add('dark');
      $('#ntGuy').style.display = 'none';
      stage = 'dark';
      say('…', true);
      later(shakeBed, 1400);
      later(() => {
        clearInterval(shakeT); clearInterval(hearts); shakeT = hearts = null;
        svg.classList.remove('shaking'); stage = 'waitOn';
        $('#ntLamp').classList.add('pulse'); $('#ntHint').style.display = '';
        say('Ufff. Tocá el <b>interruptor</b> para prender la luz.');
      }, 9000);
    });
  }
  function shakeBed() {
    svg.classList.add('shaking');
    const bedEl = $('#ntBed'), t00 = Date.now();
    /* ritmo: empieza lento, se acelera y vuelve a calmarse */
    const tick = () => {
      if (stage !== 'dark') return;
      const k = (Date.now() - t00) / 7000, gap = 460 - 300 * Math.sin(Math.min(1, k) * Math.PI);
      NOS.fx.sfx('bed');
      if (Math.random() < .6) later(() => NOS.fx.sfx('creak'), gap * 0.5);
      shakeT = later(tick, gap);
    };
    tick();
    hearts = setInterval(() => { try { NOS.fx.burstAt(bedEl, 2, 50); } catch (e) { /* noop */ } }, 800);
    say('La cama se empieza a mover para todos lados…', true);
  }

  /* Paso 3: se levanta, prende la luz y hay que buscar la remera */
  function lightsOn() {
    if (stage !== 'waitOn') return;
    stage = 'walk2';
    $('#ntLamp').classList.remove('pulse'); $('#ntHint').style.display = 'none';
    say('Se levanta a prender la luz…');
    walkToSwitch(() => {
      NOS.fx.sfx('switch'); setBulb(true);
      root.classList.remove('dark');
      setTimeout(() => NOS.fx.sfx('chime'), 150);
      later(() => {
        setGuy(GX, GY, 1); [0, 220, 440, 660].forEach((ms) => later(() => NOS.fx.sfx('step'), ms));
        later(() => {
          stage = 'search';
          $('#ntCouch').classList.add('pulse');
          say('Estás toda sudada. Tocá el <b>sillón</b>: la remera tiene que estar atrás.');
        }, 1100);
      }, 500);
    });
  }

  function goBehindCouch() {
    if (stage !== 'search') return;
    stage = 'walking';
    $('#ntCouch').classList.remove('pulse');
    setGuy(88, 294, 0.95); NOS.fx.sfx('drag');
    [0, 220, 440, 660, 880].forEach((ms) => later(() => NOS.fx.sfx('step'), ms));
    later(() => {
      const sh = $('#ntShirt'); sh.classList.add('up', 'pulse'); sh.setAttribute('tabindex', '0');
      stage = 'grab'; NOS.fx.sfx('success');
      say('¡Ahí está! Tocá la <b>remera</b>.');
    }, 1200);
  }

  function grabShirt() {
    if (stage !== 'grab') return;
    stage = 'walkBack';
    const sh = $('#ntShirt'); sh.classList.remove('pulse'); sh.classList.add('grabbed');
    NOS.fx.sfx('cloth');
    setGuy(GX, GY, 1);
    [200, 420, 640, 860].forEach((ms) => later(() => NOS.fx.sfx('step'), ms));
    say('Volvé al lugar y…');
    later(() => {
      stage = 'clean'; svg.classList.add('carry'); startShirt();
      bar.hidden = false;
      say('Limpiate: <b>frotá</b> sobre vos con la remera.');
    }, 1100);
  }

  /* La remera se desliza pegada al cuerpo, suave: se acerca al dedo con inercia y se inclina según la velocidad. */
  const GX = 200, GY = 450;                                   // dónde se para ella para limpiarse
  const SH = { x: GX - 14, y: GY + 30, a: -8, tx: 0, ty: 0, active: false, raf: 0, t: 0, sx: 0, sy: 0 };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  function svgPoint(cx, cy) {
    const pt = svg.createSVGPoint(); pt.x = cx; pt.y = cy;
    const m = svg.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : { x: GX, y: GY + 40 };
  }
  function aimAt(cx, cy) {
    const p = svgPoint(cx, cy);
    SH.active = true;
    SH.tx = clamp(p.x - 26, GX - 36, GX - 4);               // centro de la remera, siempre sobre ella
    SH.ty = clamp(p.y - 34, GY + 14, GY + 56);
  }
  function shirtLoop() {
    if (stage !== 'clean') { SH.raf = 0; return; }
    const sh = $('#ntShirt');
    SH.t += 0.016;
    let tx = SH.tx, ty = SH.ty;
    if (!SH.active) { tx = GX - 18 + Math.sin(SH.t * 2) * 3; ty = GY + 36 + Math.cos(SH.t * 1.6) * 2; }
    const vx = (tx - SH.x) * 0.16, vy = (ty - SH.y) * 0.16;
    SH.x += vx; SH.y += vy;
    const ta = clamp(vx * 5, -14, 14) + (SH.active ? 0 : Math.sin(SH.t * 2) * 3);
    SH.a += (ta - SH.a) * 0.18;
    const sq = 1 + Math.min(0.05, Math.hypot(vx, vy) * 0.01);
    sh.style.transition = 'none';
    sh.style.transform = 'translate(' + SH.x.toFixed(2) + 'px,' + SH.y.toFixed(2) + 'px) translate(26px,34px) rotate(' + SH.a.toFixed(2) + 'deg) scale(' + sq.toFixed(3) + ') translate(-26px,-34px)';
    SH.raf = requestAnimationFrame(shirtLoop);
  }
  function startShirt() {
    const sh = $('#ntShirt');
    SH.x = GX - 14; SH.y = GY + 30; SH.a = -8; SH.tx = GX - 18; SH.ty = GY + 36; SH.active = false; SH.t = 0;
    cancelAnimationFrame(SH.raf); SH.raf = requestAnimationFrame(shirtLoop);
    void sh;
  }
  function stopShirt() {
    cancelAnimationFrame(SH.raf); SH.raf = 0; SH.active = false;
    const sh = $('#ntShirt'); sh.style.transition = ''; sh.style.transform = '';
  }
  /* toque suelto: dos pasadas suaves de lado a lado */
  function tapWipe() {
    if (stage !== 'clean') return;
    SH.active = true;
    [[-30, 0], [-2, 90], [-30, 200], [-4, 300]].forEach(([dx, ms]) => later(() => { SH.tx = GX + dx - 22; SH.ty = GY + 34 + (dx < -10 ? 6 : -4); }, ms));
    later(() => { SH.active = false; }, 520);
  }

  function addRub(d) {
    if (stage !== 'clean') return;
    rub = Math.min(100, rub + d);
    bar.firstElementChild.style.width = rub + '%';
    $('#ntSweat').style.opacity = String(1 - rub / 100);
    if (rub >= 100) finish();
  }

  function finish() {
    stage = 'done'; SH.active = false;
    svg.classList.add('cleaned');
    NOS.fx.sfx('success'); NOS.fx.confetti({ count: 120 });
    say('¡Misión cumplida!', true);
    later(() => {
      const m = ui.modal({
        cls: 'reward-modal', label: 'Misión cumplida',
        html: '<div class="reward"><div class="gift-ico">' + ui.icon('sparkles', 34) + '</div><h2 class="display">¡Misión cumplida!</h2>' +
          '<p>Limpita, con la remera de vuelta en su lugar. Ahora sí: a dormir abrazados.</p>' +
          '<div class="reward-actions"><button class="btn" id="ntAgain" data-autofocus>' + ui.icon('replay', 16) + ' Jugar de nuevo</button>' +
          '<button class="btn btn-ghost" id="ntOut">Salir</button></div></div>'
      });
      m.panel.querySelector('#ntAgain').onclick = () => { m.close(); reset(); };
      m.panel.querySelector('#ntOut').onclick = () => { m.close(); NOS.nav.go('dashboard'); };
    }, 900);
  }

  function build() {
    root = document.createElement('div');
    root.className = 'nt-full'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Una noche cualquiera');
    root.innerHTML =
      '<header class="nt-hud"><button class="mj-x" id="ntExit" aria-label="Salir del juego">' + ui.icon('x', 20) + '</button><b>Una noche cualquiera</b><button class="mj-x" id="ntRestart" aria-label="Empezar de nuevo">' + ui.icon('replay', 18) + '</button></header>' +
      '<div class="nt-stage">' + SCENE + '</div>' +
      '<div class="nt-bar" hidden><i></i></div>' +
      '<p class="nt-msg" id="ntMsg" aria-live="polite"></p>';
    document.body.appendChild(root);
    svg = $('#ntSvg'); msg = $('#ntMsg'); bar = $('.nt-bar');
    $('#ntExit').onclick = () => NOS.nav.go('dashboard');
    $('#ntRestart').onclick = () => { NOS.fx.sfx('tap'); reset(); };

    const act = (el, fn) => {
      el.addEventListener('click', fn);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
    };
    act($('#ntLamp'), () => { if (stage === 'bed') lightsOut(); else if (stage === 'waitOn') lightsOn(); });
    act($('#ntCouch'), goBehindCouch);
    act($('#ntShirt'), grabShirt);

    /* frotar: arrastrar sobre él (o tocarlo varias veces) */
    const guy = $('#ntGuy');
    let last = null;
    guy.addEventListener('pointerdown', (e) => { last = { x: e.clientX, y: e.clientY }; if (stage === 'clean') aimAt(e.clientX, e.clientY); try { guy.setPointerCapture(e.pointerId); } catch (x) { /* noop */ } });
    guy.addEventListener('pointermove', (e) => {
      if (!last) return;
      const d = Math.hypot(e.clientX - last.x, e.clientY - last.y); last = { x: e.clientX, y: e.clientY };
      if (d > 0) { addRub(d / 11); if (Math.random() < .22) NOS.fx.sfx('rub'); }
      if (stage === 'clean') aimAt(e.clientX, e.clientY);
    });
    const up = () => { last = null; SH.active = false; };
    guy.addEventListener('pointerup', up); guy.addEventListener('pointercancel', up);
    guy.addEventListener('click', () => { addRub(6); tapWipe(); NOS.fx.sfx('rub'); });
  }

  function openGame() {
    if (!root) build();
    root.hidden = false; open = true;
    document.documentElement.classList.add('no-scroll');
    reset();
  }
  function closeGame() {
    if (!root || !open) return;
    clearTimers(); stopShirt(); root.hidden = true; open = false;
    document.documentElement.classList.remove('no-scroll');
  }

  NOS.register('night', {
    mount(el) {
      el.innerHTML = '<div class="wrap">' + ui.head('Una noche cualquiera', 'Un mini juego', 'Algo cómico, solo para nosotros.') +
        '<div class="card" style="text-align:center"><button class="btn" id="ntPlay">' + ui.icon('play', 16) + ' Jugar</button></div></div>';
      el.querySelector('#ntPlay').onclick = openGame;
    },
    enter() { openGame(); },
    leave() { closeGame(); }
  });
})();
