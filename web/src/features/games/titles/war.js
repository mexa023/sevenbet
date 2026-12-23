// Karta jangi: “G‘alaba” va/yoki “Durrang”ga garov (garov tanlanganlar orasida teng bo‘linadi).
// G‘alaba ×2; teng chiqsa “Urush” (qo‘shimcha karta, yutsa ×3) yoki “Taslim” (×0.5). Durrang ×12.
// round: 0 G‘alaba · 1 Durrang · 5 Tarqatish · 6 Urush · 7 Taslim
const value = (c) => c % 13 || 13; // 2..13, Tuz = 13 (eng katta)
const bets = ['G‘alaba', 'Durrang'];

export default {
  init(g, k) {
    g.deck = k.shuffle(k.seq(52));
    g.bets = [true, false];
  },
  view(g, k) {
    const open = g.you != null;
    const board =
      '<div class="warRow"><small>Diler</small>' + (open ? k.cards(g.warHouse ? [g.house, g.warHouse] : [g.house]) : k.cards([0], true)) +
      '<small>Siz</small>' + (open ? k.cards(g.warYou ? [g.you, g.warYou] : [g.you]) : k.cards([0], true)) + '</div>';
    if (g.tie)
      return {
        info: 'Teng! Kurashasizmi yoki taslim bo‘lasizmi?',
        board,
        controls: k.row(k.button(6, 'Urush<small>x3</small>', 'go') + k.button(7, 'Taslim<small>x0.5</small>')),
      };
    return {
      info: 'G‘alaba va/yoki Durrangga garov tiking',
      board,
      controls:
        k.row(bets.map((t, i) => k.button(i, t + '<small>' + (i ? 'x12' : 'x2') + '</small>', g.bets[i] ? 'sel' : '')).join('')) +
        k.row(k.button(5, 'Tarqatish', 'go')),
    };
  },
  move(g, n, k) {
    const share = 1 / g.bets.filter(Boolean).length;
    if (n < 2 && g.you == null) {
      g.bets[n] = !g.bets[n];
      if (!g.bets.some(Boolean)) g.bets[n] = true;
      return k.draw();
    }
    if (n === 5 && g.you == null) {
      g.you = g.deck.pop();
      g.house = g.deck.pop();
      const a = value(g.you),
        b = value(g.house);
      const tieWin = g.bets[1] && a === b ? 12 * share : 0;
      g.tieWin = tieWin;
      if (a === b && g.bets[0]) {
        g.tie = true;
        return k.draw();
      }
      const total = (g.bets[0] && a > b ? 2 * share : 0) + tieWin;
      return k.finishX(total, a > b ? 'Siz yutdingiz' : a === b ? 'Durrang' : 'Diler yutdi');
    }
    if (g.tie && (n === 6 || n === 7)) {
      g.tie = false;
      if (n === 7) return k.finishX(0.5 * share + g.tieWin, 'Taslim bo‘ldingiz');
      g.warYou = g.deck.pop();
      g.warHouse = g.deck.pop();
      const win = value(g.warYou) >= value(g.warHouse);
      return k.finishX((win ? 3 * share : 0) + g.tieWin, win ? 'Urushda yutdingiz' : 'Urushda yutqazdingiz');
    }
  },
};
