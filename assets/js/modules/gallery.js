/**
 * Samsun TEKMER — Filtrelenebilir Video & Fotoğraf Medya Galerisi (GLightbox)
 */

import { MEDIA_CATEGORIES, MEDIA_ITEMS } from '../data/media.js';
import { observeMotionElements } from './motion.js';
import { prefersReducedMotion } from './a11y-toolbar.js';

let lightboxInstance = null;

document.addEventListener('DOMContentLoaded', () => {
  initMediaGallery();
});

function initMediaGallery() {
  const filtersEl = document.getElementById('mediaFilters');
  const grid = document.getElementById('mediaGalleryGrid');
  const countEl = document.getElementById('mediaCount');
  if (!filtersEl || !grid) return;

  let activeCat = 'all';

  filtersEl.innerHTML = MEDIA_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="sector-filter-btn"
        data-media-cat="${cat.id}"
        aria-pressed="${cat.id === 'all' ? 'true' : 'false'}"
      >${cat.label}</button>
    `
  ).join('');

  const render = () => {
    const items = MEDIA_ITEMS.filter((it) => activeCat === 'all' || it.category === activeCat);

    if (countEl) {
      countEl.textContent = `${items.length} medya öğesi listeleniyor (toplam ${MEDIA_ITEMS.length})`;
    }

    grid.innerHTML = items
      .map((item, idx) => {
        const isVideo = item.type === 'video';
        return `
          <div class="col-md-6 col-lg-4 filter-pop-in" style="animation-delay:${(idx % 3) * 45}ms" data-reveal data-reveal-delay="${(idx % 3) * 60}">
            <article class="media-card">
              <a
                href="${item.src}"
                class="media-card__thumb glightbox"
                data-gallery="samsun-media-hub"
                data-title="${item.title}"
                data-description="${item.description}"
                aria-label="${item.title} ${isVideo ? 'videosunu aç' : 'fotoğrafını büyüt'}"
              >
                <img
                  src="${item.poster}"
                  alt="${item.alt}"
                  width="1376"
                  height="768"
                  loading="lazy"
                  decoding="async"
                >
                <span class="media-card__type-badge">
                  <i class="bi ${isVideo ? 'bi-camera-video-fill text-info' : 'bi-image-fill text-info'}" aria-hidden="true"></i>
                  <span>${isVideo ? (item.duration || 'Video') : item.categoryLabel}</span>
                </span>
                ${
                  isVideo
                    ? '<span class="media-card__play" aria-hidden="true"><i class="bi bi-play-fill"></i></span>'
                    : ''
                }
              </a>
              <div class="media-card__body">
                <div class="small fw-semibold text-info text-uppercase mb-1">${item.categoryLabel}</div>
                <h3 class="h6 fw-bold mb-2">${item.title}</h3>
                <p class="small text-secondary mb-0">${item.description}</p>
              </div>
            </article>
          </div>
        `;
      })
      .join('');

    observeMotionElements(grid);

    if (typeof window.GLightbox !== 'undefined') {
      if (lightboxInstance) lightboxInstance.destroy();
      lightboxInstance = window.GLightbox({
        selector: '#mediaGalleryGrid .glightbox',
        touchNavigation: true,
        loop: true,
        openEffect: prefersReducedMotion() ? 'none' : 'zoom',
        closeEffect: prefersReducedMotion() ? 'none' : 'fade'
      });
    }
  };

  filtersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-media-cat]');
    if (!btn) return;
    activeCat = btn.dataset.mediaCat || 'all';
    filtersEl.querySelectorAll('[data-media-cat]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    render();
  });

  render();
}
