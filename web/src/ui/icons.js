import { glyphs } from '../data/theme.js';

const customIcons = {
  soccer:
    '<path d="M12 1.1a11 11 0 0 1 9.1 4.8l-4.4 2.4-4-2.8V1.2zm-1 .1v4.3l-4 2.8-4.2-2.4a11 11 0 0 1 8.2-4.7zM2.1 7l4.1 2.4 1.4 5L4 17.9A11 11 0 0 1 2.1 7zm19.8 0a11 11 0 0 1-1.7 11l-3.8-3.6 1.4-5zM12 6.6l4.3 3-1.6 4.9H9.3L7.7 9.6zM5 19l3.9-3.1h6.2L19 19a11 11 0 0 1-14 0z"/>',
  ball: '<path d="M1 11A11 11 0 0 1 11 1 12 12 0 0 0 23 13a11 11 0 0 1-10 10A12 12 0 0 0 1 11zm12-10a11 11 0 0 1 10 10A10 10 0 0 1 13 1zM1 13a10 10 0 0 1 10 10A11 11 0 0 1 1 13z"/>',
  puck: '<ellipse cx="12" cy="9" rx="11" ry="7.5"/><path d="M1 13q11 11 22 0v2.5c0 9.4-22 9.4-22 0z"/>',
  paddle:
    '<circle cx="19" cy="16" r="3.4"/><path d="M2 10C2-3 20-1 17 11l-3 4zM1 12l11 5-4-1-3 6-4-2 4-6z"/>',
  top: '<path fill-rule="evenodd" d="M12 0l2.5 3 3.6-1 .5 3.7 3.7.5-1 3.4 2.7 2.5-2.7 2.2 1 3.5-3.7.5-.5 3.7-3.6-1-2.5 3-2.4-3L6 22l-.6-3.7-3.7-.5 1-3.5L0 12l2.7-2.4-1-3.4 3.7-.5L6 2l3.6 1zM12 6l-1.8 3.7-4 .5 3 2.9-.75 4 3.55-2 3.6 2-.8-4 3-2.9-4-.5z"/>',
  cards:
    '<path d="M4 1h6L6 19H3V2z"/><path fill-rule="evenodd" d="M12 2l11 3-4 18-12-4zm3 7c-2-4-7 0-1 7 10-4 6-10 1-7"/>',
  dice: '<g transform="rotate(-16 9 9)"><rect x="1.5" y="1.5" width="15" height="15" rx="2" mask="url(#dicecut)"/><mask id="dicecut"><rect width="20" height="20" fill="white"/><g fill="black"><circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/></g></mask></g><path d="M19 8l5 1-4 14-13-3 12-4z"/>',
  menu: '<rect x="2" y="2" width="9" height="9" rx="1"/><circle cx="17.5" cy="6.5" r="4.5"/><rect x="2" y="13" width="9" height="9" rx="1"/><rect x="13" y="13" width="9" height="9" rx="1"/>',
  fire: '<path fill-rule="evenodd" d="M14 0c-1 6 8 7 7 15C20 27 1 26 3 13c1-3 4-5 4-8 4 2 3 6 3 6-1-5 1-9 4-11zm1 10c2 5-10 3-6 9 5 4 10-4 6-9"/>',
};
function paintIcon(k) {
  const key = ['cherries', 'spade', 'moneyPlus', 'moneyMinus', 'moneyRefresh', 'pinLock'].includes(
    k,
  )
    ? k
    : {
        sports_soccer: 'soccer',
        sports_tennis: 'ball',
        sports_hockey: 'puck',
        pingpong: 'paddle',
        brightness_7: 'top',
        style: 'cards',
        casino: 'dice',
        grid_view: 'menu',
        local_fire_department: 'fire',
      }[k];
  return key
    ? '<i aria-hidden="true"><svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">' +
        customIcons[key] +
        '</svg></i>'
    : '<i aria-hidden="true">' + String.fromCodePoint(glyphs[k] || glyphs.star) + '</i>';
}

Object.assign(customIcons, {
  cherries:
    '<path d="M12 6C6 8 3 6 2 2c6 0 9 0 11 3L18 1l1 2c-4 3-3 6-2 8a6 6 0 1 1-2 0c-1-2-1-4 0-6l-6 7a5 5 0 1 1-2-1z"/>',
  spade: '<path d="M12 1C9 6 1 8 2 14c0 5 6 6 9 2l-3 6h8l-3-6c3 4 9 3 9-2 1-6-7-8-10-13"/>',
  moneyPlus: walletPath('+'),
  moneyMinus: walletPath('-'),
  moneyRefresh: walletPath('r'),
  pinLock:
    '<path d="M7 10V6a5 5 0 1 1 10 0v4a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3m2-4h6a3 3 0 0 0-6 0M5 15h14a4 4 0 0 1 0 8H5a4 4 0 0 1 0-8"/><g fill="var(--canvas)"><circle cx="6" cy="19" r="1.5"/><circle cx="12" cy="19" r="1.5"/><circle cx="18" cy="19" r="1.5"/></g>',
});
function walletPath(mode) {
  return (
    '<path d="M4 2h12q3 0 3 3v3h-2V5H5a1 1 0 0 0 0 2h10v2a8 8 0 0 0-7 11H4q-3 0-3-3V5q0-3 3-3"/><circle cx="16.5" cy="16.5" r="6.5"/><path stroke="var(--canvas)" fill="none" stroke-width="2" d="' +
    (mode === 'r'
      ? 'M13 17a3.5 3.5 0 1 1 2 3m-3-5 1 3 3-1'
      : 'M13 16.5h7' + (mode === '+' ? 'M16.5 13v7' : '')) +
    '"/>'
  );
}

export { paintIcon };
