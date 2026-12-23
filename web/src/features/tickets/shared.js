import { stamp, db } from '../../core/storage.js';
import { session } from '../../core/session.js';
import { icon, $ } from '../../ui/elements.js';
import { events } from '../../data/sports.js';
import { sheetBox } from '../../ui/dialogs.js';

const statuses = [
  'Qabul qilindi',
  'Yutqazildi',
  'Qozonildi',
  'To‘landi',
  'O‘chirildi',
  'Sotildi',
  'Bloklandi',
];
const stateIcon = [
  'schedule',
  'remove_circle',
  'check_circle',
  'check_circle',
  'cancel',
  'sell',
  'lock',
];
const stateOf = (x) => x.state ?? 0;
const time14 = (x) => (x.created ? stamp(x.created) : x.time);
const stateTag = (x) =>
  '<span class="st14 s' +
  stateOf(x) +
  '">' +
  (session.page === 'saved' ? icon(stateIcon[stateOf(x)]) : '') +
  statuses[stateOf(x)] +
  '</span>';
const ticketName = (x) => (x.count > 1 ? 'Ekspress' : 'Ordinar');
const product = (p) => Object.values(p).reduce((n, v) => n * v.val, 1);
const pair14 = (a, b) => '<div class="pair14"><span>' + a + '</span><b>' + b + '</b></div>';
const match14 = (i) => events[i][2] + ' – ' + events[i][3];

const clip14 = (title, body) => {
  sheetBox(title, body);
  $('.drawer').classList.add('tools14');
};
const num14 = (i) => db.history.length - i;

export {
  product,
  match14,
  pair14,
  stateOf,
  num14,
  time14,
  ticketName,
  stateIcon,
  stateTag,
  statuses,
  clip14,
};
