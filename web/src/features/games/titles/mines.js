// Mina maydoni: minalar sonini (2–24) tanlang, “O‘yinni boshlash”, kristallarni oching, istalgan payt “Yutuqni olish”.
// round: 0–24 katak · 26 kamroq mina · 27 ko‘proq mina · 30 boshlash · 31 olish
const SIZE = 25;
const nextMult = (g) => {
  const left = SIZE - g.opened.length;
  return g.mult * (left / (left - g.mineCount)) * 0.97;
};

export default {
  init(g) {
    g.mineCount = 3;
    g.started = false;
    g.opened = [];
    g.mult = 1;
  },
  view(g, k) {
    const board = k.grid(SIZE, 5, (i) =>
      k.button(
        i,
        g.opened.includes(i) ? '💎' : g.ended && g.mines.includes(i) ? '💣' : '',
        'tile ' + (g.opened.includes(i) ? 'lit' : g.hit === i ? 'hit' : ''),
      ),
    );
    if (!g.started)
      return {
        info: 'Minalar sonini tanlang',
        board,
        controls:
          k.row(k.button(26, '−') + k.button(28, '💣 ' + g.mineCount + ' ta mina', 'sel') + k.button(27, '+')) +
          k.row(k.button(30, 'O‘yinni boshlash', 'go')),
      };
    return {
      info: 'Kristallar · ' + g.opened.length + ' / ' + (SIZE - g.mineCount) + ' · ' + k.x(g.mult),
      board,
      controls: k.row(
        k.button(31, 'Yutuqni olish<small>' + k.x(g.mult) + '</small>', 'go') +
          k.button(29, 'Keyingisi<small>' + k.x(nextMult(g)) + '</small>', 'off'),
      ),
    };
  },
  move(g, n, k) {
    if (!g.started) {
      if (n === 26) g.mineCount = Math.max(2, g.mineCount - 1);
      if (n === 27) g.mineCount = Math.min(24, g.mineCount + 1);
      if (n === 30) {
        g.mines = k.shuffle(k.seq(SIZE)).slice(0, g.mineCount);
        g.started = true;
      }
      return k.draw();
    }
    if (n === 31) return k.finishX(g.mult, 'Olindi · ' + k.x(g.mult));
    if (n >= SIZE || g.opened.includes(n)) return;
    if (g.mines.includes(n)) {
      g.hit = n;
      return k.finish(0, 'Mina!');
    }
    g.mult = nextMult(g);
    g.opened.push(n);
    if (g.opened.length === SIZE - g.mineCount) return k.finishX(g.mult, 'Hamma kristallar topildi');
    k.draw();
  },
};
