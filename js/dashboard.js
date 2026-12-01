/* dashboard.js — Pantalla principal: saludo, contador, recuerdo del día, sorpresas pendientes, accesos. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;
  let timer = null;

  function greeting() {
    const h = new Date().getHours();
    return h < 6 ? 'Buenas noches' : h < 13 ? 'Buen día' : h < 20 ? 'Buenas tardes' : 'Buenas noches';
  }

  function memCard(m, label) {
    if (!m) return '';
    return '<button class="mem-mini" data-open-memory="' + m.id + '"><div class="mem-mini-photo">' + ui.photo(m.photos && m.photos[0], m.title, m.title) + '</div><div class="mem-mini-txt"><small>' + label + '</small><b>' + ui.esc(m.title) + '</b><span>' + (m.hideDate ? '' : ui.fmtDate(m.date)) + '</span><p>' + ui.esc(m.summary) + '</p></div></button>';
  }

  function surprises() {
    const opened = store.state.gifts.opened;
    const pending = cfg.gifts.filter((g) => !opened[g.id]);
    if (!pending.length) return '<p class="muted">Abriste todas las cajitas. ' + ui.icon('heart', 14, 'inline') + '</p>';
    const rows = pending.map((g) => ({ g, c: NOS.progress.check(g.unlock) }));
    rows.sort((a, b) => b.c.ok - a.c.ok);
    return '<ul class="sur-list">' + rows.slice(0, 3).map((r) =>
      '<li class="' + (r.c.ok ? 'ready' : 'locked') + '"><span class="sur-ico">' + ui.icon(r.c.ok ? r.g.icon : 'lock', 18) + '</span><span><b>' + (r.c.ok ? ui.esc(r.g.title) : 'Sorpresa bloqueada') + '</b><small>' + (r.c.ok ? 'Lista para abrir' : ui.esc(r.c.label)) + '</small></span></li>').join('') + '</ul>' +
      '<button class="btn btn-ghost btn-sm" data-go="gifts">' + ui.icon('gift', 16) + ' Ir a la cajita</button>';
  }

  /* Cumpleaños: cuenta regresiva o saludo si es hoy */
  function bdayHtml() {
    const b = cfg.birthday; if (!b) return '';
    const [m, d] = b.date.split('-').map(Number), now = new Date();
    let next = new Date(now.getFullYear(), m - 1, d);
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (next < todayMid) next = new Date(now.getFullYear() + 1, m - 1, d);
    const days = Math.round((next - todayMid) / 864e5);
    if (days === 0) return '<p class="bday today">' + ui.icon('gift', 18) + ' ¡Feliz cumpleaños, ' + ui.esc(cfg.herName) + '!</p>';
    return '<p class="bday">' + ui.icon('gift', 16) + ' ' + (days === 1 ? 'Mañana es ' : 'Faltan ' + ui.plural(days, 'día', 'días') + ' para ') + ui.esc(b.label) + '</p>';
  }

  function render(el) {
    const s = store.state, t = ui.since(cfg.startDate), pct = NOS.progress.percent();
    const msg = ui.rand(cfg.dashboardMessages);
    const dayIdx = Math.floor(Date.now() / 864e5) % cfg.memories.length;
    const daily = cfg.memories[dayIdx];
    const lastSec = s.last && s.last !== 'dashboard' && NOS.nav.byId(s.last);
    const today = new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });

    el.innerHTML = '<div class="wrap dash">' +
      '<section class="card hero-card"><div class="hero-glow" aria-hidden="true"></div>' +
      '<p class="kicker">' + greeting() + '</p>' +
      '<h1 class="hero-name">' + ui.esc(cfg.herName) + '<span class="dot">.</span></h1>' +
      '<p class="hero-date">' + ui.esc(today.charAt(0).toUpperCase() + today.slice(1)) + '</p>' +
      bdayHtml() +
      '<div class="hero-days"><button class="days-num" data-secret-tap="days" aria-label="Días juntos">' + (t.future ? '—' : t.totalDays.toLocaleString('es-AR')) + '</button><span>' + (t.future ? 'Nuestra historia por empezar' : 'días juntos') + '</span></div>' +
      '<p class="hero-live" id="heroLive"></p>' +
      '<blockquote class="hero-msg" id="heroMsg">“' + ui.esc(msg) + '”</blockquote>' +
      '<button class="btn btn-ghost btn-sm" id="msgAgain">' + ui.icon('shuffle', 16) + ' Otro mensaje</button></section>' +

      '<section class="card ring-card"><div class="ring-wrap">' + ui.ring(pct, 120) + '</div><div><h2 class="h3">Tu recorrido</h2><p class="muted">' + NOS.progress.visitedMain() + ' de ' + NOS.progress.mainIds().length + ' secciones exploradas</p>' +
      (lastSec ? '<button class="btn btn-sm" data-go="' + s.last + '">' + ui.icon('play', 16) + ' Continuar en “' + ui.esc(lastSec.label) + '”</button>' : '<button class="btn btn-sm" data-go="story">' + ui.icon('book', 16) + ' Empezar por nuestra historia</button>') +
     '</div></section>' +

      '<section class="card remember"><h2 class="h3">Hoy quiero recordarte</h2>' + memCard(daily, 'Recuerdo de hoy') + '</section>' +

      '<section class="card random-mem"><div class="row-between"><h2 class="h3">Un recuerdo al azar</h2><button class="icon-btn" id="memAgain" aria-label="Otro recuerdo">' + ui.icon('shuffle', 18) + '</button></div><div id="randMem">' + memCard(ui.rand(cfg.memories), 'Tocá para abrirlo') + '</div></section>' +

      '<section class="card pending"><h2 class="h3">Sorpresas pendientes</h2><div id="surBox">' + surprises() + '</div></section>' +

      '<section class="dash-tiles"><h2 class="h2">Explorá</h2><div class="tiles">' +
      NOS.nav.sections.filter((x) => x.id !== 'dashboard').map((x) => {
        const lock = NOS.nav.isLocked(x.id), vis = s.visited[x.id];
        return '<button class="tile ' + (lock ? 'locked' : '') + (x.special ? ' special' : '') + '" data-go="' + x.id + '"><span class="tile-ico">' + ui.icon(lock ? 'lock' : x.icon, 24) + '</span><b>' + x.label + '</b><small>' + (lock ? NOS.progress.finaleHint() : x.desc) + '</small>' + (vis ? '<i class="tile-done" title="Visitado">' + ui.icon('check', 12) + '</i>' : '') + '</button>';
      }).join('') + '</div></section></div>';

    /* Interacciones */
    el.querySelector('#msgAgain').addEventListener('click', () => {
      const q = el.querySelector('#heroMsg'); q.classList.remove('swap'); void q.offsetWidth; q.classList.add('swap');
      q.textContent = '“' + ui.rand(cfg.dashboardMessages) + '”'; NOS.fx.sfx('tap');
    });
    el.querySelector('#memAgain').addEventListener('click', () => {
      el.querySelector('#randMem').innerHTML = memCard(ui.rand(cfg.memories), 'Tocá para abrirlo'); NOS.fx.sfx('tap');
    });

    /* contador en vivo */
    const live = el.querySelector('#heroLive');
    clearInterval(timer);
    const tick = () => {
      const x = ui.since(cfg.startDate); if (x.future) { live.textContent = ''; return; }
      live.textContent = [x.years && ui.plural(x.years, 'año', 'años'), (x.months || x.years) && ui.plural(x.months, 'mes', 'meses'), ui.plural(x.days, 'día', 'días'), x.hours + ' h', x.minutes + ' min', x.seconds + ' s'].filter(Boolean).join(' · ');
    };
    tick(); timer = setInterval(tick, 1000);
  }

  NOS.register('dashboard', {
    mount() {},
    enter(el) { render(el); },
    leave() { clearInterval(timer); },
    refresh(el) { const sb = el.querySelector('#surBox'); if (sb) sb.innerHTML = surprises(); }
  });

  /* Abrir recuerdos desde cualquier tarjeta mini */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open-memory]');
    if (b) NOS.memories.open(b.dataset.openMemory);
  });
})();
