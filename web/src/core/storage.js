import { sportOrder } from '../data/sports.js';

const STORAGE_KEY = 'soib1';
function loadSavedState() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (value && Array.isArray(value.history) && Array.isArray(value.sports) && value.coupon)
      return value;
  } catch (error) {
    console.warn('Sevenbet: invalid local state', error);
  }
  return null;
}
const db = loadSavedState() || {
  dark: true,
  fav: [],
  alerts: [],
  coupon: {},
  history: [],
  sports: sportOrder.slice(0, 20),
  banner: true,
  amount: 10000,
};
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

db.pref ??= {
  format: 2,
  notice: true,
  finished: true,
  quick: true,
  sport: true,
  widget: [0, 1, 2, 3, 4, 5],
  sizes: [1, 0, 1],
  preset: 1,
  amounts: [400, 20000, 50000],
};
db.seen ??= [];
db.media ??= [];
db.leagues ??= [];
const pref = db.pref;

if (!db.expandedSports) {
  if (db.sports.length === 7) db.sports = sportOrder.slice(0, 20);
  db.expandedSports = true;
  save();
}

db.account ??= {
  started: Date.now(),
  funds: 0,
  ledger: [],
  profile: [0, 0, 0, 0, 0, 0],
  notes: [],
  log: [],
  bonus: 0,
};
const acct = db.account,
  date13 = (t) => new Date(t).toLocaleDateString('ru-RU'),
  stamp = (t) => date13(t) + ' (' + new Date(t).toTimeString().slice(0, 5) + ')';

db.arcade ??= { points: 0, rounds: 0, records: {}, recent: [] };
const scores = db.arcade;

db.fromCasino ??= {};
db.watched ??= [];
db.builder ??= {};

export { pref, db, save, acct, date13, stamp, scores };
