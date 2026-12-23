// Yuqori-past: keyingi karta yuqorimi yoki pastmi. Har to‘g‘ri taxmin koeffitsiyentni ×1.35 oshiradi.
const rank = (c) => (c % 13) + 1;

export default {
  init(g, k) {
    g.deck = k.shuffle(k.seq(52));
    g.card = g.deck.pop();
    g.mult = 1;
    g.steps = 0;
  },
  view(g, k) {
    return {
      info: 'Koeffitsiyent · x' + g.mult.toFixed(2),
      board: k.cards([g.card]) + (g.prev != null ? '<small class="prevCard">Oldingi: ' + k.label(g.prev) + '</small>' : ''),
      controls: k.button(0, 'Yuqori') + k.button(1, 'Past') + k.button(2, 'Olish · x' + g.mult.toFixed(2)),
    };
  },
  move(g, n, k) {
    if (n === 2) return k.finish(Math.round(25 * g.mult), 'Olindi · x' + g.mult.toFixed(2));
    const next = g.deck.pop();
    g.prev = g.card;
    g.card = next;
    if (rank(next) === rank(g.prev)) return k.draw();
    const win = n === 0 ? rank(next) > rank(g.prev) : rank(next) < rank(g.prev);
    if (!win) return k.finish(0, 'Xato taxmin');
    g.mult *= 1.35;
    if (++g.steps === 6) return k.finish(Math.round(25 * g.mult), 'Olindi · x' + g.mult.toFixed(2));
    k.draw();
  },
};
