import { search } from '../features/search/search.js';
import { session } from './session.js';
import { app, $, btn, icon } from '../ui/elements.js';
import { theme, applyStyle } from '../ui/theme.js';
import { bottom, bottomI } from '../data/navigation.js';
import { hubFooter, gamesFooter } from '../features/games/lobby.js';
import { pageFor } from './routes.js';
import { db } from './storage.js';
import { decorateAccount } from '../features/account/labels.js';

// Bo‘limlarning o‘z pastki menyusi; qolgan sahifalarda asosiy menyu ishlatiladi.
const footers = { hall: hubFooter, gamesHub: gamesFooter };
function mainFooter(idx) {
  const count = Object.keys(db.coupon).length;
  return (
    '<footer>' +
    bottom
      .map((x, i) =>
        btn(
          'root:' + i,
          icon(bottomI[i]) + x + (i === 2 && count ? '<em>' + count + '</em>' : ''),
          (i === idx ? 'on ' : '') + (i === 2 ? 'ticket' : ''),
        ),
      )
      .join('') +
    '</footer>'
  );
}

function render(keep = false) {
  const query = keep && session.page === 'search' ? $('#query')?.value : '';
  session.gameState = null;
  app.classList.remove('playing');
  let scroll = keep
    ? [$('main')?.scrollTop, ...Array.from(document.querySelectorAll('.rail'), (r) => r.scrollLeft)]
    : [0];
  theme();
  applyStyle();
  const idx =
    session.page === 'saved'
      ? 3
      : ['home', 'fav', 'coupon', 'history', 'menu'].indexOf(session.page);
  const [h, body, foot] = pageFor(session.page)();
  app.innerHTML =
    '<header>' +
    h +
    '</header><main>' +
    body +
    '</main>' +
    (footers[session.page] ? footers[session.page]() : foot ? mainFooter(idx) : '');
  decorateAccount();
  if (query) {
    $('#query').value = query;
    search(query);
  }
  $('main').scrollTop = scroll[0] || 0;
  document.querySelectorAll('.rail').forEach((el, i) => (el.scrollLeft = scroll[i + 1] || 0));
  if (session.page === 'search') $('#query').focus();
  for (const el of document.querySelectorAll('button.on,button.sel,button.selected'))
    el.setAttribute('aria-pressed', 'true');
}

export { render };
