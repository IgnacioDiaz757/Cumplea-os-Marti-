/* heart.js — El corazón: contador persistente, mensajes y recompensas. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;
  const H = cfg.heart;

  const heart = (NOS.heart = {
    message(n) { let m = H.messages[0].text; H.messages.forEach((x) => { if (n >= x.from) m = x.text; }); return m; },
    /** Un toque al corazón (desde la sección o el dashboard). */
    tap(x, y, el) {
      store.update((s) => { s.hearts++; });
      const n = store.state.hearts;
      NOS.fx.sfx('heart');
      NOS.fx.burstHearts(x, y, 5, 90);
      if (el) { el.classList.remove('beat'); void el.offsetWidth; el.classList.add('beat'); }
      const r = H.rewards.find((r) => r.at === n && !store.state.heartRewards[r.at]);
      if (r) reward(r);
      return n;
    }
  });

  function reward(r) {
    store.update((s) => { s.heartRewards[r.at] = true; });
    NOS.fx.sfx('success'); NOS.fx.confetti({ count: 120 });
    const m = ui.modal({ cls: 'reward-modal', label: r.title, html: '<div class="reward"><div class="gift-ico">' + ui.icon('heart', 34) + '</div><p class="kicker">Recompensa · ' + r.at + ' latidos</p><h2 class="display">' + ui.esc(r.title) + '</h2><p class="gift-text">' + ui.tpl(r.text) + '</p><button class="btn" id="rwOk" data-autofocus>Gracias</button></div>' });
    m.panel.querySelector('#rwOk').onclick = () => m.close();
  }

  function paint(el) {
    const n = store.state.hearts;
    el.querySelector('#hCount').textContent = n.toLocaleString('es-AR');
    el.querySelector('#hMsg').textContent = heart.message(n);
    const next = H.rewards.find((r) => n < r.at);
    el.querySelector('#hNext').textContent = next ? 'Próxima recompensa a los ' + next.at + ' latidos' : 'Ya desbloqueaste todas las recompensas';
  }

  NOS.register('heart', {
    mount(el) {
      el.innerHTML = '<div class="wrap narrow center">' + ui.head('El corazón', 'Late por vos', 'Tocalo todas las veces que quieras. Cada latido cuenta.') +
        '<button class="huge-heart" id="bigHeart" aria-label="Tocar el corazón">' + ui.icon('heart', 220) + '<span class="hh-glow" aria-hidden="true"></span></button>' +
        '<div class="h-count" aria-live="polite"><b id="hCount">0</b><span>latidos</span></div>' +
        '<p class="h-msg" id="hMsg"></p><p class="muted" id="hNext"></p></div>';
      const b = el.querySelector('#bigHeart');
      let holdT = null, held = false;
      b.addEventListener('contextmenu', (e) => e.preventDefault());
      b.addEventListener('pointerdown', () => {
        held = false;
        holdT = setTimeout(() => { held = true; NOS.secrets && NOS.secrets.find('holdHeart'); }, 2500);
      });
      const clear = () => clearTimeout(holdT);
      b.addEventListener('pointerup', clear); b.addEventListener('pointerleave', clear); b.addEventListener('pointercancel', clear);
      b.addEventListener('click', (e) => {
        const r = b.getBoundingClientRect();
        const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
        heart.tap(x, y, b); paint(el);
      });
    },
    enter(el) { paint(el); }
  });
})();
