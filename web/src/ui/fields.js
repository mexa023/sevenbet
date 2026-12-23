import { icon, btn, row, switcher } from './elements.js';
import { pref } from '../core/storage.js';

const more = icon('chevron_right');
const radio = (v) =>
  '<span class="' +
  (v ? 'accent' : 'muted') +
  '">' +
  icon(v ? 'radio_button_checked' : 'radio_button_unchecked') +
  '</span>';
const tick = (v) =>
  '<span class="' +
  (v ? 'accent' : 'muted') +
  '">' +
  icon(v ? 'check_circle' : 'radio_button_unchecked') +
  '</span>';
const wallet = () =>
  btn('balance', '<span class="credit">' + icon('add') + '0 сўм</span>', '', 'Demo hisob');
const group = (t, html, note = '') =>
  (t ? '<div class="caption">' + t + '</div>' : '') +
  '<div class="sheet">' +
  html +
  '</div>' +
  (note ? '<div class="note">' + note + '</div>' : '');
const settingsRow = (a, k, t, d = '', v = '') =>
  row(a, k, t, d, v ? '<span class="fieldEnd">' + v + '</span>' : '');
const field = (a, t, v = '', d = '') => {
  const text = `<span class="sp">${t}${d ? '<small>' + d + '</small>' : ''}</span><span class="fieldEnd">${v}</span>`;
  return a ? btn(a, text, 'field') : '<div class="field">' + text + '</div>';
};
const setting = (k, t) => field('pref:' + k, t, switcher(pref[k]));
const panel = (html) => '<div class="settings">' + html + '</div>';
const demoText = 'Sevenbet · Demo';

const dock = (html) => '<div class="dock">' + html + '</div>';

export { field, more, tick, panel, group, settingsRow, radio, setting, dock, wallet };
