import { btn, ib, icon, title } from '../../ui/elements.js';
import { events, sports, ids, kickoffs, hotLeagues } from '../../data/sports.js';
import { db } from '../../core/storage.js';

// Musobaqa nomidagi mamlakatga qarab oddiy SVG bayroq chiziladi.
const FLAGS = {
  Angliya:
    '<path fill="#fff" d="M0 0h30v30H0z"/><path fill="#ce1124" d="M12.5 0h5v30h-5zM0 12.5h30v5H0z"/>',
  Germaniya:
    '<path fill="#000" d="M0 0h30v10H0z"/><path fill="#dd0000" d="M0 10h30v10H0z"/><path fill="#ffce00" d="M0 20h30v10H0z"/>',
  AQSH:
    '<path fill="#fff" d="M0 0h30v30H0z"/><path fill="#b22234" d="M0 0h30v3.4H0zm0 6.9h30v3.4H0zm0 6.9h30v3.4H0zm0 6.9h30v3.4H0zm0 6.9h30v3H0z"/><path fill="#3c3b6e" d="M0 0h14v16H0z"/>',
  Ispaniya: '<path fill="#aa151b" d="M0 0h30v30H0z"/><path fill="#f1bf00" d="M0 8h30v14H0z"/>',
  Italiya:
    '<path fill="#009246" d="M0 0h10v30H0z"/><path fill="#fff" d="M10 0h10v30H10z"/><path fill="#ce2b37" d="M20 0h10v30H20z"/>',
  Kanada:
    '<path fill="#d52b1e" d="M0 0h30v30H0z"/><path fill="#fff" d="M8 0h14v30H8z"/><path fill="#d52b1e" d="M15 8l1.8 3.6 2.7-.9-.9 4 2.4 1.1-6 3.4-6-3.4 2.4-1.1-.9-4 2.7.9z"/>',
  'O‘zbekiston':
    '<path fill="#0099b5" d="M0 0h30v10H0z"/><path fill="#fff" d="M0 10h30v10H0z"/><path fill="#1eb53a" d="M0 20h30v10H0z"/><path fill="#ce1126" d="M0 9.4h30v1.2H0zm0 10h30v1.2H0z"/>',
};
FLAGS.Tennis = FLAGS.Ispaniya;


function flag(i, cls = '') {
  const [s, league] = events[i];
  const svg = FLAGS[league.split(/[.\s]/)[0]];
  return (
    '<span class="flagDisc ' +
    cls +
    '">' +
    (svg ? '<svg viewBox="0 0 30 30">' + svg + '</svg>' : icon(s === 6 ? 'sports_esports' : 'public')) +
    (hotLeagues.includes(i) ? '<em class="hot">' + icon('local_fire_department') + '</em>' : '') +
    '<i class="sportMini">' +
    icon(sports[s]) +
    '</i></span>'
  );
}
const star = (i) =>
  ib('leagueStar:' + i, db.leagues.includes(i) ? 'star' : 'star_border', 'lgStar', 'Saralash');

// Spinbetter'dagi kabi: har bir ustunda uchtadan chempionat, ustunlar gorizontal suriladi.
function leagueRail(list) {
  const cols = [];
  for (let k = 0; k < list.length; k += 3) cols.push(list.slice(k, k + 3));
  return (
    '<div class="rail leagueRail">' +
    cols
      .map(
        (col) =>
          '<div class="lgCol">' +
          col
            .map(
              (i) =>
                '<div class="lgCard">' +
                btn(
                  'event:' + i,
                  flag(i) +
                    '<span class="lgName">' +
                    events[i][1] +
                    '</span><span class="pill">' +
                    ids.filter((j) => events[j][1] === events[i][1]).length +
                    '</span>',
                  'lgOpen',
                ) +
                star(i) +
                '</div>',
            )
            .join('') +
          '</div>',
      )
      .join('') +
    '</div>'
  );
}

// Kartada mamlakat bayroq bilan ko‘rinadi, nomdan faqat musobaqa qismi qoldiriladi.
const short = (name) => (name.includes('. ') ? name.split('. ').slice(1).join('. ') : name);
function topLeagues(list) {
  return (
    '<div class="rail topLeagues">' +
    list
      .map(
        (i) =>
          '<div class="tlCard">' +
          '<span class="tlSport">' +
          icon(sports[events[i][0]]) +
          '</span>' +
          star(i) +
          btn('event:' + i, flag(i, 'big') + '<b>' + short(events[i][1]) + '</b>', 'tlOpen') +
          '</div>',
      )
      .join('') +
    '</div>'
  );
}

// Liniya voqealari uchun boshlanish vaqti: bugun yoki ertaga, belgilangan soatda.
function kickoff(i) {
  const [h, m] = kickoffs[i] || [21, 30];
  const d = new Date();
  d.setHours(h, m, 0, 0);
  if (d <= Date.now()) d.setDate(d.getDate() + 1);
  return d;
}
const pad = (n) => String(n).padStart(2, '0');
function kickLabel(i) {
  const d = kickoff(i);
  return (
    pad(d.getDate()) +
    '.' +
    pad(d.getMonth() + 1) +
    '.' +
    d.getFullYear() +
    ' (' +
    pad(d.getHours()) +
    ':' +
    pad(d.getMinutes()) +
    ')'
  );
}
function parts(i) {
  const s = Math.max(0, Math.floor((kickoff(i) - Date.now()) / 1000));
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(pad);
}
const soon = (i) => kickoff(i) - Date.now() < 6 * 3600 * 1000;
function countdown(i) {
  return (
    '<span class="cd" data-kick="' +
    i +
    '">' +
    parts(i)
      .map((p) => '<span>' + p + '</span>')
      .join(' : ') +
    '</span><div class="sub">' +
    kickLabel(i) +
    '</div>'
  );
}
setInterval(() => {
  for (const el of document.querySelectorAll('[data-kick]')) {
    const p = parts(+el.dataset.kick);
    el.querySelectorAll('span').forEach((s, k) => {
      if (s.textContent !== p[k]) s.textContent = p[k];
    });
  }
}, 1000);

// Kun ekspressi kartalari — Kun ekspressi sahifasidagi birinchi to‘plamlar bilan bir xil.
function expressSets(live) {
  const data = ids.filter((j) => (events[j][4] !== 'VS') === live);
  return data.slice(0, 3).map((_, j) =>
    Array.from(
      { length: Math.min(data.length, live ? 4 + (j % 3) : 2) },
      (_, k) => data[(j + k) % data.length],
    ),
  );
}
function expressRail(live) {
  return (
    '<div class="rail expressRail">' +
    expressSets(live)
      .map((set, j) =>
        btn(
          'dailyFrom:' + (live ? 1 : 0) + ':' + j,
          '<b class="exTitle">Kun ekspressi № ' +
            (j + 1) +
            '</b><span class="exPicks">' +
            set
              .map((v) => '<span>' + icon(sports[events[v][0]]) + '<small>' + events[v][5] + '</small></span>')
              .join('') +
            '</span><span class="exTotal"><small>Yakuniy koeff.</small><b>' +
            set.reduce((total, v) => total * events[v][5], 1).toFixed(3) +
            '</b></span>',
          'exCard',
        ),
      )
      .join('') +
    '</div>'
  );
}
const expressBlocks = () =>
  title('LIVE Kun ekspressi <span class="liveDot">•</span>', btn('dailyFrom:1:-1', 'Barchasi')) +
  expressRail(true) +
  title('Kunning Liniya ekspressi', btn('dailyFrom:0:-1', 'Barchasi')) +
  expressRail(false);

export { leagueRail, topLeagues, countdown, kickLabel, soon, expressBlocks, flag };
