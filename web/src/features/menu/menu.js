import { btn, icon, spacer, ib, tabs, row } from '../../ui/elements.js';
import { profileName } from '../account/profile.js';
import { topI } from '../../data/navigation.js';
import { session } from '../../core/session.js';
import { promos } from '../games/cards.js';

const sections = [
  [
    ['live', 'timer', 'LIVE', 'Jonli efirda voqeaga garov tiking'],
    ['line', 'date_range', 'Liniya', 'Kelgusi voqealarga garovlar'],
    ['show:2', 'sports_esports', 'Kibersport', 'Eng sara kibersport voqealari'],
    ['browse:6', 'cherries', 'Slotlar', 'Eng yaxshi slot o‘yinlari'],
    ['browse:7', 'spade', 'Layv kazino', 'O‘zingizni kazinodagidek his eting'],
    ['show:4', 'casino', 'Games', 'O‘ynang va yuting'],
    ['codes', 'shopping_cart', 'Promokodlar', 'Promo ballar · 0 PTS'],
    [
      'support',
      'headset_mic',
      'Qo‘llab-quvvatlash xizmati',
      'Biz bilan bog‘laning va biz sizga yordam beramiz',
    ],
    ['auth', 'verified_user', 'Autentifikator', 'O‘z akkauntingizni tanlang'],
  ],
  [],
  [
    ['personal', 'style', 'My casino', 'Shaxsiy aksiyalar, turnirlar, sevimlilar'],
    ['hall:4', 'grid_view', 'Kategoriyalar', 'Har qanday did uchun kazino o‘yinlari'],
    ['tournaments', 'emoji_events', 'Turnirlar', 'Barcha kazino turnirlari'],
    ['promos', 'confirmation_number', 'Promo', 'Sovg‘alar, bonuslar va aksiyalar'],
    ['providers', 'wallet', 'Provayderlar', 'Eng yaxshi provayderlar bir joyda'],
  ],
  [
    ['browse:9', 'casino', 'Barcha o‘yinlar', 'O‘ynang va yuting'],
    ['bonuses', 'brightness_5', 'Bonuslar', 'Bizning jozibador takliflarimizni ko‘rib chiqing'],
    ['cashback', 'account_balance_wallet', 'Keshbek', 'O‘ynang va 5% gacha keshbekga ega bo‘ling'],
    ['hall:1', 'star', 'Saralanganlar', 'Sevimli o‘yinlaringiz'],
  ],
  [
    ['security', 'lock', 'Xavfsizlikni oshirish', 'Hisobingiz uchun ishonchli himoya oling!'],
    ['offers', 'emoji_events', 'Aksiya', 'Ishtirok eting va sovrinlarni yutib oling'],
    [
      'manage',
      'account_balance_wallet',
      'Hisobni boshqarish',
      'To‘ldirish va echib olib operatsiyalar tarixi',
    ],
    ['promos', 'redeem', 'Promo', 'Promo faoliyati uchun yagona bo‘lim'],
    ['auth', 'verified_user', 'Autentifikator', 'O‘z akkauntingizni tanlang'],
    ['builder', 'widgets', 'Betkonstruktor', 'Garov uchun o‘z tadbiringizni yarating'],
    ['scanner', 'document_scanner', 'Kuponlar skaneri', 'Kupon ma’lumotlarini oling'],
    ['notifications', 'notifications', 'Bildirishnomalar', 'Faol bildirishnomalarga ega voqealar'],
    [
      'support',
      'headset_mic',
      'Qo‘llab-quvvatlash xizmati',
      'Biz bilan bog‘laning va biz sizga yordam beramiz',
    ],
    ['about', 'info', 'Info', 'Biz haqimizda, kontaktlar, qoidalar'],
  ],
];
sections[1] = [
  ...sections[0].slice(0, 2),
  ['daily', 'view_agenda', 'Kun ekspressi', 'Foydali ekspresslar uchun garovlar'],
  ['stream', 'play_circle', 'Strim', 'Jonli translyatsiya bilan o‘yinlar'],
  sections[0][2],
  ['results', 'leaderboard', 'Natijalar', 'O‘tgan voqealar natijalari'],
  ['localSport', 'public', 'O‘zingiznikilarga tiking', 'Sevimli mamlakat voqealari'],
];
const money = () =>
  `<div class="money">${btn('balance', icon('moneyRefresh') + '<b>0 сўм</b>' + spacer + icon('expand_more'), 'row')}${btn('deposit', icon('add') + 'To‘ldirish uchun', 'pay row')}</div>`;
function menuView() {
  const h =
    `<div class="bar profileBar">${btn('profile', icon('account_circle') + '<span>' + profileName() + '<small>Shaxsiy ma’lumotlar</small></span>', 'row sp')}${ib('messages', 'mail')}${ib('settings', 'settings', 'alert', 'Sozlashlar')}</div>` +
    money() +
    tabs(
      ['Top', 'Sport', 'Kazino', 'Games', 'Boshqa'],
      topI.slice(0, 2).concat(['style', 'casino', 'bubble_chart']),
      session.menuTab,
      'shortcut',
    );
  const body =
    '<div class="stack menuItems">' +
    sections[session.menuTab]
      .map(([a, k, t, d], i) => {
        let cls =
          session.menuTab === 4 && i < 2
            ? ['protect', 'offer'][i]
            : a === 'codes' && session.menuTab === 0
              ? 'aqua'
              : '';
        let content = row(
          a,
          k,
          t,
          d,
          a === 'show:2'
            ? '<span class="esArt">' + icon('sports_esports') + '</span>'
            : cls
              ? '<span class="deco">' +
                icon(i === 0 ? 'phonelink_lock' : i === 1 ? 'campaign' : 'shopping_cart') +
                '</span>'
              : '',
        );
        if (session.menuTab === 3 && !i)
          return (
            '<div class="gameMenu">' +
            row(a, k, t, d, 'Barchasi') +
            promos([3, 12, 15, 6, 0]) +
            '</div>'
          );
        return '<div class="' + cls + '">' + content + '</div>';
      })
      .join('') +
    '</div>';
  return [h, body, true];
}

export { menuView, money };
