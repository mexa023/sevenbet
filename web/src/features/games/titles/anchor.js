// Toj va langar: bir yoki bir nechta belgini tanlang (garov ular orasida teng bo‘linadi), “Tashlash”.
// Belgi 1 kubikda chiqsa ×2, 2 tasida ×3, 3 tasida ×4.
// round: 0–5 belgi · 9 Tashlash
const symbols = ['♠', '♥', '♦', '♣', '👑', '⚓'];

export default {
  init(g) {
    g.dice = [];
    g.picks = [4];
  },
  view(g, k) {
    return {
      info: g.picks.length + ' ta belgi tanlandi',
      board:
        '<div class="symDice">' +
        [0, 1, 2]
          .map((i) => '<span class="die sym' + (g.dice.length && g.picks.includes(g.dice[i]) ? ' hitDie' : '') + '">' + (g.dice.length ? symbols[g.dice[i]] : '?') + '</span>')
          .join('') +
        '</div>',
      controls:
        '<div class="symPick">' + symbols.map((s, i) => k.button(i, s, 'symBtn' + (g.picks.includes(i) ? ' sel' : ''))).join('') + '</div>' +
        k.row(k.button(9, 'Tashlash', 'go')),
    };
  },
  move(g, n, k) {
    if (n < 6) {
      g.picks = g.picks.includes(n) ? g.picks.filter((p) => p !== n) : [...g.picks, n];
      if (!g.picks.length) g.picks = [n];
      return k.draw();
    }
    if (n !== 9) return;
    g.dice = [k.rand(6), k.rand(6), k.rand(6)];
    const share = 1 / g.picks.length;
    let total = 0,
      hits = 0;
    for (const p of g.picks) {
      const c = g.dice.filter((d) => d === p).length;
      hits += c;
      if (c) total += (c + 1) * share;
    }
    k.finishX(total, hits ? hits + ' ta mos keldi' : 'Mos kelmadi');
  },
};
