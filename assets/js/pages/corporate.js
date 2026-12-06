import { initIncentiveSimulator } from '../modules/incentives.js';

document.addEventListener('DOMContentLoaded', () => {
  initIncentiveSimulator();
  initLawCompareFilter();
});

function initLawCompareFilter() {
  const wrap = document.getElementById('lawCompareFilter');
  const table = document.getElementById('lawCompareTable');
  if (!wrap || !table) return;

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-compare-mode]');
    if (!btn) return;
    const mode = btn.dataset.compareMode;
    wrap.querySelectorAll('[data-compare-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    table.classList.toggle('is-diff-mode', mode === 'diff');
  });
}
