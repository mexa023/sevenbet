// Akkaunt bo‘limi marshrutlari: yordam, xabarlar, xavfsizlik, hamyon va promo sahifalari.
import { helpPages } from './help.js';
import { inboxPages } from './inbox.js';
import { accessPages } from './access.js';
import { walletPages } from './wallet.js';
import { promoPages } from './promo.js';
import { profileView } from './profile.js';
import { view } from '../../ui/layout.js';

const accountPages = {
  ...helpPages,
  ...inboxPages,
  ...accessPages,
  ...walletPages,
  ...promoPages,
  profile: () => view('Shaxsiy ma’lumotlar', profileView()),
};

export { accountPages };
