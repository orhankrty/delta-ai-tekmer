import { COMPANY_SECTORS, COMPANIES_DATA } from '../data/companies.js';
import { normalizeText } from '../core/utils.js';
import { observeMotionElements } from './motion.js';
import { refreshKineticBindings } from './kinetic.js';

document.addEventListener('DOMContentLoaded', initCompanyDirectory);

function initCompanyDirectory() {
  const filtersContainer = document.getElementById('sectorFilters');
  const grid = document.getElementById('companiesGrid');
  const searchInput = document.getElementById('companySearch');
  const clearBtn = document.getElementById('companySearchClear');
  const distBar = document.getElementById('sectorDistBar');
  const countEl = document.getElementById('companyCount');
  const emptyState = document.getElementById('companiesEmpty');
  const resetBtn = document.getElementById('resetCompanyFilters');
  const sortButtons = Array.from(document.querySelectorAll('[data-company-sort]'));
  if (!filtersContainer || !grid) return;

  let activeSector = 'all';
  let activeSort = 'default';
  let query = '';

  const sectorCount = (id) =>
    id === 'all' ? COMPANIES_DATA.length : COMPANIES_DATA.filter((c) => c.sector === id).length;

  filtersContainer.innerHTML = COMPANY_SECTORS.map(
    (sec) => `
      <button type="button" class="sector-filter-btn" data-sector="${sec.id}" aria-pressed="${sec.id === 'all'}">
        <span>${sec.label}</span>
        <span class="media-filter-count" data-no-i18n>${sectorCount(sec.id)}</span>
      </button>`
  ).join('');

  if (distBar) {
    const sectorsOnly = COMPANY_SECTORS.filter((s) => s.id !== 'all');
    const trackHtml = sectorsOnly
      .map((sec, idx) => {
        const cnt = sectorCount(sec.id);
        const pct = Math.round((cnt / Math.max(1, COMPANIES_DATA.length)) * 100);
        const growClass = `seg-grow-${Math.min(6, Math.max(1, cnt))}`;
        return `<button type="button" class="sector-share-seg sector-share-seg--t${idx % 6} ${growClass}" data-dist-sector="${sec.id}" aria-pressed="false" aria-label="${sec.label} %${pct}" title="${sec.label} • %${pct}"></button>`;
      })
      .join('');
    const legendHtml = sectorsOnly
      .map((sec, idx) => {
        const cnt = sectorCount(sec.id);
        const pct = Math.round((cnt / Math.max(1, COMPANIES_DATA.length)) * 100);
        return `
          <button type="button" class="sector-share-key" data-dist-sector="${sec.id}" aria-pressed="false">
            <span class="sector-share-dot sector-share-seg--t${idx % 6}" aria-hidden="true"></span>
            <span>${sec.label}</span>
            <span class="sector-share-pct" data-no-i18n>%${pct}</span>
          </button>`;
      })
      .join('');

    distBar.innerHTML = `<div class="sector-share-track" role="group" aria-label="Sektör oranları">${trackHtml}</div><div class="sector-share-legend">${legendHtml}</div>`;

    distBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dist-sector]');
      if (!btn) return;
      const targetSec = btn.dataset.distSector;
      activeSector = activeSector === targetSec ? 'all' : targetSec;
      syncFilterButtons();
      render();
    });
  }

  const syncFilterButtons = () => {
    filtersContainer.querySelectorAll('[data-sector]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.sector === activeSector));
    });
    distBar?.querySelectorAll('[data-dist-sector]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.distSector === activeSector));
    });
  };

  const openCompanyModal = (companyId) => {
    const c = COMPANIES_DATA.find((item) => item.id === companyId);
    const modalEl = document.getElementById('companyDetailModal');
    if (!c || !modalEl) return;

    const iconEl = modalEl.querySelector('[data-cd-icon]');
    const nameEl = modalEl.querySelector('[data-cd-name]');
    const sectorEl = modalEl.querySelector('[data-cd-sector]');
    const stageEl = modalEl.querySelector('[data-cd-stage]');
    const summaryEl = modalEl.querySelector('[data-cd-summary]');
    const linkEl = modalEl.querySelector('[data-cd-website]');

    if (iconEl) iconEl.className = `bi ${c.icon}`;
    if (nameEl) nameEl.textContent = c.name;
    if (sectorEl) sectorEl.textContent = c.sectorLabel;
    if (stageEl) stageEl.textContent = c.stage;
    if (summaryEl) summaryEl.textContent = c.summary;
    if (linkEl) {
      linkEl.setAttribute('href', c.website);
      linkEl.setAttribute('aria-label', `${c.name} resmî duyurusunu yeni sekmede aç`);
    }

    window.bootstrap?.Modal?.getOrCreateInstance(modalEl)?.show();
  };

  const render = () => {
    const q = normalizeText(query.trim());
    if (clearBtn) clearBtn.hidden = !query.length;

    let filtered = COMPANIES_DATA.filter(
      (c) =>
        (activeSector === 'all' || c.sector === activeSector) &&
        (!q ||
          normalizeText(c.name).includes(q) ||
          normalizeText(c.sectorLabel).includes(q) ||
          normalizeText(c.stage).includes(q) ||
          normalizeText(c.summary).includes(q))
    );

    if (activeSort === 'az') {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'tr'));
    }

    if (countEl) countEl.textContent = `${filtered.length} odak alanı gösteriliyor (toplam ${COMPANIES_DATA.length})`;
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
              <div class="d-inline-flex align-items-center gap-2">
                <button type="button" class="company-detail-btn" data-open-company="${c.id}">
                  <span>İncele</span>
                  <i class="bi bi-arrows-angle-expand" aria-hidden="true"></i>
                </button>
                <a href="${c.website}" target="_blank" rel="noopener noreferrer" class="fw-semibold text-decoration-none d-inline-flex align-items-center gap-1" aria-label="${c.name} resmî duyurusunu yeni sekmede aç">
                  <span>Kaynak</span><i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
                </a>
              </div>
            </div>
          </article>
        </div>`
      )
      .join('');
    observeMotionElements(grid);
    refreshKineticBindings(grid);
  };

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-company]');
    if (btn) openCompanyModal(btn.dataset.openCompany);
  });

  filtersContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sector]');
    if (!btn) return;
    activeSector = btn.dataset.sector || 'all';
    syncFilterButtons();
    render();
  });

  sortButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSort = btn.dataset.companySort || 'default';
      sortButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      render();
    });
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value;
    render();
  });

  clearBtn?.addEventListener('click', () => {
    query = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    render();
  });

  resetBtn?.addEventListener('click', () => {
    activeSector = 'all';
    activeSort = 'default';
    query = '';
    if (searchInput) searchInput.value = '';
    sortButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.companySort === 'default')));
    syncFilterButtons();
    render();
    searchInput?.focus();
  });

  render();

  const deepCompany = new URLSearchParams(window.location.search).get('firma');
  if (deepCompany) {
    setTimeout(() => openCompanyModal(deepCompany), 380);
  }
}
