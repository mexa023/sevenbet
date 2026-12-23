import { acct, pref, db, save, date13 } from '../../core/storage.js';
import { panel, group, field } from '../../ui/fields.js';
import { row } from '../../ui/elements.js';

const fields13 = ['Ism', 'Familiya', 'Mamlakat', 'Shahar', 'Email', 'Telefon raqam'];
const options13 = [
  ['Mehmon', 'Aziz', 'Nodira', 'Diyor'],
  ['—', 'Alimov', 'Karimova', 'Rustamov'],
  ['O‘zbekiston', 'Qozog‘iston', 'Turkiya'],
  ['Toshkent', 'Samarqand', 'Buxoro', 'Andijon', 'Olmaota', 'Istanbul'],
  ['demo@example.invalid', 'seven@example.invalid', 'guest@example.invalid'],
  ['900…00', '901…11', '902…22'],
];
const val13 = (i) => options13[i][acct.profile[i]],
  profileName = () => (pref.out ? 'Mehmon' : val13(0) + (acct.profile[1] ? ' ' + val13(1) : ''));
const cacheSize = () => new Blob([JSON.stringify(db.seen)]).size - 2 + ' B';
function logSession() {
  acct.log.unshift(Date.now());
  acct.log.length = Math.min(acct.log.length, 20);
  save();
}

function profileView() {
  if (pref.out) return panel(group('Demo', row('exit', 'login', 'Akkauntga kirish')));
  return panel(
    group(
      'Akkaunt',
      field('accountId', 'Hisob raqami', 'DEMO 000001') +
        field('choose:4', 'Email', '', val13(4)) +
        field('choose:5', 'Telefon raqam', '<b class="edit13">O‘zgartirish</b>', val13(5)) +
        field('changePass', 'Parol', '<b class="edit13">O‘zgartirish</b>', 'Kunlar o‘tdi: ' + age13()) +
        field('registered', 'Ro‘yxatdan o‘tish sanasi', date13(acct.started)),
    ) +
      group(
        'Shaxsiy ma’lumotlar',
        fields13
          .slice(0, 4)
          .map((t, j) => field('choose:' + j, t, val13(j)))
          .join(''),
      ),
  );
}
const age13 = () => Math.floor((Date.now() - (acct.lastPass || acct.started)) / 86400000);
const topics = [
  [
    'Kontaktlar',
    'Sevenbet oflayn ishlaydi. Savollar bo‘yicha yordam menyusidan mavzu tanlang.',
    'chat',
  ],
  [
    'Qoida',
    'O‘yin boshida qoidalarni oching. Har bir tur oxirida ochkolar va rekord shu qurilmada saqlanadi.',
    'browse:9',
  ],
  [
    'Qanday qilib garov tikish mumkin?',
    'Demo voqeani tanlang, koeffitsiyentni bosing va kuponni oching. Demo kupon natijasi tarixda saqlanadi.',
    'live',
  ],
  [
    'Mahfiylik siyosati',
    'Sevenbet internetga ulanmaydi. Profil tanlovlari, natijalar va kuponlar shu qurilmada saqlanadi. Keshni tozalash yaqinda ko‘rilganlar ro‘yxatini o‘chiradi.',
    'settings',
  ],
  [
    'Yashirin savol',
    'Demo savoli uchun mavzu tanlang. Shaxsiy javob kiritish talab qilinmaydi.',
    'question',
  ],
  ['Hisob raqami', 'DEMO 000001 · Faqat ushbu qurilmada ishlaydigan sinov profili.', 'manage'],
  [
    'Koeffitsiyentlar turi',
    'Bir xil koeffitsiyent olti xil usulda ko‘rsatiladi. Tanlov sport kartalaridagi raqamlarga qo‘llanadi.',
    'format',
  ],
];

export {
  profileName,
  cacheSize,
  profileView,
  val13,
  age13,
  topics,
  fields13,
  options13,
  logSession,
};
