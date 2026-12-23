import { pref, acct } from '../../core/storage.js';
import { themes } from '../../data/games.js';

// Demo garov: eng kami 3 000 сўм, faqat mahalliy demo balansdan yechiladi.
const MIN = 3000,
  MAX = 1000000,
  steps = [3000, 5000, 10000, 20000, 50000, 100000];
const money = (v) => v.toLocaleString('ru-RU') + ' сўм';
const stake = () => Math.max(MIN, Math.min(MAX, pref.stake || MIN));
const maxStake = () => Math.max(MIN, Math.min(MAX, Math.floor(acct.funds / 1000) * 1000));
function setStake(v) {
  pref.stake = Math.max(MIN, Math.min(MAX, Math.round(v / 1000) * 1000));
}
// 25 ochko — garov qaytadi, 50 ochko — ikki baravar, 0 — garov yutqaziladi.
const payout = (pts, s) => Math.round((s * pts) / 25 / 100) * 100;

// Har bir o‘yin taxtasining ranglari (data/games.js → themes).
const themeStyle = (id) => '--g1:' + (themes[id] || themes[0])[0] + ';--g2:' + (themes[id] || themes[0])[1];

export { MIN, MAX, steps, money, stake, maxStake, setStake, payout, themeStyle };
