/* app.js — Arranque de la plataforma: carga → acceso → bienvenida → app. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;

  const $ = (id) => document.getElementById(id);

  function wireChrome() {
    $('brand').addEventListener('click', () => { if (NOS.nav.current !== 'dashboard') NOS.nav.go('dashboard'); });
    $('btnSettings').addEventListener('click', () => NOS.settings.open());
    $('btnMusic').addEventListener('click', () => {
      if (!(cfg.songs || []).length) { NOS.nav.go('music'); return; }
      NOS.music.toggle();
    });
    document.addEventListener('nos:music', (e) => {
      const b = $('btnMusic'); b.classList.toggle('on', e.detail.playing);
      b.innerHTML = ui.icon(e.detail.playing ? 'volume' : 'mute', 20);
      b.setAttribute('aria-label', e.detail.playing ? 'Pausar música' : 'Reproducir música');
    });
    const vol = $('volRange'); vol.value = store.state.settings.volume;
    vol.addEventListener('input', () => { store.update((s) => { s.settings.volume = +vol.value; }, true); NOS.music.setVolume(+vol.value); });
    const toTop = $('toTop');
    window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 600), { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: NOS.fx.reduced() ? 'auto' : 'smooth' }));
    $('btnMusic').innerHTML = ui.icon('mute', 20); $('btnSettings').innerHTML = ui.icon('sliders', 20); toTop.innerHTML = ui.icon('up', 20);
    $('brandHeart').innerHTML = ui.icon('heart', 20);
  }

  function showApp(animate) {
    const app = $('app'); app.hidden = false;
    if (animate) { app.classList.remove('reveal'); void app.offsetWidth; app.classList.add('reveal'); }
    NOS.nav.render(NOS.nav.fromHash() || 'dashboard');
    NOS.progress.paintBar();
  }

  async function boot() {
    NOS.fx.init();
    NOS.nav.build();
    wireChrome();
    NOS.progress.watch();
    NOS.secrets.init();
    store.on(() => NOS.nav.refresh());

    /* Pantalla de carga personalizada (mínimo 1.4 s para que se disfrute) */
    const loadName = document.getElementById('loadName'); if (loadName) loadName.textContent = cfg.herName;
    await Promise.all([ui.sleep(1400), document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, ui.sleep(2500)]) : Promise.resolve()]);
    const loader = $('loader'); loader.classList.add('done');
    setTimeout(() => loader.remove(), 800);

    if (cfg.access.enabled && !store.state.authed) await NOS.welcome.gate();
    if (!store.state.welcomed) { await NOS.welcome.show(); showApp(true); }
    else showApp(true);
  }

  NOS.app = {
    async replayWelcome() {
      $('app').hidden = true;
      await NOS.welcome.show();
      showApp(true);
    }
  };

  window.addEventListener('DOMContentLoaded', () => { boot().catch((e) => { console.error(e); const l = $('loader'); if (l) l.remove(); $('app').hidden = false; }); });
})();
