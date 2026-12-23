// Sahifa qoliplari: har bir sahifa [sarlavha, tana, pastki menyu bormi] uchligini qaytaradi.
import { bar, row } from './elements.js';
import { panel, more } from './fields.js';

const view = (t, c, right = '', footer = false) => [bar(t, right), c, footer];
const info = (t, c, r) => view(t, panel(c), r);
const entry = (a, k, t, d) => row(a, k, t, d, more);
const listPage = (t, rows, footer = false) => [
  bar(t),
  '<div class="stack menuItems">' + rows.map((r) => row(...r)).join('') + '</div>',
  footer,
];

export { view, info, entry, listPage };
