// Uch stakan: shar uchta stakandan biri ostida. Topilsa ×2.88 (72 ochko).
const cup =
  '<svg viewBox="0 0 60 64" class="cupSvg"><path d="M14 8h32l-5 46H19z" fill="#b8323a"/><path d="M11 4h38v7H11z" rx="2" fill="#e0525a"/><path d="M19 20h22" stroke="#ffd36b" stroke-width="3"/></svg>';

export default {
  init(g, k) {
    g.ball = k.rand(3);
    g.pick = -1;
  },
  view(g, k) {
    const cups = [0, 1, 2]
      .map((i) =>
        k.button(
          i,
          '<span class="cupLift' + (g.pick >= 0 && (i === g.pick || i === g.ball) ? ' up' : '') + '">' + cup + '</span>' +
            (g.pick >= 0 && i === g.ball ? '<i class="ball"></i>' : ''),
          'cupBtn',
        ),
      )
      .join('');
    return {
      info: g.pick < 0 ? 'Shar qaysi stakan ostida?' : 'Ochilmoqda…',
      board: '<div class="cups">' + cups + '</div>',
      controls: k.button(0, '1-stakan') + k.button(1, '2-stakan') + k.button(2, '3-stakan'),
    };
  },
  move(g, n, k) {
    g.locked = true;
    g.pick = n;
    k.draw();
    k.later(700, () =>
      k.finish(n === g.ball ? 72 : 0, n === g.ball ? 'Shar topildi' : 'Shar ' + (g.ball + 1) + '-stakanda'),
    );
  },
};
