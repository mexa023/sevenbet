// Andar Bahar, ikki raund. 1-raund: Joker kartasining tusini toping (×3.7) yoki o‘tkazib yuboring.
// Yutgan bo‘lsangiz — yutuqni olish yoki uni 2-raundga tikish. 2-raund: Andar ×2 yoki Bahar ×2.1.
// round: 0–3 tus · 4 o‘tkazib yuborish · 5 yutuqni olish · 6 davom etish · 7 Andar · 8 Bahar
const sides = ['Andar', 'Bahar'],
  pay = [2, 2.1],
  suits = ['♠', '♣', '♥', '♦'];

export default {
  init(g, k) {
    g.deck = k.shuffle(k.seq(52));
    g.joker = g.deck.pop();
    g.piles = [[], []];
    g.stage = 1;
    g.bank = 1;
  },
  view(g, k) {
    const pile = (i) =>
      '<div class="abRow"><small>' + sides[i] + ' · ' + g.piles[i].length + '</small>' +
      (g.piles[i].length ? k.cards(g.piles[i].slice(-4)) : '<div class="poker"></div>') + '</div>';
    const joker = '<div class="abJoker"><small>Joker</small>' + k.cards([g.joker], g.stage === 1) + '</div>';
    const controls =
      g.stage === 1
        ? k.row(suits.map((s, i) => k.button(i, s + '<small>x3.7</small>', 'symBtn')).join('')) + k.row(k.button(4, 'O‘tkazib yuborish'))
        : g.stage === 2
          ? k.row(k.button(5, 'Yutuqni olish<small>' + k.x(g.bank) + '</small>', 'go') + k.button(6, 'Davom etish'))
          : k.row(sides.map((t, i) => k.button(7 + i, t + '<small>' + k.x(pay[i]) + '</small>')).join(''));
    return {
      info: ['', '1-raund: Joker tusini toping', 'Tus topildi! Olasizmi yoki davom etasizmi?', '2-raund: Andar yoki Bahar?'][g.stage],
      board: joker + pile(0) + pile(1),
      controls,
    };
  },
  move(g, n, k) {
    if (g.stage === 1 && n < 4) {
      if (Math.floor(g.joker / 13) !== n) return k.finish(0, 'Joker · ' + k.label(g.joker));
      g.bank = 3.7;
      g.stage = 2;
      return k.draw();
    }
    if (g.stage === 1 && n === 4) {
      g.stage = 3;
      return k.draw();
    }
    if (g.stage === 2 && n === 5) return k.finishX(g.bank, 'Joker tusi topildi');
    if (g.stage === 2 && n === 6) {
      g.stage = 3;
      return k.draw();
    }
    if (g.stage !== 3 || (n !== 7 && n !== 8)) return;
    let side = 0;
    for (;;) {
      const c = g.deck.pop();
      side = g.piles[0].length === g.piles[1].length ? 0 : 1;
      g.piles[side].push(c);
      if (c % 13 === g.joker % 13 || !g.deck.length) break;
    }
    const pick = n - 7;
    k.finishX(side === pick ? g.bank * pay[pick] : 0, sides[side] + ' yutdi');
  },
};
