import { btn, title, ib, icon, empty, logo, spacer, tabs } from '../../ui/elements.js';
import { art, promos, carousel, cover, banner } from '../games/cards.js';
import { groups, cats, categoryNames, games } from '../../data/games.js';
import { leagueRail, topLeagues, expressBlocks } from '../sports/blocks.js';
import { ids, events, sports, names } from '../../data/sports.js';
import { tops, topI } from '../../data/navigation.js';
import { session } from '../../core/session.js';
import { casinoLobby, gamesLobby } from '../games/lobby.js';
import { rail } from '../sports/cards.js';
import { db, pref } from '../../core/storage.js';

// Chempionat bloklarida kibersport alohida (Esports) ko‘rsatiladi.
const leagues = (list) => list.filter((i) => events[i][0] !== 6);
const catalogue = (list) => carousel(list);
const esportTypes = () =>
  '<div class="rail">' +
  ['CS 2', 'Dota 2', 'League of Legends', 'Valorant']
    .map((name, i) =>
      btn('event:' + [7, 8, 11, 12][i], art([5, 4, 7, 3][i]) + '<b>' + name + '</b>', 'esport'),
    )
    .join('') +
  '</div>';
const tag = (t) => ' <span class="tag">' + t + '</span>';
// Esports: o‘yin turi bo‘yicha guruhlangan TOP LIVE va Liniya, turnir bannerlari.
const esGames = ['CS 2', 'Dota 2', 'League of Legends', 'Valorant'];
const gameOf = (i) => esGames.findIndex((n) => events[i][1].startsWith(n));
const gBadge = (g) => '<span class="gBadge g' + g + '">' + ['CS', 'D2', 'LoL', 'VAL'][g] + '</span>';
const esEvents = (live) => ids.filter((i) => events[i][0] === 6 && (events[i][4] !== 'VS') === live);
function esGroups(live) {
  return esGames
    .map((n, g) => {
      const list = esEvents(live).filter((i) => gameOf(i) === g);
      return list.length
        ? '<div class="gameleague">' + title(gBadge(g) + n, btn('list:6', 'Barchasi')) + '</div>' + rail(list)
        : '';
    })
    .join('');
}
function esTours(live) {
  return (
    '<div class="rail esTours">' +
    esEvents(live)
      .map(
        (i) =>
          '<div class="esTour">' +
          btn(
            'event:' + i,
            cover([5, 4, 7, 3][gameOf(i)] ?? 5) +
              '<span class="esTop">' +
              gBadge(gameOf(i)) +
              '<em>' +
              icon(live ? 'local_fire_department' : 'event') +
              ids.filter((j) => events[j][1] === events[i][1]).length +
              '</em></span><b>' +
              events[i][1].replace(' · Demo', '') +
              '</b>',
            'esTourOpen',
          ) +
          ib('leagueStar:' + i, db.leagues.includes(i) ? 'star' : 'star_border', 'esStar', 'Saralash') +
          '</div>',
      )
      .join('') +
    '</div>'
  );
}
const esportsTab = () =>
  title('Turlar', btn('list:6', 'Barchasi')) +
  esportTypes() +
  title('TOP LIVE <span class="liveDot">•</span>') +
  esGroups(true) +
  title('Ommabop Liniya') +
  esGroups(false) +
  banner(2, 'Virtual Sport', '', 'browse:12', 'azure') +
  title('Turnirlar LIVE <span class="liveDot">•</span>', btn('list:6', 'Barchasi')) +
  esTours(true) +
  title('Turnirlar Liniya', btn('list:6', 'Barchasi')) +
  esTours(false);
// Top sahifasining pastki qismi: Kazino, Games va Esports bo‘limlaridan namunalar.
const topExtras = () =>
  title('Tavsiya etilganlar' + tag('Kazino'), btn('show:3', 'Barchasi')) +
  carousel(groups[8][1], 'PROMO') +
  title('Toifalar' + tag('Games'), btn('show:4', 'Barchasi')) +
  '<div class="rail catRail">' +
  groups
    .slice(0, 6)
    .map((g, k) => btn('gamesHub:' + k, cover(g[1][0]) + '<b>' + g[0] + '</b>', 'genre'))
    .join('') +
  '</div>' +
  title('Diqqat markazida' + tag('Games'), btn('show:4', 'Barchasi')) +
  '<div class="rail featureRail">' +
  [3, 12, 6, 15]
    .map((i) => btn('media:' + i, cover(i) + '<strong>' + games[i] + '</strong>', 'spotlight'))
    .join('') +
  '</div>' +
  title('Turnirlar' + tag('Kazino'), btn('tournaments', 'Barchasi')) +
  '<div class="rail tourRail">' +
  banner(13, 'Qishki turnir', 'Demo · 120 000 ochko', 'tournaments', 'amethyst') +
  banner(9, 'Yulduzli hafta', 'Demo · 50 000 ochko', 'tournaments', 'azure') +
  '</div>' +
  title('Toifalar' + tag('Kazino'), btn('hall:4', 'Barchasi')) +
  '<div class="rail catRail">' +
  cats
    .map((n, j) =>
      btn(
        'browse:' + n,
        cover([9, 10, 7, 12, 2, 14, 5, 15, 13, 4, 6][j]) + '<b>' + categoryNames[j] + '</b>',
        'genre',
      ),
    )
    .join('') +
  '</div>' +
  title('Turlar' + tag('Esports'), btn('show:2', 'Barchasi')) +
  esportTypes() +
  title('Kibersport LIVE' + tag('Esports'), btn('list:6', 'Barchasi')) +
  rail([7, 8, 11, 12]);
function home() {
  const all = btn('live', 'Barchasi');
  if (session.tab === 3) return casinoLobby();
  if (session.tab === 4) return gamesLobby();
  if (session.tab === 2) return esportsTab();
  // Kibersport Liniya voqealari Esports bo‘limida ko‘rsatiladi.
  const upcoming = ids.filter(
    (i) => db.sports.includes(events[i][0]) && events[i][4] === 'VS' && events[i][0] !== 6,
  );
  let live = ids.filter((i) => db.sports.includes(events[i][0]) && events[i][4] !== 'VS');
  let list =
    title('Sport turlari', btn('list:-1', 'Barchasi') + ib('filter', 'tune', 'mini', 'Filtr')) +
    '<div class="rail sports">' +
    db.sports.map((i) => btn('list:' + i, icon(sports[i]) + names[i])).join('') +
    '</div>';
  if (!pref.sport) list = '';
  if (session.tab === 1) list += topLeagues([0, 2, 4, 9, 10, 1]);
  if (session.initial && !session.tab)
    return (
      list +
      (db.banner ? promos([0, 1, 2, 3, 4]) : '') +
      '<div class="placeholder"></div><div class="rail"><div class="loading matchload"></div><div class="loading matchload"></div></div>'.repeat(
        2,
      )
    );
  return (
    list +
    (!session.tab && db.banner ? promos([0, 1, 2, 3, 4]) : '') +
    title(
      'TOP LIVE ' +
        (!session.tab
          ? '<span class="tag">Sport</span>'
          : '<span style="color:var(--live)">•</span>'),
      all,
    ) +
    (live.length
      ? rail(live)
      : empty('event_busy', 'LIVE voqealar yo‘q', 'Sport filtrini o‘zgartiring')) +
    title(
      'Ommabop Liniya' + (!session.tab ? ' <span class="tag">Sport</span>' : ''),
      btn('line', 'Barchasi'),
    ) +
    (upcoming.length
      ? rail(upcoming)
      : empty('event_busy', 'Liniyada voqealar yo‘q', 'Sport filtrini o‘zgartiring')) +
    title(
      'LIVE chempionatlari' +
        (!session.tab ? tag('Sport') : ' <span class="liveDot">•</span>'),
      btn('live', 'Barchasi'),
    ) +
    (leagues(live).length ? leagueRail(leagues(live)) : '') +
    (session.tab
      ? (leagues(upcoming).length
          ? title('Liniya chempionatlari', btn('line', 'Barchasi')) + leagueRail(leagues(upcoming))
          : '') + expressBlocks()
      : topExtras())
  );
}

// Bosh sahifa: logotip, balans, qidiruv va yuqori yorliqlar.
const homePage = () => [
  `<div class="bar">${logo}${spacer}${btn('balance', '<span class="credit">' + icon('add') + '0 сўм</span>')}${ib('search', 'search', '', 'Qidiruv')}</div>` +
    tabs(tops, topI, session.tab, 'tab'),
  home(),
  true,
];

export { home, homePage, catalogue };
