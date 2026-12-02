/**
 * Samsun TEKMER — Programlarımız Sayfa Modülü (Program Kartları & SSS Akordeonu)
 */

import { PROGRAMS_TRACKS, PROGRAMS_FAQ } from '../data/programs.js';
import { observeMotionElements } from '../modules/motion.js';

document.addEventListener('DOMContentLoaded', () => {
  renderProgramTracks();
  renderFaq();
  observeMotionElements();
});

function renderProgramTracks() {
  const grid = document.getElementById('programsGrid');
  if (!grid) return;

  grid.innerHTML = PROGRAMS_TRACKS.map(
    (p, idx) => `
      <div class="col-md-6 ${idx === 4 ? 'col-lg-12' : 'col-lg-6'}" data-reveal data-reveal-delay="${(idx % 2) * 80}">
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
      </div>
    `
  ).join('');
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
