// Sport sahifalari: chempionatlar, filtr, translyatsiya, natijalar, Kun ekspressi.
import { session } from '../../core/session.js';
import { pref } from '../../core/storage.js';
import { events, ids, names, sportOrder, sports } from '../../data/sports.js';
import { stack } from './cards.js';
import { sportFilter } from './filters.js';
import { competition, segment } from './leagues.js';
import { bar, btn, empty, ib, icon, spacer, title } from '../../ui/elements.js';
import { field } from '../../ui/fields.js';
import { view } from '../../ui/layout.js';
import { builderPages } from './builder.js';
import { eventPage } from './event.js';

function listPage() {
  return competition();
}
function leagueViewPage() {
  return [
    bar('Liniya'),
    title('Voqealar') +
      stack(
        session.arg === 4
          ? [1]
          : session.arg === 3
            ? [10]
            : session.arg === 7
              ? [9]
              : [1, 9, 10],
      ),
    true,
  ];
}
function filterPage() {
  return sportFilter();
}
function streamPage() {
  const results = session.page === 'results',
    live = session.page === 'stream',
    order = sportOrder.filter((k) => !live || ids.some((i) => events[i][0] === k));
  const label = results
    ? 'Natijalar<small>' +
      ['24 soat davomida', 'Bugun', 'Bir hafta'][pref.range13 || 0] +
      '</small>'
    : live
      ? 'Sport turlari'
      : 'Betkonstruktor';
  const items = order
    .map((k) => {
      let n = ids.filter((i) => events[i][0] === k).length;
      return btn(
        'sport13:' + k,
        icon(sports[k]) +
          '<span class="sp">' +
          names[k] +
          '</span>' +
          (live ? '<b>' + n + '</b>' : ''),
        'sport13',
      );
    })
    .join('');
  return [
    bar(label, ib('search', 'search') + (results ? ib('dates13', 'today') : '')) +
      (results ? segment(['Tarix', 'LIVE', 'Qidiruv'], 'resultsTab', session.section) : ''),
    '<div class="stack sports13">' + items + '</div>',
    true,
  ];
}
function selectedSportPage() {
  const parent = session.trail.at(-1),
    picks = ids.filter(
      (i) =>
        events[i][0] === session.arg &&
        (parent?.[0] !== 'results' ||
          (events[i][4] !== 'VS' &&
            (parent[2] === 1 ? i % 2 === 0 : pref.range13 !== 1 || i % 2 === 1))),
    );
  return view(
    names[session.arg],
    picks.length
      ? stack(picks)
      : empty('event', 'Hozirda tadbirlar yo‘q', 'Boshqa sport turini tanlang.'),
    ib('search', 'search'),
    true,
  );
}
function dailyPage() {
  const live = session.section === 1;
  const data = ids.filter((j) => (events[j][4] !== 'VS') === live);
  return [
    bar('Kun ekspressi', ib('root:2', 'confirmation_number')) +
      segment(['LIVE', 'Liniya'], 'section', live ? 0 : 1)
        .replaceAll('section:0', 'dailyTab:1')
        .replaceAll('section:1', 'dailyTab:0'),
    '<div class="stack daily13">' +
      data
        .map((_, j) => {
          const set = Array.from(
            { length: Math.min(data.length, live ? 4 + (j % 3) : 2) },
            (_, k) => data[(j + k) % data.length],
          );
          return (
            '<div>' +
            btn(
              'expand:' + j,
              '<span class="sp"><small>' +
                set.map((v) => icon(sports[events[v][0]])).join('') +
                icon('percent') +
                '</small>Ekspress ' +
                (live ? 'LIVE' : 'Liniya') +
                ' ' +
                (j + 1) +
                '</span><b>' +
                set.reduce((total, v) => total * events[v][5], 1).toFixed(3) +
                '</b><em>' +
                set.length +
                icon(session.leagueOpen === j ? 'expand_less' : 'expand_more') +
                '</em>',
              'row',
            ) +
            (session.leagueOpen === j
              ? set
                  .map((v) =>
                    field('event:' + v, events[v].slice(2, 4).join(' – '), events[v][5]),
                  )
                  .join('')
              : '') +
            '</div>'
          );
        })
        .join('') +
      '</div>',
    true,
  ];
}
function localSportPage() {
  const nation = pref.nation || 0,
    countries = ['🇺🇿 O‘zbekiston', '🇬🇧 Angliya', '🇪🇸 Ispaniya'];
  const list =
    session.section === 2
      ? [7, 8]
      : session.section
        ? [[9], [], [10]][nation]
        : nation === 1
          ? [0]
          : [];
  return [
    bar('O‘zingiznikilarga tiking', ib('search', 'search') + ib('stream', 'smart_display')) +
      segment(['LIVE', 'Liniya', 'Kiberlar'], 'section', session.section) +
      '<div class="nation13 row">' +
      btn('nation', countries[nation] + icon('close'), 'chip') +
      spacer +
      ib('nation', 'tune', 'chip') +
      '</div>',
    list.length
      ? stack(list)
      : empty('sports_soccer', 'Hozirda tadbirlar yo‘q', '') +
        btn('refresh13', 'Ma’lumotlarni yangilang', 'primary refresh13'),
    true,
  ];
}

const sportPages = {
  event: eventPage,
  ...builderPages,
  list: listPage,
  leagueView: leagueViewPage,
  filter: filterPage,
  stream: streamPage,
  results: streamPage,
  selectedSport: selectedSportPage,
  daily: dailyPage,
  localSport: localSportPage,
};

export { sportPages };
