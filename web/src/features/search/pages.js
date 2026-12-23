// Qidiruv sahifasi.
import { session } from '../../core/session.js';
import { suggestions } from './search.js';
import { btn, ib, icon } from '../../ui/elements.js';

function searchPage() {
  return [
    '<div class="bar">' +
      ib('back', 'arrow_back') +
      '<label class="searchBox">' +
      icon('search') +
      '<input id="query" autocapitalize="none" placeholder="Qidiruv" type="search"></label></div><div class="rail periods">' +
      ['Sport', 'Games', 'Casino. O‘yinlar', 'Casino. Provayderlar']
        .map((t, i) =>
          btn('queryType:' + i, t, 'chip ' + (session.searchType === i ? 'on' : '')),
        )
        .join('') +
      '</div>',
    '<div id="results">' + suggestions() + '</div>',
    false,
  ];
}

const searchPages = {
  search: searchPage,
};

export { searchPages };
