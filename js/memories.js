/* memories.js — Nuestra historia: línea de tiempo con recuerdos abribles. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;

  const sorted = () => cfg.memories.slice().sort((a, b) => ui.parseDate(a.date) - ui.parseDate(b.date));
  const find = (id) => cfg.memories.find((m) => m.id === id);

  function open(id) {
    const m = find(id); if (!m) return;
    const photos = m.photos && m.photos.length ? m.photos : [null];
    let idx = 0;
    const tilts = [-3, 2.5, -1.5, 3, -2];
    const html = '<article class="mem-open">' +
      '<div class="mem-stage"><div class="mem-stack" id="memStack">' + photos.map((p, i) => '<div class="mem-pol' + (i === 0 ? ' top' : '') + '" data-i="' + i + '">' + ui.polaroid(p, '', tilts[i % tilts.length], m.title) + '</div>').join('') + '</div>' +
      (photos.length > 1 ? '<div class="mem-nav"><button class="icon-btn" id="mPrev" aria-label="Foto anterior">' + ui.icon('left', 18) + '</button><span id="mCount">1 / ' + photos.length + '</span><button class="icon-btn" id="mNext" aria-label="Foto siguiente">' + ui.icon('right', 18) + '</button></div>' : '') + '</div>' +
      '<div class="mem-info">' + ((m.hideDate && !m.sample) ? '' : '<p class="kicker">' + (m.hideDate ? '' : ui.fmtDate(m.date)) + (m.sample ? (m.hideDate ? '' : ' · ') + '<span class="tag-sample">Ejemplo</span>' : '') + '</p>') +
      '<h2 class="display">' + ui.esc(m.title) + '</h2><p class="mem-desc">' + ui.tpl(m.description) + '</p>' +
      (m.personal ? '<div class="note-paper"><p>' + ui.tpl(m.personal) + '</p></div>' : '') + '</div></article>';
    const modal = ui.modal({ cls: 'memory-modal', label: m.title, html });
    NOS.fx.sfx('open');

    const stack = modal.panel.querySelector('#memStack');
    function show(n) {
      idx = (n + photos.length) % photos.length;
      stack.querySelectorAll('.mem-pol').forEach((p) => {
        const i = +p.dataset.i, off = (i - idx + photos.length) % photos.length;
        p.style.setProperty('--o', off); p.classList.toggle('top', off === 0);
      });
      const c = modal.panel.querySelector('#mCount'); if (c) c.textContent = idx + 1 + ' / ' + photos.length;
    }
    show(0);
    const pr = modal.panel.querySelector('#mPrev'), nx = modal.panel.querySelector('#mNext');
    if (pr) { pr.onclick = () => show(idx - 1); nx.onclick = () => show(idx + 1); }
    stack.addEventListener('click', () => photos.length > 1 && show(idx + 1));

    if (!store.state.memoriesOpened[id]) {
      store.update((s) => { s.memoriesOpened[id] = Date.now(); });
      NOS.fx.burstAt(modal.panel, 8, 140);
      ui.toast('Recuerdo descubierto', { icon: 'camera' });
    }
  }

  function paint(el) {
    const list = sorted(), opened = store.state.memoriesOpened;
    const n = Object.keys(opened).length;
    el.querySelector('#memCount').textContent = n + ' de ' + cfg.memories.length + ' recuerdos descubiertos';
    el.querySelector('#memBar').style.width = (n / cfg.memories.length) * 100 + '%';
    el.querySelectorAll('.mem-card').forEach((c) => c.classList.toggle('seen', !!opened[c.dataset.id]));
    return list;
  }

  NOS.register('story', {
    mount(el) {
      const list = sorted();
      el.innerHTML = '<div class="wrap">' + ui.head('Nuestra historia', 'Lo que fuimos viviendo', 'Cada tarjeta es un recuerdo. Tocala para abrirla.') +
        '<div class="card mem-progress"><span id="memCount"></span><div class="bar"><i id="memBar"></i></div></div>' +
        '<ol class="timeline">' + list.map((m, i) =>
          '<li class="tl-item ' + (i % 2 ? 'right' : 'left') + '"><span class="tl-dot" aria-hidden="true"></span>' +
          '<button class="mem-card" data-id="' + m.id + '" style="--tilt:' + (i % 2 ? 1.2 : -1.2) + 'deg">' +
          '<span class="mem-thumb">' + ui.photo(m.photos && m.photos[0], m.title, m.title) + '</span>' +
          '<span class="mem-body"><small>' + (m.hideDate ? '' : ui.fmtDate(m.date)) + (m.sample ? ' <em class="tag-sample">Ejemplo</em>' : '') + '</small><b>' + ui.esc(m.title) + '</b><span>' + ui.esc(m.summary) + '</span><i class="mem-hint">' + ui.icon('sparkles', 14) + ' Abrir recuerdo</i></span>' +
          '<span class="seen-badge" aria-label="Descubierto">' + ui.icon('check', 12) + '</span></button></li>').join('') + '</ol>' +
        '<div class="tl-end">' + ui.icon('heart', 22) + '<p>Y lo que falta escribir…</p></div></div>';
      el.addEventListener('click', (e) => { const c = e.target.closest('.mem-card'); if (c) open(c.dataset.id); });
      /* Aparición al hacer scroll */
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
        el.querySelectorAll('.tl-item').forEach((i) => io.observe(i));
      } else el.querySelectorAll('.tl-item').forEach((i) => i.classList.add('in'));
    },
    enter(el) { paint(el); },
    refresh(el) { paint(el); }
  });

  NOS.memories = { open, find, random: () => ui.rand(cfg.memories) };
})();
