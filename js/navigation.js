/* navigation.js — Registro de secciones, router por hash, sidebar, navegación inferior y transiciones. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store } = NOS;

  const ALL = [
    { id: 'dashboard', label: 'Inicio', icon: 'home', desc: 'El centro de todo' },
    { id: 'story', label: 'Nuestra historia', icon: 'book', main: true, desc: 'Una línea de tiempo con nuestros recuerdos' },
    { id: 'letters', label: 'Cartas para vos', icon: 'mail', main: true, desc: 'Para abrir de a una' },
    { id: 'quiz', label: '¿Cuánto me conocés?', icon: 'help', main: true, desc: 'Un juego para dos' },
    { id: 'gifts', label: 'Cajita de sorpresas', icon: 'gift', main: true, desc: 'Regalos para abrir' },
    { id: 'badday', label: 'Un día difícil', icon: 'sun', main: true, desc: 'Un lugar tranquilo para vos' },
    { id: 'dreams', label: 'Nuestros sueños', icon: 'star', main: true, desc: 'Lo que queremos vivir' },
    { id: 'music', label: 'Nuestra playlist', icon: 'music', main: true, desc: 'La banda sonora de nosotros' },
    { id: 'heart', label: 'El corazón', icon: 'heart', main: true, desc: 'Tocalo, late por vos' },
    { id: 'game', label: 'Juego de fichas', icon: 'grid', desc: 'Uní los pares y abrí una sorpresa' },
    { id: 'night', label: 'Una noche cualquiera', icon: 'moon', desc: 'Un mini juego cómico, solo para nosotros' },
    { id: 'album', label: 'Nuestros momentos', icon: 'camera', main: true, desc: 'Un álbum de fotos' },
    { id: 'future', label: 'Nuestro futuro', icon: 'compass', main: true, desc: 'Lo que viene' },
    { id: 'progress', label: 'Mi recorrido', icon: 'chart', desc: 'Cuánto exploraste' },
    { id: 'finale', label: 'Siempre te elegiría', icon: 'moon', special: true, desc: 'El final del recorrido' }
  ];
  const ON = NOS.cfg.enabledSections || ALL.map((s) => s.id);
  const sections = ALL.filter((s) => ON.indexOf(s.id) >= 0);
  const BOTTOM = ['dashboard', 'story', 'letters', 'gifts'].filter((id) => ON.indexOf(id) >= 0);

  const mods = {};
  const mounted = {};
  let current = null;

  NOS.register = (id, mod) => { mods[id] = mod; };

  const nav = (NOS.nav = {
    sections,
    get current() { return current; },
    byId: (id) => sections.find((s) => s.id === id),
    isLocked(id) { return id === 'finale' && !NOS.progress.finaleReady(); },

    go(id) {
      if (!nav.byId(id)) id = 'dashboard';
      if (location.hash !== '#/' + id) location.hash = '#/' + id; else nav.render(id);
    },

    render(id) {
      const sec = nav.byId(id);
      if (!sec) return nav.go('dashboard');
      if (nav.isLocked(id)) {
        ui.toast(NOS.progress.finaleHint(), { icon: 'lock' });
        NOS.fx.sfx('wrong');
        if (!current) return nav.go('dashboard');
        history.replaceState(null, '', '#/' + current);
        return;
      }
      const views = document.getElementById('views');
      const prev = current;
      if (prev && mods[prev] && mods[prev].leave) mods[prev].leave();
      let el = document.getElementById('view-' + id);
      if (!el) {
        el = document.createElement('section');
        el.className = 'view view-' + id; el.id = 'view-' + id; el.setAttribute('aria-label', sec.label);
        views.appendChild(el);
      }
      ui.$$('.view', views).forEach((v) => { v.classList.remove('active', 'enter'); v.hidden = v !== el; });
      current = id;
      NOS.fx.setMood(id === 'finale' ? 'finale' : 'default');
      const mod = mods[id];
      if (mod && !mounted[id]) { mounted[id] = true; mod.mount && mod.mount(el); }
      el.hidden = false;
      el.classList.add('active');
      void el.offsetWidth; el.classList.add('enter');
      window.scrollTo(0, 0);
      NOS.progress.markVisited(id);
      if (id !== 'progress' && id !== 'finale') store.update((s) => { s.last = id; }, true);
      if (mod && mod.enter) mod.enter(el);
      nav.paint();
      document.title = sec.label + ' · Un pedacito de nosotros';
      const t = document.getElementById('topTitle'); if (t) t.textContent = id === 'dashboard' ? 'Un pedacito de nosotros' : sec.label;
      const main = document.getElementById('views'); if (main) main.focus({ preventScroll: true });
    },

    /** Refresca el contenido de la sección actual (cuando cambia el estado). */
    refresh() {
      const mod = mods[current], el = document.getElementById('view-' + current);
      if (mod && mod.refresh && el) mod.refresh(el);
    },

    build() {
      const side = document.getElementById('sidebar');
      side.innerHTML =
        '<div class="side-brand"><span class="logo-heart">' + ui.icon('heart', 22) + '</span><div><b>Un pedacito</b><i>de nosotros</i></div></div>' +
        '<nav class="side-nav" aria-label="Secciones">' + sections.map((s) => item(s, 'side-link')).join('') + '</nav>' +
        '<div class="side-foot"><div class="side-progress"><div class="journey-mini"><i id="sideFill"></i></div><span id="sideText"></span></div><p>Hecho con amor, solo para vos.</p></div>';

      const bn = document.getElementById('bottomNav');
      bn.innerHTML = BOTTOM.map((id) => item(nav.byId(id), 'bn-link', true)).join('') +
        '<button class="bn-link" data-more aria-haspopup="dialog">' + ui.icon('grid', 22) + '<span>Más</span></button>';

      document.addEventListener('click', (e) => {
        const go = e.target.closest('[data-go]');
        if (go) { e.preventDefault(); nav.go(go.dataset.go); return; }
        if (e.target.closest('[data-more]')) nav.openMore();
      });
      window.addEventListener('hashchange', () => nav.render(nav.fromHash() || 'dashboard'));
    },

    fromHash() { const m = location.hash.match(/^#\/([a-z]+)/); return m && nav.byId(m[1]) ? m[1] : null; },

    openMore() {
      const m = ui.modal({
        cls: 'sheet', label: 'Todas las secciones',
        html: '<h2 class="h2">Todas las secciones</h2><div class="more-grid">' + sections.map((s) => {
          const lock = nav.isLocked(s.id), vis = store.state.visited[s.id];
          return '<button class="more-item ' + (lock ? 'locked' : '') + '" data-go="' + s.id + '">' + ui.icon(lock ? 'lock' : s.icon, 22) + '<b>' + s.label + '</b><small>' + (lock ? 'Bloqueado' : vis ? 'Visitado' : 'Nuevo') + '</small></button>';
        }).join('') + '</div>'
      });
      m.panel.addEventListener('click', (e) => { if (e.target.closest('[data-go]')) m.close(); });
    },

    paint() {
      const v = store.state.visited;
      ui.$$('[data-nav]').forEach((a) => {
        const id = a.dataset.nav, lock = nav.isLocked(id);
        a.classList.toggle('active', id === current);
        a.classList.toggle('locked', lock);
        a.classList.toggle('visited', !!v[id] && id !== current);
        a.setAttribute('aria-current', id === current ? 'page' : 'false');
        const st = a.querySelector('.st'); if (st) st.innerHTML = lock ? ui.icon('lock', 13) : (v[id] ? ui.icon('check', 13) : '');
      });
      const p = NOS.progress.percent();
      const f = document.getElementById('sideFill'); if (f) f.style.width = p + '%';
      const t = document.getElementById('sideText'); if (t) t.textContent = 'Recorrido: ' + p + '%';
      const more = document.querySelector('[data-more]');
      if (more) more.classList.toggle('active', !BOTTOM.includes(current));
      NOS.progress.paintBar();
    }
  });

  const SHORT = { story: 'Historia', letters: 'Cartas', gifts: 'Regalos', dashboard: 'Inicio' };
  function item(s, cls, short) {
    return '<button class="' + cls + '" data-go="' + s.id + '" data-nav="' + s.id + '">' + ui.icon(s.icon, 22) + '<span>' + (short ? (SHORT[s.id] || s.label) : s.label) + '</span><em class="st"></em></button>';
  }

  store.on(() => { if (current) nav.paint(); });
})();
