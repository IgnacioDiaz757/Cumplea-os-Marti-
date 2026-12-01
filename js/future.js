/* future.js — Nuestro futuro: fondo propio, tarjetas que aparecen al hacer scroll y promesas. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, cfg } = NOS;

  NOS.register('future', {
    mount(el) {
      const f = cfg.future;
      el.innerHTML = '<div class="future-sky" aria-hidden="true"><i></i><i></i><i></i></div><div class="wrap">' +
        '<header class="sec-head center"><p class="kicker">Nuestro futuro</p><h1 class="sec-title big">' + ui.esc(f.title) + '</h1><p class="sec-intro">' + ui.tpl(f.intro) + '</p></header>' +
        '<div class="future-path">' + f.cards.map((c, i) => '<article class="f-card ' + (i % 2 ? 'r' : 'l') + '"><span class="f-node" aria-hidden="true"></span><div><small>0' + (i + 1) + '</small><h2>' + ui.esc(c.title) + '</h2><p>' + ui.tpl(c.text) + '</p></div></article>').join('') + '</div>' +
        '<section class="promises"><h2 class="display center">Mis promesas</h2><ul>' + f.promises.map((p, i) => '<li style="--i:' + i + '">' + ui.icon('heart', 16) + '<span>' + ui.tpl(p) + '</span></li>').join('') + '</ul></section></div>';
      const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.2 }) : null;
      el.querySelectorAll('.f-card, .promises li').forEach((n) => (io ? io.observe(n) : n.classList.add('in')));
    }
  });
})();
