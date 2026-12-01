/* music.js — Nuestra playlist: reproductor propio con MP3 locales (assets/music). Nunca suena solo. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;

  const songs = cfg.songs || [];
  const audio = new Audio(); audio.preload = 'none';
  let idx = 0, loaded = -1, root = null;
  const missing = {};
  const fmt = (s) => (isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00');

  function load(i) {
    idx = (i + songs.length) % songs.length;
    if (loaded !== idx) { audio.src = songs[idx].file; loaded = idx; }
    audio.volume = store.state.settings.volume;
  }

  function play() {
    if (!songs.length) { ui.toast('Todavía no hay canciones cargadas.', { icon: 'music' }); return; }
    if (loaded < 0) load(idx);
    audio.volume = store.state.settings.volume;
    const p = audio.play(); if (p && p.catch) p.catch(() => fail());
    store.update((s) => { s.songsPlayed[songs[idx].id] = true; }, true);
  }
  function pause() { audio.pause(); }
  function toggle() { audio.paused ? play() : pause(); }
  function go(i) { const was = !audio.paused; load(i); paint(); if (was || true) play(); }
  function fail() {
    missing[idx] = true; paint();
    ui.toast('Falta el archivo ' + songs[idx].file, { icon: 'music', duration: 5000 });
  }

  audio.addEventListener('error', () => { if (loaded >= 0) fail(); });
  audio.addEventListener('play', () => { notify(); paint(); });
  audio.addEventListener('pause', () => { notify(); paint(); });
  audio.addEventListener('ended', () => { go(idx + 1); });
  audio.addEventListener('timeupdate', () => {
    if (!root) return;
    const f = root.querySelector('#mFill'), t = root.querySelector('#mTime'), r = root.querySelector('#mSeek');
    if (audio.duration) { const p = (audio.currentTime / audio.duration) * 100; f.style.width = p + '%'; r.value = p; t.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration); }
  });

  function notify() { document.dispatchEvent(new CustomEvent('nos:music', { detail: { playing: !audio.paused } })); }

  function paint() {
    if (!root) return;
    const s = songs[idx], playing = !audio.paused;
    if (!s) return;
    root.querySelector('#mTitle').textContent = s.title;
    root.querySelector('#mArtist').textContent = s.artist;
    root.querySelector('#mWhy').textContent = s.why || '';
    root.querySelector('#mCover').innerHTML = ui.photo(s.cover, s.title, s.title);
    root.querySelector('#mPlayer').classList.toggle('playing', playing);
    root.querySelector('#mPlay').innerHTML = ui.icon(playing ? 'pause' : 'play', 28);
    root.querySelector('#mPlay').setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir');
    root.querySelector('#mMissing').hidden = !missing[idx];
    root.querySelectorAll('.song').forEach((b, n) => {
      b.classList.toggle('on', n === idx); b.classList.toggle('missing', !!missing[n]);
      b.setAttribute('aria-current', n === idx ? 'true' : 'false');
    });
  }

  NOS.music = { play, pause, toggle, get playing() { return !audio.paused; }, setVolume(v) { audio.volume = v; } };

  NOS.register('music', {
    mount(el) {
      root = el;
      el.innerHTML = '<div class="wrap narrow">' + ui.head('Nuestra playlist', 'La banda sonora de nosotros', 'Tocá play cuando quieras. Nada suena solo.') +
        '<div class="card player" id="mPlayer"><div class="vinyl"><div class="cover" id="mCover"></div></div>' +
        '<div class="p-info"><h2 class="display" id="mTitle"></h2><p class="muted" id="mArtist"></p><div class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div>' +
        '<div class="p-seek"><div class="bar"><i id="mFill"></i></div><input type="range" id="mSeek" min="0" max="100" step="0.1" value="0" aria-label="Posición de la canción"><span id="mTime">0:00 / 0:00</span></div>' +
        '<div class="p-ctrl"><button class="icon-btn lg" id="mPrev" aria-label="Anterior">' + ui.icon('prev', 24) + '</button><button class="play-btn" id="mPlay" aria-label="Reproducir"></button><button class="icon-btn lg" id="mNext" aria-label="Siguiente">' + ui.icon('next', 24) + '</button></div>' +
        '<p class="p-missing" id="mMissing" hidden>Este MP3 todavía no está cargado: copialo en <code>assets/music/</code> con el nombre que figura en config.js.</p>' +
        '<blockquote class="p-why" id="mWhy"></blockquote></div>' +
        '<ol class="song-list">' + songs.map((s, n) => '<li><button class="song" data-n="' + n + '"><span class="song-n">' + (n + 1) + '</span><span class="song-t"><b>' + ui.esc(s.title) + '</b><small>' + ui.esc(s.artist) + '</small></span>' + ui.icon('play', 16) + '</button></li>').join('') + '</ol></div>';
      if (songs.length) load(0);
      el.querySelector('#mPlay').onclick = toggle;
      el.querySelector('#mPrev').onclick = () => go(idx - 1);
      el.querySelector('#mNext').onclick = () => go(idx + 1);
      el.querySelector('#mSeek').addEventListener('input', (e) => { if (audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration; });
      el.querySelectorAll('.song').forEach((b) => b.addEventListener('click', () => go(+b.dataset.n)));
      paint();
    }
  });
})();
