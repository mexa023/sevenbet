import { events, sports } from '../../data/sports.js';
import { btn, icon, ib } from '../../ui/elements.js';
import { session } from '../../core/session.js';
import { valueOf } from './format.js';
import { db } from '../../core/storage.js';
import { countdown, soon } from './blocks.js';

function crest(team, n) {
  const color = ['#d71d37', '#df3021', '#126fc4', '#e9ad1a', '#07805f', '#6432ba'][n % 6];
  return `<svg class="crest" viewBox="0 0 40 45"><path fill="${color}" stroke="#e1b455" stroke-width="2" d="M2 7Q20 -2 38 7V21Q37 35 20 43Q3 35 2 21Z"/><path stroke="#fff" opacity=".76" fill="none" d="M5 9Q20 2 35 9V21Q34 32 20 39Q6 32 5 21Z"/><text x="20" y="25" fill="white" text-anchor="middle" font-size="13" font-weight="900">${team.slice(0, 3).toUpperCase()}</text><path fill="#ffd36b" d="M14 29H26L20 35Z"/></svg>`;
}

const teamRow = (i) => {
  let [, l, a, b, s] = events[i];
  return btn(
    'event:' + i,
    `<span class="side">${a}${crest(a, 2 * i)}</span><b class="score">${s}</b><span class="side">${crest(b, 2 * i + 1)}${b}</span>`,
    'teams',
  );
};
const markets = ['1X2', 'Qo‘shaloq imkoniyat', 'Ikkala jamoa gol uradi', 'Jami 2.5'];
const oddsLabels = [
  ['G‘1', 'X', 'G‘2'],
  ['1X', '12', '2X'],
  ['Ha', 'Yo‘q'],
  ['Ko‘p', 'Oz'],
];
// Voqea sahifasidagi qo‘shimcha (yig‘ilgan) marketlar; asosiy 4 tasi sozlamalarda tahrirlanadi.
const extraMarkets = ['Total', 'Fora', 'Keyingi gol', 'Aniq hisob'];
const extraLabels = [
  ['Ko‘p 3.5', 'Oz 3.5'],
  ['Fora 1 (-1)', 'Fora 2 (+1)'],
  ['G‘1', 'Gol yo‘q', 'G‘2'],
  ['1:0', '2:1', '0:0'],
];
const extraValues = [
  ['2.45', '1.52'],
  ['2.9', '1.38'],
  ['1.62', '7.4', '2.6'],
  ['6.5', '8.25', '9.1'],
];
const extraCounts = [20, 20, 12, 33];
const allMarkets = markets.concat(extraMarkets),
  allLabels = oddsLabels.concat(extraLabels);
function odds(i, m = 0) {
  if (m >= markets.length) return oddsRow(i, m, extraValues[m - markets.length]);
  let values = [
    events[i].slice(5),
    ['1.125', '1.136', '2.915'],
    ['1.71', '2.136'],
    ['1.83', '2.02'],
  ][m];
  if (session.page === 'markets')
    values = [
      ['15.6', '9.58', '1.11'],
      ['3.43', '1.288', '8.79'],
      ['1.71', '2.136'],
      ['1.83', '2.02'],
    ][m];
  return oddsRow(i, m, values);
}
function oddsRow(i, m, values) {
  const labels = allLabels[m];
  return (
    '<div class="odds">' +
    values
      .map((v, j) =>
        v
          ? btn(
              'pick:' + i + ':' + m + ':' + j,
              `<span class="sub">${labels[j]}</span><b data-price="${v}">${valueOf(v)}</b>`,
              db.coupon[i]?.key === m + ':' + j ? 'sel' : '',
            )
          : '',
      )
      .join('') +
    '</div>'
  );
}
function card(i) {
  const [s, l, , , score] = events[i];
  return `<article class="card"><div class="row league">${icon(sports[s])}<span class="sp">${l}</span>${score !== 'VS' ? ib('event:' + i, session.page === 'fav' ? 'play_circle_outline' : 'videocam', 'disc', 'Tafsilot') : '<span class="disc soonDisc">' + icon('schedule') + (soon(i) ? '<em class="soon">Soon</em>' : '') + '</span>'}${ib('alerts:' + i, db.alerts.includes(i) ? 'notifications_active' : 'notifications_none', 'disc', 'Kuzatish')}${ib('fav:' + i, db.fav.includes(i) ? 'star' : 'star_border', 'disc', 'Saralash')}</div>${teamRow(i)}<div class="timer">${score === 'VS' ? countdown(i) : '<div class="sub">' + (s === 6 ? 'Best of 3 maps' : s === 0 ? '1-taym, 33:35 o‘tdi (2-0)' : 'Demo · ' + (i + 32) + '-daqiqa') + '</div>'}</div><div class="sp"></div><div class="market">${events[i][6] ? '1X2' : 'G‘olib'}</div>${odds(i)}</article>`;
}
const rail = (list) => '<div class="rail">' + list.map(card).join('') + '</div>';
const stack = (list) => '<div class="stack">' + list.map(card).join('') + '</div>';

function stadium() {
  let dots = '';
  for (let i = 0; i < 122; i++) {
    let x = (i * 73) % 384;
    let y = 23 + ((i * 149) % 59) + 34 * Math.sin((x * Math.PI) / 384);
    dots +=
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="1.5" fill="#afbdd6" opacity="' +
      (0.12 + 0.04 * (i % 8)) +
      '"/>';
  }
  return (
    '<svg class="arena" viewBox="0 0 384 224" preserveAspectRatio="none"><path d="M0 14Q192 91 384 14V112H0Z" fill="#091c32" opacity=".75"/>' +
    dots +
    '<path d="M0 18Q192 100 384 18M0 31Q192 113 384 31M0 80Q192 132 384 80" stroke="#ffffff" opacity=".25" fill="none" stroke-width="3"/><path d="M0 114H384V224H0Z" fill="#124b2b" opacity=".33"/><path d="M0 220L94 114H71L0 170ZM90 224L142 114H119L43 224ZM384 220L290 114H313L384 170ZM294 224L242 114H265L341 224Z" fill="#03131e" opacity=".18"/></svg>'
  );
}

export { rail, stadium, teamRow, markets, oddsLabels, odds, stack, card, allMarkets, allLabels, extraCounts };
