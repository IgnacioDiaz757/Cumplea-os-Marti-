/* album.js — Nuestros momentos: galería Polaroid con filtros, lightbox y video. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;
  let cat = 'all', list = [];

  const items = () => cfg.album.items.slice().sort((a, b) => ui.parseDate(b.date) - ui.parseDate(a.date));
  const catName = (id) => (cfg.album.categories.find((c) => c.id === id) || {}).label || '';

  function mediaHtml(it) {
    if (it.type === 'video') {
      return '<video controls playsinline preload="metadata" src="' + ui.esc(it.src) + '" onerror="this.outerHTML=NOS.ui.placeholder(\'Tu video acá\')"></video>';
    }
    return ui.photo(it.src, it.caption, it.caption);
  }

  function lightbox(start) {
    let i = start, sx = null;
    const modal = ui.modal({
      cls: 'lightbox', label: 'Galería',
      html: '<div class="lb"><button class="icon-btn lb-nav prev" aria-label="Anterior">' + ui.icon('left', 22) + '</button><figure class="lb-fig" id="lbFig"></figure><button class="icon-btn lb-nav next" aria-label="Siguiente">' + ui.icon('right', 22) + '</button></div>',
      onKey: (e) => { if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); }
    });
    const fig = modal.panel.querySelector('#lbFig');
    function draw(dir) {
      const it = list[i];
      fig.className = 'lb-fig'; void fig.offsetWidth; fig.className = 'lb-fig swap' + (dir > 0 ? ' fwd' : dir < 0 ? ' back' : '');
      fig.innerHTML = '<div class="lb-media">' + mediaHtml(it) + '</div><figcaption><small>' + (it.hideDate ? '' : ui.fmtDate(it.date) + ' · ') + ui.esc(catName(it.cat)) + '</small><p>' + ui.tpl(it.caption) + '</p><span class="lb-count">' + (i + 1) + ' / ' + list.length + '</span></figcaption>';
      if (!store.state.photosSeen[it.id]) store.update((s) => { s.photosSeen[it.id] = true; }, true);
    }
    function go(d) { i = (i + d + list.length) % list.length; draw(d); NOS.fx.sfx('tap'); }
    modal.panel.querySelector('.prev').onclick = () => go(-1);
    modal.panel.querySelector('.next').onclick = () => go(1);
    modal.panel.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    modal.panel.addEventListener('pointerup', (e) => { if (sx !== null && !e.target.closest('video,button')) { const dx = e.clientX - sx; if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1); } sx = null; });
    draw(0);
  }

  function paint(el) {
    list = items().filter((x) => cat === 'all' || x.cat === cat);
    el.querySelector('#albChips').innerHTML = [{ id: 'all', label: 'Todo' }].concat(cfg.album.categories).map((c) => '<button class="chip' + (cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" aria-pressed="' + (cat === c.id) + '">' + ui.esc(c.label) + '</button>').join('');
    el.querySelector('#albGrid').innerHTML = list.map((it, n) =>
      '<button class="alb-item" data-n="' + n + '" style="--tilt:' + [-2.4, 1.6, -1, 2.2, -1.8][n % 5] + 'deg;--i:' + n + '" aria-label="Abrir: ' + ui.esc(it.caption) + '"><figure class="polaroid"><div class="photo">' + (it.type === 'video' ? '<div class="photo-ph vid">' + ui.icon('play', 34) + '<span>Video</span></div>' : ui.photo(it.src, it.caption, it.caption).replace(/^<div class="photo">|<\/div>$/g, '')) + '</div><figcaption><b>' + ui.esc(it.caption) + '</b><small>' + ui.fmtDate(it.date, { month: 'short', year: 'numeric' }) + '</small></figcaption></figure></button>').join('') || '<p class="muted">No hay fotos en esta categoría todavía.</p>';
  }

  NOS.register('album', {
    mount(el) {
      el.innerHTML = '<div class="wrap">' + ui.head('Nuestros momentos', 'Un álbum para mirar despacio', 'Tocá una foto para verla grande. Deslizá para pasar a la siguiente.') +
        '<div class="chips scroll-x" id="albChips" role="group" aria-label="Categorías"></div><div class="alb-grid" id="albGrid"></div></div>';
      el.addEventListener('click', (e) => {
        const c = e.target.closest('.chip'); if (c) { cat = c.dataset.cat; paint(el); return; }
        const a = e.target.closest('.alb-item'); if (a) lightbox(+a.dataset.n);
      });
    },
    enter(el) { paint(el); }
  });
})();
