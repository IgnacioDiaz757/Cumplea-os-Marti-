/* dreams.js — Nuestros sueños: tarjetas que se cumplen. Se pueden agregar nuevos sueños (se guardan en el navegador). */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;
  let cat = 'all';

  function all() {
    const cats = cfg.dreams.categories;
    const items = [];
    cats.forEach((c) => c.items.forEach((it) => items.push({ id: c.id + ':' + it.id, cat: c.id, text: it.text, icon: c.icon })));
    store.state.dreams.custom.forEach((it) => items.push({ id: it.id, cat: it.cat, text: it.text, icon: 'sparkles', custom: true }));
    return items;
  }

  function paint(el) {
    const done = store.state.dreams.done, items = all(), t = NOS.progress.dreamTotals();
    el.querySelector('#dreamRing').innerHTML = ui.ring(t.total ? (t.done / t.total) * 100 : 0, 96, t.done + '/' + t.total);
    const catLabel = (id) => (cfg.dreams.categories.find((c) => c.id === id) || {}).label || '';
    el.querySelector('#dreamChips').innerHTML = [{ id: 'all', label: 'Todos' }].concat(cfg.dreams.categories).map((c) => '<button class="chip' + (cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" aria-pressed="' + (cat === c.id) + '">' + ui.esc(c.label) + '</button>').join('');
    el.querySelector('#dreamGrid').innerHTML = items.filter((x) => cat === 'all' || x.cat === cat).map((x) =>
      '<button class="dream' + (done[x.id] ? ' done' : '') + '" data-id="' + ui.esc(x.id) + '" aria-pressed="' + !!done[x.id] + '"><span class="dream-ico">' + ui.icon(done[x.id] ? 'check' : x.icon, 20) + '</span><span class="dream-txt"><small>' + ui.esc(catLabel(x.cat) || 'Nuestro') + '</small>' + ui.esc(x.text) + '</span><span class="dream-state">' + (done[x.id] ? 'Cumplido' : 'Por cumplir') + '</span></button>').join('');
    const sel = el.querySelector('#dreamCat');
    if (!sel.options.length) sel.innerHTML = cfg.dreams.categories.map((c) => '<option value="' + c.id + '">' + ui.esc(c.label) + '</option>').join('');
  }

  NOS.register('dreams', {
    mount(el) {
      el.innerHTML = '<div class="wrap">' + ui.head('Nuestros sueños', 'Lo que queremos vivir', 'Tocá un sueño cuando lo cumplamos. Y si se te ocurre uno nuevo, agregalo.') +
        '<div class="card dream-top"><div id="dreamRing"></div><div class="chips" id="dreamChips" role="group" aria-label="Categorías"></div></div>' +
        '<div class="dream-grid" id="dreamGrid"></div>' +
        '<form class="card dream-add" id="dreamForm"><h2 class="h3">Agregar un sueño nuevo</h2><div class="add-row"><label class="sr-only" for="dreamText">Sueño</label><input id="dreamText" maxlength="90" placeholder="Algo que quiero hacer con vos…" required><label class="sr-only" for="dreamCat">Categoría</label><select id="dreamCat"></select><button class="btn" type="submit">' + ui.icon('plus', 18) + ' Agregar</button></div></form></div>';
      el.addEventListener('click', (e) => {
        const ch = e.target.closest('.chip');
        if (ch) { cat = ch.dataset.cat; paint(el); return; }
        const d = e.target.closest('.dream'); if (!d) return;
        const id = d.dataset.id, was = !!store.state.dreams.done[id];
        store.update((s) => { if (was) delete s.dreams.done[id]; else s.dreams.done[id] = Date.now(); });
        paint(el);
        if (!was) {
          const n = el.querySelector('.dream[data-id="' + CSS.escape(id) + '"]');
          if (n) { n.classList.add('just'); NOS.fx.burstAt(n, 14, 120); NOS.fx.confetti({ count: 70, x: n.getBoundingClientRect().left + n.offsetWidth / 2, y: n.getBoundingClientRect().top }); }
          NOS.fx.sfx('success'); ui.toast('¡Un sueño menos por cumplir!', { icon: 'star' });
        }
      });
      el.querySelector('#dreamForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = el.querySelector('#dreamText'), v = input.value.trim(); if (!v) return;
        store.update((s) => { s.dreams.custom.push({ id: 'u' + Date.now(), cat: el.querySelector('#dreamCat').value, text: v }); });
        input.value = ''; paint(el); ui.toast('Sueño agregado', { icon: 'sparkles' }); NOS.fx.sfx('chime');
      });
    },
    enter(el) { paint(el); }
  });
})();
