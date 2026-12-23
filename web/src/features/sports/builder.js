// Betkonstruktor: Liniya uchrashuvlaridan ikki jamoa tuzish.
import { session } from '../../core/session.js';
import { db } from '../../core/storage.js';
import { events, ids, names, sportOrder } from '../../data/sports.js';
import { kickLabel } from './blocks.js';
import { odds, teamRow } from './cards.js';
import { bar, btn, spacer } from '../../ui/elements.js';
import { dock } from '../../ui/fields.js';

function builderPage() {
  // Spinbetter'dagi kabi: sport chiplari, Liniya uchrashuvlari va “Jamoaga qo‘shish”.
  const avail = sportOrder.filter((k) =>
    ids.some((i) => events[i][0] === k && events[i][4] === 'VS'),
  );
  const sel = avail[session.section] ?? avail[0];
  const list = ids.filter((i) => events[i][0] === sel && events[i][4] === 'VS');
  const tagFor = (i, side) => {
    const n = db.builder[i + ':' + side];
    return btn(
      'teamPick:' + i + ':' + side,
      n ? n + '-jamoa' : 'Jamoaga qo‘shish',
      'teamTag' + (n ? ' on' : ''),
    );
  };
  const counts = [1, 2].map((n) => Object.values(db.builder).filter((v) => v === n).length);
  return [
    bar('Betkonstruktor') +
      '<div class="rail gChips">' +
      avail
        .map((k, j) => btn('section:' + j, names[k], 'chip ' + (k === sel ? 'on' : '')))
        .join('') +
      '</div>',
    '<div class="stack builder14' +
      (counts[0] + counts[1] ? ' withDock' : '') +
      '">' +
      list
        .map(
          (i) =>
            '<article class="card bCard"><div class="row">' +
            tagFor(i, 0) +
            spacer +
            tagFor(i, 1) +
            '</div>' +
            teamRow(i) +
            '<div class="timer"><div class="sub">' +
            kickLabel(i) +
            '</div></div><div class="market">Matchda yutish</div>' +
            odds(i) +
            '</article>',
        )
        .join('') +
      '</div>' +
      (counts[0] + counts[1]
        ? dock(
            '<span class="bSum">1-jamoa · ' +
              counts[0] +
              '<br>2-jamoa · ' +
              counts[1] +
              '</span>' +
              btn('teamClear', 'Tozalash', 'primary'),
          )
        : ''),
    false,
  ];
}

const builderPages = {
  builder: builderPage,
};

export { builderPages };
