// Andar Bahar: joker kartasi bilan bir xil qiymatli karta qaysi tomonga birinchi tushadi? Topilsa ×1.96.
const sides = ['Andar', 'Bahar'];

export default {
  init(g, k) {
    g.deck = k.shuffle(k.seq(52));
    g.joker = g.deck.pop();
    g.piles = [[], []];
  },
  view(g, k) {
    const pile = (i) =>
      '<div class="abRow"><small>' + sides[i] + ' · ' + g.piles[i].length + '</small>' +
      (g.piles[i].length ? k.cards(g.piles[i].slice(-4)) : '<div class="poker"></div>') + '</div>';
    return {
      info: 'Joker · ' + k.label(g.joker),
      board: '<div class="abJoker">' + k.cards([g.joker]) + '</div>' + pile(0) + pile(1),
      controls: k.button(0, sides[0]) + k.button(1, sides[1]),
    };
  },
  move(g, n, k) {
    let side = 0;
    for (;;) {
      const c = g.deck.pop();
      side = g.piles[0].length === g.piles[1].length ? 0 : 1;
      g.piles[side].push(c);
      if (c % 13 === g.joker % 13 || !g.deck.length) break;
    }
    k.finish(side === n ? 49 : 0, sides[side] + ' yutdi');
  },
};
