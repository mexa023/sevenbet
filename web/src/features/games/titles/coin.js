// Oltin tanga: Toj yoki Raqam. To‘g‘ri tanlov garovni ×1.96 qaytaradi (49 ochko).
const sides = ['Toj', 'Raqam'];

export default {
  init(g) {
    g.result = -1;
  },
  view(g, k) {
    const face = g.result < 0 ? '🪙' : g.result ? '7' : '👑';
    return {
      info: g.flipping ? 'Tanga aylanmoqda…' : 'Tomonni tanlang',
      board: '<div class="coin' + (g.flipping ? ' flip' : '') + '"><span>' + face + '</span></div>',
      controls: k.button(0, sides[0]) + k.button(1, sides[1]),
    };
  },
  move(g, n, k) {
    g.locked = true;
    g.result = k.rand(2);
    g.flipping = true;
    k.draw();
    k.later(900, () => {
      g.flipping = false;
      const win = g.result === n;
      k.finish(win ? 49 : 0, sides[g.result] + (win ? ' · topdingiz' : ' · omad kelmadi'));
    });
  },
};
