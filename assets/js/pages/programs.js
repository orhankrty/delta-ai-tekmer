import { PROGRAMS_TRACKS, PROGRAMS_FAQ } from '../data/programs.js';
import { observeMotionElements } from '../modules/motion.js';
import { refreshKineticBindings } from '../modules/kinetic.js';

const PROGRAM_STAGES = [
  { id: 'all', label: 'Tüm Programlar' },
  { id: 'early', label: 'Fikir & Ön Kuluçka', ids: ['girisimcilik-kampi', 'hackathon'] },
  { id: 'growth', label: 'Hızlandırma & Ölçek', ids: ['hizlandirma', 'workup-rise-leap'] },
  { id: 'mentor', label: 'Mentorluk & Ağ', ids: ['mentorluk', 'workup-rise-leap'] }
];

document.addEventListener('DOMContentLoaded', () => {
  initProgramFilters();
  renderFaq();
  observeMotionElements();
});

function initProgramFilters() {
  const filtersWrap = document.getElementById('programStageFilters');
  const grid = document.getElementById('programsGrid');
  if (!grid) return;

  let activeStage = 'all';

  if (filtersWrap) {
    filtersWrap.innerHTML = PROGRAM_STAGES.map((st) => {
      const count = st.id === 'all' ? PROGRAMS_TRACKS.length : st.ids.length;
      return `
        <button type="button" class="sector-filter-btn" data-program-stage="${st.id}" aria-pressed="${st.id === 'all'}">
          <span>${st.label}</span>
          <span class="media-filter-count">${count}</span>
        </button>`;
    }).join('');

    filtersWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-program-stage]');
      if (!btn) return;
      activeStage = btn.dataset.programStage || 'all';
      filtersWrap.querySelectorAll('[data-program-stage]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderProgramTracks(activeStage);
    });
  }

  renderProgramTracks(activeStage);
}

function renderProgramTracks(stageId = 'all') {
  const grid = document.getElementById('programsGrid');
  if (!grid) return;

  const stageObj = PROGRAM_STAGES.find((s) => s.id === stageId);
  const items = stageObj && stageObj.ids ? PROGRAMS_TRACKS.filter((p) => stageObj.ids.includes(p.id)) : PROGRAMS_TRACKS;

  grid.innerHTML = items
    .map((p, idx) => {
      const fullSpan = items.length % 2 === 1 && idx === items.length - 1;
      return `
      <div class="col-md-6 ${fullSpan ? 'col-lg-12' : 'col-lg-6'} filter-pop-in pop-d${idx % 3}" data-reveal data-reveal-delay="${(idx % 2) * 80}">
        <article id="${p.id}" class="program-card">
          <div class="program-card__header">
            <div class="program-card__icon" aria-hidden="true">
              <i class="bi ${p.icon}"></i>
            </div>
            <div class="text-end">
              <span class="badge rounded-pill text-bg-primary px-3 py-2">${p.badge}</span>
              <div class="small text-secondary mt-1 fw-medium">${p.duration}</div>
            </div>
          </div>

          <h2 class="h4 fw-bold mb-2">${p.title}</h2>
          <p class="text-secondary small mb-3 flex-grow-1">${p.description}</p>

          <ul class="list-unstyled d-flex flex-wrap gap-2 mb-4">
            ${p.outcomes
              .map(
                (o) =>
                  `<li class="badge rounded-pill text-bg-light border text-dark fw-medium px-3 py-2"><i class="bi bi-check2 text-info me-1" aria-hidden="true"></i>${o}</li>`
              )
              .join('')}
          </ul>

          <div>
            <a href="${p.ctaHref}" class="btn-tekmer btn-sm">
              <span>${p.ctaText}</span>
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </article>
      </div>`;
    })
    .join('');

  observeMotionElements(grid);
  refreshKineticBindings(grid);
}

function renderFaq() {
  const acc = document.getElementById('programsFaqAccordion');
  if (!acc) return;

  acc.innerHTML = PROGRAMS_FAQ.map(
    (item, i) => `
      <div class="accordion-item">
        <h3 class="accordion-header" id="heading-${item.id}">
          <button
            class="accordion-button ${i === 0 ? '' : 'collapsed'}"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapse-${item.id}"
            aria-expanded="${i === 0 ? 'true' : 'false'}"
            aria-controls="collapse-${item.id}"
          >
            ${item.question}
          </button>
        </h3>
        <div
          id="collapse-${item.id}"
          class="accordion-collapse collapse ${i === 0 ? 'show' : ''}"
          aria-labelledby="heading-${item.id}"
          data-bs-parent="#programsFaqAccordion"
        >
          <div class="accordion-body text-secondary small">
            ${item.answer}
          </div>
        </div>
      </div>
    `
  ).join('');
}
