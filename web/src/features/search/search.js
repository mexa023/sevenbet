import { $, empty, title, icon, btn } from '../../ui/elements.js';
import { session } from '../../core/session.js';
import { providerGrid } from '../games/lobby.js';
import { games } from '../../data/games.js';
import { ids, names, events, sports } from '../../data/sports.js';
import { catalogue } from '../home/home.js';
import { stack } from '../sports/cards.js';

function search(q) {
  q = q.trim();
  if (!q) {
    $('#results').innerHTML = suggestions();
    return;
  }
  if (session.searchType === 3) {
    $('#results').innerHTML = providerGrid(q);
    return;
  }
  if (session.searchType) {
    let matches = games
      .map((_, i) => i)
      .filter((i) => games[i].toLowerCase().includes(q.toLowerCase()));
    $('#results').innerHTML = matches.length
      ? catalogue(matches)
      : empty('search', 'Topilmadi', 'Boshqa nom kiriting');
    return;
  }
  const found = ids.filter((i) =>
    [names[events[i][0]], ...events[i].slice(1, 4)]
      .join(' ')
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  $('#results').innerHTML = found.length
    ? stack(found)
    : empty('search', 'Topilmadi', 'Boshqa nom kiriting');
}

function suggestions() {
  if (session.searchType === 3) return providerGrid();
  const labels = events.map((e) => e[2] + ' – ' + e[3]);
  return (
    title(icon('local_fire_department') + ' Ommabop so‘rovlar') +
    '<div class="suggest">' +
    (session.searchType ? games : labels)
      .map((t, i) =>
        btn(
          session.searchType ? 'media:' + i : 'event:' + i,
          (session.searchType ? icon('casino') : icon(sports[events[i][0]])) + t,
          'chip',
        ),
      )
      .join('') +
    '</div>'
  );
}

export { search, suggestions };
