import { APP } from '../data/app.js';
import { logo, icon, $ } from './elements.js';
import { session } from '../core/session.js';
import { render } from '../core/render.js';

function intro() {
  const box = document.createElement('div');
  box.className = 'splash';
  box.innerHTML = '<div class="big">7</div>';
  document.body.append(box);
  setTimeout(() => {
    box.innerHTML =
      '<section>' +
      logo +
      '<div class="balls">' +
      [
        'sports_soccer',
        'sports_basketball',
        'sports_tennis',
        'sports_baseball',
        'sports_volleyball',
        'sports_cricket',
        'sports_handball',
        'sports_rugby',
      ]
        .map(icon)
        .join('') +
      '</div></section><small>Sevenbet v.' + APP.version + '</small>';
    const dots = box.querySelectorAll('i');
    [0, 800, 1359, 1484, 1826, 1826].forEach((t, i) =>
      setTimeout(() => (dots[i].className = 'lit'), t),
    );
  }, 460);
  setTimeout(() => {
    box.remove();
    if (!$('main')) {
      session.initial = true;
      render();
      setTimeout(() => {
        session.initial = false;
        if (session.page === 'home' && !session.tab) render(true);
      }, 520);
      $('main').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    }
  }, 2961);
}

export { intro };
