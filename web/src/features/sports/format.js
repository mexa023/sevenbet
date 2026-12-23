import { pref } from '../../core/storage.js';

const formats = ['Amerikacha', 'Inglizcha', 'O‘nlik', 'Gonkongcha', 'Indonesiacha', 'Malaycha'];
function valueOf(v) {
  const n = Number(v) - 1,
    r = Math.round(n * 1000),
    g = (a, b) => (b ? g(b, a % b) : a);
  if (n <= 0) return v;
  const d = g(r, 1000);
  return [
    n >= 1 ? '+' + Math.round(n * 100) : '-' + Math.round(100 / n),
    r / d + '/' + 1000 / d,
    v,
    +n.toFixed(3),
    +(n >= 1 ? n : -1 / n).toFixed(3),
    +(n > 1 ? -1 / n : n).toFixed(3),
  ][pref.format];
}

export { valueOf, formats };
