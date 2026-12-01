/* letters.js — Cartas: sobres que se abren y modo lectura. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;

  function paint(el) {
    const read = store.state.lettersRead;
    el.querySelectorAll('.letter-card').forEach((c) => {
      const r = !!read[c.dataset.id];
      c.classList.toggle('read', r);
      c.querySelector('.l-state').textContent = r ? 'Leída' : 'Sin abrir';
    });
    el.querySelector('#lCount').textContent = Object.keys(read).length + ' de ' + cfg.letters.length + ' cartas leídas';
    el.querySelector('#lBar').style.width = (Object.keys(read).length / cfg.letters.length) * 100 + '%';
  }

  function openLetter(id) {
    const L = cfg.letters.find((x) => x.id === id); if (!L) return;
    const st = store.state.settings;
    const modal = ui.modal({
      cls: 'letter-modal', label: L.title, closeable: true,
      html: '<div class="letter-stage" id="lStage">' +
        '<div class="env-big"><div class="env-back"></div><div class="env-paper"></div><div class="env-front"></div><div class="env-flap"></div><div class="env-seal">' + ui.icon('heart', 20) + '</div></div>' +
        '<p class="env-title">' + ui.esc(L.title) + '</p><button class="btn" id="lOpen" data-autofocus>Abrir carta</button></div>'
    });
    const stage = modal.panel.querySelector('#lStage');
    modal.panel.querySelector('#lOpen').addEventListener('click', async () => {
      NOS.fx.sfx('open');
      stage.classList.add('opening');
      await ui.sleep(NOS.fx.reduced() ? 100 : 1100);
      read(modal, L);
    });
  }

  function read(modal, L) {
    const st = store.state.settings;
    const panel = modal.panel;
    panel.querySelector('#lStage').remove();
    const paper = ui.el('<div class="reader ' + st.reading + (st.large ? ' large' : '') + '">' +
      '<div class="reader-bar"><button class="icon-btn" id="rLarge" aria-pressed="' + !!st.large + '" aria-label="Cambiar tamaño de letra">' + ui.icon('type', 18) + '</button>' +
      '<button class="icon-btn" id="rMode" aria-label="Cambiar modo de lectura">' + ui.icon(st.reading === 'warm' ? 'moon' : 'sun', 18) + '</button></div>' +
      '<article class="paper"><h2 class="display">' + ui.esc(L.title) + '</h2>' +
      L.paragraphs.map((p, i) => '<p class="rp" style="--d:' + (0.25 + i * 0.35) + 's">' + ui.tpl(p) + '</p>').join('') +
      '<p class="sign" style="--d:' + (0.25 + L.paragraphs.length * 0.35) + 's">— ' + ui.tpl(L.sign || '{{me}}') + '</p></article>' +
      '<div class="reader-foot"><button class="btn btn-ghost" id="rDone">' + ui.icon('check', 18) + ' Terminé de leer</button></div></div>');
    panel.appendChild(paper);
    panel.classList.add('reading');
    panel.scrollTop = 0;

    const mark = () => {
      if (store.state.lettersRead[L.id]) return;
      store.update((s) => { s.lettersRead[L.id] = Date.now(); });
      ui.toast('Carta guardada como leída', { icon: 'mail' });
      NOS.fx.burstAt(panel, 6, 120);
    };
    const reader = paper;
    const check = () => { if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 40) mark(); };
    panel.addEventListener('scroll', check, { passive: true });
    setTimeout(check, 2500);
    reader.querySelector('#rDone').onclick = () => { mark(); modal.close(); };
    reader.querySelector('#rLarge').onclick = (e) => {
      store.update((s) => { s.settings.large = !s.settings.large; }, true);
      reader.classList.toggle('large', store.state.settings.large);
      e.currentTarget.setAttribute('aria-pressed', store.state.settings.large);
    };
    reader.querySelector('#rMode').onclick = (e) => {
      store.update((s) => { s.settings.reading = s.settings.reading === 'warm' ? 'dark' : 'warm'; }, true);
      reader.classList.remove('warm', 'dark'); reader.classList.add(store.state.settings.reading);
      e.currentTarget.innerHTML = ui.icon(store.state.settings.reading === 'warm' ? 'moon' : 'sun', 18);
    };
  }

  NOS.register('letters', {
    mount(el) {
      el.innerHTML = '<div class="wrap">' + ui.head('Cartas para vos', 'Escritas con tiempo', 'Cada sobre guarda algo distinto. Abrilos con calma, de a uno o todos juntos.') +
        '<div class="card mem-progress"><span id="lCount"></span><div class="bar"><i id="lBar"></i></div></div>' +
        '<div class="letters-grid">' + cfg.letters.map((l, i) =>
          '<button class="letter-card" data-id="' + l.id + '" style="--i:' + i + '"><span class="env-mini"><span class="em-flap"></span><span class="em-body"></span><span class="em-seal">' + ui.icon('heart', 14) + '</span></span>' +
          '<b>' + ui.esc(l.title) + '</b><small>' + ui.esc(l.teaser) + '</small><i class="l-state"></i></button>').join('') + '</div>' + '</div>';
      el.addEventListener('click', (e) => { const c = e.target.closest('.letter-card'); if (c) openLetter(c.dataset.id); });
    },
    enter(el) { paint(el); },
    refresh(el) { paint(el); }
  });
})();
