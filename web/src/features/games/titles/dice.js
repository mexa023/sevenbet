// Kubik dueli: siz va diler ikkitadan kubik tashlaydi. Yutish ×1.96, durrang garovni qaytaradi.
const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
const sum = (a) => a.reduce((x, y) => x + y, 0);
const row = (t, list, rolling) =>
  '<div class="diceRow"><small>' + t + '</small><div>' +
  (list.length ? list : [1, 1]).map((d) => '<span class="die' + (rolling ? ' roll' : '') + '">' + faces[d - 1] + '</span>').join('') +
  '</div></div>';

export default {
  init(g) {
    g.you = [];
    g.house = [];
  },
  view(g, k) {
    return {
      info: g.you.length ? 'Siz ' + sum(g.you) + ' · Diler ' + sum(g.house) : 'Kubiklarni tashlang',
      board: row('Diler', g.house, g.rolling) + row('Siz', g.you, g.rolling),
      controls: k.button(0, 'Tashlash'),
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
      k.finish(a > b ? 49 : a === b ? 25 : 0, 'Siz ' + a + ' · Diler ' + b);
    });
  },
};
