import { ticketAction } from '../features/tickets/actions.js';
import { accountAction } from '../features/account/actions.js';
import { gameAction } from '../features/games/actions.js';
import { sheetBox } from '../ui/dialogs.js';
import { row, msg, $, app, icon } from '../ui/elements.js';
import { session } from './session.js';
import { db, pref, save } from './storage.js';
import { back, nav } from './navigation.js';
import { render } from './render.js';
import { intro } from '../ui/splash.js';
import { flip } from './helpers.js';
import { sportOrder, names, sports } from '../data/sports.js';
import { markets, allMarkets, allLabels } from '../features/sports/cards.js';
import { product } from '../features/tickets/shared.js';
import { search } from '../features/search/search.js';
import { field, more, tick } from '../ui/fields.js';
import { oneSheet, picker } from '../features/settings/views.js';
import { isDefault } from '../features/settings/markets.js';
import { applyStyle } from '../ui/theme.js';

// Amal ishlovchilari tartib bilan so‘raladi: birinchi bo‘lib true qaytargan ishlovchi amalni bajaradi,
// hech biri bajarmasa quyidagi umumiy switch (navigatsiya, kupon, sozlamalar) ishlaydi.
const handlers = [
  ticketAction,
  accountAction,
  (a, i) => gameAction(a, i),
  (a, i, b, x) => actions(a, x, i, b),
];
function handleClick(e) {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const [a, x, y, z] = b.dataset.act.split(':'),
    i = Number(x);
  if (handlers.some((handle) => handle(a, i, b, x))) return;
  switch (a) {
    case 'eventMenu':
      sheetBox(
        'Voqea',
        row(
          'fav:' + session.arg,
          'star',
          db.fav.includes(session.arg)
            ? 'Saralanganlardan olib tashlash'
            : 'Saralanganlarga qo‘shish',
        ) +
          row('alerts:' + session.arg, 'notifications', 'Bildirishnomalar') +
          row(
            'monitor:' + session.arg,
            'visibility',
            db.watched.includes(session.arg)
              ? 'Kuzatishni to‘xtatish'
              : 'Koeffitsiyentlarni kuzatish',
          ) +
          row('markets', 'brush', 'Marketlar ko‘rinishi'),
      );
      return;
    case 'back':
      back();
      return;
    case 'infoView':
      msg('Voqea tafsilotlari · Demo');
      return;
    case 'root':
      if (i === 0) session.tab = 0;
      nav(['home', 'fav', 'coupon', 'history', 'menu'][i], 0, true);
      return;

    case 'tab':
      clearTimeout(session.delay);
      session.tab = i;
      session.loading = i === 3;
      render();
      if (session.loading)
        session.delay = setTimeout(() => {
          if (session.page === 'home' && session.tab === 3 && session.loading) {
            session.loading = false;
            render(true);
          }
        }, 780);
      return;
    case 'section':
      session.section = i;
      session.leagueOpen = -1;
      render();
      return;
    case 'theme':
      pref.scheduled = false;
      db.dark = !db.dark;
      break;
    case 'banner':
      db.banner = !db.banner;
      break;
    case 'intro':
      intro();
      return;
    case 'filter':
      session.filters = db.sports.slice();
      nav(a);
      return;
    case 'toggle':
      if (session.filters.length >= 20 && !session.filters.includes(i)) {
        msg('20 tagacha sport turini tanlang');
        return;
      }
      flip(session.filters, i);
      break;
    case 'apply':
      if (!session.filters.length) return msg('Kamida bitta sport turini tanlang');
      db.sports = session.filters.slice();
      save();
      back();
      return;
    case 'reset':
      session.filters = sportOrder.slice(0, 20);
      break;
    case 'fav':
    case 'alerts':
      flip(db[a], i);
      msg(db[a].includes(i) ? 'Ro‘yxatga qo‘shildi' : 'Ro‘yxatdan olib tashlandi');
      break;
    case 'fold':
      flip(session.closed, i);
      break;
    case 'pick': {
      if (session.page === 'markets') {
        msg('Ko‘rinish namunasi');
        return;
      }
      if (pref.one) db.amount = pref.amounts[0];
      let key = y + ':' + z;
      if (db.coupon[i]?.key === key) delete db.coupon[i];
      else
        db.coupon[i] = {
          key,
          text: allMarkets[y] + ' · ' + allLabels[y][z],
          val: Number(b.querySelector('b').dataset.price),
        };
      msg(db.coupon[i] ? 'Kupon yangilandi' : 'Tanlov olib tashlandi');
      break;
    }
    case 'remove':
      delete db.coupon[i];
      break;
    case 'commit':
      if (
        !Number.isSafeInteger(db.amount) ||
        db.amount < 1 ||
        !Number.isSafeInteger(Math.round(db.amount * product(db.coupon)))
      )
        return msg('Musbat butun son kiriting yoki miqdorni kamaytiring');
      session.historyMode = 0;
      session.saleOnly = false;
      pref.hist = 0;
      pref.statuses = null;
      db.history.unshift({
        state: 0,
        created: Date.now(),
        time: new Date().toLocaleString('uz-UZ'),
        amount: db.amount,
        count: Object.keys(db.coupon).length,
        picks: db.coupon,
      });
      db.coupon = {};
      save();
      nav('history', 0, true);
      return;

    case 'mgroup':
      session.marketGroup = i;
      render(true);
      return;
    case 'dailyFrom':
      nav('daily');
      session.section = i;
      session.leagueOpen = Number(y);
      render();
      return;
    case 'event':
      if (session.page === 'event') return;
      nav('event', i);
      return;
    default:
      nav(a, i || 0);
      return;
  }

  save();
  render(true);
}
app.addEventListener('click', handleClick);
app.addEventListener('input', (e) => {
  if (e.target.id === 'query') search(e.target.value);
  if (e.target.id === 'amount') {
    db.amount = Number(e.target.value);
    if (Number.isSafeInteger(db.amount) && db.amount > 0) save();
    $('#result').textContent = Math.round(db.amount * Number($('#result').dataset.total));
  }
});

function actions(a, x, i, b) {
  if (['personal', 'promos', 'providers'].includes(a)) {
    nav('hall', { personal: 2, promos: 0, providers: 3 }[a]);
    return true;
  }
  switch (a) {
    case 'sections':
      sheetBox('Marketlar', markets.map((name, j) => field('jump:' + j, name, more)).join(''));
      return true;
    case 'jump':
      session.section = 0;
      session.closed = session.closed.filter((k) => k !== i);
      render();
      document.querySelectorAll('.group')[i].scrollIntoView();
      return true;
    case 'useQuick':
      db.amount = pref.amounts[i];
      break;
    case 'one':
      session.edit.one = !!pref.one;
      oneSheet();
      return true;
    case 'oneToggle':
      session.edit.one = !session.edit.one;
      oneSheet();
      return true;
    case 'oneApply':
      if (session.edit.one) {
        const v = +$('#oneVal').value;
        if (!Number.isInteger(v) || v < 400 || v > 1000000) {
          msg('400–1 000 000 oralig‘ida kiriting');
          return true;
        }
        pref.amounts[0] = v;
      }
      pref.one = session.edit.one;
      break;
    case 'shortcut':
      session.menuTab = i;
      render();
      return true;
    case 'show':
      session.tab = i;
      nav('home');
      return true;
    case 'live':
    case 'line':
      nav('list', -1);
      session.section = +(a === 'line');
      render();
      return true;
    case 'mixed':
      nav('fav');
      session.section = 1;
      render();
      return true;
    case 'mode':
      db.dark = !!i;
      pref.scheduled = false;
      break;
    case 'restore':
      pref.sport = true;
      db.banner = true;
      break;
    case 'pref':
      pref[x] = !pref[x];
      break;
    case 'accept':
      pref.accept = i;
      break;
    case 'formatPick':
      pref.format = i;
      break;
    case 'swap': {
      const q = pref.widget,
        j = q.indexOf(i);
      q.splice(j, 1);
      if (j < 4) q.push(i);
      else q.unshift(i);
      break;
    }
    case 'offline':
      msg('Sevenbet · Bu amal demo rejimida mavjud emas');
      return true;
    case 'time':
    case 'quick':
      picker(a, i);
      return true;
    case 'updatetime':
      if (!$('.amountEdit').value) return true;
      pref['time' + i] = $('.amountEdit').value;
      break;
    case 'updatequick': {
      const v = Number($('.amountEdit').value);
      if (!Number.isInteger(v) || v < 1 || v > 1000000) {
        msg('1–1 000 000 oralig‘ida kiriting');
        return true;
      }
      pref.amounts[i] = v;
      break;
    }
    case 'dismiss':
      $('.shade')?.remove();
      return true;
    case 'queryType':
      session.searchType = i;
      render(true);
      $('main').scrollTop = 0;
      return true;
    case 'countries':
      sheetBox(
        'Sport turlari',
        names.map((t, j) => field('list:' + j, t, icon(sports[j]))).join(''),
      );
      return true;
    case 'video':
      session.leagueOpen = -1;
      session.videoOnly = !session.videoOnly;
      break;
    case 'expand':
      session.leagueOpen = session.leagueOpen === i ? -1 : i;
      break;
    case 'leagueMatches':
      nav('leagueView', i);
      return true;
    case 'period':
      session.leagueOpen = -1;
      session.period = i;
      break;
    case 'leagueStar':
      flip(db.leagues, i);
      break;
    case 'mediaStar':
      flip(db.media, i);
      break;
    case 'clean':
      session.filters = [];
      break;
    case 'move': {
      let j = session.filters.indexOf(i);
      if (j < 0) {
        if (session.filters.length < 20) session.filters.unshift(i);
      } else {
        session.filters.splice(j, 1);
        session.filters.splice(Math.max(0, j - 1), 0, i);
      }
      break;
    }
    case 'filterFind':
      sheetBox(
        'Sport turlari',
        '<input id="langs" class="amountEdit" placeholder="Qidiruv">' +
          names.map((t, j) => field('toggle:' + j, t, tick(session.filters.includes(j)))).join(''),
      );
      return true;
    case 'hideBox':
      pref.hidden = !pref.hidden;
      break;
    case 'marketMode':
      pref.vertical = !!i;
      break;
    case 'tone':
      pref.tone = i;
      break;
    case 'preset':
      pref.sizes = [i, i, i];
      break;
    case 'marketReset':
      Object.assign(pref, { sizes: [1, 0, 1], tone: 0, vertical: false });
      break;
    case 'brand':
      nav('version');
      return true;
    default:
      return false;
  }
  save();
  render(true);
  return true;
}
app.addEventListener('input', (e) => {
  if (e.target.id === 'langs')
    document
      .querySelectorAll('.drawer .field')
      .forEach(
        (n) =>
          (n.style.display = n.innerText.toLowerCase().includes(e.target.value.toLowerCase())
            ? 'flex'
            : 'none'),
      );
  if (e.target.dataset.range) {
    pref.sizes[+e.target.dataset.range] = +e.target.value;
    e.target.style.setProperty('--progress', e.target.value * 25 + '%');
    document
      .querySelectorAll('.dock .primary')
      .forEach((b) => b.classList.toggle('inactive', isDefault()));
    save();
    applyStyle();
  }
});
app.addEventListener('focusin', (e) => {
  if (e.target.matches('input'))
    setTimeout(() => e.target.scrollIntoView({ block: 'nearest' }), 120);
});
