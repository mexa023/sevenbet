// Marshrutlar xaritasi: sahifa nomi → [sarlavha, tana, pastki menyu] qaytaruvchi funksiya.
// Har bir bo‘lim o‘z sahifalarini features/<bo‘lim>/pages.js orqali eksport qiladi.
import { homePage } from '../features/home/home.js';
import { favorites } from '../features/favorites/favorites.js';
import { menuView } from '../features/menu/menu.js';
import { searchPages } from '../features/search/pages.js';
import { sportPages } from '../features/sports/pages.js';
import { ticketPages } from '../features/tickets/pages.js';
import { gamePages } from '../features/games/pages.js';
import { accountPages } from '../features/account/pages.js';
import { settingsPages } from '../features/settings/pages.js';
import { bar, empty } from '../ui/elements.js';

const routes = {
  home: homePage,
  fav: favorites,
  menu: menuView,
  ...searchPages,
  ...sportPages,
  ...ticketPages,
  ...gamePages,
  ...accountPages,
  ...settingsPages,
};
const notFound = () => [bar('Sevenbet'), empty('info', 'Demo', 'Ushbu xizmat oflayn ishlamaydi.'), false];
const pageFor = (name) =>
  Object.prototype.hasOwnProperty.call(routes, name) ? routes[name] : notFound;

export { routes, pageFor };
