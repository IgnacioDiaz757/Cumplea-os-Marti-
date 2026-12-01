/* easter-eggs.js — Secretos escondidos. Los disparadores viven acá; el contenido, en config.js. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;

  const secrets = (NOS.secrets = {
    find(id) {
      const s = cfg.secrets.find((x) => x.id === id);
      if (!s || store.state.secrets[id]) return false;
      store.update((st) => { st.secrets[id] = Date.now(); });
      const n = Object.keys(store.state.secrets).length;
      NOS.fx.sfx('chime'); NOS.fx.confetti({ count: 100 });
      ui.toast('¡Encontraste un secreto! (' + n + '/' + cfg.secrets.length + ')', { icon: 'sparkles', duration: 4500 });
      const m = ui.modal({
        cls: 'reward-modal', label: s.title,
        html: '<div class="reward"><div class="gift-ico">' + ui.icon('sparkles', 34) + '</div><p class="kicker">Secreto ' + n + ' de ' + cfg.secrets.length + '</p><h2 class="display">' + ui.esc(s.title) + '</h2><p class="gift-text">' + ui.tpl(s.message) + '</p>' +
          (s.photo ? ui.polaroid(s.photo, '', 2, 'Foto secreta') : '') + '<button class="btn" id="scOk" data-autofocus>Guardar secreto</button></div>'
      });
      m.panel.querySelector('#scOk').onclick = () => m.close();
      return true;
    },
    init() { /* Secretos desactivados: se reemplazan por un juego. */ }
  });
})();
