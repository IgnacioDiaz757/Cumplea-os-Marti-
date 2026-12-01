/* finale.js — Siempre te elegiría: el final cinematográfico del recorrido. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;
  let run = 0;

  function intro(el) {
    run++;
    el.innerHTML = '<div class="finale-screen"><div class="fin-center">' +
      '<div class="fin-heart" aria-hidden="true">' + ui.icon('heart', 90) + '</div>' +
      '<p class="kicker">Siempre te elegiría</p><h1 class="display fin-title">Llegaste hasta acá</h1>' +
      '<p class="muted">' + ui.tpl(store.state.finale.seen ? 'Esto siempre va a estar para vos.' : 'Antes de terminar, quiero decirte algo.') + '</p>' +
      '<button class="btn btn-lg" id="finGo" data-autofocus>' + (store.state.finale.seen ? 'Volver a leerlo' : 'Leer la carta final') + '</button>' +
      '<button class="btn btn-ghost" data-go="dashboard">Volver al inicio</button></div></div>';
    el.querySelector('#finGo').onclick = () => cinema(el);
  }

  async function cinema(el) {
    const my = ++run, f = cfg.finale, fast = NOS.fx.reduced();
    let skipped = false;
    const wait = async (ms) => {
      const end = Date.now() + (fast ? Math.min(ms, 400) : ms);
      while (Date.now() < end && !skipped && my === run) await ui.sleep(80);
    };
    el.innerHTML = '<div class="finale-screen playing"><button class="fin-skip btn btn-ghost btn-sm" id="finSkip">Saltar</button>' +
      '<div class="fin-center"><div class="fin-heart big" id="finHeart" aria-hidden="true">' + ui.icon('heart', 120) + '</div><div class="fin-text" id="finText" aria-live="polite"></div></div></div>';
    el.querySelector('#finSkip').onclick = () => { skipped = true; };
    const box = el.querySelector('#finText');
    NOS.fx.sfx('chime');
    await wait(1800);

    for (let i = 0; i < f.paragraphs.length; i++) {
      if (my !== run) return;
      const p = document.createElement('p'); p.className = 'fin-p' + (i === f.paragraphs.length - 1 ? ' last' : '');
      p.innerHTML = ui.tpl(f.paragraphs[i]);
      box.appendChild(p); requestAnimationFrame(() => p.classList.add('in'));
      if (i < f.paragraphs.length - 1) {
        await wait(5200 + f.paragraphs[i].length * 22);
        if (box.children.length > 1) box.children[box.children.length - 2].classList.add('fade');
      }
    }
    await wait(4200);
    if (my !== run) return;
    box.innerHTML = '';
    el.querySelector('#finHeart').classList.add('glow');
    NOS.fx.confetti({ count: 90 }); NOS.fx.sfx('success');
    box.innerHTML = '<h2 class="display fin-closing">' + ui.esc(f.closing) + '</h2><p class="fin-sign">' + ui.esc(f.signature) + '</p>' +
      '<div class="btn-row fin-actions"><button class="btn btn-ghost" id="finAgain">' + ui.icon('replay', 18) + ' Volver a leer</button><button class="btn" data-go="dashboard">Volver al inicio</button></div>';
    requestAnimationFrame(() => box.classList.add('closing-in'));
    box.querySelector('#finAgain').onclick = () => cinema(el);
    if (!store.state.finale.seen) store.update((s) => { s.finale.seen = true; });
  }

  NOS.register('finale', {
    mount() {},
    enter(el) { intro(el); },
    leave() { run++; }
  });
})();
