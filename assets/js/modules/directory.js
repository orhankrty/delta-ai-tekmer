import { COMPANY_SECTORS, COMPANIES_DATA } from '../data/companies.js';
import { normalizeText } from '../core/utils.js';
import { observeMotionElements } from './motion.js';

document.addEventListener('DOMContentLoaded', initCompanyDirectory);

function initCompanyDirectory() {
  const filtersContainer = document.getElementById('sectorFilters');
  const grid = document.getElementById('companiesGrid');
  const searchInput = document.getElementById('companySearch');
  const countEl = document.getElementById('companyCount');
  const emptyState = document.getElementById('companiesEmpty');
  const resetBtn = document.getElementById('resetCompanyFilters');
  if (!filtersContainer || !grid) return;

  let activeSector = 'all';
  let query = '';

  filtersContainer.innerHTML = COMPANY_SECTORS.map(
    (sec) => `<button type="button" class="sector-filter-btn" data-sector="${sec.id}" aria-pressed="${sec.id === 'all'}">${sec.label}</button>`
  ).join('');

  const render = () => {
    const q = normalizeText(query.trim());
    const filtered = COMPANIES_DATA.filter(
      (c) =>
        (activeSector === 'all' || c.sector === activeSector) &&
        (!q || normalizeText(c.name).includes(q) || normalizeText(c.sectorLabel).includes(q) || normalizeText(c.summary).includes(q))
    );

    if (countEl) countEl.textContent = `${filtered.length} firma gösteriliyor (toplam ${COMPANIES_DATA.length})`;
    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }
    if (emptyState) emptyState.hidden = true;

    grid.innerHTML = filtered
      .map(
        (c, idx) => `
        <div class="col-md-6 col-lg-4 filter-pop-in pop-d${idx % 3}" data-reveal data-reveal-delay="${(idx % 3) * 55}">
          <article class="company-card">
            <div class="d-flex align-items-center gap-3">
              <div class="company-card__logo" aria-hidden="true"><i class="bi ${c.icon}"></i></div>
              <div>
                <h2 class="company-card__name">${c.name}</h2>
                <span class="badge rounded-pill text-bg-light border text-primary fw-medium">${c.sectorLabel}</span>
              </div>
            </div>
            <p class="company-card__desc">${c.summary}</p>
            <div class="company-card__meta">
              <span class="text-secondary fw-medium">${c.stage}</span>
              <a href="${c.website}" target="_blank" rel="noopener noreferrer" class="fw-semibold text-decoration-none d-inline-flex align-items-center gap-1" aria-label="${c.name} web sitesini yeni sekmede aç">
                <span>Web Sitesi</span><i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
              </a>
            </div>
          </article>
        </div>`
      )
      .join('');
    observeMotionElements(grid);
  };

  filtersContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sector]');
    if (!btn) return;
    activeSector = btn.dataset.sector || 'all';
    filtersContainer.querySelectorAll('[data-sector]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    render();
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value;
    render();
  });

  resetBtn?.addEventListener('click', () => {
    activeSector = 'all';
    query = '';
    if (searchInput) searchInput.value = '';
    filtersContainer.querySelectorAll('[data-sector]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sector === 'all')));
    render();
    searchInput?.focus();
  });

  render();
}
