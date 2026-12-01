/* ui.js — Componentes reutilizables: iconos, toasts, modales, fotos, fechas. */
(function () {
  'use strict';
  const NOS = window.NOS;

  /* ---------- Iconos (trazos estilo Lucide, embebidos: funcionan sin internet) ---------- */
  const P = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    chart: '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    pause: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    next: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>',
    prev: '<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" x2="5" y1="19" y2="5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    mute: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    replay: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    shuffle: '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.97a4 4 0 0 0 3.3-1.76L12 8.76A4 4 0 0 1 15.3 7H22"/><path d="M2 6h1.97a4 4 0 0 1 3.3 1.76"/><path d="M22 18h-6.7a4 4 0 0 1-3.3-1.76"/>'
  };

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ui = (NOS.ui = {
    esc,
    icon(name, size, cls) {
      const s = size || 22;
      return '<svg class="ico ' + (cls || '') + '" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || P.heart) + '</svg>';
    },
    /** Reemplaza {{name}} y {{me}} y escapa HTML. */
    tpl(str) {
      return esc(str).replace(/\{\{\s*name\s*\}\}/g, esc(NOS.cfg.herName)).replace(/\{\{\s*me\s*\}\}/g, esc(NOS.cfg.myName));
    },
    el(html) {
      const t = document.createElement('template');
      t.innerHTML = html.trim();
      return t.content.firstElementChild;
    },
    $(sel, root) { return (root || document).querySelector(sel); },
    $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); },
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    rand: (arr) => arr[Math.floor(Math.random() * arr.length)],
    clamp: (n, a, b) => Math.min(b, Math.max(a, n)),

    /* ---------- Fechas ---------- */
    parseDate(s) {
      if (s instanceof Date) return s;
      const str = String(s);
      return new Date(str.length <= 10 ? str + 'T00:00:00' : str);
    },
    fmtDate(s, opts) {
      const d = ui.parseDate(s);
      if (isNaN(d)) return '';
      return d.toLocaleDateString('es-AR', opts || { day: 'numeric', month: 'long', year: 'numeric' });
    },
    /** Tiempo transcurrido desde una fecha, desglosado. */
    since(start) {
      const from = ui.parseDate(start), now = new Date();
      if (isNaN(from) || now < from) return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0, future: true };
      let y = now.getFullYear() - from.getFullYear();
      let anchor = new Date(from); anchor.setFullYear(from.getFullYear() + y);
      if (anchor > now) { y--; anchor = new Date(from); anchor.setFullYear(from.getFullYear() + y); }
      let m = 0;
      for (; m < 12; m++) {
        const t = new Date(anchor); t.setMonth(anchor.getMonth() + m + 1);
        if (t > now) break;
      }
      const a2 = new Date(anchor); a2.setMonth(anchor.getMonth() + m);
      let rest = Math.floor((now - a2) / 1000);
      const days = Math.floor(rest / 86400); rest -= days * 86400;
      const hours = Math.floor(rest / 3600); rest -= hours * 3600;
      const minutes = Math.floor(rest / 60);
      return { years: y, months: m, days, hours, minutes, seconds: rest - minutes * 60, totalDays: Math.floor((now - from) / 864e5), future: false };
    },
    plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); },

    /* ---------- Toasts ---------- */
    toast(msg, opts) {
      const o = opts || {};
      const box = document.getElementById('toasts');
      if (!box) return;
      while (box.children.length >= 3) box.firstElementChild.remove();
      const t = ui.el('<div class="toast ' + (o.type || '') + '" role="status"><span class="toast-ico">' + ui.icon(o.icon || 'heart', 18) + '</span><span class="toast-msg">' + esc(msg) + '</span></div>');
      box.appendChild(t);
      requestAnimationFrame(() => t.classList.add('in'));
      const gone = () => { t.classList.remove('in'); setTimeout(() => t.remove(), 400); };
      setTimeout(gone, o.duration || 3800);
      t.addEventListener('click', gone);
    },

    /* ---------- Modales ---------- */
    _modals: [],
    modal(opts) {
      const o = opts || {};
      const prevFocus = document.activeElement;
      const root = ui.el('<div class="modal ' + (o.cls || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(o.label || 'Ventana') + '"><div class="modal-backdrop"></div><div class="modal-panel" tabindex="-1"></div></div>');
      const panel = root.querySelector('.modal-panel');
      if (typeof o.html === 'string') panel.innerHTML = o.html; else if (o.node) panel.appendChild(o.node);
      if (o.closeable !== false) {
        const b = ui.el('<button class="modal-close" aria-label="Cerrar">' + ui.icon('x', 20) + '</button>');
        panel.prepend(b);
        b.addEventListener('click', () => api.close());
      }
      document.body.appendChild(root);
      document.documentElement.classList.add('no-scroll');
      requestAnimationFrame(() => root.classList.add('in'));

      let closed = false;
      const api = {
        el: root, panel,
        close() {
          if (closed) return; closed = true;
          ui._modals = ui._modals.filter((m) => m !== api);
          root.classList.remove('in'); root.classList.add('out');
          document.removeEventListener('keydown', onKey, true);
          setTimeout(() => { root.remove(); if (!ui._modals.length) document.documentElement.classList.remove('no-scroll'); }, 320);
          if (prevFocus && prevFocus.focus) { try { prevFocus.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
          if (o.onClose) o.onClose();
        }
      };
      function onKey(e) {
        if (ui._modals[ui._modals.length - 1] !== api) return;
        if (e.key === 'Escape' && o.closeable !== false) { e.preventDefault(); api.close(); return; }
        if (e.key === 'Tab') {
          const f = ui.$$('button:not([disabled]),[href],input,select,textarea,[tabindex]:not([tabindex="-1"])', panel).filter((n) => n.offsetParent !== null);
          if (!f.length) { e.preventDefault(); return; }
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        } else if (o.onKey) o.onKey(e);
      }
      document.addEventListener('keydown', onKey, true);
      if (o.closeable !== false && o.backdropClose !== false) root.querySelector('.modal-backdrop').addEventListener('click', () => api.close());
      ui._modals.push(api);
      setTimeout(() => { const f = panel.querySelector('[data-autofocus]') || panel; try { f.focus({ preventScroll: true }); } catch (e) { /* noop */ } }, 60);
      return api;
    },

    /* ---------- Fotos con respaldo elegante ---------- */
    _hue(str) { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360; return h; },
    placeholder(label) {
      const h = 320 + (ui._hue(label || 'x') % 60); // rango rosa→lavanda
      return '<div class="photo-ph" style="--h:' + h + '">' + ui.icon('camera', 30) + '<span>' + esc(label || 'Tu foto acá') + '</span></div>';
    },
    /** HTML de una foto: <img> con fallback al marco de ejemplo si no carga. */
    photo(src, alt, label) {
      if (!src) return '<div class="photo">' + ui.placeholder(label || alt) + '</div>';
      return '<div class="photo"><img src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async" onerror="NOS.ui.photoFail(this,\'' + esc(label || alt || '').replace(/'/g, '') + '\')"></div>';
    },
    photoFail(img, label) {
      const box = img.parentElement;
      if (box) box.innerHTML = ui.placeholder(label);
    },
    polaroid(src, caption, tilt, label) {
      return '<figure class="polaroid" style="--tilt:' + (tilt || 0) + 'deg">' + ui.photo(src, caption, label) + (caption ? '<figcaption>' + esc(caption) + '</figcaption>' : '') + '</figure>';
    },

    /** Crea el encabezado estándar de una sección. */
    head(kicker, title, intro) {
      return '<header class="sec-head"><p class="kicker">' + esc(kicker) + '</p><h1 class="sec-title">' + esc(title) + '</h1>' + (intro ? '<p class="sec-intro">' + ui.tpl(intro) + '</p>' : '') + '</header>';
    },
    /** Anillo de progreso SVG. */
    ring(pct, size, label) {
      const r = 44, c = 2 * Math.PI * r, off = c * (1 - ui.clamp(pct, 0, 100) / 100);
      return '<div class="ring" style="width:' + size + 'px;height:' + size + 'px"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="rg' + size + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2A9C5"/><stop offset="1" stop-color="#B9A5E8"/></linearGradient></defs><circle cx="50" cy="50" r="' + r + '" class="ring-bg"/><circle cx="50" cy="50" r="' + r + '" class="ring-fg" stroke="url(#rg' + size + ')" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg><span class="ring-label">' + (label != null ? label : Math.round(pct) + '%') + '</span></div>';
    }
  });
})();
