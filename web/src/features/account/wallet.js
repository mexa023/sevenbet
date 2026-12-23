// Demo hamyon: hisobni boshqarish, to‘ldirish, chiqarish va operatsiyalar.
import { session } from '../../core/session.js';
import { acct, stamp } from '../../core/storage.js';
import { payMethods } from '../../data/payments.js';
import { btn, empty, ib, icon, row } from '../../ui/elements.js';
import { field, group, more, panel } from '../../ui/fields.js';
import { info, view } from '../../ui/layout.js';

const activeFunds = () => acct.funds.toLocaleString('ru-RU') + ' сўм';

function managePage() {
  return info(
    'Hisobni boshqarish',
    group(
      'Asosiy',
      field('accountId', 'DEMO 000001', activeFunds()) +
        row('deposit', 'moneyPlus', 'Hisobni to‘ldirish') +
        row('withdraw', 'moneyMinus', 'Mablag‘ni chiqarish') +
        row('ledger', 'history', 'Operatsiyalar tarixi'),
    ),
  );
}
function depositPage() {
  return view(
    'Hisobni to‘ldirish',
    '<div class="depo"><div class="depoHead"><small>Demo · Haqiqiy pul ishlatilmaydi</small><b>' +
      activeFunds() +
      '</b></div>' +
      payMethods
        .map(
          ([head, list], g) =>
            '<div class="payHead">' +
            head +
            '</div><div class="payGrid">' +
            list
              .map(([k, t], j) => btn('payMethod:' + (g * 10 + j), icon(k) + '<b>' + t + '</b>', 'payTile'))
              .join('') +
            '</div>',
        )
        .join('') +
      '<p class="payNote">Karta yoki hamyon ma’lumotlari so‘ralmaydi. Faqat mahalliy demo balans o‘zgaradi.</p></div>',
    ib('refresh13', 'refresh'),
  );
}
function withdrawPage() {
  return info(
    session.page === 'deposit' ? 'Hisobni to‘ldirish' : 'Mablag‘ni chiqarish',
    group(
      'Demo · Haqiqiy pul ishlatilmaydi',
      field('ledger', 'Asosiy', activeFunds()) +
        [1000, 5000, 10000].map((v) => field('fund:' + v, v + ' сўм', more)).join(''),
      'Faqat mahalliy sinov balansi o‘zgaradi.',
    ),
  );
}
function ledgerPage() {
  return view(
    'Operatsiyalar tarixi',
    acct.ledger.length
      ? panel(
          group(
            'Demo',
            acct.ledger
              .map(([t, v]) =>
                field('balance', v > 0 ? 'Kirim' : 'Chiqim', v + ' сўм', stamp(t)),
              )
              .join(''),
          ),
        )
      : empty('history', 'Operatsiyalar yo‘q', 'Demo hisob amallari shu yerda saqlanadi.'),
  );
}

const walletPages = {
  manage: managePage,
  balance: managePage,
  deposit: depositPage,
  withdraw: withdrawPage,
  ledger: ledgerPage,
};

export { walletPages, activeFunds };
