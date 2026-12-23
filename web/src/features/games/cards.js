import { btn, ib } from '../../ui/elements.js';
import { games, studios, studioOf } from '../../data/games.js';
import { db } from '../../core/storage.js';

// 16+ o‘yinlar uchun vektor muqova: [yorug‘ rang, to‘q rang, belgi].
const vectorArt = {
  16: ['#ffd25e', '#8a4b00', '🪙'],
  17: ['#ff7a7a', '#5a0f14', '🥤'],
  18: ['#6cc3ff', '#0b2a6f', '🃏'],
  19: ['#7cf0a8', '#0b4d2c', '💣'],
  20: ['#ff8aa0', '#5c0a1e', '🎲'],
  21: ['#c3a8ff', '#2b1460', '⚔️'],
  22: ['#ffe08a', '#6b3b00', '👑'],
  23: ['#ffb199', '#5e1033', '♦️'],
};
function cover(id, cls = '') {
  const v = vectorArt[id];
  if (v)
    return (
      '<span class="poster vec ' +
      cls +
      '" aria-hidden="true" style="--a:' +
      v[0] +
      ';--b:' +
      v[1] +
      '"><b>' +
      v[2] +
      '</b></span>'
    );
  return (
    '<span class="poster ' +
    cls +
    '" aria-hidden="true"><span style="background-position:' +
    ((id % 4) * 100) / 3 +
    '% ' +
    (Math.floor(id / 4) * 100) / 3 +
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
