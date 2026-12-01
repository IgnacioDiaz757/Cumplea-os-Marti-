/* progress.js — Sistema global de progreso, condiciones de desbloqueo y la sección "Mi recorrido". */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;

  /* Categoría de progreso → sección que la habilita (si la sección está desactivada, no cuenta). */
  const SECTION_OF = { letters: 'letters', memories: 'story', quiz: 'quiz', gifts: 'gifts', dreams: 'dreams', hearts: 'heart', finale: 'finale' };
  const count = (o) => Object.keys(o || {}).length;

  const progress = (NOS.progress = {
    /** Secciones "principales" (las que cuentan para el recorrido). */
    mainIds() { return NOS.nav.sections.filter((s) => s.main).map((s) => s.id); },
    visitedMain() { const v = store.state.visited; return progress.mainIds().filter((id) => v[id]).length; },

    dreamTotals() {
      const total = cfg.dreams.categories.reduce((n, c) => n + c.items.length, 0) + store.state.dreams.custom.length;
      const done = Object.keys(store.state.dreams.done).filter((k) => store.state.dreams.done[k]).length;
      return { total, done };
    },

    /** Resumen por categorías: done / total. */
    summary() {
      const s = store.state, d = progress.dreamTotals();
      return [
        { id: 'sections', label: 'Secciones visitadas', icon: 'compass', done: progress.visitedMain(), total: progress.mainIds().length },
        { id: 'letters', label: 'Cartas leídas', icon: 'mail', done: count(s.lettersRead), total: cfg.letters.length },
        { id: 'memories', label: 'Recuerdos descubiertos', icon: 'book', done: count(s.memoriesOpened), total: cfg.memories.length },
        { id: 'quiz', label: 'Juego completado', icon: 'help', done: s.quiz.done ? 1 : 0, total: 1 },
        { id: 'gifts', label: 'Cajitas abiertas', icon: 'gift', done: count(s.gifts.opened), total: cfg.gifts.length },
        { id: 'dreams', label: 'Sueños cumplidos', icon: 'star', done: d.done, total: d.total },
        { id: 'hearts', label: 'Corazones tocados', icon: 'heart', done: Math.min(s.hearts, cfg.heart.goal), total: cfg.heart.goal, raw: s.hearts },
        { id: 'finale', label: 'Final desbloqueado', icon: 'moon', done: s.finale.seen ? 1 : 0, total: 1 }
      ].filter((i) => !SECTION_OF[i.id] || NOS.nav.byId(SECTION_OF[i.id]));
    },
    percent() {
      const items = progress.summary();
      const sum = items.reduce((n, i) => n + (i.total ? i.done / i.total : 0), 0);
      return Math.round((sum / items.length) * 100);
    },

    finaleReady() { return progress.visitedMain() >= Math.min(cfg.finale.requiredVisits, progress.mainIds().length); },
    finaleHint() {
      const need = Math.min(cfg.finale.requiredVisits, progress.mainIds().length) - progress.visitedMain();
      return need > 0 ? 'Explorá ' + ui.plural(need, 'sección más', 'secciones más') + ' para desbloquear el final.' : '';
    },

    /** Evalúa una condición de desbloqueo. */
    check(cond) {
      if (!cond) return { ok: true };
      const s = store.state, n = cond.count || 1;
      const mk = (have, need, text) => ({ ok: have >= need, have, need, label: text });
      switch (cond.type) {
        case 'letters': return mk(count(s.lettersRead), n, 'Leé ' + ui.plural(n, 'carta', 'cartas') + ' (' + count(s.lettersRead) + '/' + n + ')');
        case 'memories': return mk(count(s.memoriesOpened), n, 'Abrí ' + ui.plural(n, 'recuerdo', 'recuerdos') + ' en Nuestra historia (' + count(s.memoriesOpened) + '/' + n + ')');
        case 'quiz': return mk(s.quiz.done ? 1 : 0, 1, 'Completá el juego "¿Cuánto me conocés?"');
        case 'dreams': { const d = progress.dreamTotals().done; return mk(d, n, 'Cumplí ' + ui.plural(n, 'sueño', 'sueños') + ' (' + d + '/' + n + ')'); }
        case 'hearts': return mk(s.hearts, n, 'Tocá el corazón ' + n + ' veces (' + Math.min(s.hearts, n) + '/' + n + ')');
        case 'secrets': return mk(count(s.secrets), n, 'Encontrá ' + ui.plural(n, 'secreto', 'secretos') + ' escondidos (' + count(s.secrets) + '/' + n + ')');
        case 'game': { const w = !!(s.games && s.games[cond.id]); return { ok: w, label: 'Ganá el juego para abrir esta sorpresa' }; }
        case 'gifts': return mk(count(s.gifts.opened), n, 'Abrí ' + ui.plural(n, 'cajita', 'cajitas') + ' más');
        case 'sections': return mk(progress.visitedMain(), n, 'Visitá ' + ui.plural(n, 'sección', 'secciones'));
        case 'date': {
          const d = ui.parseDate(cond.date || cfg.futureGiftDate);
          return { ok: new Date() >= d, label: 'Se abre el ' + ui.fmtDate(d) };
        }
        default: return { ok: true };
      }
    },

    markVisited(id) {
      if (store.state.visited[id]) return;
      store.update((s) => { s.visited[id] = Date.now(); });
    },

    /* ---------- Avisos de desbloqueo ---------- */
    watch() {
      store.on(() => {
        cfg.gifts.forEach((g) => {
          if (!g.unlock || store.state.notified[g.id]) return;
          if (progress.check(g.unlock).ok) {
            store.update((s) => { s.notified[g.id] = true; }, true);
            ui.toast('Se desbloqueó una cajita: ' + g.title, { icon: 'gift' });
            NOS.fx.sfx('chime');
          }
        });
        if (!store.state.finale.unlocked && progress.finaleReady()) {
          store.update((s) => { s.finale.unlocked = true; }, true);
          ui.toast('Se abrió algo especial al final del recorrido…', { icon: 'moon', duration: 5200 });
          NOS.fx.sfx('chime'); NOS.fx.confetti({ count: 60 });
        }
        progress.paintBar();
      });
    },

    paintBar() {
      const p = progress.percent();
      const bar = document.getElementById('journeyFill');
      if (bar) bar.style.width = p + '%';
      const wrap = document.getElementById('journey');
      if (wrap) wrap.setAttribute('aria-valuenow', p);
      const txt = document.getElementById('journeyText');
      if (txt) txt.textContent = p + '%';
    }
  });

  /* ================= SECCIÓN: MI RECORRIDO ================= */
  NOS.register('progress', {
    mount(el) { el.innerHTML = '<div class="wrap" id="progressBody"></div>'; },
    enter(el) { paint(el); },
    refresh(el) { paint(el); }
  });

  function paint(el) {
    const body = el.querySelector('#progressBody');
    const items = progress.summary(), pct = progress.percent(), s = store.state;
    const secretsFound = cfg.secrets.filter((x) => s.secrets[x.id]);
    const hidden = cfg.secrets.length - secretsFound.length;
    const msg = pct >= 100 ? 'Lo recorriste todo. Gracias por dedicarle tiempo a esto.'
      : pct >= 60 ? 'Vas muy bien. Todavía quedan cosas por descubrir.'
      : pct >= 25 ? 'Buen comienzo. Explorá a tu ritmo.'
      : 'Recién empezás. Hay mucho para recorrer.';
    body.innerHTML =
      ui.head('Mi recorrido', 'Todo lo que exploraste', 'Esto se guarda solo en tu dispositivo. Podés volver cuando quieras y seguir donde dejaste.') +
      '<div class="card prog-hero">' + ui.ring(pct, 150) + '<div><h2 class="h2">' + ui.esc(msg) + '</h2><p class="muted">' + progress.visitedMain() + ' de ' + progress.mainIds().length + ' secciones visitadas' + (store.state.finale.unlocked ? '' : ' · ' + ui.esc(progress.finaleHint())) + '</p>' +
      (store.state.finale.unlocked ? '<button class="btn" data-go="finale">' + ui.icon('moon', 18) + ' Ir al final</button>' : '') + '</div></div>' +
      '<div class="prog-grid">' + items.map((i) => {
        const p = i.total ? Math.round((i.done / i.total) * 100) : 0;
        const val = i.id === 'hearts' ? i.raw : i.done + ' / ' + i.total;
        return '<div class="card prog-item"><div class="prog-ico">' + ui.icon(i.icon, 20) + '</div><div class="prog-main"><div class="prog-row"><span>' + i.label + '</span><b>' + val + '</b></div><div class="bar"><i style="width:' + p + '%"></i></div></div></div>';
      }).join('') + '</div>' +
      '<h2 class="h2 mt">Secretos</h2><div class="card secrets-box">' +
      (secretsFound.length ? '<ul class="secret-list">' + secretsFound.map((x) => '<li>' + ui.icon('sparkles', 16) + '<span><b>' + ui.esc(x.title) + '</b><small>' + ui.esc(x.hint) + '</small></span></li>').join('') + '</ul>' : '') +
      (hidden ? '<p class="muted">' + (hidden === cfg.secrets.length ? 'Hay ' + hidden + ' secretos escondidos por toda la plataforma.' : 'Todavía quedan ' + hidden + ' por encontrar.') + ' No te voy a decir dónde. ' + ui.icon('heart', 14, 'inline') + '</p>' : '<p class="muted">Los encontraste todos. Sos increíble.</p>') + '</div>';
  }
})();
