/* settings.js — Ajustes: sonido, volumen, movimiento reducido, lectura, bienvenida y reinicio. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;

  function open() {
    const s = store.state.settings;
    const m = ui.modal({
      cls: 'settings', label: 'Ajustes',
      html: '<h2 class="h2">Ajustes</h2>' +
        '<label class="set-row"><span><b>Efectos de sonido</b><small>Sonidos suaves al tocar</small></span><input type="checkbox" class="switch" id="setSfx" ' + (s.sfx ? 'checked' : '') + '></label>' +
        '<label class="set-row col"><span><b>Volumen</b><small>Música, audios y efectos</small></span><input type="range" id="setVol" min="0" max="1" step="0.05" value="' + s.volume + '" aria-label="Volumen"></label>' +
        '<label class="set-row"><span><b>Reducir animaciones</b><small>Más tranquilo y liviano para el dispositivo</small></span><input type="checkbox" class="switch" id="setMotion" ' + (NOS.fx.reduced() ? 'checked' : '') + '></label>' +
        '<div class="set-row"><span><b>Bienvenida</b><small>Volver a ver la pantalla de inicio</small></span><button class="btn btn-ghost btn-sm" id="setWelcome">Ver otra vez</button></div>' +
        '<div class="set-row"><span><b>Reiniciar mi recorrido</b><small>Borra el progreso guardado en este dispositivo</small></span><button class="btn btn-ghost btn-sm danger" id="setReset">Reiniciar</button></div>' +
        '<p class="muted small">' + (store.persistent ? 'Tu progreso se guarda solo en este navegador.' : 'Tu navegador no permite guardar el progreso (modo privado).') + '</p>'
    });
    const p = m.panel;
    p.querySelector('#setSfx').onchange = (e) => { store.update((x) => { x.settings.sfx = e.target.checked; }, true); NOS.fx.sfx('tap'); };
    p.querySelector('#setVol').oninput = (e) => { store.update((x) => { x.settings.volume = +e.target.value; }, true); NOS.music && NOS.music.setVolume(+e.target.value); };
    p.querySelector('#setMotion').onchange = (e) => { store.update((x) => { x.settings.reduceMotion = e.target.checked; }, true); NOS.fx.applyMotion(); };
    p.querySelector('#setWelcome').onclick = () => { m.close(); NOS.app.replayWelcome(); };
    const r = p.querySelector('#setReset'); let armed = false;
    r.onclick = () => {
      if (!armed) { armed = true; r.textContent = '¿Seguro? Tocá de nuevo'; setTimeout(() => { armed = false; r.textContent = 'Reiniciar'; }, 4000); return; }
      NOS.music && NOS.music.pause();
      store.reset(); m.close(); ui.toast('Recorrido reiniciado', { icon: 'replay' }); NOS.nav.go('dashboard'); NOS.nav.render('dashboard');
    };
  }

  NOS.settings = { open };
})();
