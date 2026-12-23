import { btn, ib } from '../../ui/elements.js';
import { games, studios, studioOf } from '../../data/games.js';
import { db } from '../../core/storage.js';

// Muqovalar sprite’lardan olinadi: 0–15 covers.png (4×4), 16–23 covers2.webp (4×2, Gemini bilan yaratilgan).
function cover(id, cls = '') {
  const second = id >= 16,
    k = second ? id - 16 : id;
  const y = second ? Math.floor(k / 4) * 100 : (Math.floor(k / 4) * 100) / 3;
  return (
    '<span class="poster ' +
    (second ? 'p2 ' : '') +
    cls +
    '" aria-hidden="true"><span style="background-position:' +
    ((k % 4) * 100) / 3 +
    '% ' +
    y +
    '%"></span></span>'
  );
}
const art = (id) => cover(id, 'art');
function miniRow(ids, names = [], className = '') {
  return (
    '<div class="rail thumbRow ' +
    className +
    '">' +
    ids
      .map((id, k) =>
        btn('media:' + id, cover(id) + '<span>' + (names[k] || games[id]) + '</span>', 'thumb'),
      )
      .join('') +
    '</div>'
  );
}
function posterCard(id, badge = '') {
  const stamp = badge
    ? '<em class="stamp ' + (badge === 'NEW' ? 'fresh' : '') + '">' + badge + '</em>'
    : '';
  return (
    '<article class="posterCard">' +
    btn(
      'media:' + id,
      cover(id) +
        stamp +
        '<span class="gameCopy"><span>' +
        games[id] +
        '</span><small>' +
        studios[studioOf[id]] +
        '</small></span>',
      'gameOpen',
    ) +
    ib(
      'mediaStar:' + id,
      db.media.includes(id) ? 'star' : 'star_border',
      'posterStar',
      'Saralash',
    ) +
    '</article>'
  );
}
function carousel(ids, badge = '') {
  return (
    '<div class="rail cardsRow">' +
    ids.map((id, i) => posterCard(id, i ? '' : badge)).join('') +
    '</div>'
  );
}
const allGames = (k) => btn('browse:' + k, 'Barchasi');
function banner(id, t, d, action, cls = '') {
  return btn(
    action,
    cover(id) + '<strong>' + t + '</strong>' + (d ? '<span>' + d + '</span>' : ''),
    'wideAd ' + cls,
  );
}
function shelf(t, ids, alt) {
  return (
    '<div class="ribbon ' +
    (alt ? 'orange' : '') +
    '"><strong>' +
    t +
    '</strong><div class="rail">' +
    ids.map((i) => btn('media:' + i, cover(i) + '<b>' + games[i] + '</b>', 'ribbonGame')).join('') +
    '</div></div>'
  );
}

const promos = (list) =>
  '<div class="rail promos">' +
  list.map((i) => btn('media:' + i, art(i) + games[i])).join('') +
  '</div>';

export { promos, art, carousel, banner, cover, shelf, allGames, miniRow, posterCard };
