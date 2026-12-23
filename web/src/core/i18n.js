import { lexicon, patterns } from '../data/lexicon.js';
import { pref } from './storage.js';

// pref.locale: 0 — English, 1 — Русский, 2 (standart) — O‘zbekcha.
const table = new Map(lexicon.map((row) => [row[0], row]));
const locale = () => pref.locale ?? 2;
const codes = ['en', 'ru', 'uz'];

function exact(text, l) {
  const row = table.get(text);
  if (row) return row[l + 1];
  for (const [re, ...out] of patterns) if (re.test(text)) return text.replace(re, out[l]);
  return null;
}
// "Futbol. Angliya Chempionati. Premyer liga" yoki "Sevenbet · Demo" kabi
// qo‘shma matnlarni qismlarga bo‘lib tarjima qiladi.
function compound(text, l, depth = 0) {
  const done = exact(text, l);
  if (done != null) return done;
  if (depth > 1) return null;
  for (const sep of [' · ', '. ', ' – ', ', ']) {
    if (!text.includes(sep)) continue;
    let changed = false;
    const parts = text.split(sep).map((part) => {
      const out = compound(part, l, depth + 1);
      if (out == null) return part;
      changed = true;
      return out;
    });
    if (changed) return parts.join(sep);
  }
  return null;
}
function t(text) {
  const l = locale();
  if (l === 2 || !text) return text;
  const word = text.trim();
  const out = word && compound(word, l);
  return out == null ? text : text.replace(word, out);
}

const ATTRS = ['placeholder', 'aria-label', 'title'];
function translate(root) {
  if (locale() === 2 || !root) return;
  if (root.nodeType === Node.TEXT_NODE) {
    const next = t(root.data);
    if (next !== root.data) root.data = next;
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement?.closest('svg,style,script,input,textarea')) continue;
    const next = t(node.data);
    if (next !== node.data) node.data = next;
  }
  for (const el of [root, ...root.querySelectorAll('[placeholder],[aria-label],[title]')])
    for (const a of ATTRS) {
      const v = el.getAttribute?.(a);
      if (v) {
        const next = t(v);
        if (next !== v) el.setAttribute(a, next);
      }
    }
}

// Render, dialog va xabarlar qayerda yaratilmasin, DOM o‘zgarishi bilan tarjima qilinadi.
// Mikrotopshiriqda bajariladi, shuning uchun ekranga o‘zbekcha matn chizilmaydi.
function watch(root = document.body) {
  document.documentElement.lang = codes[locale()];
  new MutationObserver((list) => {
    if (locale() === 2) return;
    for (const m of list) {
      if (m.type === 'characterData') translate(m.target);
      else m.addedNodes.forEach(translate);
    }
  }).observe(root, { childList: true, subtree: true, characterData: true });
}
function applyLocale() {
  document.documentElement.lang = codes[locale()];
  translate(document.body);
}

export { t, translate, watch, applyLocale };
