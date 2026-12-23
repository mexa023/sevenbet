import { session } from '../../core/session.js';
import { btn, spacer, icon, bar, msg } from '../../ui/elements.js';
import { sports, names, ids, events } from '../../data/sports.js';
import { dock } from '../../ui/fields.js';
import { product } from './shared.js';
import { db, save } from '../../core/storage.js';
import { gate } from '../../ui/dialogs.js';


const days14 = [1, 3, 7, 14, 30],
  types14 = ['Match/davr natijasiga garov', 'Totals', 'Team/player totals', 'Handicaps'];
const countTitle = (n) => (n === 1 ? 'Ordinar' : n + ' voqeadan iborat Ekspress');
// Yangi kupon qoralamasining boshlang‘ich qiymatlari (orqaga qaytilganda ham sahifa ochiladi).
const newDraft = () => ({ days: 7, count: 5, stake14: 2000, target14: 20000, sports: [], markets: [] });
function composer() {
  session.draft ??= newDraft();
  const input = (key, label) =>
    '<label>' +
    label +
    '<input type="number" inputmode="numeric" id="' +
    key +
    '" value="' +
    session.draft[key] +
    '"></label>';
  const select = (a, label, v) =>
    btn(a, label + '<span class="row">' + v + spacer + icon('expand_more') + '</span>');
  const options = (arr, active, act) =>
    '<div class="chips14">' +
    ['Barchasi', ...arr]
      .map((name, i) =>
        btn(
          act + ':' + (i - 1),
          (i && act === 'sportChoice' ? icon(sports[i - 1]) : '') + name,
          'chip ' + ((i ? active.includes(i - 1) : active.length === arr.length) ? 'on' : ''),
        ),
      )
      .join('') +
    '</div>';
  return [
    bar('Garov kuponini yaratish'),
    '<div class="compose14"><div class="sheet">' +
      input('stake14', 'Garov miqdori') +
      input('target14', 'Kutilgan yutuq') +
      select('dayChoice', 'Avtospinlar sonini tanlang', session.draft.days + ' kun') +
      select('countChoice', 'Kupon turi', countTitle(session.draft.count)) +
      '</div><h4>Sport turini tanlang</h4>' +
      options(names.slice(0, 7), session.draft.sports, 'sportChoice') +
      '<h4>Chiqish turlarini tanlang</h4>' +
      options(types14, session.draft.markets, 'marketChoice') +
      '</div>' +
      dock(
        btn(
          'createSlip',
          'Tuzish',
          'primary ' +
            (session.draft.sports.length && session.draft.markets.length ? '' : 'inactive'),
        ),
      ),
    false,
  ];
}
function createSlip(confirmed = false) {
  const { stake14: amount, target14: target, count, days } = session.draft;
  if (
    !Number.isSafeInteger(amount) ||
    amount < 1 ||
    !Number.isSafeInteger(target) ||
    target <= amount
  )
    return msg('Musbat butun sonlar kiriting, yutuq miqdordan katta bo‘lsin');
  const available = ids.filter(
    (i) =>
      session.draft.sports.includes(events[i][0]) && (events[i][4] !== 'VS' || 1 + (i % 3) <= days),
  );
  if (!session.draft.sports.length || !session.draft.markets.length)
    return msg('Sport va chiqish turini tanlang');
  if (available.length < count)
    return msg('Mos voqealar: ' + available.length + '. Kupon turini yoki davrni o‘zgartiring.');
  let picks = {},
    best = Infinity;
  for (let k = 0; k < available.length; k++) {
    const candidate = {};
    for (let j = 0; j < count; j++) {
      const id = available[(k + j) % available.length],
        m = session.draft.markets[j % session.draft.markets.length],
        v = [events[id].slice(5), [1.83, 2.02], [1.71, 2.136], [1.125, 1.136, 2.915]][m],
        labels = [
          ['G‘1', 'X', 'G‘2'],
          ['Ko‘p', 'Oz'],
          ['Ko‘p', 'Oz'],
          ['1X', '12', '2X'],
        ][m];
      const desired = (target / amount / product(candidate)) ** (1 / (count - j));
      const idx = v.reduce(
        (a, x, b) => (x && Math.abs(x - desired) < Math.abs(v[a] - desired) ? b : a),
        0,
      );
      candidate[id] = {
        key: [0, 3, 2, 1][m] + ':' + idx,
        val: +v[idx],
        text: types14[m] + ' · ' + labels[idx],
      };
    }
    const diff = Math.abs(amount * product(candidate) - target);
    if (diff < best) {
      picks = candidate;
      best = diff;
    }
  }
  if (!Number.isSafeInteger(Math.round(amount * product(picks))))
    return msg('Miqdorni kamaytiring');
  if (!confirmed && Object.keys(db.coupon).length)
    return gate(
      'Garov kuponini yaratish',
      'Joriy tanlovlar yangi kupon bilan almashtiriladi.',
      'confirmCompose',
      'Tuzish',
    );
  db.coupon = picks;
  db.amount = amount;
  save();
  return true;
}

export { newDraft, composer, days14, countTitle, createSlip };
