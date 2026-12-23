import { back, nav } from './core/navigation.js';
import { $, app } from './ui/elements.js';
import { db, pref, acct, scores } from './core/storage.js';
import { render } from './core/render.js';
import { logSession, val13 } from './features/account/profile.js';
import { move } from './features/games/engine.js';
import { filtered14 } from './features/tickets/history.js';
import { session } from './core/session.js';
import { intro } from './ui/splash.js';
import { watch, t } from './core/i18n.js';
import { routes } from './core/routes.js';

import './core/events.js';
if (!pref.out) logSession();
window.back = back;
if (__TEST__) {
  Object.assign(window, { $, app, db, pref, nav, render, val13, acct, move, scores, filtered14, t, routes });
  for (const key of Object.keys(session))
    Object.defineProperty(window, key, {
      get: () => session[key],
      set: (v) => (session[key] = v),
      configurable: true,
    });
}
watch();
intro();
