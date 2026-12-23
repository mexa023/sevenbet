import { APP } from '../../data/app.js';
import { formats } from '../sports/format.js';
import { pref, db } from '../../core/storage.js';
import { cacheSize } from '../account/profile.js';
import { panel, group, settingsRow, radio, setting, field, more } from '../../ui/fields.js';
import { btn, icon, switcher } from '../../ui/elements.js';
import { sheetBox } from '../../ui/dialogs.js';
import { session } from '../../core/session.js';

function settingsView() {
  const list = [
    [
      'Hisobni boshqarish',
      [
        ['deposit', 'moneyPlus', 'Hisobni to‘ldirish'],
        ['withdraw', 'moneyMinus', 'Mablag‘ni chiqarish'],
      ],
    ],
    [
      'Xavfsizlik',
      [
        ['pin', 'pinLock', 'PIN va biometrik'],
        ['auth', 'verified_user', 'Autentifikator', '<span class="warn">✖</span> Ulanmagan'],
        [
          'security',
          'lock',
          'Xavfsizlik sozlamalari',
          '<span class="caution">!</span> Profil to‘liq himoyalanmagan',
        ],
        ['log', 'task_alt', 'Avtorizatsiyalar tarixi'],
      ],
    ],
    [
      'Garov sozlamalari',
      [
        ['bet', 'currency_exchange', 'Garov sozlamalari'],
        ['one', 'touch_app', 'Bir bosishda garov'],
      ],
    ],
    [
      'Dastur sozlamalari',
      [
        ['format', 'grid_view', 'Koeffitsiyentlar turi', formats[pref.format]],
        ['push', 'notifications', 'Oniy xabar'],
        ['mail', 'mail', 'Pochta boshqaruvi'],
        ['appearance', 'dark_mode', 'Ro‘yxatdan o‘tish'],
        ['markets', 'brush', 'Marketlar ko‘rinishi'],
        ['layout', 'local_fire_department', 'Ommabop ekran'],
        ['widget', 'desktop_windows', 'Vidjet'],
        ['language', 'language', 'Ilova tili'],
      ],
    ],
    [
      'Qo‘shimcha',
      [
        ['mirror', 'map', 'Faol ish ko‘zgusi'],
        ['social', 'group_work', 'Ijtimoiy tarmoqlar'],
      ],
    ],
    [
      'Ilova haqida',
      [
        ['share', 'reply', 'Ilovani baham ko‘ring'],
        ['qr', 'qr_code', 'Ilovani QR orqali ulashing'],
        ['version', 'smartphone', 'Ilova versiyasi', 'Sevenbet v.' + APP.version, 'Yangilangan'],
        ['cache', 'cleaning_services', 'Keshni tozalash', '', cacheSize()],
        ['exit', 'logout', pref.out ? 'Akkauntga kirish' : 'Akkauntdan chiqish'],
      ],
    ],
  ];
  return panel(
    list.map(([t, items]) => group(t, items.map((args) => settingsRow(...args)).join(''))).join(''),
  );
}
function look() {
  return panel(
    group(
      'Mavzu tanlash',
      '<div class="modes">' +
        ['Oqish', 'Qoracha']
          .map((v, i) =>
            btn(
              'mode:' + i,
              '<div class="sample"><u></u><u></u><u></u><u></u></div>' + v + radio(db.dark === !!i),
              i === +db.dark ? 'accent' : '',
            ),
          )
          .join('') +
        '</div>',
    ) +
      group(
        'Sozlashlar',
        setting('scheduled', 'Rejalashtirilgan') +
          ['Yoqish', 'O‘chirish']
            .map((t, i) =>
              field(
                pref.scheduled ? 'time:' + i : '',
                t,
                (pref['time' + i] || ['18:00', '09:00'][i]) + more,
              ),
            )
            .join(''),
      ),
  );
}
function betSettings() {
  return panel(
    group(
      'Koeffitsiyent o‘zgarganda',
      [
        'O‘zgarishlarni ma’qullash',
        'Har qanday o‘zgarishlarni qabul qiling',
        'Oshirish bilan qabul qiling',
      ]
        .map((t, i) => field('accept:' + i, t, radio((pref.accept || 0) === i)))
        .join(''),
      'Ushbu sozlamalar barcha standart garov turlari uchun ishlatiladi',
    ) +
      group(
        'Voqealar',
        setting('after', 'Garovdan so‘ng push-bildirishlarni oling') +
          setting('empty', 'Garovdan keyin kuponni tozalash') +
          setting('finished', 'Tugallangan voqealarni kupondan olib tashlash'),
      ) +
      group(
        'Aniq koeffitsiyent',
        setting('refresh', 'O‘yindagi hisobni o‘zgartirganda qayta o‘rnating') +
          setting('allow', 'Voqealarning liniyadan layvga o‘tishiga ruxsat berish'),
      ) +
      group(
        'Birlamchi miqdor',
        setting('manual', 'Miqdorni qo‘lda o‘rnatish') +
          field('quick:0', 'Garov miqdori', pref.amounts[0] + ' сўм ' + more),
      ) +
      group(
        'Tezkor garovlar',
        setting('quick', 'Tezkor garovlarni ko‘rsatish') +
          pref.amounts
            .map((v, i) => field('quick:' + i, 'Garov ' + (i + 1), v + ' сўм ' + more))
            .join(''),
      ),
  );
}
const widgetTitles = ['Live', 'Natijalar', 'Kibersport', 'Qidiruv', 'Kazino', 'Games'],
  widgetIcons = ['timer', 'leaderboard', 'sports_esports', 'search', 'style', 'casino'];
function widget() {
  const w = pref.widget;
  const list = (nums) =>
    nums
      .map((i) =>
        field('swap:' + i, icon(widgetIcons[i]) + '　' + widgetTitles[i], icon('drag_handle')),
      )
      .join('');
  return panel(
    group(
      'Vidjetni oldindan ko‘rish',
      '<div class="widgetPreview"><div><b>Mening bo‘limlarim</b>' +
        w
          .slice(0, 4)
          .map((i) => btn('swap:' + i, icon(widgetIcons[i]) + widgetTitles[i]))
          .join('') +
        '</div></div>',
    ) +
      group('Faol', list(w.slice(0, 4))) +
      group('Faol emaslar', list(w.slice(4))),
  );
}

function picker(k, i) {
  const time = k === 'time';
  sheetBox(
    time ? 'Vaqt' : 'Miqdor',
    '<input class="amountEdit" type="' +
      (time ? 'time' : 'number') +
      '" value="' +
      (time ? pref['time' + i] || ['18:00', '09:00'][i] : pref.amounts[i]) +
      '">' +
      btn('update' + k + ':' + i, 'Saqlash', 'primary'),
  );
}

function oneSheet() {
  sheetBox(
    'Bir bosishda garov',
    '<p class="explain">Garov miqdorini tanlang va bir marta bosish bilan taxmin yarating, bu o‘yin jarayonini tezlashtiradi</p><div class="onePanel">' +
      field('oneToggle', 'Bir bosishda garov', switcher(session.edit.one)) +
      '</div><small>Garov miqdori</small><input type="number" inputmode="numeric" id="oneVal" value="' +
      pref.amounts[0] +
      '" ' +
      (session.edit.one ? '' : 'disabled') +
      '><small>Min. Garov 400 сўм · Demo</small><br>' +
      btn('oneApply', 'Qo‘llash', 'primary ' + (!session.edit.one ? 'inactive' : '')),
  );
}

export { oneSheet, picker, settingsView, look, betSettings, widget };
