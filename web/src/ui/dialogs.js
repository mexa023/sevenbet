import { app, btn } from './elements.js';
import { field } from './fields.js';

function sheetBox(label, html) {
  document.querySelector('.shade')?.remove();
  const node = document.createElement('div');
  node.className = 'shade';
  node.innerHTML =
    '<div class="drawer"><div class="handle"></div><h2>' + label + '</h2>' + html + '</div>';
  app.append(node);
  node.addEventListener('click', (e) => {
    if (e.target === node) node.remove();
  });
}

const gate = (title, text, action, label = 'Tasdiqlash') =>
  sheetBox(
    title,
    '<p class="explain">' +
      text +
      '</p>' +
      btn(action, label, 'primary') +
      field('dismiss', 'Bekor qilish'),
  );

export { sheetBox, gate };
