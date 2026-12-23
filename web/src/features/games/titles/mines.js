// Mina maydoni: 5×5 maydonda 3 ta mina. Har ochilgan olmos koeffitsiyentni oshiradi, istalgan payt olish mumkin.
const SIZE = 25,
  MINES = 3;

export default {
  init(g, k) {
    g.mines = k.shuffle(k.seq(SIZE)).slice(0, MINES);
    g.opened = [];
    g.mult = 1;
  },
  view(g, k) {
    return {
      info: 'Olmoslar · ' + g.opened.length + ' · x' + g.mult.toFixed(2),
      board: k.grid(SIZE, 5, (i) =>
        k.button(
          i,
          g.opened.includes(i) ? '💎' : g.ended && g.mines.includes(i) ? '💣' : '',
          'tile ' + (g.opened.includes(i) ? 'lit' : g.hit === i ? 'hit' : ''),
        ),
      ),
      controls: k.button(SIZE, 'Olish · x' + g.mult.toFixed(2)),
    };
  },
  move(g, n, k) {
    if (n === SIZE) return k.finish(Math.round(25 * g.mult), 'Olindi · x' + g.mult.toFixed(2));
    if (g.opened.includes(n)) return;
    if (g.mines.includes(n)) {
      g.hit = n;
      return k.finish(0, 'Mina!');
    }
    const left = SIZE - g.opened.length;
    g.opened.push(n);
    g.mult *= (left / (left - MINES)) * 0.97;
    if (g.opened.length === SIZE - MINES) return k.finish(Math.round(25 * g.mult), 'Hamma olmoslar topildi');
    k.draw();
  },
};
