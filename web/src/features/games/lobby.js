import { title, btn, icon, bar, ib, row, empty, spacer, chips } from '../../ui/elements.js';
import { cover, shelf, allGames, miniRow, banner, carousel, posterCard } from './cards.js';
import { games, winUp, best, tours, groups, cats, categoryNames, studios, hubNames, catIcons, hubIcons, studioOf } from '../../data/games.js';
import { scores, db, stamp } from '../../core/storage.js';
import { segment } from '../sports/leagues.js';
import { session } from '../../core/session.js';
import { money } from '../menu/menu.js';

function gamesLobby() {
  return (
    '<div class="lobby gamesLobby">' +
    title('Diqqat markazida') +
    '<div class="rail featureRail">' +
    [3, 12, 6, 15]
      .map((i) => btn('media:' + i, cover(i) + '<strong>' + games[i] + '</strong>', 'spotlight'))
      .join('') +
    '</div>' +
    shelf('Siz uchun', [12, 15, 6, 7, 0], false) +
    shelf('Eng zo‘r', [4, 5, 8, 1, 2], true) +
    groups
      .slice(0, 6)
      .map(
        ([t, list], k) =>
          title(t, btn('gamesHub:' + k, 'Barchasi')) +
          miniRow(list) +
          (k === 0
            ? banner(0, 'Lucky Seven', 'G‘ildirakning aylanishi', 'media:0', 'azure')
            : k === 2
              ? banner(14, jackpot() + ' ochko', 'Djekpot · Demo', 'hall:2', 'amethyst jackpot')
              : ''),
      )
      .join('') +
    '</div>'
  );
}
// Demo djekpot: kun davomida bir xil tezlikda o‘sib boradi (faqat ko‘rinish uchun).
const jackpot = () =>
  Math.floor(6.5e9 + ((Date.now() % 864e5) / 1000) * 137).toLocaleString('ru-RU');
setInterval(() => {
  for (const el of document.querySelectorAll('.jackpot strong')) el.textContent = jackpot() + ' ochko';
}, 1000);

// Games → Barchasi: toifa chiplari, filtr va o‘yinlar menyusi bilan alohida sahifa.
function gameCard(id) {
  return (
    '<article class="posterCard gCard">' +
    btn(
      'media:' + id,
      cover(id) +
        '<span class="gStamps"><em class="demo">DEMO</em>' +
        (best.includes(id) ? '<em class="best">BEST</em>' : '') +
        '</span><span class="winUp">Yutuq quyidagicha: <b>x' +
        winUp[id] +
        '</b></span><span class="gameCopy"><span>' +
        games[id] +
        '</span></span>',
      'gameOpen',
    ) +
    ib('mediaStar:' + id, db.media.includes(id) ? 'star' : 'star_border', 'posterStar', 'Saralash') +
    '</article>'
  );
}
function gamesHub() {
  const list = groups[session.arg][1].filter(
    (i) =>
      !session.section ||
      (session.section === 1 ? db.media.includes(i) : db.seen.includes(100 + i)),
  );
  return [
    bar('Games', ib('gameSearch', 'search')) +
      money() +
      '<div class="rail gChips">' +
      ib('gfilter', 'tune', 'gFilter' + (session.section ? ' on' : ''), 'Filtr') +
      [0, 1, 2, 3, 4, 5]
        .map((k) => btn('gcat:' + k, groups[k][0], 'chip ' + (k === session.arg ? 'on' : '')))
        .join('') +
      '</div>',
    list.length
      ? '<div class="gameGrid">' + list.map(gameCard).join('') + '</div>'
      : empty('casino', 'Ro‘yxat bo‘sh', 'Barcha o‘yinlar bo‘limiga o‘ting.'),
    true,
  ];
}
function gamesFooter() {
  return (
    '<footer class="gFoot">' +
    [
      ['gcat:9', 'casino', 'Barcha o‘yinlar', session.section !== 1],
      ['bonuses', 'redeem', 'Bonuslar', false],
      ['cashback', 'currency_exchange', 'Keshbek', false],
      ['gfav', 'star', 'Saralanganlar', session.section === 1],
    ]
      .map(([a, k, t, on]) => btn(a, icon(k) + t, on ? 'on' : ''))
      .join('') +
    '</footer>'
  );
}
function casinoLobby() {
  const loader =
    '<div class="placeholder"></div><div class="rail"><div class="loading"></div><div class="loading"></div><div class="loading"></div></div>';
  const above = session.loading
    ? '<div class="rail promos">' + '<div class="loading"></div>'.repeat(4) + '</div>'
    : miniRow(
        [0, 14, 1, 3, 7],
        ['Sovrinlar charxpalagi', 'Big Treasure', 'VIP yashin', 'Qirol xazinasi', 'Yulduzli tun'],
        'casinoQuick',
      );
  return (
    '<div class="lobby casinoLobby">' +
    above +
    banner(9, 'My casino', '', 'hall:2', 'raspberry') +
    (session.loading
      ? loader + loader
      : [6, 7]
          .map(
            (k) =>
              title(groups[k][0], allGames(k)) + carousel(groups[k][1], k === 6 ? 'PROMO' : 'NEW'),
          )
          .join('') +
        title('Toifalar', btn('hall:4', 'Barchasi')) +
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
        '</div>') +
    '</div>'
  );
}

function providerGrid(query = '') {
  const arr = studios
    .map((s, i) => i)
    .filter((i) => studios[i].toLowerCase().includes(query.toLowerCase()));
  if (!arr.length) return empty('search', 'Provayder topilmadi', 'Boshqa nom kiriting');
  if (session.providerReverse) arr.reverse();
  return (
    '<div class="studios">' +
    arr
      .map((id) =>
        btn(
          'browse:' + (30 + id),
          icon(
            [
              'ac_unit',
              'flare',
              'wb_sunny',
              'bolt',
              'landscape',
              'change_history',
              'beach_access',
              'light_mode',
              'diamond',
              'rocket_launch',
              'travel_explore',
              'stars',
            ][id],
          ) +
            '<b>' +
            studios[id] +
            '</b>',
          'studio',
        ),
      )
      .join('') +
    '</div>'
  );
}
function casinoHub() {
  let h =
      bar(
        hubNames[session.arg],
        ib('gameSearch', 'search') + (session.arg === 3 ? ib('reverse', 'sort') : ''),
      ) + money(),
    body = '';
  if (session.arg === 3) body = providerGrid();
  else if (session.arg === 4)
    body =
      miniRow(
        [0, 4, 6, 3, 9],
        ['Yakshanba sovrini', 'Muzli aylanish', 'Zumrad liga', 'Oltin saroy', 'Olcha'],
        'casinoQuick',
      ) +
      '<div class="categoryGrid">' +
      cats.map((n, i) => row('browse:' + n, catIcons[i], categoryNames[i])).join('') +
      '</div>';
  else if (session.arg === 1) {
    const list = session.section ? seenGames() : db.media;
    body =
      segment(['Saralanganlar', 'Ko‘rildi'], 'section', session.section) +
      (list.length
        ? gridOf(list)
        : (session.section
            ? empty('history', 'Ko‘rilgan o‘yinlar yo‘q', 'Ochilgan o‘yinlar shu yerda saqlanadi.')
            : empty('star', 'Saralangan o‘yinlar yo‘q', 'O‘yinni saqlash uchun yulduzchani bosing.')) +
          title('Tavsiya etilganlar') +
          carousel(groups[8][1]));
  } else if (session.arg === 0) body = promoHub();
  else {
    const offers = [
      [0, 'Yakshanba sovrini', 'Omad g‘ildiragini aylantirib, ochko to‘plang.'],
      [4, 'Muzli aylanish', 'Kristall juftlarini topib rekord o‘rnating.'],
      [14, 'Yashirin xazina', 'Xavfsiz katakni oching va davom eting.'],
    ];
    body =
      '<div class="rail offers">' +
      offers
        .map(([id, t, d]) =>
          btn('media:' + id, cover(id) + '<b>' + t + '</b><small>' + d + '</small>', 'offerCard'),
        )
        .join('') +
      '</div>';
    if (session.arg === 2)
      body +=
        '<div class="loyalty"><div class="row">' +
        icon('military_tech') +
        '<div class="sp">Oltin<small>Sizning demo natijangiz</small></div><b>' +
        scores.rounds +
        ' tur</b></div><div class="row"><strong>' +
        scores.points +
        '</strong>' +
        spacer +
        '<small>/ ' +
        (Math.floor(scores.points / 1000) + 1) * 1000 +
        ' ochko</small></div><progress max="1000" value="' +
        (scores.points % 1000) +
        '"></progress></div>';
    body +=
      title('Tavsiya etilganlar', allGames(8)) +
      carousel(groups[8][1], 'NEW') +
      title('Saralanganlar', btn('hall:1', 'Barchasi')) +
      (db.media.length ? carousel(db.media) : row('browse:9', 'add', 'O‘yin qo‘shish', 'O‘yindagi yulduzchani bosing')) +
      (seenGames().length
        ? title('Oxirgi o‘yinlar', btn('hallSeen', 'Barchasi')) + carousel(seenGames().slice(0, 8))
        : '') +
      [6, 7]
        .map((k) => title(groups[k][0], allGames(k)) + carousel(groups[k][1], k === 6 ? 'PROMO' : 'NEW'))
        .join('');
    if (scores.recent.length)
      body +=
        title('So‘nggi natijalar') +
        '<div class="stack">' +
        scores.recent
          .map((o) => row('media:' + o.id, 'sports_esports', games[o.id], o.text, '+' + o.points))
          .join('') +
        '</div>';
  }
  return [h, '<div class="lobby hub">' + body + '</div>', true];
}
// Ochilgan o‘yinlar (db.seen ichida 100 + id ko‘rinishida saqlanadi).
const seenGames = () => db.seen.filter((x) => x >= 100 && x < 100 + games.length).map((x) => x - 100);
const day = 864e5;
function tourDates(from, length) {
  const start = new Date();
  start.setHours(5, 1, 0, 0);
  const a = start.getTime() + from * day;
  return stamp(a) + ' — ' + stamp(a + length * day - 2 * 60000);
}
function promoHub() {
  return (
    title('Turnirlar', btn('tournaments', 'Barchasi')) +
    '<div class="rail tourCards">' +
    tours
      .map(([id, prize, name, from, length, stages]) =>
        btn(
          'tournaments',
          '<span class="tourArt">' +
            cover(id) +
            '<b>' +
            prize +
            '</b><span class="tourTags"><em class="on">Faol</em>' +
            (stages ? '<em>Bosqichlar bilan</em>' : '') +
            '</span></span><span class="tourCopy"><b>' +
            name +
            '</b><small>' +
            tourDates(from, length) +
            '</small></span>',
          'tourCard',
        ),
      )
      .join('') +
    '</div>' +
    title('Sovg‘alar') +
    banner(6, 'O‘yinlar uchun bonuslar', '', 'bonuses', 'raspberry') +
    title('Promo kod') +
    '<div class="stack">' +
    row('codes', 'confirmation_number', 'Tasdiqlash va faollashtirish', '', icon('chevron_right')) +
    '</div>'
  );
}
function hubFooter() {
  return (
    '<footer>' +
    hubNames
      .map((n, i) =>
        btn(
          'hall:' + i,
          icon(hubIcons[i]) + (i === 4 ? 'Toifalar' : n),
          (i === 2 ? 'ticket ' : '') + (i === session.arg ? 'on' : ''),
        ),
      )
      .join('') +
    '</footer>'
  );
}
function gridOf(list) {
  return '<div class="gameGrid">' + list.map((i) => posterCard(i)).join('') + '</div>';
}
function browseGames() {
  let [t, list] =
    session.arg >= 30
      ? [studios[session.arg - 30], groups[9][1].filter((i) => studioOf[i] === session.arg - 30)]
      : groups[session.arg];
  const filtered = list.filter(
    (i) =>
      !session.section ||
      (session.section === 1 ? db.media.includes(i) : db.seen.includes(100 + i)),
  );
  return [
    bar(t, ib('gameSearch', 'search')),
    chips(['Barchasi', 'Saralanganlar', 'Ko‘rildi']) +
      (filtered.length
        ? gridOf(filtered)
        : empty('casino', 'Ro‘yxat bo‘sh', 'Barcha o‘yinlar bo‘limiga o‘ting.')) +
      (session.arg !== 9
        ? title('Boshqa o‘yinlar') + carousel(groups[9][1].filter((i) => !list.includes(i)))
        : ''),
    true,
  ];
}

export { casinoLobby, gamesLobby, casinoHub, browseGames, hubFooter, providerGrid, gamesHub, gamesFooter };
