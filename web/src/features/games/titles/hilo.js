// Yuqori-past: to‘rt kartadan birini tanlang, keyingi karta yuqori (Hi) yoki past (Lo) bo‘lishini toping.
// Koeffitsiyent ehtimolga qarab tugmada ko‘rsatiladi. To‘g‘ri bo‘lsa — olish yoki davom etish.
// round: 0–3 karta tanlash · 4 Yuqori · 5 Past · 6 Yutuqni olish
const rank = (c) => (c % 13 === 0 ? 14 : (c % 13) + 1); // A eng yuqori
const odds = (r, up) => {
  const n = up ? 14 - r : r - 2;
  return n ? Math.round(((0.97 * 12) / n) * 100) / 100 : 0;
};

export default {
  init(g, k) {
    g.deck = k.shuffle(k.seq(52));
    g.hand = [g.deck.pop(), g.deck.pop(), g.deck.pop(), g.deck.pop()];
    g.card = null;
    g.mult = 1;
  },
  view(g, k) {
    if (g.card == null)
      return {
        info: 'Kartalardan birini tanlang',
        board: '<div class="hiloHand">' + g.hand.map((c, i) => k.button(i, k.cards([c]), 'pickCard')).join('') + '</div>',
        controls: k.row(g.hand.map((c, i) => k.button(i, k.label(c))).join('')),
      };
    const r = rank(g.card),
      hi = odds(r, true),
      lo = odds(r, false);
    return {
      info: 'Keyingi kartani toping! · ' + k.x(g.mult),
      board: k.cards([g.card]) + (g.prev != null ? '<small class="prevCard">Oldingi: ' + k.label(g.prev) + '</small>' : ''),
      controls:
        k.row(
          k.button(4, 'Yuqori<small>' + (hi ? k.x(hi) : '—') + '</small>', hi ? '' : 'off') +
            k.button(5, 'Past<small>' + (lo ? k.x(lo) : '—') + '</small>', lo ? '' : 'off'),
        ) + (g.mult > 1 ? k.row(k.button(6, 'Yutuqni olish · ' + k.x(g.mult), 'go')) : ''),
    };
  },
  move(g, n, k) {
    if (g.card == null) {
      if (n > 3) return;
      g.card = g.hand[n];
      return k.draw();
    }
    if (n === 6) return k.finishX(g.mult, 'Olindi · ' + k.x(g.mult));
    const r = rank(g.card),
      coef = odds(r, n === 4);
    if (!coef) return;
    const next = g.deck.pop();
    g.prev = g.card;
    g.card = next;
    if (rank(next) === r) return k.draw();
    const win = n === 4 ? rank(next) > r : rank(next) < r;
    if (!win) return k.finish(0, 'Xato taxmin');
    g.mult *= coef;
    if (!g.deck.length) return k.finishX(g.mult, 'Olindi · ' + k.x(g.mult));
    k.draw();
  },
};
