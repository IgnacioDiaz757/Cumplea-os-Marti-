/* storage.js — Estado global + persistencia en LocalStorage.
   Todo se guarda únicamente en el navegador de ella. */
(function () {
  'use strict';
  const NOS = (window.NOS = window.NOS || {});
  NOS.cfg = window.NOS_CONFIG;

  const KEY = 'nos_state_v1';

  const defaults = () => ({
    v: 1,
    firstSeen: null,
    welcomed: false,
    authed: false,
    last: 'dashboard',
    visited: {},
    lettersRead: {},
    memoriesOpened: {},
    photosSeen: {},
    quiz: { done: false, best: 0, plays: 0 },
    gifts: { opened: {}, redeemed: {} },
    dreams: { done: {}, custom: [] },
    secrets: {},
    games: {},
    hearts: 0,
    heartRewards: {},
    badDay: {},
    songsPlayed: {},
    finale: { unlocked: false, seen: false },
    notified: {},
    settings: { sfx: true, volume: 0.6, reduceMotion: null, reading: 'warm', large: false }
  });

  function merge(base, saved) {
    if (saved === null || typeof saved !== 'object' || Array.isArray(saved)) return base;
    const out = Array.isArray(base) ? [] : Object.assign({}, base);
    Object.keys(saved).forEach((k) => {
      const b = base ? base[k] : undefined;
      out[k] = b && typeof b === 'object' && !Array.isArray(b) && saved[k] && typeof saved[k] === 'object'
        ? merge(b, saved[k]) : saved[k];
    });
    return out;
  }

  let persistent = true;
  let state = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = merge(defaults(), JSON.parse(raw));
  } catch (e) { persistent = false; }
  if (!state.firstSeen) state.firstSeen = Date.now();

  const listeners = new Set();
  let timer = null;

  function save() {
    if (!persistent) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { persistent = false; }
  }

  NOS.store = {
    get state() { return state; },
    /** Modifica el estado con fn(state), guarda y avisa a los oyentes. */
    update(fn, silent) {
      fn(state);
      clearTimeout(timer);
      timer = setTimeout(save, 120);
      if (!silent) listeners.forEach((l) => { try { l(state); } catch (e) { console.error(e); } });
    },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    flush() { clearTimeout(timer); save(); },
    reset() {
      const settings = state.settings;
      state = defaults();
      state.settings = settings;
      state.firstSeen = Date.now();
      save();
      listeners.forEach((l) => l(state));
    },
    get persistent() { return persistent; }
  };

  window.addEventListener('pagehide', () => NOS.store.flush());
  document.addEventListener('visibilitychange', () => { if (document.hidden) NOS.store.flush(); });
})();
