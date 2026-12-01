/* gifts.js — Cajita de sorpresas: regalos que se abren, vales canjeables y desbloqueos. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;

  function paint(el) {
    const opened = store.state.gifts.opened;
    el.querySelectorAll('.gift-box').forEach((b) => {
      const g = cfg.gifts.find((x) => x.id === b.dataset.id), c = NOS.progress.check(g.unlock);
      b.classList.toggle('locked', !c.ok);
      b.classList.toggle('opened', !!opened[g.id]);
      b.querySelector('.gb-state').textContent = !c.ok ? c.label : opened[g.id] ? 'Abierta' : 'Tocá para abrir';
      b.setAttribute('aria-label', g.title + (c.ok ? '' : ' (bloqueada)'));
    });
    const n = Object.keys(opened).length;
    el.querySelector('#gCount').textContent = n + ' de ' + cfg.gifts.length + ' cajitas abiertas';
    el.querySelector('#gBar').style.width = (n / cfg.gifts.length) * 100 + '%';
  }

  function body(g) {
    const text = '<p class="gift-text">' + ui.tpl(g.text) + '</p>';
    switch (g.kind) {
      case 'voucher': {
        const r = store.state.gifts.redeemed[g.id];
        return '<div class="voucher"><div class="v-notch l"></div><div class="v-notch r"></div><p class="kicker">Vale</p><h3 class="display">' + ui.esc(g.voucher || g.title) + '</h3>' + text +
          '<p class="v-from">De: ' + ui.tpl('{{me}}') + ' · Para: ' + ui.tpl('{{name}}') + '</p><small>' + ui.esc(g.fine || '') + '</small>' +
          (r ? '<p class="v-done">Canjeado el ' + ui.fmtDate(new Date(r)) + '</p>' : '<button class="btn" id="redeem">Canjear vale</button>') + '</div>';
      }
      case 'hug':
        return '<div class="hug"><button class="hug-btn" id="hugBtn" aria-label="Mantené apretado para abrazar"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="hug-track"/><circle cx="50" cy="50" r="46" class="hug-fill"/></svg>' + ui.icon('heart', 54) + '</button><p class="hug-hint" id="hugHint">Mantené apretado el corazón</p>' + text + '</div>';
      case 'kiss':
        return '<div class="kiss"><button class="kiss-btn" id="kissBtn" aria-label="Mandar un beso"><span class="mua">mua</span></button><p class="hug-hint">Tocá para devolverlo</p>' + text + '</div>';
      case 'memory': {
        const m = NOS.memories.random();
        return text + '<button class="mem-mini" data-open-memory="' + m.id + '"><div class="mem-mini-photo">' + ui.photo(m.photos && m.photos[0], m.title, m.title) + '</div><div class="mem-mini-txt"><b>' + ui.esc(m.title) + '</b><span>' + ui.fmtDate(m.date) + '</span><p>' + ui.esc(m.summary) + '</p></div></button>';
      }
      default: return text;
    }
  }

  function showGift(g, box) {
    const modal = ui.modal({
      cls: 'gift-modal', label: g.title,
      html: '<div class="gift-open"><div class="gift-ico">' + ui.icon(g.icon, 34) + '</div><h2 class="display">' + ui.esc(g.title) + '</h2>' + body(g) + '</div>'
    });
    const p = modal.panel;
    const redeem = p.querySelector('#redeem');
    if (redeem) redeem.onclick = () => {
      store.update((s) => { s.gifts.redeemed[g.id] = Date.now(); });
      NOS.fx.sfx('success'); NOS.fx.confetti({ count: 90 });
      p.querySelector('.gift-open').innerHTML = '<div class="gift-ico">' + ui.icon('check', 34) + '</div><h2 class="display">¡Vale canjeado!</h2><p class="gift-text">Avisame cuando quieras usarlo. Ya lo anoté en mi corazón.</p><button class="btn" id="gcl">Listo</button>';
      p.querySelector('#gcl').onclick = () => modal.close();
    };
    const hug = p.querySelector('#hugBtn');
    if (hug) {
      let t0 = 0, raf = 0, done = false;
      const fill = hug.querySelector('.hug-fill'), C = 2 * Math.PI * 46;
      fill.style.strokeDasharray = C; fill.style.strokeDashoffset = C;
      const step = (t) => {
        const k = Math.min((t - t0) / 2500, 1); fill.style.strokeDashoffset = C * (1 - k);
        hug.style.transform = 'scale(' + (1 + k * 0.15) + ')';
        if (k >= 1 && !done) { done = true; p.querySelector('#hugHint').textContent = 'Abrazo recibido. Ahora, respirá hondo.'; NOS.fx.sfx('success'); NOS.fx.burstAt(hug, 16, 130); return; }
        if (!done) raf = requestAnimationFrame(step);
      };
      const start = (e) => { e.preventDefault(); if (done) return; t0 = performance.now(); NOS.fx.sfx('heart'); raf = requestAnimationFrame(step); };
      const stop = () => { cancelAnimationFrame(raf); if (!done) { fill.style.strokeDashoffset = C; hug.style.transform = ''; } };
      hug.addEventListener('pointerdown', start); hug.addEventListener('pointerup', stop); hug.addEventListener('pointerleave', stop); hug.addEventListener('pointercancel', stop);
      hug.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
      hug.addEventListener('keyup', stop);
    }
    const kiss = p.querySelector('#kissBtn');
    if (kiss) kiss.onclick = () => { NOS.fx.sfx('pop'); NOS.fx.burstAt(kiss, 14, 110); kiss.classList.remove('pulse'); void kiss.offsetWidth; kiss.classList.add('pulse'); };
  }

  function tryOpen(g, box) {
    const c = NOS.progress.check(g.unlock);
    if (!c.ok) {
      box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
      NOS.fx.sfx('wrong'); ui.toast(c.label, { icon: 'lock' });
      if (g.unlock && g.unlock.type === 'game' && NOS.nav.byId('game')) setTimeout(() => NOS.nav.go('game'), 900);
      return;
    }
    const first = !store.state.gifts.opened[g.id];
    if (!first) { showGift(g, box); return; }
    box.classList.add('opening'); NOS.fx.sfx('open');
    NOS.fx.burstAt(box, 14, 120);
    setTimeout(() => {
      store.update((s) => { s.gifts.opened[g.id] = Date.now(); });
      box.classList.remove('opening');
      NOS.fx.confetti({ count: 50, x: box.getBoundingClientRect().left + box.offsetWidth / 2, y: box.getBoundingClientRect().top });
      showGift(g, box);
    }, NOS.fx.reduced() ? 50 : 750);
  }

  NOS.register('gifts', {
    mount(el) {
      el.innerHTML = '<div class="wrap">' + ui.head('Cajita de sorpresas', 'Diez regalos para vos', 'Algunas cajitas se abren enseguida. Otras se desbloquean mientras recorrés la plataforma.') +
        '<div class="card mem-progress"><span id="gCount"></span><div class="bar"><i id="gBar"></i></div></div>' +
        '<div class="gifts-grid">' + cfg.gifts.map((g, i) =>
          '<button class="gift-box" data-id="' + g.id + '" style="--i:' + i + '"><span class="gb-art" aria-hidden="true"><span class="gb-lid"></span><span class="gb-body"></span><span class="gb-lock">' + ui.icon('lock', 20) + '</span></span><b>' + ui.esc(g.title) + '</b><small class="gb-state"></small></button>').join('') + '</div></div>';
      el.addEventListener('click', (e) => {
        const b = e.target.closest('.gift-box'); if (!b) return;
        tryOpen(cfg.gifts.find((x) => x.id === b.dataset.id), b);
      });
    },
    enter(el) { paint(el); },
    refresh(el) { paint(el); }
  });
})();
