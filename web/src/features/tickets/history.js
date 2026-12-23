import { pref, db } from '../../core/storage.js';
import { session } from '../../core/session.js';
import {
  stateOf,
  num14,
  time14,
  ticketName,
  stateIcon,
  pair14,
  product,
  stateTag,
  match14,
  statuses,
  clip14,
} from './shared.js';
import { icon, btn, ib, spacer, row, empty, bar } from '../../ui/elements.js';
import { more, field, tick } from '../../ui/fields.js';
import { sports, events } from '../../data/sports.js';
import { teamRow } from '../sports/cards.js';

function localDay(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
}
const range14 = () =>
  pref.hist === 4
    ? [pref.start14, pref.end14]
    : [localDay(-[29, 0, 6, 36500][pref.hist || 0]), localDay()];
const pretty14 = (s) => s.split('-').reverse().join('.');
const rangeLabel = () => range14().map(pretty14).join(' - ');
function filtered14() {
  const [from, to] = range14().map((v) => new Date(v + 'T00:00:00'));
  to.setDate(to.getDate() + 1);
  return db.history
    .map((x, i) => ({ ...x, i }))
    .filter(
      (x) =>
        !!x.hidden === (session.historyMode === 3) &&
        (!pref.statuses || pref.statuses.includes(stateOf(x))) &&
        (!x.created || (x.created >= from && x.created < to)) &&
        (!(session.saleOnly || session.historyMode === 2) || !stateOf(x)),
    );
}
function record14(x) {
  const i = x.i,
    n = num14(i),
    wide = !!pref.wide14;
  const desc = wide
    ? '<small>' +
      time14(x) +
      '</small><strong>' +
      ticketName(x) +
      '</strong><small>№ ' +
      n +
      '</small>'
    : '<small>' +
      time14(x) +
      ' · № ' +
      n +
      '</small>' +
      ticketName(x) +
      ' ' +
      icon('layers') +
      x.count;
  return (
    '<article class="record14 ' +
    (wide ? 'wide14' : '') +
    '"><div class="row">' +
    btn(
      'saved:' + i,
      '<span class="mark14 s' +
        stateOf(x) +
        '">' +
        icon('view_agenda') +
        icon(stateIcon[stateOf(x)]) +
        '</span><span class="sp">' +
        desc +
        '</span>',
      'row sp',
    ) +
    ib('ticketMenu:' + i, 'more_horiz', '', 'Tanlang') +
    '</div>' +
    btn(
      'saved:' + i,
      (wide
        ? pair14(
            'Voqealar: ' + x.count,
            x.count + ' dan ' + (stateOf(x) ? x.count : 0) + ' yakunlandi',
          )
        : '') +
        pair14('Koeffitsiyent:', product(x.picks).toFixed(3)) +
        pair14('Garov:', x.amount + ' ochko') +
        pair14('Status:', stateTag(x)),
      'summary14',
    ) +
    '</article>'
  );
}
const historyTypes = [
  'Garovlar tarixi',
  'Garovlar tarixi',
  'Hisoblanmagan garovlar',
  'Yashirilgan garovlar',
];
function records() {
  const arr = filtered14(),
    text = ['Bir oy davomida', 'Bugun', 'Bir hafta', 'Barchasi', 'Tanlangan davr'][pref.hist || 0];
  const h =
    '<div class="bar">' +
    btn('type14', historyTypes[session.historyMode] + icon('expand_more'), 'ttl') +
    spacer +
    ib('histFilter', 'filter_alt', pref.statuses ? 'accent' : '', 'Holat filtri') +
    ib('wide14', pref.wide14 ? 'view_agenda' : 'view_day', '', 'Ko‘rinish') +
    '</div><div class="histHead"><small>Asosiy</small><div class="row">' +
    btn('balance', '<strong>0 сўм</strong>' + icon('expand_more'), 'row') +
    spacer +
    btn('deposit', icon('add') + ' To‘ldirish uchun', 'pay row') +
    '</div><div class="row">' +
    btn('period14', icon('today') + text, 'sp') +
    btn('sale14', icon('sell') + 'Sotish', 'sp ' + (session.saleOnly ? 'selected' : '')) +
    '</div></div>';
  const stat = btn(
    'stats',
    '<span class="sp"><small>Davr statistikasi</small>Garovlar: ' +
      arr.length +
      ' · ' +
      arr.reduce((n, x) => n + x.amount, 0).toLocaleString('ru-RU') +
      ' ochko</span>' +
      more,
    'row stat14',
  );
  const flat =
    session.historyMode === 1
      ? arr
          .map((x) =>
            Object.keys(x.picks)
              .map((id) =>
                row(
                  'saved:' + x.i,
                  sports[events[id][0]],
                  match14(id),
                  '№ ' + num14(x.i) + ' · ' + x.picks[id].text,
                  stateTag(x),
                ),
              )
              .join(''),
          )
          .join('')
      : arr.map(record14).join('');
  return [
    h,
    '<div class="stack history14">' +
      stat +
      (flat ||
        empty(
          'history',
          session.saleOnly ? 'Sotish uchun kupon yo‘q' : 'Hozircha tarix bo‘sh',
          'Tanlangan davr va filtrga mos demo kupon topilmadi.',
        ) + btn('period14', 'Davrni tanlang', 'primary')) +
      '</div>',
    true,
  ];
}
function ticketDetails() {
  const x = db.history[session.arg],
    finished = stateOf(x) !== 0;
  const summary =
    '<div class="part14"><small>' +
    time14(x) +
    '</small><strong>' +
    ticketName(x) +
    '</strong> № ' +
    num14(session.arg) +
    '</div><div class="part14">' +
    pair14(
      icon('view_agenda') + ' Voqealar: ' + x.count,
      x.count + ' dan ' + (finished ? x.count : 0) + ' yakunlandi',
    ) +
    pair14('Koeffitsiyent:', product(x.picks).toFixed(3)) +
    pair14('Garov:', x.amount + ' ochko') +
    pair14('Status:', stateTag(x)) +
    '</div>';
  const lines = Object.entries(x.picks)
    .map(
      ([id, p]) =>
        '<div class="part14">' +
        btn(
          'event:' + id,
          icon(sports[events[id][0]]) +
            '<span class="sp">' +
            events[id][1] +
            '<small>' +
            time14(x) +
            '</small></span>',
          'row',
        ) +
        teamRow(+id) +
        pair14(p.text, p.val) +
        pair14('Status:', stateTag(x)) +
        '</div>',
    )
    .join('');
  return [
    bar('Garov haqida ma’lumot', ib('ticketMenu:' + session.arg, 'more_vert')),
    '<div class="paper14">' +
      summary +
      lines +
      '</div><div class="stack">' +
      btn('reuse:' + session.arg, 'Kuponni yuklash', 'primary') +
      (!finished ? btn('settle:' + session.arg, 'Demo natijasini hisoblash', 'chip') : '') +
      '</div>',
    true,
  ];
}
function filter14() {
  const labels = ['Barchasini tanlash', ...statuses];
  clip14(
    'Holat filtri',
    labels
      .map((t, k) =>
        field(
          'filter14:' + k,
          t,
          tick(
            k
              ? session.filterDraft.includes(k - 1)
              : session.filterDraft.length === statuses.length,
          ),
        ),
      )
      .join('') + btn('apply14', 'Qo‘llash', 'primary'),
  );
}
function ticketMenu(i) {
  const x = db.history[i];
  clip14(
    'Tanlang',
    field('copy14:' + i, icon('file_copy') + '　Raqamni nusxalash') +
      field(
        'hide14:' + i,
        icon(x.hidden ? 'visibility' : 'visibility_off') +
          '　' +
          (x.hidden ? 'Garovni ko‘rsatish' : 'Garovni yashirish'),
      ) +
      (!stateOf(x) && session.saleOnly
        ? field('sell14:' + i, icon('sell') + '　Sotish · Demo')
        : ''),
  );
}

export {
  ticketDetails,
  records,
  historyTypes,
  filtered14,
  filter14,
  localDay,
  pretty14,
  rangeLabel,
  range14,
  ticketMenu,
};
