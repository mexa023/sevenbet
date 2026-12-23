// Promokodlar, bonuslar, keshbek, aksiya va turnirlar sahifalari.
import { session } from '../../core/session.js';
import { acct, pref } from '../../core/storage.js';
import { banner, carousel } from '../games/cards.js';
import { title } from '../../ui/elements.js';
import { field, group, more, panel } from '../../ui/fields.js';
import { view } from '../../ui/layout.js';

function codesPage() {
  const t = {
    codes: 'Promokodlar',
    bonuses: 'Bonuslar',
    cashback: 'Keshbek',
    offers: 'Aksiya',
    tournaments: 'Turnirlar',
  }[session.page];
  const key = 'claimed' + session.page,
    open = session.page === 'tournaments' ? 'Turnirga qo‘shilish' : 'Ochkolarni olish';
  return view(
    t,
    banner(session.page === 'cashback' ? 14 : 0, t, 'Sevenbet · Demo', 'hall:2', 'azure') +
      panel(
        group(
          'Demo · ' + acct.bonus + ' PTS',
          field(
            pref[key] ? 'hall:2' : 'claim',
            pref[key] ? 'My casino' : open,
            pref[key] ? more : '+5 PTS',
          ),
          session.page === 'cashback'
            ? 'Demo o‘yinlari uchun bir martalik bonus.'
            : 'Har bir taklif bir marta faollashadi.',
        ),
      ) +
      title('Tavsiya etilganlar') +
      carousel([3, 0, 4, 6, 7]),
  );
}

const promoPages = {
  codes: codesPage,
  bonuses: codesPage,
  cashback: codesPage,
  offers: codesPage,
  tournaments: codesPage,
};

export { promoPages };
