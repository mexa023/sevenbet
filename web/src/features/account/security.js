import { val13, age13 } from './profile.js';
import { acct, pref } from '../../core/storage.js';
import { more, panel, group } from '../../ui/fields.js';
import { switcher, row } from '../../ui/elements.js';

const secRows = () => [
  ['choose:5', 'smartphone', 'Telefon raqami', val13(5) + ' faollashtirilgan', true],
  [
    'changePass',
    'vpn_key',
    'Parol o‘zgartirish (90 kun)',
    'Kunlar o‘tdi: ' + age13(),
    !!acct.lastPass && age13() < 90,
    more,
  ],
  ['question', 'help', 'Yashirin savol', 'Belgilangan', true],
  [
    'factor',
    'verified_user',
    '2-faktorlik avtorizatsiya',
    pref.noFactor ? 'O‘chirilgan' : 'Yoqilgan',
    !pref.noFactor,
    more,
  ],
  ['profile', 'person', 'Shaxsiy ma’lumotlar', 'To‘ldirilgan', true],
  [
    'pref:allowEmail',
    'mail',
    'E-mail dan ruxsat berishni taqiqlash',
    pref.allowEmail ? 'O‘chirilgan' : 'Yoqilgan',
    !pref.allowEmail,
    switcher(!pref.allowEmail),
  ],
];
function security13() {
  const list = secRows(),
    n = list.filter((v) => v[4]).length;
  return panel(
    group(
      '',
      row(
        'overview',
        'account_circle',
        n === 6 ? 'Profil himoyalangan' : 'Profil to‘liq himoyalanmagan',
        n === 6 ? 'Demo sozlamalari to‘liq' : 'Xavfsizlik kamchiliklari mavjud',
      ),
    ) +
      group(
        'Xavfsizlik toifalari',
        '<div class="meter13">Hisobingiz xavfsizligini oshiring!<div><div style="width:' +
          (n / 6) * 100 +
          '%"></div><b>' +
          n +
          '/6</b></div></div>' +
          list
            .map(([a, k, t, d, ok, r]) =>
              row(
                a,
                k,
                t,
                '<span class="badge13 ' +
                  (ok ? 'ok13' : '') +
                  '">' +
                  (ok ? '✓' : '!') +
                  '</span> ' +
                  d,
                r,
              ),
            )
            .join(''),
      ),
  );
}

export { security13, secRows };
