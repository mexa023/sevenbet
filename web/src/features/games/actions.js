import { session } from '../../core/session.js';
import { render } from '../../core/render.js';
import { nav } from '../../core/navigation.js';
import { play, move } from './engine.js';
import { sheetBox, gate } from '../../ui/dialogs.js';
import { games, rules } from '../../data/games.js';
import { btn, msg } from '../../ui/elements.js';
import { field, radio } from '../../ui/fields.js';
import { acct, pref, save, scores } from '../../core/storage.js';
import { stake, setStake, maxStake, steps, money } from './stake.js';

function gameAction(a, i) {
  if (a === 'hall' && session.page === 'hall') {
    session.arg = i;
    session.section = 0;
    render();
    return true;
  }
  if (a === 'gcat') {
    if (session.page !== 'gamesHub') nav('gamesHub', i);
    session.arg = i;
    session.section = 0;
    render();
    return true;
  }
  if (a === 'gfav') {
    session.section = 1;
    render();
    return true;
  }
  if (a === 'gfilter') {
    sheetBox(
      'Filtr',
      ['Barchasi', 'Saralanganlar', 'Ko‘rildi']
        .map((t, j) => field('section:' + j, t, radio(session.section === j)))
        .join(''),
    );
    return true;
  }
  if (a === 'hallSeen') {
    if (session.page !== 'hall') nav('hall', 1);
    session.arg = 1;
    session.section = 1;
    render();
    return true;
  }
  if (a === 'gameSearch') {
    const isStudio = session.page === 'hall' && session.arg === 3;
    nav('search');
    session.searchType = isStudio ? 3 : 2;
    render();
    return true;
  }
  if (a === 'reverse') {
    session.providerReverse = !session.providerReverse;
    render();
    return true;
  }
  if (a === 'play') {
    // Demo balans bo‘sh bo‘lsa, o‘yin o‘rniga demo hisobni to‘ldirish sahifasi ochiladi.
    if (pref.out) {
      gate('Demo akkaunt', 'Mahalliy demo profilini oching.', 'login13', 'Akkauntga kirish');
      return true;
    }
    if (acct.funds < stake()) {
      session.gameState = null;
      nav('deposit');
      msg('O‘ynash uchun demo hisobni to‘ldiring');
      return true;
    }
    session.stakeNow = stake();
    acct.funds -= session.stakeNow;
    save();
    play();
    return true;
  }
  if (a === 'stake') {
    const s = stake();
    setStake([3000, Math.min(s * 2, maxStake()), s / 2, maxStake()][i]);
    save();
    render();
    return true;
  }
  if (a === 'stakePick') {
    sheetBox(
      'Garov miqdori',
      steps.map((v) => field('stakeSet:' + v, money(v), radio(stake() === v))).join(''),
    );
    return true;
  }
  if (a === 'stakeSet') {
    setStake(i);
    save();
    render();
    return true;
  }
  if (a === 'gHistory') {
    const list = scores.recent.filter((o) => o.id === session.arg).slice(0, 10);
    sheetBox(
      'So‘nggi natijalar',
      list.length
        ? list
            .map((o) =>
              field('dismiss', o.text, o.win != null ? money(o.win) : '+' + o.points + ' ochko'),
            )
            .join('')
        : '<p class="explain">Bu o‘yinda hali natija yo‘q.</p>' + btn('dismiss', 'Tushunarli', 'primary'),
    );
    return true;
  }
  if (a === 'round') {
    move(i);
    return true;
  }
  if (a === 'finishGame') {
    session.gameState = null;
    render();
    return true;
  }
  if (a === 'rules') {
    sheetBox(
      games[session.arg],
      '<p class="explain">' + rules[session.arg] + '</p>' + btn('dismiss', 'Tushunarli', 'primary'),
    );
    return true;
  }
  return false;
}

export { gameAction };
