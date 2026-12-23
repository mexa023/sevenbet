import { session } from '../../core/session.js';
import { btn, app, $, icon, msg } from '../../ui/elements.js';
import { cover } from './cards.js';
import { games, rules } from '../../data/games.js';
import { themeStyle } from './stake.js';
import { scores, save, acct } from '../../core/storage.js';
import { payout, money } from './stake.js';
import { flip } from '../../core/helpers.js';
import { titles } from './titles/index.js';

const rand = (n) => Math.floor(Math.random() * n),
  seq = (n) => Array.from({ length: n }, (_, i) => i);
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    let j = rand(i + 1);
    [a[j], a[i]] = [a[i], a[j]];
  }
  return a;
}
function valid(g) {
  return session.gameState === g && session.page === 'media' && !g.ended;
}
function later(g, delay, f) {
  setTimeout(() => {
    if (valid(g)) f();
  }, delay);
}
function stopPlay() {
  session.gameState = null;
}
const button = (n, t, c = '') => btn('round:' + n, t, c || 'primary');
const grid = (n, cols, fn) =>
  '<div class="puzzle" style="--columns:' + cols + '">' + seq(n).map(fn).join('') + '</div>';
const cardLabel = (c) => 'A 2 3 4 5 6 7 8 9 10 J Q K'.split(' ')[c % 13] + '♠♣♥♦'[Math.floor(c / 13)];
// titles/ dagi o‘yinlar uchun yordamchilar (modullar dvigatelni import qilmaydi).
function kit(g) {
  return {
    rand,
    shuffle,
    seq,
    grid,
    button,
    label: cardLabel,
    cards: (list, hidden = false) =>
      hidden ? '<div class="poker">' + list.map(() => '<span class="pc back"></span>').join('') + '</div>' : hand(list),
    finish: (points, text) => finish(g, points, text),
    // Koeffitsiyent bo‘yicha yakun: x1 = garov qaytadi (25 ochko).
    finishX: (mult, text) => finish(g, mult * 25, text),
    row: (html) => '<div class="ctlRow">' + html + '</div>',
    x: (m) => 'x' + (Math.round(m * 100) / 100).toString(),
    later: (delay, fn) => later(g, delay, fn),
    draw: () => draw(g),
  };
}
function play() {
  app.classList.add('playing');
  const g = (session.gameState = {
    id: session.arg,
    n: 0,
    pts: 0,
    opened: [],
    matched: [],
    seq: [],
    locked: false,
    info: '',
    end: '',
    started: performance.now(),
  });
  if ([0, 10].includes(session.arg)) {
    g.values =
      session.arg === 0
        ? [10, 50, 20, 100, 5, 25, 15, 75]
        : ['0', '1', '2', '3', '4', '5', '6', '7'];
  }
  if (session.arg === 1) {
    g.startAt = g.started + 1300 + rand(2800);
    later(g, g.startAt - g.started, () => {
      g.ready = true;
      g.startAt = performance.now();
      draw(g);
    });
  }
  if (session.arg === 3) g.traps = seq(4).map(() => rand(3));
  if (session.arg === 4) g.deck = shuffle([0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5]);
  if (session.arg === 5) g.max = 2000 + rand(5000);
  if (session.arg === 6) g.seq = seq(5).map(() => rand(4));
  if (session.arg === 7) g.target = rand(9);
  if (session.arg === 8 || session.arg === 9) g.reels = [0, 1, 2];
  if (session.arg === 11) g.dice = [0, 1];
  if (session.arg === 12) {
    g.deck = shuffle(seq(52));
    g.player = [g.deck.pop(), g.deck.pop()];
    g.house = [g.deck.pop(), g.deck.pop()];
  }
  if (session.arg === 14) g.deck = shuffle(['🗝', '🗝', '🗝', '💎', '💎', '💎', '💎', '💥', '💥']);
  if (session.arg === 15) g.draw = shuffle(seq(16)).slice(0, 6);
  titles[session.arg]?.init(g, kit(g));
  // O‘yin o‘yin oldi taxtasining o‘zida o‘ynaladi: sarlavha, garov va boshqaruv joyida qoladi.
  $('main').innerHTML =
    '<div class="gTable inPlay" style="' +
    themeStyle(session.arg) +
    '"><div class="gBoard"><span class="gBack">' +
    cover(session.arg) +
    '</span><div class="gTitle" id="gStatus"></div><div class="gSide">' +
    btn('rules', icon('help_outline'), '', 'Qoidalar') +
    '</div><div id="playzone"></div><div class="gStake">Garov · ' +
    money(session.stakeNow || 0) +
    '</div></div><div id="gControls"></div><p class="gHint">' +
    rules[session.arg] +
    '</p></div>';
  balance();
  $('main').scrollTop = 0;
  draw(g);
  launch();
  if (session.arg === 6) flash(g);
  if ([2, 5, 7, 9, 13].includes(session.arg)) tickGame(g);
}
// O‘yin ochilishidagi qisqa yuklanish ekrani (fishka va foiz). Bosishlarni to‘smaydi.
const chip =
  '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="currentColor"/>' +
  Array.from(
    { length: 8 },
    (_, k) =>
      '<rect x="44" y="3" width="12" height="15" rx="2" fill="var(--launch)" transform="rotate(' +
      k * 45 +
      ' 50 50)"/>',
  ).join('') +
  '<circle cx="50" cy="50" r="31" fill="var(--launch)"/><circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="6 5"/></svg>';
function launch() {
  const el = document.createElement('div');
  el.className = 'launch';
  el.innerHTML = chip + '<b>0%</b>';
  $('main').append(el);
  let p = 0;
  const t = setInterval(() => {
    p = Math.min(100, p + 9 + Math.floor(Math.random() * 8));
    el.lastChild.textContent = p + '%';
    if (p < 100) return;
    clearInterval(t);
    el.classList.add('done');
    setTimeout(() => el.remove(), 260);
  }, 70);
}
function finish(g, points, t) {
  if (!valid(g)) return;
  g.ended = true;
  const exact = Math.max(0, points);
  g.pts = Math.round(exact);
  g.end = t;
  g.locked = false;
  scores.points += g.pts;
  scores.rounds++;
  scores.records[g.id] = Math.max(scores.records[g.id] || 0, g.pts);
  g.stake = session.stakeNow || 0;
  g.win = payout(exact, g.stake);
  acct.funds += g.win;
  scores.recent.unshift({ id: g.id, points: g.pts, text: t, win: g.win });
  scores.recent = scores.recent.slice(0, 20);
  save();
  draw(g);
}
function flash(g) {
  g.locked = true;
  g.lit = -1;
  draw(g);
  g.seq.forEach((v, i) => {
    later(g, 450 + 650 * i, () => {
      g.lit = v;
      draw(g);
    });
    later(g, 930 + 650 * i, () => {
      g.lit = -1;
      draw(g);
    });
  });
  later(g, 450 + 650 * g.seq.length, () => {
    g.locked = false;
    draw(g);
  });
}
const sym = ['💎', '👑', '🔔', '⭐', '🍒', '🍋', '🍇', '🍉'];
function handTotal(hand) {
  let n = 0,
    aces = 0;
  for (const c of hand) {
    let v = (c % 13) + 1;
    if (v === 1) aces++;
    n += Math.min(10, v);
  }
  return aces && n <= 11 ? n + 10 : n;
}
// Haqiqiy karta ko‘rinishi: burchakda qiymat, o‘rtada katta belgi; yopiq karta naqshli.
function hand(hand, hide = false) {
  return (
    '<div class="poker">' +
    hand
      .map((v, j) => {
        if (j && hide) return '<span class="pc back"></span>';
        const r = 'A 2 3 4 5 6 7 8 9 10 J Q K'.split(' ')[v % 13],
          suit = '♠♣♥♦'[Math.floor(v / 13)];
        return (
          '<span class="pc' + (v >= 26 ? ' redSuit' : '') + '"><i>' + r + '<br>' + suit + '</i><b>' + suit +
          '</b><i class="rot">' + r + '<br>' + suit + '</i></span>'
        );
      })
      .join('') +
    '</div>'
  );
}
function draw(g) {
  const z = $('#playzone');
  if (!z || g !== session.gameState) return;
  let board = '',
    controls = '',
    info = g.info,
    id = g.id;
  if (titles[id]) ({ info, board, controls } = titles[id].view(g, kit(g)));
  else if (id === 0 || id === 10) {
    board =
      '<div class="wheelBox"><div id="wheel" class="' +
      (id === 0 ? 'goldWheel' : 'redWheel') +
      '" style="transform:rotate(' +
      (g.angle || 0) +
      'deg)">' +
      g.values
        .map((x, i) => '<span style="transform:rotate(' + 45 * i + 'deg)">' + x + '</span>')
        .join('') +
      '</div></div>';
    controls =
      id === 0
        ? button(0, 'Aylantirish')
        : button(0, 'Qizil', 'rose') + button(1, 'Qora', 'onyx') + button(2, 'Yashil', 'emerald');
  } else if (id === 1) {
    board = button(
      0,
      icon('bolt') + (g.ready ? 'Bosing!' : 'Kuting…'),
      'reflex ' + (g.ready ? 'ready' : ''),
    );
    info = 'Yashin yoqilganda bosing';
  } else if (id === 2 || id === 13) {
    board =
      '<div class="track"><div class="goal"></div><span id="moving">' +
      (id === 2 ? '🏀' : '🐟') +
      '</span></div>';
    info =
      'Urinish ' +
      Math.min(g.n + 1, id === 2 ? 3 : 5) +
      ' / ' +
      (id === 2 ? 3 : 5) +
      ' · ' +
      g.pts +
      ' ochko';
    controls = button(0, id === 2 ? 'Otish' : 'Tutish');
  } else if (id === 3) {
    board = grid(12, 3, (i) => {
      let lvl = 3 - Math.floor(i / 3),
        pos = i % 3;
      return button(
        i,
        g.ended && g.traps[lvl] === pos ? '💥' : g.opened.includes(i) ? '💎' : '◆',
        lvl === g.n ? 'tile lit' : 'tile',
      );
    });
    controls = button(15, 'Saqlash · ' + g.pts);
    info = 'Yorqin qatordan tosh tanlang';
  } else if (id === 4) {
    board = grid(12, 4, (i) =>
      button(
        i,
        g.ended || g.opened.includes(i) || g.matched.includes(i) ? sym[g.deck[i]] : '?',
        g.matched.includes(i) ? 'tile lit' : 'tile',
      ),
    );
    info = g.n + ' urinish · ' + g.matched.length / 2 + ' juft';
  } else if (id === 5) {
    board =
      '<div class="flight"><div id="rocket">🚀</div><strong id="meter">' +
      g.pts +
      '</strong></div>';
    controls = button(0, 'Qo‘nish');
    info = 'Raketa uchmoqda';
  } else if (id === 6) {
    board = grid(4, 2, (i) =>
      button(i, ['♦', '●', '▲', '★'][i], 'tile tone' + i + (g.lit === i ? ' lit' : '')),
    );
    info = g.locked ? 'Ranglarni eslab qoling' : 'Ketma-ketlik · ' + g.n + ' / 5';
  } else if (id === 7) {
    board = grid(9, 3, (i) => button(i, i === g.target ? '⭐' : '·', 'tile'));
    info = '<span id="clock">10</span> soniya · ' + g.pts + ' ochko';
  } else if (id === 8 || id === 9) {
    board =
      '<div class="reels">' +
      g.reels
        .map((x, i) => '<span id="reel' + i + '">' + sym[x + (id === 9 ? 4 : 0)] + '</span>')
        .join('') +
      '</div>';
    controls = button(0, id === 8 ? 'Aylantirish' : 'To‘xtatish · ' + (g.n + 1) + '/3');
  } else if (id === 11) {
    board = '<div class="diceFace">' + g.dice.map((v) => '⚀⚁⚂⚃⚄⚅'[v]).join(' ') + '</div>';
    controls = button(0, '< 7') + button(1, '7') + button(2, '> 7');
  } else if (id === 12) {
    board =
      'Diler ' +
      (g.ended ? handTotal(g.house) : '') +
      hand(g.house, !g.ended) +
      'Siz · ' +
      handTotal(g.player) +
      hand(g.player);
    controls = button(0, 'Karta olish') + button(1, 'To‘xtash');
  } else if (id === 14) {
    board = grid(9, 3, (i) =>
      button(
        i,
        g.ended || g.opened.includes(i) ? g.deck[i] : '🎁',
        'tile ' + (g.opened.includes(i) ? 'lit' : ''),
      ),
    );
    controls = button(15, 'Saqlash · ' + g.pts);
  } else if (id === 15) {
    board = grid(16, 4, (i) =>
      button(
        i,
        i + 1,
        'tile ' +
          (g.opened.includes(i) ? 'lit ' : '') +
          (g.ended && g.draw.includes(i) ? 'hit' : ''),
      ),
    );
    controls = button(16, 'Natija · ' + g.opened.length + '/4');
  }
  $('#gStatus').innerHTML = g.ended
    ? g.win > g.stake
      ? 'TABRIKLAYMIZ!'
      : g.win === g.stake && g.win
        ? 'GAROV QAYTDI'
        : 'YANA BIR BOR URINIB KO‘RING!'
    : info || games[id];
  z.innerHTML =
    '<div class="gameBoard">' +
    board +
    '</div>' +
    (g.ended
      ? '<div class="reward band ' +
        (g.win > g.stake ? 'won' : '') +
        '"><b>' +
        (g.win ? 'YUTUQ · ' + money(g.win) : 'OMADSIZLIK') +
        '</b><div>' +
        g.end +
        '</div><small>+' +
        g.pts +
        ' ochko</small></div>'
      : '');
  $('#gControls').innerHTML = g.ended
    ? '<div class="gQuick">' +
      ['MIN', 'X2', 'X/2', 'MAX'].map((t, k) => btn('stake:' + k, t)).join('') +
      '</div><div class="gPlayRow">' +
      btn('stakePick', icon('toll'), 'gRound', 'Garov') +
      btn('play', icon('play_arrow'), 'gPlay', 'Yana o‘ynash') +
      btn('gHistory', icon('history'), 'gRound', 'Tarix') +
      '</div>'
    : '<div class="gameCtrl">' + controls + '</div>';
  balance();
}
// Sarlavhadagi demo balans garov yechilganda va yutuq qo‘shilganda yangilanadi.
function balance() {
  const el = $('.gBal b');
  if (el) el.textContent = money(acct.funds);
}
function tickGame(g) {
  if (!valid(g)) return;
  let t = performance.now() - g.started;
  if (g.id === 2 || g.id === 13) {
    g.pos = 50 + 45 * Math.sin(t / (g.id === 2 ? 375 : 490) - Math.PI / 2);
    $('#moving').style.left = g.pos + '%';
  }
  if (g.id === 5) {
    g.pts = Math.floor(t / 45);
    $('#rocket').style.bottom = Math.min(78, t / 88) + '%';
    $('#meter').textContent = g.pts;
    if (t >= g.max) return finish(g, 0, 'Yoqilg‘i tugadi');
  }
  if (g.id === 7) {
    $('#clock').textContent = Math.max(0, Math.ceil(10 - t / 1000));
    if (t >= 10000) return finish(g, g.pts, g.pts / 5 + ' yulduz');
  }
  if (g.id === 9)
    for (let j = g.n; j < 3; j++) {
      const v = (Math.floor(t / (145 + j * 25)) + j) % 4;
      if (v !== g.reels[j]) {
        g.reels[j] = v;
        $('#reel' + j).textContent = sym[v + 4];
      }
    }
  requestAnimationFrame(() => tickGame(g));
}
function reelsEnd(g) {
  let n = new Set(g.reels).size;
  finish(g, [0, 100, 25, 0][n], ['', 'Uchta bir xil belgi!', 'Juftlik!', 'Turli belgilar'][n]);
}
function move(i) {
  const g = session.gameState;
  if (!g || !valid(g) || g.locked) return;
  let id = g.id;
  if (titles[id]) return titles[id].move(g, i, kit(g));
  if (id === 0 || id === 10) {
    const pick = rand(8);
    g.angle = 1800 - 45 * pick;
    g.locked = true;
    $('#wheel').style.transform = 'rotate(' + g.angle + 'deg)';
    later(g, 2100, () => {
      let color = pick === 0 ? 2 : pick % 2 ? 0 : 1;
      finish(
        g,
        id === 0 ? g.values[pick] : color === i ? (i === 2 ? 100 : 20) : 0,
        id === 0 ? 'Omad g‘ildiragi' : pick + ' · ' + ['Qizil', 'Qora', 'Yashil'][color],
      );
    });
    return;
  }
  if (id === 1) {
    let ms = Math.round(performance.now() - g.startAt);
    return finish(
      g,
      g.ready ? Math.max(1, 100 - Math.floor(ms / 10)) : 0,
      g.ready ? ms + ' ms' : 'Erta bosdingiz',
    );
  }
  if (id === 2 || id === 13) {
    if (Math.abs(g.pos - 50) <= 12) g.pts += id === 2 ? 25 : 15;
    if (++g.n === (id === 2 ? 3 : 5))
      return finish(g, g.pts, g.pts ? 'Nishonga tegdi' : 'Yana urinib ko‘ring');
    g.locked = true;
    later(g, 300, () => (g.locked = false));
  }
  if (id === 3 || id === 14) {
    if (i === 15) return finish(g, g.pts, 'Ochkolar saqlandi');
    if (g.opened.includes(i) || (id === 3 && 3 - Math.floor(i / 3) !== g.n)) return;
    g.opened.push(i);
    if (id === 3 ? g.traps[g.n] === i % 3 : g.deck[i] === '💥') return finish(g, 0, 'Tuzoq!');
    g.n++;
    g.pts += id === 3 ? 10 * g.n : g.deck[i] === '🗝' ? 30 : 10;
    if (id === 3 ? g.n === 4 : g.opened.filter((k) => g.deck[k] === '🗝').length === 3)
      return finish(g, g.pts + 50, 'Xazina topildi!');
  }
  if (id === 4) {
    if (g.opened.includes(i) || g.matched.includes(i)) return;
    g.opened.push(i);
    if (g.opened.length === 2) {
      g.n++;
      if (g.deck[i] === g.deck[g.opened[0]]) {
        g.matched.push(...g.opened);
        g.opened = [];
        if (g.matched.length === 12)
          return finish(g, Math.max(10, 160 - 8 * g.n), g.n + ' urinish');
      } else {
        g.locked = true;
        later(g, 700, () => {
          g.opened = [];
          g.locked = false;
          draw(g);
        });
      }
    }
  }
  if (id === 5) return finish(g, g.pts, 'Raketa qo‘ndi');
  if (id === 6) {
    if (g.seq[g.n] !== i) return finish(g, g.n * 10, 'Ketma-ketlik uzildi');
    if (++g.n === 5) return finish(g, 100, 'Barchasi to‘g‘ri!');
  }
  if (id === 7 && i === g.target) {
    g.pts += 5;
    g.target = (g.target + 1 + rand(8)) % 9;
  }
  if (id === 8 || id === 11) {
    g.locked = true;
    let step = 0;
    const roll = () => {
      if (id === 8) g.reels = seq(3).map(() => rand(4));
      else g.dice = [rand(6), rand(6)];
      draw(g);
      if (++step < 12) return later(g, 75, roll);
      if (id === 8) return reelsEnd(g);
      const sum = g.dice[0] + g.dice[1] + 2;
      finish(
        g,
        (sum < 7 ? 0 : sum === 7 ? 1 : 2) === i ? (i === 1 ? 70 : 25) : 0,
        'Yig‘indi · ' + sum,
      );
    };
    roll();
    return;
  }
  if (id === 9 && ++g.n === 3) return reelsEnd(g);
  if (id === 12) {
    if (i === 0) g.player.push(g.deck.pop());
    const user = handTotal(g.player);
    if (user > 21) return finish(g, 0, '21 dan oshdi');
    if (i === 1 || user === 21) {
      while (handTotal(g.house) < 17) g.house.push(g.deck.pop());
      const dealer = handTotal(g.house);
      return finish(
        g,
        dealer === user ? 5 : dealer > 21 || user > dealer ? 35 : 0,
        'Siz ' + user + ' · Diler ' + dealer,
      );
    }
  }
  if (id === 15) {
    if (i === 16) {
      if (g.opened.length !== 4) return msg('4 ta son tanlang');
      let count = g.opened.filter((x) => g.draw.includes(x)).length;
      return finish(g, count * 25, count + ' ta mos keldi');
    }
    if (g.opened.length < 4 || g.opened.includes(i)) flip(g.opened, i);
  }
  draw(g);
}

export { play, move };
