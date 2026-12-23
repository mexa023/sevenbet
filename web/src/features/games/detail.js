import { bar, ib, spacer, btn, title, icon } from '../../ui/elements.js';
import { games, rules, studios, studioOf } from '../../data/games.js';
import { session } from '../../core/session.js';
import { db, scores, acct, pref } from '../../core/storage.js';
import { stake, money, themeStyle } from './stake.js';
import { cover, allGames, carousel } from './cards.js';

// O‘yin oldi ekrani: Spinbetter o‘yinlaridagi kabi taxta, garov va boshqaruv tugmalari.
function gameDetail() {
  const id = session.arg;
  return [
    bar(
      btn('deposit', '<b>' + (pref.out ? '0 сўм' : money(acct.funds)) + '</b>' + icon('add'), 'gBal'),
      '<b class="gDemo">DEMO</b>',
    ),
    '<div class="gTable" style="' +
      themeStyle(id) +
      '"><div class="gBoard"><span class="gBack">' +
      cover(id) +
      '</span><div class="gTitle">GAROV TIKING</div><div class="gSide">' +
      ib('gHistory', 'history', '', 'Tarix') +
      ib('rules', 'help_outline', '', 'Qoidalar') +
      '</div><span class="gArt">' +
      cover(id) +
      '</span><b class="gName">' +
      games[id] +
      '</b><div class="gStake">' +
      money(stake()) +
      '</div></div><div class="gQuick">' +
      ['MIN', 'X2', 'X/2', 'MAX'].map((t, k) => btn('stake:' + k, t)).join('') +
      '</div><div class="gPlayRow">' +
      ib('stakePick', 'toll', 'gRound', 'Garov') +
      btn('play', icon('play_arrow'), 'gPlay', 'O‘ynash') +
      ib('mediaStar:' + id, db.media.includes(id) ? 'star' : 'star_border', 'gRound', 'Saralash') +
      '</div></div><div class="stack"><div class="panel"><div class="row"><b>Rekord · ' +
      (scores.records[id] || 0) +
      '</b>' +
      spacer +
      '<span>Jami · ' +
      scores.points +
      '</span></div><p>' +
      rules[id] +
      '</p><small>' +
      studios[studioOf[id]] +
      ' · Demo balans · Haqiqiy pul ishlatilmaydi</small></div></div>' +
      title('Tavsiya etilganlar', allGames(9)) +
      carousel([1, 3, 6, 9, 11].map((n) => (id + n) % games.length)),
    false,
  ];
}

export { gameDetail };
