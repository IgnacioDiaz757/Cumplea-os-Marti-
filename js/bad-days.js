/* bad-days.js — Espacio para los días difíciles + reproductor de audios. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;
  let stageTimer = null;

  /* ---------- Reproductor de audio visual (mensajes de voz) ---------- */
  ui.audioPlayer = function (src, label) {
    const el = ui.el('<div class="voice"><button class="voice-btn" aria-label="Reproducir">' + ui.icon('play', 22) + '</button>' +
      '<div class="voice-main"><div class="voice-wave" aria-hidden="true">' + Array.from({ length: 28 }, (_, i) => '<i style="--h:' + (22 + Math.abs(Math.sin(i * 1.7)) * 70).toFixed(0) + '%;--d:' + (i % 7) * 0.09 + 's"></i>').join('') + '</div>' +
      '<div class="voice-meta"><span class="voice-label">' + ui.esc(label || 'Mensaje de voz') + '</span><span class="voice-time">0:00</span></div>' +
      '<div class="bar voice-bar"><i></i></div></div></div>');
    const audio = new Audio(); audio.preload = 'none'; audio.src = src;
    const btn = el.querySelector('.voice-btn'), fill = el.querySelector('.voice-bar i'), time = el.querySelector('.voice-time');
    const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    btn.onclick = () => {
      if (audio.paused) {
        if (NOS.music) NOS.music.pause();
        audio.volume = store.state.settings.volume; audio.play().catch(() => fail());
      } else audio.pause();
    };
    const fail = () => { el.classList.add('missing'); time.textContent = 'Audio pendiente'; el.querySelector('.voice-label').textContent = 'Poné tu audio en ' + src; };
    audio.addEventListener('error', fail);
    audio.addEventListener('play', () => { el.classList.add('playing'); btn.innerHTML = ui.icon('pause', 22); btn.setAttribute('aria-label', 'Pausar'); });
    audio.addEventListener('pause', () => { el.classList.remove('playing'); btn.innerHTML = ui.icon('play', 22); btn.setAttribute('aria-label', 'Reproducir'); });
    audio.addEventListener('ended', () => { el.classList.remove('playing'); fill.style.width = '0'; });
    audio.addEventListener('timeupdate', () => { if (audio.duration) { fill.style.width = (audio.currentTime / audio.duration) * 100 + '%'; time.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration); } });
    el.stop = () => audio.pause();
    return el;
  };

  let activePlayer = null;

  function show(el, d) {
    const stage = el.querySelector('#bdStage');
    clearInterval(stageTimer);
    if (activePlayer) { activePlayer.stop(); activePlayer = null; }
    store.update((s) => { s.badDay[d.id] = (s.badDay[d.id] || 0) + 1; }, true);
    const msg = ui.rand(d.messages);
    let art = '';
    switch (d.anim) {
      case 'breathe':
        art = '<div class="breathe"><div class="b-circle"></div><span id="bText">Inhalá…</span></div>'; break;
      case 'pop':
        art = '<div class="pop-zone"><button class="pop-bubble" id="popB" aria-label="Tocá para descargar"><span id="popN">8</span></button><p class="muted" id="popT">Tocá la burbuja hasta que se vaya</p></div>'; break;
      case 'memory': {
        const m = NOS.memories.random();
        art = '<button class="polaroid-btn" data-open-memory="' + m.id + '">' + ui.polaroid(m.photos && m.photos[0], m.title, -2, m.title) + '</button>'; break;
      }
      case 'miss': {
        const t = ui.since(cfg.startDate);
        art = '<div class="miss"><b>' + (t.future ? '' : t.totalDays) + '</b><span>días de nosotros</span>' + (d.photo ? ui.polaroid(d.photo, '', 2, 'Una foto nuestra') : '') + '</div>'; break;
      }
      case 'voice': art = '<div id="voiceSlot"></div>'; break;
      case 'sparkle': art = '<div class="sparkle-art">' + ui.icon('sun', 64) + '</div>'; break;
      default: art = '<div class="hearts-art">' + ui.icon('heart', 64) + '</div>';
    }
    stage.innerHTML = '<div class="bd-panel anim-' + d.anim + '"><h2 class="display">' + ui.esc(d.title) + '</h2>' + art +
      '<p class="bd-msg">' + ui.tpl(msg) + '</p>' + (d.messages.length > 1 ? '<button class="btn btn-ghost btn-sm" id="bdMore">' + ui.icon('shuffle', 16) + ' Otro mensaje</button>' : '') + '</div>';
    stage.classList.remove('in'); void stage.offsetWidth; stage.classList.add('in');
    const panel = stage.querySelector('.bd-panel');
    stage.scrollIntoView({ behavior: NOS.fx.reduced() ? 'auto' : 'smooth', block: 'nearest' });

    const more = stage.querySelector('#bdMore'); if (more) more.onclick = () => show(el, d);
    if (d.anim === 'breathe') {
      const txt = stage.querySelector('#bText'); let inh = true;
      stageTimer = setInterval(() => { inh = !inh; txt.textContent = inh ? 'Inhalá…' : 'Exhalá…'; }, 4000);
    }
    if (d.anim === 'hearts') {
      let n = 0; const r = panel.getBoundingClientRect();
      stageTimer = setInterval(() => { const q = panel.getBoundingClientRect(); NOS.fx.burstHearts(q.left + q.width / 2, q.top + q.height / 2, 4, 130); if (++n > 8) clearInterval(stageTimer); }, 450);
    }
    if (d.anim === 'sparkle') { NOS.fx.confetti({ count: 50, hearts: false }); NOS.fx.sfx('success'); }
    if (d.anim === 'pop') {
      const b = stage.querySelector('#popB'), nn = stage.querySelector('#popN'); let left = 8;
      b.onclick = () => {
        left--; NOS.fx.sfx('pop'); NOS.fx.burstAt(b, 3, 50);
        if (left <= 0) { b.classList.add('gone'); stage.querySelector('#popT').textContent = 'Listo. Respirá. Lo peor ya pasó.'; NOS.fx.sfx('success'); }
        else { nn.textContent = left; b.style.transform = 'scale(' + (0.5 + left / 16) + ')'; }
      };
    }
    if (d.anim === 'voice') { activePlayer = ui.audioPlayer(d.audio, 'Mensaje de ' + cfg.myName); stage.querySelector('#voiceSlot').appendChild(activePlayer); }
  }

  NOS.register('badday', {
    mount(el) {
      el.innerHTML = '<div class="wrap narrow calm">' + ui.head('Un lugar tranquilo', 'Cuando tengas un día difícil', 'No hace falta que lo expliques. Elegí lo que necesites ahora.') +
        '<div class="bd-grid">' + cfg.badDay.map((d) => '<button class="bd-btn" data-id="' + d.id + '">' + ui.icon(d.icon, 22) + '<span>' + ui.esc(d.label) + '</span></button>').join('') + '</div>' +
        '<div class="bd-stage" id="bdStage" aria-live="polite"></div></div>';
      el.addEventListener('click', (e) => {
        const b = e.target.closest('.bd-btn'); if (!b) return;
        el.querySelectorAll('.bd-btn').forEach((x) => x.classList.toggle('on', x === b));
        NOS.fx.sfx('tap'); show(el, cfg.badDay.find((x) => x.id === b.dataset.id));
      });
    },
    leave() { clearInterval(stageTimer); if (activePlayer) activePlayer.stop(); }
  });
})();
