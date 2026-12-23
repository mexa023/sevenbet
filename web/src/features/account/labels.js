import { pref, acct } from '../../core/storage.js';
import { activeFunds } from './wallet.js';
import { app, $ } from '../../ui/elements.js';
import { session } from '../../core/session.js';
import { secRows } from './security.js';

function decorateAccount() {
  const balance = pref.out ? '0 сўм' : activeFunds();
  for (const el of app.querySelectorAll('.money b,.histHead strong,.credit')) {
    if (el.matches('.credit')) el.lastChild.textContent = balance;
    else el.textContent = balance;
  }
  if (session.page === 'settings') {
    if (pref.linked)
      $('[data-act="auth"] small').innerHTML = '<span class="badge13 ok13">✓</span> Ulangan';
    if (secRows().every((v) => v[4]))
      $('[data-act="security"] small').innerHTML =
        '<span class="badge13 ok13">✓</span> Profil himoyalangan';
  }
  if (session.page === 'menu' && session.menuTab === 0)
    $('[data-act="codes"] small').textContent = 'Promo ballar: ' + acct.bonus + ' PTS';
}

export { decorateAccount };
