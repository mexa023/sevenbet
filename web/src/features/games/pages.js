// Games va Kazino marshrutlari.
import { gameDetail } from './detail.js';
import { casinoHub, browseGames, gamesHub } from './lobby.js';

const gamePages = {
  media: gameDetail,
  hall: casinoHub,
  browse: browseGames,
  gamesHub,
};

export { gamePages };
