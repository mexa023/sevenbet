// Karta jangi: kimning kartasi katta bo‘ladi? Siz yoki Diler ×1.96, Durrang ×8.
const value = (c) => (c % 13 || 13);
const names = ['Siz', 'Durrang', 'Diler'];

export default {
  init(g, k) {
    g.deck = k.shuffle(k.seq(52));
  },
  view(g, k) {
    const open = g.you != null;
    return {
      info: open ? 'Siz ' + value(g.you) + ' · Diler ' + value(g.house) : 'Kim yutishini tanlang',
      board:
        '<div class="warRow"><small>Diler</small>' + (open ? k.cards([g.house]) : k.cards([0], true)) +
        '<small>Siz</small>' + (open ? k.cards([g.you]) : k.cards([0], true)) + '</div>',
      controls: names.map((t, i) => k.button(i, t)).join(''),
    };
  },
  move(g, n, k) {
    g.you = g.deck.pop();
    g.house = g.deck.pop();
    const a = value(g.you),
      b = value(g.house);
    const outcome = a > b ? 0 : a === b ? 1 : 2;
    k.finish(
      n === outcome ? (outcome === 1 ? 200 : 49) : 0,
      outcome === 1 ? 'Durrang' : names[outcome] + ' yutdi',
    );
  },
};
