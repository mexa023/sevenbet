import { session } from './session.js';
import { $ } from '../ui/elements.js';
import { render } from './render.js';
import { search } from '../features/search/search.js';
import { db, save } from './storage.js';

function nav(p, id = 0, root = false) {
  document.getElementById('snack').textContent = '';
  if (root) session.trail = [];
  else
    session.trail.push([
      session.page,
      session.arg,
      session.section,
      session.tab,
      $('main')?.scrollTop || 0,
      $('#query')?.value,
      Array.from(document.querySelectorAll('.rail'), (el) => el.scrollLeft),
      session.searchType,
      session.closed,
      session.leagueOpen,
      session.period,
      session.videoOnly,
    ]);
  if (p === 'list') {
    session.leagueOpen = -1;
    session.period = 0;
    session.videoOnly = false;
  }
  if (p === 'search') session.searchType = 0;
  if (p === 'event') session.marketGroup = 0;
  if (p === 'event' || p === 'media') track(id + (p === 'media' ? 100 : 0));
  session.page = p;
  session.arg = id;
  session.section = 0;
  session.closed = [];
  session.loading = false;
  render();
}
function back() {
  if (session.gameState) {
    session.gameState = null;
    render();
    return true;
  }
  if ($('.shade')) {
    $('.shade').remove();
    return true;
  }
  if (document.querySelector('.splash')) return true;
  if (!session.trail.length) {
    if (session.page === 'home' && !session.tab) return false;
    session.tab = 0;
    nav('home', 0, true);
    return true;
  }
  let y, q, railPos;
  [
    session.page,
    session.arg,
    session.section,
    session.tab,
    y,
    q,
    railPos,
    session.searchType,
    session.closed,
    session.leagueOpen,
    session.period,
    session.videoOnly,
  ] = session.trail.pop();
  session.loading = false;
  render();
  if (q) {
    $('#query').value = q;
    search(q);
  }
  $('main').scrollTop = y;
  document.querySelectorAll('.rail').forEach((el, j) => (el.scrollLeft = railPos?.[j] || 0));
  return true;
}

function track(id) {
  if (id >= 100)
    db.fromCasino[id] =
      session.page === 'hall' ||
      (session.page === 'home' && session.tab === 3) ||
      (session.page === 'browse' && [6, 7].includes(session.arg)) ||
      (session.page === 'fav' && session.section === 1) ||
      (session.page === 'fav' && session.section === 3 && !!db.fromCasino[id]);
  db.seen = [id, ...db.seen.filter((x) => x !== id)].slice(0, 30);
  save();
}

export { back, nav };
