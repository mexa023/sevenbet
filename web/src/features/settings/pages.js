import { APP } from '../../data/app.js';
// Sozlamalar sahifalari.
import { db, pref } from '../../core/storage.js';
import { marketEditor } from './markets.js';
import { betSettings, look, settingsView, widget } from './views.js';
import { formats } from '../sports/format.js';
import { bar, btn, ib, logo, switcher } from '../../ui/elements.js';
import { dock, field, group, more, panel, radio, setting } from '../../ui/fields.js';
import { view } from '../../ui/layout.js';

const introBar = ib('version', 'info_outline') + ib('profile', 'account_circle');

function settingsPage() {
  return view('Sozlashlar', settingsView(), introBar);
}
function appearancePage() {
  return view('Ro‘yxatdan o‘tish', look());
}
function layoutPage() {
  return view(
    'Ommabop ekran',
    panel(
      group(
        'Bloklarni ko‘rsatish',
        setting('sport', 'Sport lentasi') +
          field('banner', 'Banner lentasi', switcher(db.banner)),
      ),
    ),
    ib('restore', 'replay'),
  );
}
function betPage() {
  return view('Garov sozlamalari', betSettings());
}
function formatPage() {
  return view(
    'Koeffitsiyentlar turi',
    '<div class="formatGrid">' +
      formats
        .map((t, i) =>
          btn(
            'formatPick:' + i,
            '<span class="sp"><small>' +
              t +
              '</small>' +
              ['+120', '6/5', '2.2', '1.2', '1.2', '-0.834'][i] +
              '</span>' +
              radio(pref.format === i),
            'row',
          ),
        )
        .join('') +
      '</div>',
    ib('topic:6', 'info_outline'),
  );
}
function pushPage() {
  return view(
    'Oniy xabar',
    panel(
      group(
        '',
        setting('notice', 'O‘yin voqealari haqida bildirishnomalar') +
          setting('favNotice', 'Tanlangan o‘yinlar voqealari haqida xabarlar') +
          setting('light', 'Xabarnoma nurli indikatori') +
          field('sounds', 'Ovozlar', more),
      ),
    ),
  );
}
function soundsPage() {
  return view(
    'Ovozlar',
    panel(
      group(
        '',
        setting('goal', 'Gol') +
          setting('finish', 'O‘yin yakuni') +
          setting('begin', 'O‘yin boshlanishi'),
      ),
    ),
  );
}
function mailPage() {
  return view(
    'Pochta boshqaruvi',
    panel(
      group(
        '',
        setting('mail1', 'Voqealar haqida e-mail xabarlarini olish') +
          setting('mail2', 'Garov natijalarimni elektron pochta orqali olish') +
          setting('mail3', 'Depozit kiritilganligi haqida e-mail habarnomalarini olish') +
          setting('mail4', 'Promo-aksiyalar haqida ma’lumot bilan SMS-xabarni oling'),
      ),
    ) +
      dock(
        btn(
          'back',
          'Qo‘llash',
          'primary ' +
            (!pref.mail1 && !pref.mail2 && !pref.mail3 && !pref.mail4 ? 'inactive' : ''),
        ),
      ),
  );
}
function widgetPage() {
  return view('Vidjetni sozlash', widget());
}
function marketsPage() {
  return marketEditor();
}

function versionPage() {
  return [
    bar('Ilova haqida'),
    '<div class="stack"><div class="panel">' +
      logo +
      '<h3>Sevenbet · Demo</h3>Sport natijalari va koeffitsiyentlar namuna uchun. Tanlovlar faqat shu qurilmada saqlanadi. Haqiqiy hisob, pul o‘tkazish va garov mavjud emas.<small>' +
      APP.version +
      ' · O‘zbekcha</small>' +
      btn('intro', 'Ochilishni ko‘rish', 'primary') +
      '</div></div>',
    true,
  ];
}

const settingsPages = {
  version: versionPage,
  settings: settingsPage,
  appearance: appearancePage,
  layout: layoutPage,
  bet: betPage,
  format: formatPage,
  push: pushPage,
  sounds: soundsPage,
  mail: mailPage,
  widget: widgetPage,
  markets: marketsPage,
};

export { settingsPages };
