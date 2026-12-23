// Oltin tanga: tomonni tanlang (Toj/Raqam) va “Tashlash”ni bosing. To‘g‘ri tanlov ×1.96.
// “Ikki barobar” rejimida har yutuqdan keyin davom etish (koeffitsiyent ×1.96 oshadi) yoki olish mumkin.
// round: 0 Toj · 1 Raqam · 2 Tashlash · 3 Oddiy · 4 Ikki barobar · 5 Yutuqni olish
const sides = ['Toj', 'Raqam'],
  STEP = 1.96;

export default {
  init(g) {
    g.side = 0;
    g.mode = 0;
    g.mult = 1;
    g.result = -1;
    g.flips = 0;
  },
  view(g, k) {
    const face = g.result < 0 ? '🪙' : g.result ? '7' : '👑';
    const pick = sides.map((t, i) => k.button(i, t, g.side === i ? 'sel' : '')).join('');
    const modes = !g.flips
      ? k.row(k.button(3, 'Oddiy', g.mode === 0 ? 'sel' : '') + k.button(4, 'Ikki barobar', g.mode === 1 ? 'sel' : ''))
      : '';
    const actions =
      g.flips && g.mode === 1
        ? k.button(2, 'Davom etish · ' + k.x(g.mult * STEP), 'go') + k.button(5, 'Yutuqni olish · ' + k.x(g.mult))
        : k.button(2, 'Tashlash', 'go');
    return {
      info: g.flipping
        ? 'Tanga aylanmoqda…'
        : g.flips
          ? 'Yutdingiz! Davom etasizmi?'
          : 'O‘zingiz tanlang! Tojmi yoki Raqammi?',
      board: '<div class="coin' + (g.flipping ? ' flip' : '') + '"><span>' + face + '</span></div>',
      controls: modes + k.row(pick) + k.row(actions),
    };
  },
  move(g, n, k) {
    if (n < 2) {
      g.side = n;
      return k.draw();
    }
    if (n === 3 || n === 4) {
      if (!g.flips) g.mode = n - 3;
      return k.draw();
    }
    if (n === 5) return k.finishX(g.mult, 'Olindi · ' + k.x(g.mult));
    g.locked = true;
    g.result = k.rand(2);
    g.flipping = true;
    k.draw();
    k.later(900, () => {
      g.flipping = false;
      g.locked = false;
      if (g.result !== g.side) return k.finish(0, sides[g.result] + ' · omad kelmadi');
      g.mult *= STEP;
      g.flips++;
      if (g.mode === 0 || g.flips === 8) return k.finishX(g.mult, sides[g.result] + ' · topdingiz');
      k.draw();
    });
  },
};
