// Xabarlar va bildirishnomalar sahifalari.
import { acct, db, pref, stamp } from '../../core/storage.js';
import { stack } from '../sports/cards.js';
import { btn, empty, ib, icon } from '../../ui/elements.js';
import { view } from '../../ui/layout.js';

// Mahalliy xabarlar va boshlang‘ich salomlashish xabarlari.
function noticeList() {
  return acct.notes.concat(
    pref.cleared
      ? []
      : [
          [
            acct.started,
            'Sevenbet’ga xush kelibsiz!',
            'Oflayn demo profilingiz tayyor. Shaxsiy ma’lumotlarni menyuda sozlang.',
            'profile',
          ],
          [acct.started, 'Games', '16 ta mini-o‘yin bilan tanishing.', 'show:4'],
        ],
  );
}
function messagesPage() {
  const notes = noticeList();
  return view(
    'Xabar',
    notes.length
      ? '<div class="stack mail13">' +
          notes
            .map(([d, t, m, a]) =>
              btn(a, '<small>' + stamp(d) + '</small><strong>' + t + '</strong>' + m),
            )
            .join('') +
          '</div>'
      : empty('mail', 'Xabarlar yo‘q', 'Yangi xabarlar shu yerda chiqadi.'),
    ib('clearMail', 'delete'),
    true,
  );
}
function notificationsPage() {
  return view(
    'Bildirishnomalar',
    (db.alerts.length
      ? ''
      : '<div class="bell13">' +
        icon('notifications_active') +
        'Chempionatdagi o‘yinlar ro‘yxatidagi "Bildirishnomalar" tugmasi yordamida o‘yinlarni qo‘shing</div>') +
      stack(db.alerts.length ? db.alerts : [5, 1, 9]),
    ib('clearBell', 'delete'),
    true,
  );
}

const inboxPages = {
  messages: messagesPage,
  notifications: notificationsPage,
};

export { inboxPages };
