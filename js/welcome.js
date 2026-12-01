/* welcome.js — Pantalla de acceso opcional y bienvenida cinematográfica. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;

  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();

  /* ---------- Acceso con contraseña (no es seguridad real) ---------- */
  function gate() {
    return new Promise((resolve) => {
      const a = cfg.access, root = document.getElementById('gate');
      root.hidden = false;
      root.innerHTML =
        '<div class="gate-card"><div class="gate-heart">' + ui.icon('lock', 30) + '</div><h1 class="display">' + ui.esc(a.title) + '</h1><p class="muted">' + ui.esc(a.prompt) + '</p>' +
        '<form id="gateForm" autocomplete="off"><label class="sr-only" for="gatePw">Contraseña</label><input id="gatePw" type="password" placeholder="' + ui.esc(a.placeholder) + '" autocomplete="off" autocapitalize="none" spellcheck="false" data-autofocus><button class="btn" type="submit">Entrar</button></form>' +
        '<p class="gate-msg" id="gateMsg" aria-live="polite"></p></div>';
      let tries = 0;
      const form = root.querySelector('#gateForm'), input = root.querySelector('#gatePw'), msg = root.querySelector('#gateMsg');
      setTimeout(() => input.focus(), 100);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (norm(input.value) === norm(a.password)) {
          store.update((s) => { s.authed = true; });
          NOS.fx.sfx('chime');
          root.classList.add('leaving');
          setTimeout(() => { root.hidden = true; root.classList.remove('leaving'); resolve(); }, 600);
        } else {
          tries++; NOS.fx.sfx('wrong');
          input.value = ''; form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
          msg.textContent = tries >= 3 && a.hint ? a.hint : 'Mmm, esa no es. Probá de nuevo.';
        }
      });
    });
  }

  /* ---------- Bienvenida ---------- */
  function welcome() {
    return new Promise((resolve) => {
      const w = cfg.welcome, root = document.getElementById('welcome');
      root.hidden = false; root.className = 'welcome';
      const words = (t, start) => t.split(' ').map((x, i) => '<span class="w" style="--d:' + (start + i * 0.18).toFixed(2) + 's">' + ui.esc(x) + '</span>').join(' ');
      const l1 = w.lines[0] || '', l2 = w.lines[1] || '';
      const t1 = 0.6, t2 = t1 + l1.split(' ').length * 0.18 + 0.5, t3 = t2 + l2.split(' ').length * 0.18 + 0.9, t4 = t3 + 1.2;
      root.innerHTML =
        '<div class="welcome-inner">' +
        '<div class="w-lines"><p class="w-line">' + words(l1, t1) + '</p><p class="w-line">' + words(l2, t2) + '</p>' +
        '<p class="w-closing" style="--d:' + t3 + 's">' + ui.tpl(w.closing) + '</p></div>' +
        '<div class="w-meta" style="--d:' + t4 + 's"><h1 class="w-name">' + ui.esc(cfg.herName) + '</h1>' +
        '<p class="w-date">' + ui.esc(cfg.importantDate.label) + ' · ' + ui.fmtDate(cfg.importantDate.date) + '</p>' +
        '<div class="w-counter" id="wCounter" aria-label="Tiempo juntos"></div></div>' +
        '<div class="w-heart" style="--d:' + (t4 + 0.4) + 's"><div class="big-heart" aria-hidden="true">' + ui.icon('heart', 100) + '</div></div>' +
        '<button class="btn btn-lg w-btn" id="wEnter" style="--d:' + (t4 + 1) + 's" data-autofocus>' + ui.esc(w.button) + '</button>' +
        '</div><div class="w-flash" aria-hidden="true"></div>';

      const counter = root.querySelector('#wCounter');
      const tick = () => {
        const t = ui.since(cfg.startDate);
        const cell = (n, l) => '<div><b>' + String(n).padStart(2, '0') + '</b><small>' + l + '</small></div>';
        counter.innerHTML = t.future ? '<div class="w-future">Nuestra historia está por empezar</div>' :
          cell(t.years, t.years === 1 ? 'año' : 'años') + cell(t.months, t.months === 1 ? 'mes' : 'meses') + cell(t.days, t.days === 1 ? 'día' : 'días') + cell(t.hours, 'hs') + cell(t.minutes, 'min') + cell(t.seconds, 'seg');
      };
      tick(); const iv = setInterval(tick, 1000);

      const btn = root.querySelector('#wEnter');
      btn.addEventListener('click', async () => {
        btn.disabled = true; clearInterval(iv);
        NOS.fx.sfx('chime');
        NOS.fx.confetti({ count: 70 });
        root.classList.add('leaving');
        await ui.sleep(NOS.fx.reduced() ? 150 : 1500);
        store.update((s) => { s.welcomed = true; });
        root.hidden = true; root.className = 'welcome';
        resolve();
      });
    });
  }

  NOS.welcome = { gate, show: welcome };
})();
