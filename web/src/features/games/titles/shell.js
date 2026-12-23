// Uch stakan: 1 shar (×2.91) yoki 2 shar (×1.45) tanlang, “Aralashtirish”dan keyin sharni toping.
// round: 0–2 stakan · 10 bitta shar · 11 ikkita shar · 12 Aralashtirish
const cup =
  '<svg viewBox="0 0 60 64" class="cupSvg"><path d="M14 8h32l-5 46H19z" fill="#b8323a"/><path d="M11 4h38v7H11z" fill="#e0525a"/><path d="M19 20h22" stroke="#ffd36b" stroke-width="3"/></svg>';
const modes = [
  ['1 shar', 2.91],
  ['2 shar', 1.45],
];

export default {
  init(g) {
    g.balls = 1;
    g.stage = 0; // 0 tanlov, 1 aralashmoqda, 2 stakan tanlash, 3 ochildi
    g.pick = -1;
  },
  view(g, k) {
    const open = (i) => g.stage === 3 && (i === g.pick || g.hidden.includes(i));
    const cups = [0, 1, 2]
      .map((i) =>
        k.button(
          i,
          '<span class="cupLift' + (open(i) ? ' up' : '') + (g.stage === 1 ? ' shuffle s' + i : '') + '">' + cup + '</span>' +
            (open(i) && g.hidden.includes(i) ? '<i class="ball"></i>' : ''),
          'cupBtn',
        ),
      )
      .join('');
    const controls =
      g.stage === 0
        ? k.row(modes.map(([t, m], j) => k.button(10 + j, t + '<small>' + k.x(m) + '</small>', g.balls === j + 1 ? 'sel' : '')).join('')) +
          k.row(k.button(12, 'Aralashtirish', 'go'))
        : k.row([0, 1, 2].map((i) => k.button(i, i + 1 + '-stakan')).join(''));
    return {
      info: ['Sharlar sonini tanlang', 'Aralashtirilmoqda…', 'Shar qaysi stakan ostida?', 'Ochilmoqda…'][g.stage],
      board: '<div class="cups">' + cups + '</div>',
      controls,
    };
  },
  move(g, n, k) {
    if (n === 10 || n === 11) {
      if (g.stage === 0) g.balls = n - 9;
      return k.draw();
    }
    if (n === 12 && g.stage === 0) {
      g.hidden = k.shuffle([0, 1, 2]).slice(0, g.balls);
      g.stage = 1;
      g.locked = true;
      k.draw();
      return k.later(1100, () => {
        g.locked = false;
        g.stage = 2;
        k.draw();
      });
    }
    if (n > 2 || g.stage !== 2) return;
    g.pick = n;
    g.stage = 3;
    g.locked = true;
    k.draw();
    const win = g.hidden.includes(n);
    k.later(700, () =>
      win ? k.finishX(modes[g.balls - 1][1], 'Shar topildi') : k.finish(0, 'Shar ' + (g.hidden[0] + 1) + '-stakanda'),
    );
  },
};
