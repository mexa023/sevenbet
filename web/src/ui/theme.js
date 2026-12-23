import { pref, db } from '../core/storage.js';
import { tokens } from '../data/theme.js';
import { session } from '../core/session.js';
import { app } from './elements.js';

function theme() {
  if (pref.scheduled) {
    const now = new Date(),
      t = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
      a = pref.time0 || '18:00',
      b = pref.time1 || '09:00';
    db.dark = a > b ? t >= a || t < b : t >= a && t < b;
  }
  const pal = db.dark ? tokens.darkColor : tokens.color;
  for (const [k, v] of Object.entries(pal)) document.body.style.setProperty('--' + k, v);
  document.title = db.dark ? 'night' : 'day';
}

function applyStyle() {
  document.body.dataset.view = session.page;
  document.body.dataset.mode = db.dark ? 'dark' : 'light';
  app.classList.toggle('vertical', !!pref.vertical);
  for (const [i, n] of pref.sizes.entries())
    app.style.setProperty('--sz' + i, [15, 12, 13][i] + n + 'px');
  app.style.setProperty('--price', pref.tone === 2 ? (db.dark ? 'white' : 'black') : 'var(--ink)');
}

export { theme, applyStyle };
