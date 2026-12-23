// Voqea sahifasi: qahramon bloki, market guruhlari, bo‘limlar va marketlar ro‘yxati.
import { session } from '../../core/session.js';
import { names, events } from '../../data/sports.js';
import { bar, btn, ib, icon, spacer, empty } from '../../ui/elements.js';
import { stadium, teamRow, odds, allMarkets, extraCounts, markets } from './cards.js';
import { countdown } from './blocks.js';

const groups = ['Barcha marketlar', 'O‘yinchilar', 'Ommabop'];
const sections = ['Asosiy o‘yin', '1-taym', '2-taym'];

function status(i) {
  const [s, , , , score] = events[i];
  if (score === 'VS') return countdown(i);
  return (
    '<div class="sub">' +
    (s === 6 ? 'Best of 3 maps' : s === 0 ? '1-taym, 33:35 o‘tdi (2-0)' : 'Demo · ' + (i + 32) + '-daqiqa') +
    '</div>'
  );
}

// Asosiy 4 market ochiq, qo‘shimchalari yig‘ilgan holda ko‘rinadi; “fold” ikkalasini almashtiradi.
function marketBlock(i, m) {
  const extra = m >= markets.length;
  const folded = extra !== session.closed.includes(m);
  const count = extra ? extraCounts[m - markets.length] : m < 2 ? 3 : 2;
  return (
    '<section class="group">' +
    btn(
      'fold:' + m,
      allMarkets[m] +
        spacer +
        (folded ? '<small>(' + count + ')</small>' : '') +
        icon('push_pin') +
        icon(folded ? 'expand_more' : 'expand_less'),
      'row',
    ) +
    (folded ? '' : odds(i, m)) +
    '</section>'
  );
}
function visible(m) {
  const g = session.marketGroup || 0;
  if (g === 1) return false;
  if (g === 2 && m > 1) return false;
  if (m >= markets.length) return !session.section;
  return !((session.section === 1 && m > 1) || (session.section === 2 && m < 2));
}

function eventPage() {
  const i = session.arg;
  const list = allMarkets.map((_, m) => m).filter(visible);
  return [
    bar(
      names[events[i][0]] + '. ' + events[i][1],
      ib('markets', 'bolt') + ib('eventMenu', 'more_vert'),
    ),
    `<div class="hero">${stadium()}<div><div class="duo">${btn('infoView', 'Ma’lumot', 'white')}${btn('stream', 'Translyatsiya')}</div><small>Tur 16. ${names[events[i][0]]}</small>${teamRow(i)}${status(i)}</div></div>` +
      '<div class="rail mGroups">' +
      groups
        .map((t, k) => btn('mgroup:' + k, t, 'chip ' + ((session.marketGroup || 0) === k ? 'on' : '')))
        .join('') +
      '</div><div class="mTools">' +
      ib('search', 'search', '', 'Qidiruv') +
      ib('markets', 'brush', '', 'Marketlar ko‘rinishi') +
      ib('sections', 'list', '', 'Marketlar') +
      '<div class="mTabs">' +
      sections
        .map((t, k) => btn('section:' + k, t, session.section === k ? 'on' : ''))
        .join('') +
      '</div></div>' +
      (list.length
        ? list.map((m) => marketBlock(i, m)).join('')
        : empty('groups', 'Marketlar yo‘q', 'Bu guruhda demo marketlar mavjud emas.')),
    true,
  ];
}

export { eventPage };
