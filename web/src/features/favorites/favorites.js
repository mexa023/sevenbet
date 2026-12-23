import { db } from '../../core/storage.js';
import { btn, icon, spacer, ib, tabs, title, empty } from '../../ui/elements.js';
import { cover, posterCard } from '../games/cards.js';
import { games, studios, studioOf } from '../../data/games.js';
import { events, sports, ids } from '../../data/sports.js';
import { match14 } from '../tickets/shared.js';
import { session } from '../../core/session.js';
import { wallet } from '../../ui/fields.js';
import { star } from '../sports/leagues.js';
import { stack, card } from '../sports/cards.js';
import { kickLabel } from '../sports/blocks.js';

function recent14(id) {
  if (id >= 100) {
    const n = id - 100,
      c = db.fromCasino[id];
    return btn(
      'media:' + n,
      cover(n) +
        '<span class="sp"><small>' +
        icon(c ? 'style' : 'casino') +
        (c ? 'Kazino' : 'Games') +
        '</small>' +
        games[n] +
        (c ? '<small>' + studios[studioOf[n]] + '</small>' : '') +
        '</span>',
      'view14 row',
    );
  }
  const [s, l, , , score] = events[id];
  return btn(
    'event:' + id,
    '<small>' +
      icon(sports[s]) +
      l +
      '</small>' +
      match14(id) +
      '<small>' +
      (score === 'VS' ? kickLabel(id) : '<em>LIVE</em> Hisob ' + score) +
      '</small>',
    'view14 game14',
  );
}
function favorites() {
  const list = [db.fav, db.media, db.watched, db.seen][session.section];
  const enabled = list.length || (session.section === 1 && db.leagues.length);
  const h =
    '<div class="bar">' +
    wallet() +
    '<div class="ttl">Saralanganlar</div>' +
    spacer +
    ib('search', 'search', '', 'Qidiruv') +
    (enabled
      ? ib('clearFav', 'delete', '', 'Tozalash')
      : '<button disabled aria-label="Tozalash">' + icon('delete') + '</button>') +
    '</div>' +
    tabs(
      ['Hodisa', 'Har xil', 'Kuzatish', 'Ko‘rildi'],
      ['layers', 'star', 'visibility', 'menu_book'],
      session.section,
      'section',
    );
  let body = '';
  if (session.section === 1) {
    const flag = ['🏴󠁧󠁢󠁥󠁮󠁧󠁿', '🇩🇪', '🇺🇸', '🇪🇸', '🇨🇦', '🇮🇹', '🌎', '🌐', '🌐', '🇺🇿', '🇪🇸'];
    body =
      title('Kazino <small>' + list.length + '</small>', btn('hall:1', 'Barchasi')) +
      '<div class="rail cardsRow favRail">' +
      list.map((v, j) => posterCard(v, j ? '' : 'PROMO')).join('') +
      btn('show:3', icon('add') + 'Qo‘shish', 'add14') +
      '</div>';
    if (db.leagues.length)
      body +=
        title('Chempionatlar') +
        '<div class="stack">' +
        db.leagues
          .map(
            (j) =>
              '<div class="row league14">' +
              btn('event:' + j, (flag[j] || '🌐') + ' ' + events[j][1], 'sp') +
              star('leagues', j) +
              '</div>',
          )
          .join('') +
        '</div>';
    body +=
      title('Tavsiya') +
      '<div class="suggest">' +
      ids
        .filter((j) => !db.leagues.includes(j))
        .map((j) =>
          btn(
            'leagueStar:' + j,
            '<span>' + (flag[j] || '🌐') + '</span>' + events[j][1] + icon('star_border'),
            'chip',
          ),
        )
        .join('') +
      '</div>';
  } else if (session.section === 3)
    body = list.length
      ? '<div class="stack viewed14">' + list.map(recent14).join('') + '</div>'
      : empty('menu_book', 'Ro‘yxat bo‘sh', 'Ko‘rilgan voqealar shu yerda chiqadi');
  else if (list.length)
    body =
      session.section === 0
        ? stack(list)
        : '<div class="stack">' +
          list
            .map(
              (i) =>
                '<div>' +
                card(i) +
                btn(
                  'monitor:' + i,
                  icon('visibility_off') + ' Kuzatishni to‘xtatish',
                  'unwatch14',
                ) +
                '</div>',
            )
            .join('') +
          '</div>';
  else
    body =
      empty(
        session.section ? 'visibility' : 'layers',
        session.section
          ? 'Kuzatilgan koeffitsiyentlar yo‘q'
          : 'Sevimli o‘yinlaringiz ro‘yxati bo‘sh',
        session.section
          ? 'Ularning o‘zgarishlarini kuzatib boring va foydali garovlar qo‘ying'
          : 'Tezkor kirish uchun Sizni qiziqtirgan voqealarni qo‘shing',
      ) +
      title('Tavsiya') +
      stack([4, 5, 0, 1, 9]);
  return [h, body, true];
}

export { favorites };
