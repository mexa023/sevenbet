import { paintIcon } from './icons.js';
import { session } from '../core/session.js';

const $ = (q) => document.querySelector(q),
  app = $('#app'),
  logo = '<div class="logo">seven<span>bet</span></div>';
const icon = (k) => paintIcon(k);
const btn = (a, h, c = '', label = '') =>
  `<button data-act="${a}" class="${c}" ${label ? 'aria-label="' + label + '"' : ''}>${h}</button>`;
const ib = (a, k, c = '', label = k) => btn(a, icon(k), c, label);

function msg(t) {
  clearTimeout(session.notice);
  $('#snack').textContent = t;
  session.notice = setTimeout(() => ($('#snack').textContent = ''), 2100);
}

const spacer = '<span class="sp"></span>';
const title = (name, extra = '') => `<div class="line">${name}${spacer}${extra}</div>`;
const bar = (s, right = '') =>
  `<div class="bar">${ib('back', 'arrow_back', '', 'Orqaga')}<div class="ttl">${s}</div>${spacer}${right}</div>`;
const row = (a, k, t, d = '', end = '') =>
  btn(
    a,
    `<span class="disc">${icon(k)}</span><span class="sp">${t}${d ? '<small>' + d + '</small>' : ''}</span>${end}`,
    'item',
  );
const empty = (k, t, d) => `<div class="empty">${icon(k)}<b>${t}</b><small>${d}</small></div>`;
const tabs = (list, icons, sel, action) =>
  `<div class="tabs">${list.map((x, i) => btn(action + ':' + i, icon(icons[i]) + x, i === sel ? 'on' : '')).join('')}</div>`;
const chips = (list) =>
  `<div class="rail" style="padding:12px">${list.map((x, i) => btn('section:' + i, x, 'chip ' + (i === session.section ? 'on' : ''))).join('')}</div>`;
const switcher = (v) => '<span class="switch ' + (v ? 'on' : '') + '"></span>';

export { app, $, btn, icon, ib, title, row, logo, spacer, tabs, bar, chips, msg, empty, switcher };
