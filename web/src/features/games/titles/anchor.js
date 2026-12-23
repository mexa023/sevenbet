// Toj va langar: uchta belgili kubik. Tanlangan belgi har mos kelganda koeffitsiyent oshadi (×2, ×3, ×4).
const symbols = ['♠', '♥', '♦', '♣', '👑', '⚓'];

export default {
  init(g) {
    g.dice = [];
  },
  view(g, k) {
    return {
      info: 'Belgini tanlang',
      board:
        '<div class="symDice">' +
        [0, 1, 2]
          .map((i) => '<span class="die sym' + (g.dice.length && g.dice[i] === g.pick ? ' hitDie' : '') + '">' + (g.dice.length ? symbols[g.dice[i]] : '?') + '</span>')
          .join('') +
        '</div>',
      controls: '<div class="symPick">' + symbols.map((s, i) => k.button(i, s, 'symBtn')).join('') + '</div>',
    };
  },
  move(g, n, k) {
    g.pick = n;
    g.dice = [k.rand(6), k.rand(6), k.rand(6)];
    const count = g.dice.filter((d) => d === n).length;
    k.finish([0, 50, 75, 100][count], count ? count + ' ta mos keldi' : 'Mos kelmadi');
  },
};
