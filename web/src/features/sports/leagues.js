import { btn, ib, bar, icon, empty } from '../../ui/elements.js';
import { db } from '../../core/storage.js';
import { session } from '../../core/session.js';
import { ids, events, sports, names, startsIn } from '../../data/sports.js';

const segment = (labels, action, sel) =>
  '<div class="seg">' +
  labels.map((s, i) => btn(action + ':' + i, s, i === sel ? 'selected' : '')).join('') +
  '</div>';
const star = (list, i) =>
  ib('leagueStar:' + i, db[list].includes(i) ? 'star' : 'star_border', 'accent', 'Saralash');
function competition() {
  const top =
    bar(
      'Chempionatlar',
      ib('search', 'search') +
        ib('countries', 'public') +
        (session.section ? '' : ib('video', 'smart_display', session.videoOnly ? 'accent' : '')),
    ) + segment(['LIVE', 'Liniya'], 'section', session.section);
  const items = ids
    .filter((id) => {
      const event = events[id];
      if (session.arg >= 0 && event[0] !== session.arg) return false;
      if ((event[4] === 'VS') !== !!session.section) return false;
      if (
        session.section &&
        session.period &&
        (startsIn[id] || 0) > [0, 15, 30, 60, 180][session.period]
      )
        return false;
      if (!session.section && session.videoOnly && ![0, 2, 4, 7, 8].includes(id)) return false;
      return true;
    })
    .map((id) => [events[id][1], id]);
  const body =
    (session.section
      ? '<div class="rail periods">' +
        ['Barchasi', '15 daqiqa', '30 daqiqa', '1 soat', '3 soat']
          .map((s, i) => btn('period:' + i, s, 'chip ' + (session.period === i ? 'on' : '')))
          .join('') +
        '</div>'
      : '') +
    `<div class="sportLabel">${icon(sports[session.arg] || 'sports_soccer')} ${names[session.arg] || 'Sport turlari'}</div>` +
    '<div class="countries">' +
    items
      .map(([t, id], i) => {
        const grouped = session.arg === 0;
        const flag = '<span class="flag">' + icon(sports[events[id][0]]) + '</span>';
        const line = (name, action, expand, num) =>
          '<div class="country">' +
          btn(
            action,
            flag + '<span class="sp">' + name + '</span><span class="count">' + num + '</span>',
            'row sp',
          ) +
          (expand
            ? ib(action, session.leagueOpen === i ? 'expand_less' : 'expand_more', 'disc')
            : star('leagues', id)) +
          '</div>';
        return (
          '<div class="countryBlock">' +
          line(t, grouped ? 'expand:' + i : 'event:' + id, grouped, 1) +
          (grouped && session.leagueOpen === i
            ? '<div class="children">' +
              line(events[id][2] + ' – ' + events[id][3], 'event:' + id, false, 1) +
              '</div>'
            : '') +
          '</div>'
        );
      })
      .join('') +
    (items.length ? '' : empty('event_busy', 'Voqea topilmadi', 'Boshqa bo‘limni tanlang')) +
    '</div>';
  return [top, body, true];
}

export { competition, segment, star };
