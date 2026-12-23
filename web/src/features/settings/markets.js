import { session } from '../../core/session.js';
import { pref, db } from '../../core/storage.js';
import { markets, odds } from '../sports/cards.js';
import { spacer, icon, btn, bar, ib } from '../../ui/elements.js';
import { segment } from '../sports/leagues.js';
import { dock } from '../../ui/fields.js';

function isDefault() {
  return pref.sizes.join() === '1,0,1' && !pref.vertical && !pref.tone;
}
function marketEditor() {
  const html = markets
    .map(
      (t, i) =>
        '<div class="group">' +
        btn(
          'fold:' + i,
          t +
            spacer +
            icon('push_pin') +
            icon(session.closed.includes(i) ? 'expand_more' : 'expand_less'),
          'row',
        ) +
        (session.closed.includes(i) ? '' : odds(0, i)) +
        '</div>',
    )
    .join('');
  const box =
    '<div class="marketBox">' +
    segment(['•••  Qatorda', '☰  Ro‘yxat bilan'], 'marketMode', +!!pref.vertical) +
    '<div class="row"><b>Miqdor</b>' +
    ['S', 'M', 'L'].map((x, i) => btn('preset:' + i, x, 'chip sp')).join('') +
    '</div>' +
    ['Sarlavha', 'Market', 'Koeffitsiyent']
      .map(
        (t, i) =>
          '<label>' +
          t +
          '<input type="range" min="0" max="4" value="' +
          pref.sizes[i] +
          '" data-range="' +
          i +
          '" style="--progress:' +
          pref.sizes[i] * 25 +
          '%"></label>',
      )
      .join('') +
    '<div class="row"><b>Rang</b>' +
    [
      'linear-gradient(20deg,var(--secondary) 50%,var(--ink) 50%)',
      'var(--ink)',
      db.dark ? 'white' : 'black',
    ]
      .map((c, i) =>
        btn(
          'tone:' + i,
          '<span style="background:' +
            c +
            '">' +
            ((pref.tone || 0) === i ? icon('check_circle') : '') +
            '</span>',
          'swatch sp',
        ),
      )
      .join('') +
    '</div></div>';
  return [
    bar('Marketlar ko‘rinishi', ib('hideBox', pref.hidden ? 'visibility' : 'visibility_off')),
    html +
      (pref.hidden ? '' : box) +
      dock(
        btn('marketReset', 'Standart bo‘yicha', 'primary ' + (isDefault() ? 'inactive' : '')) +
          btn('back', 'Qo‘llash', 'primary ' + (isDefault() ? 'inactive' : '')),
      ),
    false,
  ];
}

export { isDefault, marketEditor };
