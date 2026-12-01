/* mahjong.js — Mahjong solitario con fotos nuestras y figuras, en 5 niveles.
   Reglas: una ficha se puede retirar si NO tiene nada encima y tiene libre el lado izquierdo O el derecho.
   Superar el último nivel abre la "sorpresa secreta" de la cajita (store.state.games.secreta).
   El tablero siempre tiene solución: se arma "al revés", asignando cada par de figuras
   a dos fichas que en ese momento están libres. */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;
  const G = cfg.game || {};

  /* ---------- Figuras (SVG propios) ---------- */
  const SHAPES = [
    { id: 'corazon', c: '#E9759F', svg: '<path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2 0 3.7 1.1 5.3 3 1.6-1.9 3.3-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/>' },
    { id: 'estrella', c: '#F0B429', svg: '<polygon points="12,2.5 14.9,8.8 21.8,9.5 16.6,14.1 18.2,21 12,17.4 5.8,21 7.4,14.1 2.2,9.5 9.1,8.8"/>' },
    { id: 'luna', c: '#8E7BD6', svg: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>' },
    { id: 'sol', c: '#F28C38', svg: '<circle cx="12" cy="12" r="4.4"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></g>' },
    { id: 'flor', c: '#E65F9C', svg: '<g><circle cx="12" cy="6.2" r="3.6"/><circle cx="17.5" cy="10.2" r="3.6"/><circle cx="15.4" cy="16.7" r="3.6"/><circle cx="8.6" cy="16.7" r="3.6"/><circle cx="6.5" cy="10.2" r="3.6"/></g><circle cx="12" cy="12" r="2.6" fill="#FFF3C4"/>' },
    { id: 'diamante', c: '#3FA9C9', svg: '<path d="M12 2l8 10-8 10-8-10z"/>' },
    { id: 'trebol', c: '#3FAE6B', svg: '<g><circle cx="8.6" cy="8.6" r="4.1"/><circle cx="15.4" cy="8.6" r="4.1"/><circle cx="8.6" cy="15.4" r="4.1"/><circle cx="15.4" cy="15.4" r="4.1"/></g>' },
    { id: 'brillo', c: '#C56BD9', svg: '<path d="M12 2c.8 5.2 4.8 9.2 10 10-5.2.8-9.2 4.8-10 10-.8-5.2-4.8-9.2-10-10 5.2-.8 9.2-4.8 10-10z"/>' }
  ];

  /* ---------- Niveles ----------
     Unidades: x en medios-anchos de ficha, y en medias-alturas. Cada capa z se apoya sobre la anterior. */
  const R = (z, x0, x1, y0, y1) => { const o = []; for (let x = x0; x <= x1; x += 2) for (let y = y0; y <= y1; y += 2) o.push({ x, y, z }); return o; };
  const noCorners = (list, xmax, ymax) => list.filter((p) => !((p.x === 0 || p.x === xmax) && (p.y === 0 || p.y === ymax)));
  /* Capa dibujada con texto: '#' = ficha. ox/oy = posición de la primera columna/fila. */
  const M = (z, ox, oy, rows) => { const o = []; rows.forEach((row, r) => { for (let c = 0; c < row.length; c++) if (row[c] === '#') o.push({ x: ox + c * 2, y: oy + r * 2, z }); }); return o; };
  const LEVELS = [
    { name: 'Diamante', types: 8, tiles: [].concat(
      M(0, 0, 0, ['..##..', '.####.', '######', '.####.', '..##..']),
      M(1, 1, 1, ['..#..', '.###.', '.###.', '..#..']),
      M(2, 4, 2, ['##', '##'])) },
    { name: 'Corazón', types: 10, tiles: [].concat(
      M(0, 0, 0, ['.#..#.', '######', '######', '.####.', '..##..']),
      M(1, 1, 1, ['.#.#.', '#####', '.###.', '..#..']),
      M(2, 2, 2, ['####', '.##.']),
      M(3, 5, 3, ['#'])) },
    { name: 'Pirámide', types: 12, tiles: noCorners(R(0, 0, 10, 0, 10), 10, 10).concat(R(1, 3, 7, 3, 9), R(2, 4, 6, 4, 8), R(3, 5, 5, 5, 7)) },
    { name: 'Gran corazón', types: 15, tiles: [].concat(
      M(0, 0, 0, ['.##.##.', '#######', '#######', '#######', '.#####.', '..###..', '...#...']),
      M(1, 1, 1, ['.####.', '######', '######', '.####.', '..##..']),
      M(2, 2, 2, ['##.##', '#####', '.###.', '..#..']),
      M(3, 3, 3, ['####', '.##.']),
      M(4, 6, 4, ['#'])) },
    { name: 'El gran desafío', types: 18, tiles: R(0, 0, 10, 0, 12).concat(R(1, 1, 9, 1, 11), R(2, 2, 8, 2, 10), R(3, 3, 7, 3, 9), R(4, 4, 6, 4, 8)) }
  ];
  LEVELS.forEach((lv) => {
    if (lv.tiles.length % 2) lv.tiles.shift();
    lv.w = Math.max.apply(null, lv.tiles.map((t) => t.x)) + 2;
    lv.h = (Math.max.apply(null, lv.tiles.map((t) => t.y)) + 2) * 1.25;
  });

  /* ---------- Estado ---------- */
  let root, board, area, level = 0, over = false, score = 0, combo = 0, lastMatch = 0, shuffles = 3, leftAt = 0, tiles = [], sel = -1, history = [], moves = 0, t0 = 0, timer = null, won = false, lastFree = [];

  const rnd = (n) => Math.floor(Math.random() * n);
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const games = () => store.state.games || {};
  const maxLevel = () => Math.min(LEVELS.length, Math.max(1, games().level || 1));

  function buildTypes(n) {
    const photos = shuffle((G.photos || []).slice());
    const nShapes = Math.min(SHAPES.length, Math.max(3, Math.ceil(n / 2)));
    const nPhotos = Math.min(photos.length, n - nShapes);
    const out = shuffle(SHAPES.slice()).slice(0, nShapes).map((s) => ({ id: s.id, shape: s }));
    photos.slice(0, nPhotos).forEach((src, i) => out.push({ id: 'foto' + i, photo: src }));
    return out;
  }

  /* ¿La ficha i está libre? Nada encima y el lado izquierdo O el derecho abierto. */
  function isFree(i, alive) {
    const a = tiles[i];
    let left = false, right = false;
    for (const j of alive) {
      if (j === i) continue;
      const b = tiles[j];
      if (b.z > a.z && Math.abs(b.x - a.x) < 2 && Math.abs(b.y - a.y) < 2) return false;
      if (b.z === a.z && Math.abs(b.y - a.y) < 2) {
        if (b.x === a.x - 2) left = true;
        if (b.x === a.x + 2) right = true;
      }
    }
    return !(left && right);
  }
  const aliveList = () => tiles.map((t, i) => (t.gone ? -1 : i)).filter((i) => i >= 0);

  /* Asigna pares siguiendo un orden de retiro válido → siempre resoluble */
  function assign(indices, pairTypes) {
    for (let attempt = 0; attempt < 400; attempt++) {
      const left = indices.slice(), order = shuffle(pairTypes.slice()), res = {};
      let ok = true;
      for (const type of order) {
        const free = left.filter((i) => isFree(i, left));
        if (free.length < 2) { ok = false; break; }
        shuffle(free);
        const a = free[0], b = free[1];
        res[a] = res[b] = type;
        left.splice(left.indexOf(a), 1); left.splice(left.indexOf(b), 1);
      }
      if (ok) return res;
    }
    return null;
  }

  function newGame(lv) {
    if (typeof lv === 'number') level = lv;
    const def = LEVELS[level];
    won = false; over = false; sel = -1; history = []; moves = 0; t0 = Date.now(); score = 0; combo = 0; lastMatch = 0; shuffles = 3;
    tiles = def.tiles.map((p) => ({ x: p.x, y: p.y, z: p.z, type: null, gone: false, el: null }));
    const types = buildTypes(def.types), pairTypes = [];
    for (let k = 0; k < tiles.length / 2; k++) pairTypes.push(types[k % types.length]);
    const map = assign(tiles.map((_, i) => i), pairTypes);
    tiles.forEach((t, i) => { t.type = map[i]; });
    renderBoard(); update(true); size(); paintLevels(); updateStats();
  }

  function reshuffle() {
    if (won || over) return;
    const alive = aliveList();
    if (alive.length < 2) return;
    if (shuffles <= 0) { ui.toast('Ya no te quedan mezclas', { icon: 'shuffle' }); NOS.fx.sfx('wrong'); return; }
    const counts = new Map();
    alive.forEach((i) => counts.set(tiles[i].type, (counts.get(tiles[i].type) || 0) + 1));
    const pairTypes = [];
    counts.forEach((n, type) => { for (let k = 0; k < Math.floor(n / 2); k++) pairTypes.push(type); });
    const map = assign(alive, pairTypes);
    if (!map) return;
    shuffles--;
    alive.forEach((i) => { tiles[i].type = map[i]; });
    sel = -1; history = [];
    alive.forEach((i) => { tiles[i].el.innerHTML = faceHTML(tiles[i].type); bindImg(tiles[i].el); tiles[i].el.classList.remove('sel'); });
    board.classList.remove('mj-shuffle'); void board.offsetWidth; board.classList.add('mj-shuffle');
    NOS.fx.sfx('chime');
    update(true);
  }

  /* ---------- Dibujo ---------- */
  function faceHTML(type) {
    if (type.photo) return '<span class="mj-face photo"><img src="' + type.photo + '" alt="" draggable="false"></span>';
    return '<span class="mj-face shape" style="color:' + type.shape.c + '"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + type.shape.svg + '</svg></span>';
  }
  function bindImg(el) {
    const img = el.querySelector('img');
    if (img) img.addEventListener('error', () => { img.parentNode.classList.add('noimg'); img.replaceWith(ui.el('<svg viewBox="0 0 24 24" fill="#E9759F" aria-hidden="true">' + SHAPES[0].svg + '</svg>')); });
  }

  function renderBoard() {
    board.innerHTML = '';
    tiles.forEach((t, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'mj-tile blocked'; b.dataset.i = i;
      b.style.setProperty('--x', t.x); b.style.setProperty('--y', t.y); b.style.setProperty('--z', t.z);
      b.innerHTML = faceHTML(t.type); b.setAttribute('aria-label', 'Ficha');
      bindImg(b); t.el = b; board.appendChild(b);
    });
    lastFree = [];
  }

  /* Pantalla completa: las fichas se agrandan hasta que el tablero entra justo en el espacio libre. */
  function size() {
    if (!board || !area || !area.clientWidth) return;
    const def = LEVELS[level];
    const w = area.clientWidth - 12, h = area.clientHeight - 12;
    const u = Math.max(12, Math.min(70, w / (def.w + 0.8), h / (def.h + 0.8)));
    board.style.setProperty('--u', u.toFixed(2) + 'px');
    board.style.width = (def.w * u + 10) + 'px';
    board.style.height = (def.h * u + 10) + 'px';
  }

  /* Recalcula qué fichas están libres / trabadas */
  function update(initial) {
    const alive = aliveList();
    const free = new Set(alive.filter((i) => isFree(i, alive)));
    alive.forEach((i) => {
      const el = tiles[i].el, f = free.has(i);
      el.classList.toggle('free', f); el.classList.toggle('blocked', !f);
      if (f && !initial && lastFree.indexOf(i) < 0) {
        el.classList.remove('unlock'); void el.offsetWidth; el.classList.add('unlock');
        setTimeout(() => el.classList.remove('unlock'), 800);
      }
    });
    lastFree = Array.from(free);
    updateStats();
    return free;
  }

  function pairsAvailable(free) {
    const byType = new Map(), pairs = [];
    free.forEach((i) => { const k = tiles[i].type.id; (byType.get(k) || byType.set(k, []).get(k)).push(i); });
    byType.forEach((arr) => { for (let a = 0; a < arr.length; a++) for (let b = a + 1; b < arr.length; b++) pairs.push([arr[a], arr[b]]); });
    return pairs;
  }

  function paintLevels() {
    if (!root) return;
    const mx = maxLevel();
    root.querySelectorAll('.mj-lv').forEach((b) => {
      const n = +b.dataset.lv;
      b.classList.toggle('on', n === level); b.disabled = n > mx;
      b.classList.toggle('done', n < mx || (n === mx && n === LEVELS.length && !!games().secreta));
    });
    root.querySelector('#mjLvName').innerHTML = 'Nivel ' + (level + 1) + '<small>' + LEVELS[level].name + '</small>';
  }

  function updateStats() {
    if (!root) return;
    const q = (x) => root.querySelector(x);
    q('#mjPairs').textContent = aliveList().length / 2;
    q('#mjScore').textContent = score;
    q('#mjUndo').disabled = !history.length || won;
    q('#mjShufN').textContent = shuffles;
    q('#mjShuffle').classList.toggle('empty', shuffles <= 0);
  }

  /* ---------- Jugada ---------- */
  function shake(i) {
    const el = tiles[i].el;
    el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
    setTimeout(() => el.classList.remove('shake'), 450);
  }

  function onTile(i) {
    if (over && !won) return lose();
    if (won) return;
    const t = tiles[i];
    if (t.gone) return;
    if (!t.el.classList.contains('free')) { shake(i); NOS.fx.sfx('wrong'); return; }
    if (sel === i) { sel = -1; t.el.classList.remove('sel'); NOS.fx.sfx('tap'); return; }
    if (sel < 0) { sel = i; t.el.classList.add('sel'); NOS.fx.sfx('pop'); return; }
    const o = tiles[sel];
    if (o.type === t.type) match(sel, i);
    else { shake(sel); shake(i); NOS.fx.sfx('wrong'); o.el.classList.remove('sel'); sel = -1; }
  }

  function match(a, b) {
    sel = -1; moves++;
    const now = Date.now(); combo = now - lastMatch < 6000 ? Math.min(combo + 1, 6) : 0; lastMatch = now;
    score += 10 + combo * 5;
    history.push([a, b]);
    [a, b].forEach((i) => {
      const t = tiles[i]; t.gone = true;
      t.el.classList.remove('sel', 'free', 'hint'); t.el.classList.add('out');
      NOS.fx.burstAt(t.el, 7, 90);
      setTimeout(() => { if (t.gone) t.el.hidden = true; }, 520);
    });
    NOS.fx.sfx('correct');
    const free = update(false);
    if (!aliveList().length) return win();
    if (!pairsAvailable(free).length) { over = true; setTimeout(lose, 700); }
  }

  function undo() {
    const last = history.pop();
    if (!last || won) return;
    over = false;
    last.forEach((i) => { const t = tiles[i]; t.gone = false; t.el.hidden = false; t.el.classList.remove('out'); });
    moves = Math.max(0, moves - 1); sel = -1; score = Math.max(0, score - 10); combo = 0;
    tiles.forEach((t) => t.el.classList.remove('sel'));
    update(true); NOS.fx.sfx('tap');
  }

  function hint() {
    if (won) return;
    const pairs = pairsAvailable(new Set(lastFree));
    if (!pairs.length) { over = true; return lose(); }
    const p = pairs[rnd(pairs.length)];
    p.forEach((i) => { const el = tiles[i].el; el.classList.remove('hint'); void el.offsetWidth; el.classList.add('hint'); setTimeout(() => el.classList.remove('hint'), 1800); });
    NOS.fx.sfx('chime');
  }

  /* ---------- Derrota ---------- */
  let loseModal = null;
  function lose() {
    if (won || loseModal) return;
    clearInterval(timer); timer = null;
    NOS.fx.sfx('wrong');
    const m = loseModal = ui.modal({
      cls: 'reward-modal', label: 'Perdiste',
      html: '<div class="reward"><div class="gift-ico">' + ui.icon('lock', 34) + '</div>' +
        '<h2 class="display">Perdiste</h2><p>Te quedaste sin movimientos.</p>' +
        '<div class="reward-actions"><button class="btn" id="mjRetry" data-autofocus>' + ui.icon('replay', 16) + ' Jugar de nuevo</button>' +
        (history.length ? '<button class="btn btn-ghost" id="mjBack">' + ui.icon('prev', 16) + ' Deshacer la última jugada</button>' : '') + '</div></div>'
    });
    const done = () => { loseModal = null; m.close(); };
    m.panel.querySelector('#mjRetry').onclick = () => { done(); newGame(level); startTimer(); };
    const back = m.panel.querySelector('#mjBack');
    if (back) back.onclick = () => { done(); undo(); startTimer(); };
    const watch = setInterval(() => { if (!document.body.contains(m.panel)) { loseModal = null; clearInterval(watch); } }, 400);
  }

  /* ---------- Victoria ---------- */
  function win() {
    won = true; clearInterval(timer); timer = null;
    const last = level === LEVELS.length - 1;
    const first = last && !games().secreta;
    store.update((s) => {
      s.games = s.games || {};
      s.games.level = Math.max(s.games.level || 1, Math.min(LEVELS.length, level + 2));
      if (last && !s.games.secreta) s.games.secreta = Date.now();
    });
    paintLevels(); updateStats();
    NOS.fx.sfx('success');
    setTimeout(() => NOS.fx.confetti({ count: last ? 160 : 80 }), 250);
    const secs = Math.floor((Date.now() - t0) / 1000), time = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
    const title = last ? (G.winTitle || '¡Lo lograste!') : '¡Nivel ' + (level + 1) + ' superado!';
    const text = last ? ui.tpl(first ? (G.winText || 'Abriste la sorpresa secreta.') : 'Otra vez ganado. ¡Sos una crack!') : 'Ya está abierto el nivel ' + (level + 2) + ': ' + LEVELS[level + 1].name + '.';
    const m = ui.modal({
      cls: 'reward-modal', label: title,
      html: '<div class="reward"><div class="gift-ico">' + ui.icon('sparkles', 34) + '</div><p class="kicker">' + score + ' puntos · ' + time + '</p>' +
        '<h2 class="display">' + ui.esc(title) + '</h2><p>' + text + '</p>' +
        '<div class="reward-actions">' +
        (last ? '<button class="btn" id="mjGift" data-autofocus>' + ui.icon('gift', 16) + ' Ir a la cajita</button>' : '<button class="btn" id="mjNext" data-autofocus>' + ui.icon('next', 16) + ' Siguiente nivel</button>') +
        '<button class="btn btn-ghost" id="mjAgain">' + ui.icon('replay', 16) + ' Repetir este nivel</button></div></div>'
    });
    const go = (fn) => () => { m.close(); fn(); startTimer(); };
    if (last) m.panel.querySelector('#mjGift').onclick = () => { m.close(); NOS.nav.go('gifts'); };
    else m.panel.querySelector('#mjNext').onclick = go(() => newGame(level + 1));
    m.panel.querySelector('#mjAgain').onclick = go(() => newGame(level));
  }

  function startTimer() { clearInterval(timer); timer = setInterval(updateStats, 1000); }

  /* ---------- Sección: el juego ocupa toda la pantalla (overlay) ---------- */
  let view = null, open = false;

  function build() {
    root = document.createElement('div');
    root.className = 'mj-full'; root.hidden = true; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Juego de fichas');
    root.innerHTML =
      '<header class="mj-hud">' +
        '<button class="mj-x" id="mjExit" aria-label="Salir del juego">' + ui.icon('x', 20) + '</button>' +
        '<div class="mj-box"><span>Puntos</span><b id="mjScore">0</b></div>' +
        '<div class="mj-lvbox"><b id="mjLvName"></b></div>' +
        '<div class="mj-box"><span>Pares</span><b id="mjPairs">0</b></div>' +
      '</header>' +
      '<div class="mj-levels" role="group" aria-label="Niveles">' + LEVELS.map((l, i) => '<button class="mj-lv" data-lv="' + (i + 1) + '" aria-label="Nivel ' + (i + 1) + '"><span>' + (i + 1) + '</span></button>').join('') + '</div>' +
      '<div class="mj-area" id="mjArea"><div class="mj-board" id="mjBoard"></div></div>' +
      '<footer class="mj-foot">' +
        '<button class="mj-round" id="mjShuffle" aria-label="Mezclar">' + ui.icon('shuffle', 26) + '<i id="mjShufN">3</i></button>' +
        '<button class="mj-round" id="mjHint" aria-label="Pista">' + ui.icon('sparkles', 26) + '</button>' +
        '<button class="mj-round" id="mjUndo" aria-label="Deshacer">' + ui.icon('prev', 26) + '</button>' +
        '<button class="mj-round" id="mjNew" aria-label="Reiniciar">' + ui.icon('replay', 26) + '</button>' +
      '</footer>';
    document.body.appendChild(root);
    board = root.querySelector('#mjBoard'); area = root.querySelector('#mjArea');
    board.addEventListener('click', (e) => { const b = e.target.closest('.mj-tile'); if (b) onTile(+b.dataset.i); });
    root.querySelector('.mj-levels').addEventListener('click', (e) => {
      const b = e.target.closest('.mj-lv'); if (!b || b.disabled) return;
      NOS.fx.sfx('tap'); newGame(+b.dataset.lv - 1); startTimer();
    });
    root.querySelector('#mjHint').onclick = hint;
    root.querySelector('#mjUndo').onclick = undo;
    root.querySelector('#mjShuffle').onclick = reshuffle;
    root.querySelector('#mjNew').onclick = () => { newGame(level); startTimer(); NOS.fx.sfx('tap'); };
    root.querySelector('#mjExit').onclick = () => NOS.nav.go('gifts');
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(area);
    window.addEventListener('resize', size);
    level = maxLevel() - 1;
    newGame(level);
  }

  function openGame() {
    if (!root) build();
    root.hidden = false; open = true;
    document.documentElement.classList.add('no-scroll');
    if (leftAt && !won) t0 += Date.now() - leftAt; leftAt = 0;
    size(); requestAnimationFrame(size);
    if (!won && !over && !timer) startTimer();
    paintLevels(); updateStats();
  }
  function closeGame() {
    if (!root || !open) return;
    root.hidden = true; open = false;
    document.documentElement.classList.remove('no-scroll');
    clearInterval(timer); timer = null; leftAt = Date.now();
  }

  NOS.register('game', {
    mount(el) {
      view = el;
      el.innerHTML = '<div class="wrap">' + ui.head(G.title || 'Juego de fichas', G.kicker || 'Un poquito de desafío', G.subtitle || 'Uní las fichas iguales.') +
        '<div class="card" style="text-align:center"><p class="muted">Una ficha se retira si no tiene nada encima y tiene libre el lado izquierdo o el derecho. Superá los 5 niveles para abrir la sorpresa secreta.</p>' +
        '<button class="btn" id="mjPlay">' + ui.icon('play', 16) + ' Jugar</button></div></div>';
      el.querySelector('#mjPlay').onclick = openGame;
    },
    enter() { openGame(); },
    leave() { closeGame(); },
    refresh() { if (root) { paintLevels(); updateStats(); } }
  });
})();
