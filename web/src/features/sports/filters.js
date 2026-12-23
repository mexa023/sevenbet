import { bar, ib, btn, icon } from '../../ui/elements.js';
import { session } from '../../core/session.js';
import { db } from '../../core/storage.js';
import { sportOrder, sports, names } from '../../data/sports.js';
import { tick, dock } from '../../ui/fields.js';

function sportFilter() {
  const h = bar(
    'Sport turlari<small>tanlangan: ' + session.filters.length + ' / ' + 20 + '</small>',
    ib('clean', 'cleaning_services') + ib('filterFind', 'search'),
  );
  const changed = session.filters.join() !== db.sports.join();
  return [
    h,
    '<div class="countries filterList">' +
      session.filters
        .concat(sportOrder.filter((i) => !session.filters.includes(i)))
        .map(
          (i) =>
            '<div class="country">' +
            btn(
              'toggle:' + i,
              icon(sports[i]) + '<span class="sp">' + names[i] + '</span>',
              'row sp',
            ) +
            ib('move:' + i, 'drag_handle', 'muted', 'Yuqoriga') +
            btn('toggle:' + i, tick(session.filters.includes(i))) +
            '</div>',
        )
        .join('') +
      '</div>' +
      dock(
        btn(
          'reset',
          'Qayta tiklash',
          'primary ' + (session.filters.length === 20 ? 'inactive' : ''),
        ) + btn('apply', 'Qo‘llash', 'primary ' + (!changed ? 'inactive' : '')),
      ),
    false,
  ];
}

export { sportFilter };
