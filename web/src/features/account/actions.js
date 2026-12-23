import { APP } from '../../data/app.js';
import { applyLocale } from '../../core/i18n.js';
import { sheetBox, gate } from '../../ui/dialogs.js';
import { btn, msg, $, icon } from '../../ui/elements.js';
import { nav, back } from '../../core/navigation.js';
import { field, radio } from '../../ui/fields.js';
import { pref, acct, stamp, save, db } from '../../core/storage.js';
import { fields13, options13, logSession } from './profile.js';
import { secRows } from './security.js';
import { session } from '../../core/session.js';
import { games } from '../../data/games.js';
import { events } from '../../data/sports.js';
import { render } from '../../core/render.js';
import { payMethods, depositAmounts } from '../../data/payments.js';

function accountAction(a, i, b) {
  const simpleSheet = (title, text) =>
    sheetBox(
      title,
      '<p class="explain">' + text + '</p>' + btn('dismiss', 'Tushunarli', 'primary'),
    );
  const open = (p, id) => {
    nav(p, id);
    return true;
  };
  const choose = (title, list, action, n) =>
    sheetBox(title, list.map((t, j) => field(action + ':' + j, t, radio(n === j))).join(''));
  if (
    pref.out &&
    [
      'profile',
      'messages',
      'manage',
      'balance',
      'deposit',
      'withdraw',
      'security',
      'pin',
      'auth',
      'log',
      'ledger',
    ].includes(a)
  ) {
    gate('Demo akkaunt', 'Mahalliy demo profilini oching.', 'login13', 'Akkauntga kirish');
    return true;
  }
  switch (a) {
    case 'choose':
      choose(fields13[i] + ' · Demo', options13[i], 'choice' + i, acct.profile[i]);
      return true;
    case 'accountId':
      return open('topic', 5);
    case 'registered':
    case 'session':
      simpleSheet(
        'Sevenbet · Android',
        stamp(a === 'registered' ? acct.started : acct.log[i]) + ' · Mahalliy demo',
      );
      return true;
    case 'changePass':
      gate(
        'Parolni o‘zgartirish',
        'Demo profilidagi parol sanasini yangilash. Haqiqiy parol talab qilinmaydi.',
        'resetPass',
      );
      return true;
    case 'resetPass':
      acct.lastPass = Date.now();
      break;
    case 'overview':
      simpleSheet(
        'Xavfsizlik toifalari',
        secRows()
          .filter((v) => !v[4])
          .map((v) => v[2])
          .join(' · ') || 'Barcha demo sozlamalari to‘liq',
      );
      return true;
    case 'question':
      choose(
        'Yashirin savol · Demo',
        ['Sevimli rang', 'Sevimli sport', 'Sevimli o‘yin'],
        'questionSet',
        pref.question || 0,
      );
      return true;
    case 'questionSet':
      pref.question = i;
      break;
    case 'factor':
      gate(
        '2-faktorlik avtorizatsiya',
        'Faqat demo profilining holati o‘zgaradi.',
        'pref:noFactor',
        pref.noFactor ? 'Yoqish' : 'O‘chirish',
      );
      return true;
    case 'pinToggle':
      gate(
        'PIN va biometrik',
        'Demo ko‘rinishini sinash. Qurilmaning qulfi o‘zgarmaydi.',
        'flipPin',
        pref.demoPin ? 'O‘chirish' : 'Yoqish',
      );
      return true;
    case 'flipPin':
      pref.demoPin = !pref.demoPin;
      pref.bio = false;
      break;
    case 'pinChange':
      choose('Namuna PIN', ['0000', '1111', '2222'], 'demoDigit', pref.digit || 0);
      return true;
    case 'demoDigit':
      pref.digit = i;
      break;
    case 'fund': {
      const v = (session.page === 'deposit' ? 1 : -1) * i;
      if (acct.funds + v < 0) {
        simpleSheet('Demo', 'Mablag‘ yetarli emas');
        return true;
      }
      gate('Demo hisob', v + ' сўм · Faqat sinov balansi o‘zgaradi.', 'fundConfirm:' + v);
      return true;
    }
    case 'payMethod': {
      const method = payMethods[Math.floor(i / 10)]?.[1][i % 10];
      if (!method) return true;
      sheetBox(
        method[1] + ' · Demo',
        '<p class="explain">Summani tanlang. Karta yoki hamyon ma’lumotlari so‘ralmaydi, faqat demo balans to‘ldiriladi.</p><div class="payAmounts">' +
          depositAmounts
            .map((v) => btn('fund:' + v, v.toLocaleString('ru-RU') + ' сўм', 'chip'))
            .join('') +
          '</div>' +
          field('dismiss', 'Bekor qilish'),
      );
      return true;
    }
    case 'fundConfirm':
      if (![1000, 5000, 10000, ...depositAmounts].includes(Math.abs(i)) || acct.funds + i < 0)
        return true;
      acct.funds += i;
      acct.ledger.unshift([Date.now(), i]);
      acct.notes.unshift([
        Date.now(),
        'Demo hisob',
        i + ' сўм · Mahalliy sinov balansi yangilandi.',
        'ledger',
      ]);
      save();
      backAfter13();
      return true;
    case 'clearMail':
    case 'clearBell':
      gate(
        'Ro‘yxatni tozalash',
        'Barcha yozuvlarni olib tashlaysizmi?',
        a === 'clearMail' ? 'emptyMail' : 'emptyBell',
        'Tozalash',
      );
      return true;
    case 'emptyMail':
      pref.cleared = true;
      acct.notes = [];
      break;
    case 'emptyBell':
      db.alerts = [];
      break;
    case 'cache':
      gate(
        'Keshni tozalash',
        'Yaqinda ko‘rilganlar va vaqtinchalik fayllar tozalanadi. Tanlovlar saqlanadi.',
        'clearCache',
        'Tozalash',
      );
      return true;
    case 'clearCache':
      window.SevenDevice?.clearDemoCache();
      db.seen = [];
      msg('Kesh tozalandi');
      break;
    case 'exit':
      gate(
        pref.out ? 'Akkauntga kirish' : 'Akkauntdan chiqish',
        pref.out ? 'Demo profilingizga qaytasizmi?' : 'Mahalliy tanlovlar saqlanadi.',
        pref.out ? 'login13' : 'logout13',
        pref.out ? 'Kirish' : 'Chiqish',
      );
      return true;
    case 'login13':
    case 'logout13':
      pref.out = a === 'logout13';
      if (!pref.out) logSession();
      save();
      session.menuTab = 0;
      nav('menu', 0, true);
      return true;
    case 'share':
      if (window.SevenDevice) window.SevenDevice.shareDemo();
      else simpleSheet('Sevenbet ' + APP.version, 'Oflayn demo · 16 ta mini-o‘yin');
      return true;
    case 'diagnose':
      simpleSheet(
        'Mahalliy manba',
        games.length + ' ta o‘yin · ' + events.length + ' ta demo voqea',
      );
      return true;
    case 'channel':
      gate(
        ['Telegram', 'Instagram', 'Facebook', 'YouTube'][i],
        'Oflayn demo uchun tarmoqni tanlang.',
        'pref:network' + i,
        pref['network' + i] ? 'Olib tashlash' : 'Tanlash',
      );
      return true;
    case 'scan13':
      sheetBox(
        'Skanerlash · Demo',
        db.history.length
          ? db.history
              .map((r, j) => field('saved:' + j, '№ ' + (db.history.length - j), icon('chevron_right'), r.time))
              .join('')
          : '<p class="explain">Saqlangan kupon yo‘q. Avval kupon tuzing.</p>' +
              btn('dismiss', 'Tushunarli', 'primary'),
      );
      return true;
    case 'teamPick': {
      session.teamKey = b.dataset.act.split(':').slice(1).join(':');
      const n = db.builder[session.teamKey];
      choose('Jamoaga qo‘shish', ['1-jamoa', '2-jamoa', 'Olib tashlash'], 'teamSet', n ? n - 1 : -1);
      return true;
    }
    case 'teamSet':
      if (!session.teamKey) return true;
      if (i === 2) delete db.builder[session.teamKey];
      else db.builder[session.teamKey] = i + 1;
      $('.shade')?.remove();
      save();
      render();
      return true;
    case 'teamClear':
      db.builder = {};
      save();
      render();
      return true;
    case 'findTicket': {
      const k = db.history.length - Number($('#code13').value);
      if (!db.history[k]) {
        msg('Kupon topilmadi');
        return true;
      }
      return open('saved', k);
    }
    case 'sport13':
      return open('selectedSport', i);
    case 'dates13':
      choose('Davr', ['24 soat davomida', 'Bugun', 'Bir hafta'], 'setRange13', pref.range13 || 0);
      return true;
    case 'setRange13':
      pref.range13 = i;
      break;
    case 'daily':
      session.leagueOpen = -1;
      return open('daily');
    case 'resultsTab':
    case 'dailyTab':
      if (i === 2) return open('search');
      session.section = i;
      session.leagueOpen = -1;
      render();
      return true;
    case 'nation':
      choose(
        'Mamlakat',
        ['🇺🇿 O‘zbekiston', '🇬🇧 Angliya', '🇪🇸 Ispaniya'],
        'nationSet',
        pref.nation || 0,
      );
      return true;
    case 'nationSet':
      pref.nation = i;
      break;
    case 'refresh13':
      render();
      msg('Yangilandi · Oflayn demo');
      return true;
    case 'claim':
      if (!pref['claimed' + session.page]) {
        pref['claimed' + session.page] = true;
        acct.bonus += 5;
        msg('+5 PTS');
      }
      break;
    case 'language':
      sheetBox(
        'Tilni tanlang',
        '<label class="searchBox">' +
          icon('search') +
          '<input id="langs" placeholder="Qidiruv"></label>' +
          ['English', 'Русский', 'O‘zbekcha']
            .map((t, k) =>
              field(
                'locale:' + k,
                t,
                radio((pref.locale ?? 2) === k),
                ['English', 'Russian', 'Uzbek'][k],
              ),
            )
            .join(''),
      );
      return true;
    case 'locale':
      pref.locale = i;
      save();
      render(true);
      applyLocale();
      return true;
    default:
      if (/^choice[0-5]$/.test(a)) acct.profile[+a.slice(-1)] = i;
      else return false;
  }
  save();
  render(true);
  return true;
}
function backAfter13() {
  $('.shade')?.remove();
  back();
  msg('Demo hisob yangilandi');
}

export { accountAction };
