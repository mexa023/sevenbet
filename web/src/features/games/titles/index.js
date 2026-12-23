// Yangi o‘yinlar reestri: id → { init, view, move }. Dvigatel (engine.js) ularga `kit` yordamchilarini beradi,
// shuning uchun o‘yin modullari dvigatelni import qilmaydi.
import coin from './coin.js';
import shell from './shell.js';
import hilo from './hilo.js';
import mines from './mines.js';
import dice from './dice.js';
import war from './war.js';
import anchor from './anchor.js';
import andar from './andar.js';

const titles = { 16: coin, 17: shell, 18: hilo, 19: mines, 20: dice, 21: war, 22: anchor, 23: andar };

export { titles };
