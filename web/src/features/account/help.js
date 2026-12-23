import { APP } from '../../data/app.js';
// Info, yordam va ulashish sahifalari.
import { session } from '../../core/session.js';
import { pref } from '../../core/storage.js';
import { topics } from './profile.js';
import { icon } from '../../ui/elements.js';
import { field, group, more, radio, setting } from '../../ui/fields.js';
import { info, listPage } from '../../ui/layout.js';

function aboutPage() {
  return listPage('Info', [
    ['social', 'group_work', 'Biz ijtimoiy tarmoqlarda'],
    ['topic:0', 'smartphone', 'Kontaktlar'],
    ['topic:1', 'description', 'Qoida'],
    ['topic:2', 'help', 'Qanday qilib garov tikish mumkin?'],
    ['topic:3', 'description', 'Mahfiylik siyosati'],
  ], true);
}
function topicPage() {
  const [t, d, a] = topics[session.arg];
  return info(t, group('Sevenbet · Demo', field(a, d, more)));
}
function supportPage() {
  return listPage(
    'Qo‘llab-quvvatlash xizmati',
    [
      ['chat', 'forum', 'Chat', 'Matnli chat'],
      ['callback', 'headset_mic', 'Qayta qo‘ng‘iroq', 'Qayta qo‘ng‘iroq uchun buyurtma'],
      ['topic:0', 'smartphone', 'Kontaktlar', 'Pochta, telefon va boshqalar'],
    ],
    true,
  );
}
function chatPage() {
  return info(
    'Chat',
    group(
      'Oflayn yordamchi',
      field(
        'profile',
        'Profilni qanday o‘zgartiraman?',
        more,
        'Qatorni bosib, namuna tanlang.',
      ) +
        field('topic:2', 'Kupon qanday ishlaydi?', more) +
        field('appearance', 'Mavzuni qayerda tanlayman?', more) +
        field('topic:3', 'Ma’lumotlar qayerda saqlanadi?', more),
    ),
  );
}
function callbackPage() {
  return info(
    'Qayta qo‘ng‘iroq',
    group(
      'Demo · So‘rov yuborilmaydi',
      field('time:2', 'Qulay vaqt', (pref.time2 || '12:00') + more) +
        setting('reminder', 'Mahalliy eslatmani saqlash'),
    ),
  );
}
function qrPage() {
  return info(
    'Ilovani QR orqali ulashing',
    group(
      'Sevenbet ' + APP.version,
      '<img class="qr13" src="media/demo-qr.png" alt="Sevenbet QR">' +
        field('share', 'Ilovani baham ko‘ring', icon('share')),
      'QR kodda ilova nomi va tavsifi bor. Yuklash havolasi mavjud emas.',
    ),
  );
}
function socialPage() {
  return listPage(
    'Ijtimoiy tarmoqlar',
    ['Telegram', 'Instagram', 'Facebook', 'YouTube'].map((t, k) => [
      'channel:' + k,
      ['send', 'photo_camera', 'public', 'play_circle'][k],
      t,
      pref['network' + k] ? 'Tanlangan' : 'Demo',
    ]),
  );
}
function mirrorPage() {
  return info(
    'Faol ish ko‘zgusi',
    group(
      'Sevenbet',
      field('diagnose', 'Mahalliy manba', radio(true), 'Oflayn demo') +
        field('diagnose', 'Ulanishni tekshirish', icon('refresh')),
    ),
  );
}

const helpPages = {
  about: aboutPage,
  topic: topicPage,
  support: supportPage,
  chat: chatPage,
  callback: callbackPage,
  qr: qrPage,
  social: socialPage,
  mirror: mirrorPage,
};

export { helpPages };
