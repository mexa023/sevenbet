// Xavfsizlik, PIN, autentifikator va kirishlar tarixi sahifalari.
import { acct, pref, stamp } from '../../core/storage.js';
import { security13 } from './security.js';
import { btn, icon, switcher } from '../../ui/elements.js';
import { dock, field, group, more } from '../../ui/fields.js';
import { info, view } from '../../ui/layout.js';

function securityPage() {
  return view('Xavfsizlik sozlamalari', security13());
}
function pinPage() {
  return info(
    'PIN va biometrik',
    group(
      '',
      field('pinToggle', 'PIN kodini yoqish', switcher(pref.demoPin)) +
        field(pref.demoPin ? 'pinChange' : '', 'PIN kodini o‘zgartirish'),
      'Agar siz PIN-kodni unutib qo‘ysangiz, dastur sozlamalarini tiklashingiz kerak bo‘ladi',
    ) +
      group(
        '',
        field(pref.demoPin ? 'pref:bio' : '', 'Biometrik foydalanish', switcher(pref.bio)),
        'Demo · Haqiqiy PIN va biometrik ma’lumot olinmaydi.',
      ),
  );
}
function authPage() {
  return view(
    'Autentifikator',
    '<div class="auth13"><h2>Ilovaga autentifikator qo‘shildi</h2><h3>Bu nima uchun va u qanday ishlaydi:</h3><p>Hisob qaydnomasida parolni o‘zgartirish yoki pulni yechib olish kabi muhim harakatlar amalga oshirilganda va biz bu haqiqatan ham siz ekanligingizga ishonch hosil qilishimiz kerak bo‘lsa, tasdiqlash uchun Autentifikator bir martalik kod yaratadi.</p><div class="phone13"><div>Sevenbet · DEMO<strong>000 000</strong><b>Namuna</b></div></div><p>Kod sizga Push-xabarnoma shaklida yuboriladi, uni tasdiqlash uchun maydonga kiritish qoladi – bu oddiy SMS-larga qaraganda tez, qulay va xavfsiz.</p><div class="phone13">' +
      icon('verified_user') +
      '</div></div>' +
      dock(btn('authDemo', 'KEYINGI', 'primary')),
  );
}
function authDemoPage() {
  return info(
    'Autentifikator',
    group(
      'Demo',
      field(
        'pref:linked',
        'DEMO 000001',
        switcher(pref.linked),
        pref.linked ? 'Ulangan' : 'Ulanmagan',
      ),
      'Bu faqat interfeys namunasi. Tasdiqlash kodlari yuborilmaydi.',
    ),
  );
}
function logPage() {
  return info(
    'Avtorizatsiyalar tarixi',
    group(
      'Shu qurilma',
      acct.log
        .map((t, i) => field('session:' + i, 'Android · Sevenbet', more, stamp(t)))
        .join(''),
    ),
  );
}

const accessPages = {
  security: securityPage,
  pin: pinPage,
  auth: authPage,
  authDemo: authDemoPage,
  log: logPage,
};

export { accessPages };
