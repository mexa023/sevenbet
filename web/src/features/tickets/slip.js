import { row, ib, spacer, icon, btn } from '../../ui/elements.js';
import { pref, db } from '../../core/storage.js';
import { activeFunds } from '../account/wallet.js';
import { product, match14, pair14 } from './shared.js';
import { sports, events } from '../../data/sports.js';
import { valueOf } from '../sports/format.js';

function noCoupon() {
  return (
    '<div class="couponTitle"><b>Sizning garov kuponingiz bo‘sh</b><div>Kuponga voqea qo‘shing yoki opsiyalardan birini tanlang</div></div><div class="stack couponList">' +
    row(
      'deposit',
      'add',
      'Hisobni to‘ldirish',
      'Hisobingiz: ' + (pref.out ? '0 сўм' : activeFunds()),
    ) +
    row('search', 'search', 'Voqealarni qidirish', 'Siz uchun individual') +
    row('daily', 'view_agenda', 'Kun ekspressi', 'Kunning eng yaxshi takliflari') +
    row('newSlip', 'tune', 'Garov kuponini yaratish', 'Kuponingizni yarating') +
    row('loadSlip', 'upload', 'Kuponni yuklash', 'Mavjud kuponni yuklab oling') +
    '</div>'
  );
}
function slipView() {
  const picks = Object.entries(db.coupon),
    t = product(db.coupon);
  const h =
    '<div class="bar"><div class="ttl">Kupon</div>' +
    (picks.length
      ? ib('bet', 'settings') + spacer + ib('emptySlip', 'delete') + ib('slipMenu', 'more_vert')
      : '') +
    '</div>';
  if (!picks.length) return [h, noCoupon(), true];
  const cards = picks
    .map(
      ([id, p]) =>
        '<article class="slip14"><div class="row">' +
        icon(sports[events[id][0]]) +
        btn('event:' + id, events[id][1], 'sp') +
        ib('remove:' + id, 'close', '', 'Olib tashlash') +
        '</div>' +
        btn('event:' + id, match14(id), 'match14') +
        btn(
          'changePick:' + id,
          p.text + spacer + '<b>' + valueOf(p.val) + '</b>' + icon('expand_more'),
          'row change14',
        ) +
        '</article>',
    )
    .join('');
  return [
    h,
    '<div class="stack slipList14"><div class="row heading14">' +
      (picks.length > 1 ? 'Ekspress' : 'Ordinar') +
      spacer +
      icon('layers') +
      picks.length +
      '</div>' +
      cards +
      btn('search', icon('add') + ' Voqea qo‘shish', 'addEvent14') +
      '<div class="panel calc14">' +
      pair14('Jami koeffitsiyent', valueOf(t.toFixed(3))) +
      '<label>Garov miqdori · Demo ochkolar<input id="amount" type="number" inputmode="numeric" min="1" value="' +
      db.amount +
      '"></label>' +
      (pref.quick
        ? '<div class="row quick">' +
          pref.amounts.map((x, j) => btn('useQuick:' + j, x, 'chip sp')).join('') +
          '</div>'
        : '') +
      '<p>Hisoblangan natija · <b id="result" data-total="' +
      t +
      '">' +
      Math.round(t * db.amount) +
      '</b></p>' +
      btn('commit', 'Demo kuponni saqlash', 'primary') +
      '<small>Haqiqiy pul ishlatilmaydi.</small></div></div>',
    true,
  ];
}

export { slipView };
