/* quiz.js — ¿Cuánto me conocés? */
(function () {
  'use strict';
  const NOS = window.NOS;
  const { ui, store, cfg } = NOS;
  const Q = () => cfg.quiz.questions;

  let root, i = 0, score = 0, locked = false;

  function intro() {
    const q = store.state.quiz;
    root.innerHTML = '<div class="card quiz-card center">' +
      '<div class="quiz-badge">' + ui.icon('help', 34) + '</div><h2 class="display">¿Cuánto me conocés?</h2><p class="muted">' + ui.tpl(cfg.quiz.intro) + '</p>' +
      '<p class="quiz-meta">' + Q().length + ' preguntas' + (q.plays ? ' · Mejor resultado: ' + q.best + '/' + Q().length : '') + '</p>' +
      '<button class="btn btn-lg" id="qStart" data-autofocus>' + (q.plays ? 'Jugar de nuevo' : 'Empezar') + '</button></div>';
    root.querySelector('#qStart').onclick = () => { i = 0; score = 0; NOS.fx.sfx('tap'); question(); };
  }

  function question() {
    locked = false;
    const q = Q()[i];
    root.innerHTML = '<div class="card quiz-card">' +
      '<div class="quiz-top"><span>Pregunta ' + (i + 1) + ' de ' + Q().length + '</span><span class="quiz-score">' + ui.icon('heart', 14) + ' ' + score + '</span></div>' +
      '<div class="bar"><i style="width:' + (i / Q().length) * 100 + '%"></i></div>' +
      '<h2 class="quiz-q">' + ui.tpl(q.q) + '</h2>' +
      '<div class="quiz-opts" role="group" aria-label="Opciones">' + q.options.map((o, n) => '<button class="quiz-opt" data-n="' + n + '"><span class="letter">' + 'ABCD'[n] + '</span><span>' + ui.tpl(o) + '</span></button>').join('') + '</div>' +
      '<div class="quiz-feedback" id="qFb" aria-live="polite"></div></div>';
    root.querySelectorAll('.quiz-opt').forEach((b) => b.addEventListener('click', () => answer(+b.dataset.n, b)));
    root.querySelector('.quiz-opt').focus({ preventScroll: true });
  }

  function answer(n, btn) {
    if (locked) return; locked = true;
    const q = Q()[i], ok = n === q.answer;
    root.querySelectorAll('.quiz-opt').forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add('correct'); });
    if (ok) { score++; NOS.fx.sfx('correct'); NOS.fx.burstAt(btn, 8, 80); } else { btn.classList.add('wrong'); NOS.fx.sfx('wrong'); }
    root.querySelector('.quiz-score').innerHTML = ui.icon('heart', 14) + ' ' + score;
    const last = i === Q().length - 1;
    const fb = root.querySelector('#qFb');
    fb.innerHTML = '<p class="' + (ok ? 'ok' : 'ko') + '">' + (ok ? '¡Esa es!' : 'Casi…') + ' ' + ui.tpl(q.note || '') + '</p><button class="btn" id="qNext" data-autofocus>' + (last ? 'Ver resultado' : 'Siguiente') + '</button>';
    fb.classList.add('in');
    const next = fb.querySelector('#qNext'); next.focus({ preventScroll: true });
    next.onclick = () => { if (last) result(); else { i++; question(); } };
  }

  function result() {
    const total = Q().length, pct = Math.round((score / total) * 100);
    const tier = cfg.quiz.results.slice().reverse().find((r) => pct >= r.min) || cfg.quiz.results[0];
    store.update((s) => { s.quiz.done = true; s.quiz.plays++; s.quiz.best = Math.max(s.quiz.best, score); });
    NOS.fx.sfx('success'); NOS.fx.confetti({ count: pct >= 70 ? 150 : 80 });
    root.innerHTML = '<div class="card quiz-card center">' + ui.ring(pct, 150, score + '/' + total) +
      '<h2 class="display">' + ui.esc(tier.title) + '</h2><p>' + ui.tpl(tier.text) + '</p>' +
      '<p class="quiz-love">' + ui.icon('heart', 16, 'inline') + ' ' + ui.tpl(cfg.quiz.closing) + '</p>' +
      '<div class="btn-row"><button class="btn" id="qAgain">' + ui.icon('replay', 18) + ' Jugar de nuevo</button><button class="btn btn-ghost" data-go="gifts">Ir a las sorpresas</button></div></div>';
    root.querySelector('#qAgain').onclick = () => { i = 0; score = 0; question(); };
  }

  NOS.register('quiz', {
    mount(el) {
      el.innerHTML = '<div class="wrap narrow">' + ui.head('Un juego para dos', '¿Cuánto me conocés?') + '<div id="quizRoot"></div></div>';
      root = el.querySelector('#quizRoot');
    },
    enter() { intro(); }
  });
})();
