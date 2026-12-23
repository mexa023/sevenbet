// Kuponlar skaneri.
import { btn } from '../../ui/elements.js';
import { view } from '../../ui/layout.js';

function scannerPage() {
  return view(
    'Kuponlar skaneri',
    '<div class="stack"><div class="panel scan14"><p class="explain">Kupon kodini kiriting yoki skanerlang va u haqida barcha ma’lumotlarni oling</p><input type="number" inputmode="numeric" id="code13" class="scanInput" placeholder="Kupon raqami"></div></div>' +
      '<div class="dock col">' +
      btn('scan13', 'Skanerlash', 'primary scanBtn') +
      btn('findTicket', 'Tekshirish', 'checkBtn') +
      '</div>',
  );
}

const scannerPages = {
  scanner: scannerPage,
};

export { scannerPages };
