// Wspólne funkcje dla wszystkich dem
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function toast(msg) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
}
function tabs() {
  $$('.side button[data-tab]').forEach(b => b.addEventListener('click', () => {
    $$('.side button[data-tab]').forEach(x => x.classList.toggle('on', x === b));
    $$('.tab').forEach(t => t.hidden = t.id !== b.dataset.tab);
  }));
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
const pick = a => a[Math.floor(Math.random() * a.length)];
const hhmm = (d = new Date()) => d.toTimeString().slice(0, 5);
document.addEventListener('DOMContentLoaded', tabs);
