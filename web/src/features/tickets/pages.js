// Kupon bo‘limi marshrutlari: kupon, saqlangan kupon, kupon tuzish, tarix, statistika va skaner.
import { db } from '../../core/storage.js';
import { records, ticketDetails } from './history.js';
import { slipView } from './slip.js';
import { composer } from './composer.js';
import { scannerPages } from './scanner.js';
import { bar } from '../../ui/elements.js';
import { field, group, panel } from '../../ui/fields.js';

function historyPage() {
  return records();
}
function statsPage() {
  return [
    bar('Davr statistikasi'),
    panel(
      group(
        'Demo',
        field('', 'Kuponlar', db.history.length) +
          field(
            '',
            'Jami ochkolar',
            db.history.reduce((a, b) => a + b.amount, 0),
          ),
      ),
    ),
    false,
  ];
}

const ticketPages = {
  coupon: slipView,
  saved: ticketDetails,
  compose: composer,
  ...scannerPages,
  history: historyPage,
  stats: statsPage,
};

export { ticketPages };
