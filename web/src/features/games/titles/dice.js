// Kubik dueli: qizil kubiklar — sizniki, qora — raqibniki. Ko‘p ochko yutadi (×1.96), durangda garov qaytadi.
const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
const sum = (a) => a.reduce((x, y) => x + y, 0);
const row = (t, list, rolling, cls) =>
  '<div class="diceRow"><small>' + t + '</small><div>' +
  (list.length ? list : [6, 6]).map((d) => '<span class="die ' + cls + (rolling ? ' roll' : '') + '">' + faces[d - 1] + '</span>').join('') +
  '</div></div>';

export default {
  init(g) {
    g.you = [];
    g.house = [];
  },
  view(g, k) {
    return {
      info: g.you.length ? 'Siz ' + sum(g.you) + ' · Raqib ' + sum(g.house) : 'Kubiklarni tashlang',
      board: row('Raqib', g.house, g.rolling, 'black') + row('Siz', g.you, g.rolling, 'red'),
      controls: k.button(0, 'Tashlash', 'go'),
    };
  },
  move(g, n, k) {
    g.locked = true;
    g.you = [k.rand(6) + 1, k.rand(6) + 1];
    g.house = [k.rand(6) + 1, k.rand(6) + 1];
    g.rolling = true;
    k.draw();
    k.later(700, () => {
      g.rolling = false;
      const a = sum(g.you),
        b = sum(g.house);
      k.finishX(a > b ? 1.96 : a === b ? 1 : 0, 'Siz ' + a + ' · Raqib ' + b);
    });
  },
};
