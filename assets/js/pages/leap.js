import { LEAP_INVESTORS, INVESTUP_METRICS } from '../data/leap.js';
import { prefersReducedMotion } from '../core/utils.js';
import { observeMotionElements } from '../modules/motion.js';
import { refreshKineticBindings } from '../modules/kinetic.js';

const INVESTOR_GROUPS = [
  { id: 'all', label: 'Tüm Yatırımcılar', match: () => true },
  { id: 'ai-saas', label: 'Yapay Zeka & SaaS', match: (f) => /Yapay Zeka|SaaS|FinTech/i.test(f) },
  { id: 'deep-hw', label: 'Donanım & Sanayi', match: (f) => /Endüstriyel|Donanım|IoT/i.test(f) },
  { id: 'health-energy', label: 'Sağlık & Altyapı', match: (f) => /Enerji|Sağlık|Altyapı/i.test(f) }
];

document.addEventListener('DOMContentLoaded', () => {
  initInvestorFilters();
  renderInvestUpMetrics();
  observeMotionElements();

  if (typeof window.GLightbox !== 'undefined') {
    window.GLightbox({
      selector: '.glightbox',
      touchNavigation: true,
      loop: true,
      openEffect: prefersReducedMotion() ? 'none' : 'zoom'
    });
  }
});

function createInvestorPortrait(initials, idx) {
  const bgs = [['#061029', '#0e1d61'], ['#071836', '#0d3258'], ['#0c1a4b', '#192b75']];
  const [c1, c2] = bgs[idx % bgs.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260"><defs><linearGradient id="ig" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="260" fill="url(#ig)"/><path d="M200 24 L286 184 H114 Z" fill="none" stroke="#29bdf5" stroke-opacity="0.16" stroke-width="1.6"/><ellipse cx="200" cy="130" rx="145" ry="56" transform="rotate(-18 200 130)" fill="none" stroke="#29bdf5" stroke-opacity="0.28" stroke-width="2"/><circle cx="200" cy="122" r="46" fill="rgba(255,255,255,0.09)" stroke="#29bdf5" stroke-opacity="0.55" stroke-width="2"/><text x="200" y="135" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="700" font-size="32" fill="#ffffff">${initials}</text><text x="200" y="205" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="600" font-size="11" letter-spacing="1.8" fill="rgba(255,255,255,0.68)">Δ DELTA AI • LEAP NETWORK</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function initInvestorFilters() {
  const wrap = document.getElementById('investorFocusFilters');
  let activeGroup = 'all';

  if (wrap) {
    wrap.innerHTML = INVESTOR_GROUPS.map((g) => {
      const count = LEAP_INVESTORS.filter((inv) => g.match(inv.focus)).length;
      return `
        <button type="button" class="sector-filter-btn" data-inv-group="${g.id}" aria-pressed="${g.id === 'all'}">
          <span>${g.label}</span>
          <span class="media-filter-count">${count}</span>
        </button>`;
    }).join('');

    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-inv-group]');
      if (!btn) return;
      activeGroup = btn.dataset.invGroup || 'all';
      wrap.querySelectorAll('[data-inv-group]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderInvestors(activeGroup);
    });
  }

  renderInvestors(activeGroup);
}

function renderInvestors(groupId = 'all') {
  const grid = document.getElementById('leapInvestorsGrid');
  if (!grid) return;

  const group = INVESTOR_GROUPS.find((g) => g.id === groupId) || INVESTOR_GROUPS[0];
  const filtered = LEAP_INVESTORS.filter((inv) => group.match(inv.focus));

  grid.innerHTML = filtered
    .map(
      (inv, idx) => `
      <div class="col-md-6 col-lg-4 filter-pop-in pop-d${idx % 3}" data-reveal data-reveal-delay="${(idx % 3) * 70}">
        <article class="board-card">
          <div class="board-card__media ratio-16x10">
            <img src="${createInvestorPortrait(inv.initials, idx)}" alt="${inv.name} — ${inv.role}" width="400" height="260" loading="lazy" decoding="async">
            <span class="board-card__role-pill">${inv.role}</span>
          </div>
          <div class="board-card__body">
            <h3 class="board-card__name">${inv.name}</h3>
            <div class="board-card__org">${inv.organization}</div>
            <div class="mt-auto pt-2 border-top d-flex align-items-center justify-content-between small">
              <span class="text-secondary">Odak:</span>
              <span class="badge rounded-pill text-bg-light border text-primary">${inv.focus}</span>
            </div>
          </div>
        </article>
      </div>`
    )
    .join('');

  observeMotionElements(grid);
  refreshKineticBindings(grid);
}

function renderInvestUpMetrics() {
  const row = document.getElementById('investupMetricsRow');
  if (!row) return;
  row.innerHTML = INVESTUP_METRICS.map(
    (m) => `
      <div class="col-6 col-lg-3">
        <div class="investup-stat h-100">
          <div class="investup-stat__val" data-counter="${m.value}" data-suffix="${m.suffix}">${m.value}${m.suffix}</div>
          <div class="investup-stat__lbl">${m.label}</div>
        </div>
      </div>`
  ).join('');
}
