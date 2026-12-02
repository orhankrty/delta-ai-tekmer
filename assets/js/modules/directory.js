/**
 * Samsun TEKMER — Ekosistem Firmaları Canlı Arama & Sektör Filtre Modülü
 * Tam klavye erişilebilirliği + aria-live sonuç sayısı anonsu içerir.
 */

import { COMPANY_SECTORS, COMPANIES_DATA } from '../data/companies.js';
import { observeMotionElements } from './motion.js';

document.addEventListener('DOMContentLoaded', () => {
  initCompanyDirectory();
});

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
    (sec) => `
      <button
        type="button"
        class="sector-filter-btn"
        data-sector="${sec.id}"
        aria-pressed="${sec.id === 'all' ? 'true' : 'false'}"
      >${sec.label}</button>
    `
  ).join('');

  const normalize = (str) =>
    str
      .toLocaleLowerCase('tr-TR')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const render = () => {
    const q = normalize(query.trim());
    const filtered = COMPANIES_DATA.filter((c) => {
      const sectorMatch = activeSector === 'all' || c.sector === activeSector;
      const textMatch =
        !q ||
        normalize(c.name).includes(q) ||
        normalize(c.sectorLabel).includes(q) ||
        normalize(c.summary).includes(q);
      return sectorMatch && textMatch;
    });

    if (countEl) {
      countEl.textContent = `${filtered.length} firma gösteriliyor (toplam ${COMPANIES_DATA.length})`;
    }

    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    grid.innerHTML = filtered
      .map(
        (c, idx) => `
        <div class="col-md-6 col-lg-4 filter-pop-in" style="animation-delay:${(idx % 3) * 45}ms" data-reveal data-reveal-delay="${(idx % 3) * 55}">
          <article class="company-card">
            <div class="d-flex align-items-center gap-3">
              <div class="company-card__logo" aria-hidden="true">
                <i class="bi ${c.icon}"></i>
              </div>
              <div>
                <h2 class="company-card__name">${c.name}</h2>
                <span class="badge rounded-pill text-bg-light border text-primary fw-medium">${c.sectorLabel}</span>
              </div>
            </div>
            <p class="company-card__desc">${c.summary}</p>
            <div class="company-card__meta">
              <span class="text-secondary fw-medium">${c.stage}</span>
              <a
                href="${c.website}"
                target="_blank"
                rel="noopener noreferrer"
                class="fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
                aria-label="${c.name} web sitesini yeni sekmede aç"
              >
                <span>Web Sitesi</span>
                <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
              </a>
            </div>
          </article>
        </div>
      `
      )
      .join('');

    observeMotionElements(grid);
  };

  filtersContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sector]');
    if (!btn) return;
    activeSector = btn.dataset.sector || 'all';
    filtersContainer.querySelectorAll('[data-sector]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    render();
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      query = searchInput.value;
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeSector = 'all';
      query = '';
      if (searchInput) searchInput.value = '';
      filtersContainer.querySelectorAll('[data-sector]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.sector === 'all'));
      });
      render();
      searchInput?.focus();
    });
  }

  render();
}
