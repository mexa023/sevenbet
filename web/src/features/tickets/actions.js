import { db, save, pref, acct } from '../../core/storage.js';
import { flip } from '../../core/helpers.js';
import { msg, icon, btn, $, app } from '../../ui/elements.js';
import { gate } from '../../ui/dialogs.js';
import { session } from '../../core/session.js';
import { clip14, match14, statuses, pair14, stateOf, num14, product } from './shared.js';
import { field, radio, more } from '../../ui/fields.js';
import { markets, odds } from '../sports/cards.js';
import { nav, back } from '../../core/navigation.js';
import { days14, countTitle, createSlip, newDraft } from './composer.js';
import {
  historyTypes,
  filtered14,
  filter14,
  localDay,
  pretty14,
  rangeLabel,
  range14,
  ticketMenu,
} from './history.js';
import { render } from '../../core/render.js';

function ticketAction(a, i, b) {
  const x = db.history[i];
  switch (a) {
    case 'monitor':
      flip(db.watched, i);
      msg(db.watched.includes(i) ? 'Kuzatishga qo‘shildi' : 'Kuzatish tugatildi');
      break;
    case 'clearFav':
      gate('Ro‘yxatni tozalash', 'Faqat tanlangan yorliq tozalanadi.', 'confirmClear', 'Tozalash');
      return true;
    case 'confirmClear':
      db[['fav', 'media', 'watched', 'seen'][session.section]] = [];
      if (session.section === 1) db.leagues = [];
      if (session.section === 3) db.fromCasino = {};
      break;
    case 'slipMenu':
      clip14(
        'Kupon',
        field('loadSlip', 'Kuponni yuklash', icon('upload')) +
          field('newSlip', 'Garov kuponini yaratish', icon('tune')) +
          field('root:3', 'Garovlar tarixi', icon('history')),
      );
      return true;
    case 'emptySlip':
      gate('Kuponni tozalash', 'Barcha voqealarni olib tashlaysizmi?', 'removeAll14', 'Tozalash');
      return true;
    case 'removeAll14':
      db.coupon = {};
      break;
    case 'changePick':
      clip14(match14(i), markets.map((t, j) => '<p>' + t + '</p>' + odds(i, j)).join(''));
      return true;
    case 'newSlip':
      session.draft = newDraft();
      nav('compose');
      return true;
    case 'dayChoice':
    case 'countChoice': {
      const days = a === 'dayChoice';
      clip14(
        days ? 'Avtospinlar sonini tanlang' : 'Kupon turi',
        (days ? days14 : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
          .map((n) =>
            field(
              (days ? 'setDays:' : 'setCount:') + n,
              days ? n + ' kun' : countTitle(n),
              radio(n === (days ? session.draft.days : session.draft.count)),
            ),
          )
          .join(''),
      );
      return true;
    }
    case 'setDays':
      session.draft.days = i;
      break;
    case 'setCount':
      session.draft.count = i;
      break;
    case 'sportChoice':
    case 'marketChoice': {
      const key = a === 'sportChoice' ? 'sports' : 'markets',
        n = key === 'sports' ? 7 : 4;
      if (i === -1)
        session.draft[key] =
          session.draft[key].length === n ? [] : Array.from({ length: n }, (_, j) => j);
      else flip(session.draft[key], i);
      break;
    }
    case 'createSlip':
      if (createSlip()) nav('coupon', 0, true);
      return true;
    case 'confirmCompose':
      if (createSlip(true)) nav('coupon', 0, true);
      return true;
    case 'loadSlip':
      clip14(
        'Kuponni yuklash',
        '<label class="code14">Kupon kodini kiriting<input id="code14" inputmode="numeric" maxlength="12" autocomplete="off"></label>' +
          btn('find14', 'Yuklab olish', 'primary inactive'),
      );
      $('#code14').focus();
      return true;
    case 'find14': {
      const code = $('#code14').value.trim(),
        j = db.history.length - Number(code);
      if (!/^\d+$/.test(code) || !db.history[j]) {
        msg('Mahalliy kupon topilmadi');
        return true;
      }
      return ticketAction('reuse', j);
    }
    case 'reuse':
      if (Object.keys(db.coupon).length) {
        gate('Kuponni yuklash', 'Joriy kupon almashtiriladi.', 'restore14:' + i, 'Yuklab olish');
        return true;
      }
      return ticketAction('restore14', i);
    case 'restore14':
      db.coupon = { ...x.picks };
      db.amount = x.amount;
      save();
      nav('coupon', 0, true);
      return true;
    case 'wide14':
      pref.wide14 = !pref.wide14;
      break;
    case 'type14':
      clip14(
        'Tarix turi',
        historyTypes
          .slice(0, 3)
          .map((v, j) =>
            field(
              'mode14:' + j,
              icon(['watch_later', 'article', 'calculate'][j]) + '　' + v,
              radio(session.historyMode === j),
            ),
          )
          .join('') + field('hidden14', icon('visibility_off') + '　Tarixni yashirish', more),
      );
      return true;
    case 'hidden14':
      clip14(
        'Tarixni yashirish',
        field('mode14:3', 'Yashirilgan garovlar', more) +
          field('askHide14', 'Davr tarixini yashirish', more),
      );
      return true;
    case 'askHide14':
      gate('Tarixni yashirish', 'Filtrga mos kuponlar yashiriladi.', 'hideAll14', 'Yashirish');
      return true;
    case 'hideAll14':
      filtered14().forEach((r) => (db.history[r.i].hidden = true));
      break;
    case 'mode14':
      session.historyMode = i;
      session.saleOnly = false;
      save();
      render();
      return true;
    case 'sale14':
      session.saleOnly = !session.saleOnly;
      if (session.saleOnly) session.historyMode = 0;
      render();
      if (session.saleOnly) msg('Sotish uchun kupon menyusini oching');
      return true;
    case 'histFilter':
      session.filterDraft = (pref.statuses || statuses.map((_, j) => j)).slice();
      filter14();
      return true;
    case 'filter14':
      if (!i)
        session.filterDraft = session.filterDraft.length === 7 ? [] : statuses.map((_, j) => j);
      else flip(session.filterDraft, i - 1);
      filter14();
      return true;
    case 'apply14':
      pref.statuses = session.filterDraft.length === 7 ? null : session.filterDraft.slice();
      break;
    case 'period14':
      clip14(
        'Davrni tanlang',
        field(
          'month14',
          'Bir oyda',
          radio(!pref.hist),
          [localDay(-29), localDay()].map(pretty14).join(' - '),
        ) +
          field('dates14', 'Davrni belgilash', radio(!!pref.hist), rangeLabel() + ' davrida') +
          field(
            'report14',
            icon('mail') + '　Tarixni elektron pochta orqali so‘rash',
            more,
            rangeLabel() + ' davrida',
          ),
      );
      return true;
    case 'month14':
      pref.hist = 0;
      break;
    case 'dates14':
      clip14(
        'Davrni belgilash',
        range14()
          .map(
            (v, j) =>
              '<label class="date14">' +
              (j ? 'Tugashi' : 'Boshlanishi') +
              '<input type="date" max="' +
              localDay() +
              '" value="' +
              v +
              '"></label>',
          )
          .join('') + btn('applyDates14', 'Qo‘llash', 'primary'),
      );
      return true;
    case 'applyDates14': {
      const [from, to] = Array.from(document.querySelectorAll('.date14 input'), (e) => e.value);
      if (!from || !to || from > to || to > localDay()) {
        msg('Davrni tekshiring');
        return true;
      }
      pref.start14 = from;
      pref.end14 = to;
      pref.hist = 4;
      break;
    }
    case 'report14':
      gate(
        'Tarix hisoboti',
        'Demo hisobot Xabar bo‘limida saqlanadi. Elektron pochta yuborilmaydi.',
        'sendReport14',
        'Saqlash',
      );
      return true;
    case 'sendReport14':
      acct.notes.unshift([
        Date.now(),
        'Garovlar tarixi · Demo',
        rangeLabel() +
          ' · ' +
          filtered14().length +
          ' kupon · ' +
          filtered14().reduce((n, x) => n + x.amount, 0) +
          ' ochko',
        'root:3',
      ]);
      save();
      nav('messages');
      return true;
    case 'stats': {
      const list = filtered14();
      clip14(
        'Garovlar haqida ma’lumot',
        '<div class="stats14"><center>' +
          rangeLabel() +
          ' davrida</center>' +
          pair14('Garovlar soni:', list.length) +
          pair14('Tikishlar miqdori:', list.reduce((n, x) => n + x.amount, 0) + ' ochko') +
          pair14('To‘langan:', list.reduce((n, x) => n + (x.paid || 0), 0) + ' ochko') +
          pair14(
            'Hisoblanmagan garovlar:',
            list.filter((x) => !stateOf(x)).reduce((n, x) => n + x.amount, 0) + ' ochko',
          ) +
          '</div>',
      );
      return true;
    }
    case 'ticketMenu':
      ticketMenu(i);
      return true;
    case 'copy14': {
      const code = String(num14(i));
      if (window.SevenDevice) {
        window.SevenDevice.copyCoupon(code);
        msg('Nusxalandi · № ' + code);
      } else navigator.clipboard?.writeText(code).catch(() => msg('№ ' + code));
      $('.shade')?.remove();
      return true;
    }
    case 'hide14':
      x.hidden = !x.hidden;
      if (session.page === 'saved') {
        save();
        $('.shade')?.remove();
        back();
        return true;
      }
      break;
    case 'sell14':
      gate(
        'Sotish · Demo',
        Math.round(x.amount * 0.8) + ' ochko · Faqat demo kupon holati o‘zgaradi.',
        'sold14:' + i,
      );
      return true;
    case 'sold14':
      if (!stateOf(x)) {
        x.state = 5;
        x.paid = Math.round(x.amount * 0.8);
      }
      session.saleOnly = false;
      break;
    case 'settle':
      gate(
        'Demo natijasi',
        'Oflayn tur natijasi tasodifiy hisoblanadi.',
        'settled14:' + i,
        'Hisoblash',
      );
      return true;
    case 'settled14':
      if (!stateOf(x)) {
        x.state = Math.random() < 1 / product(x.picks) ? 2 : 1;
        x.paid = x.state === 2 ? Math.round(x.amount * product(x.picks)) : 0;
      }
      break;
    default:
      return false;
  }
  save();
  render(true);
  return true;
}
app.addEventListener('input', (e) => {
  const el = e.target;
  if (['stake14', 'target14'].includes(el.id)) session.draft[el.id] = Number(el.value);
  if (el.id === 'code14') $('.drawer .primary').classList.toggle('inactive', !el.value.trim());
});
app.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.id === 'code14') ticketAction('find14');
});

export { ticketAction };
