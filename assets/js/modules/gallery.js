import { MEDIA_CATEGORIES, MEDIA_ITEMS } from '../data/media.js';
import { prefersReducedMotion } from '../core/utils.js';
import { observeMotionElements } from './motion.js';

let lightboxInstance = null;

document.addEventListener('DOMContentLoaded', initMediaGallery);

function initMediaGallery() {
  const filtersEl = document.getElementById('mediaFilters');
  const grid = document.getElementById('mediaGalleryGrid');
  const countEl = document.getElementById('mediaCount');
  if (!filtersEl || !grid) return;

  let activeCat = 'all';

  filtersEl.innerHTML = MEDIA_CATEGORIES.map((cat) => {
    const n = cat.id === 'all' ? MEDIA_ITEMS.length : MEDIA_ITEMS.filter((it) => it.category === cat.id).length;
    return `<button type="button" class="sector-filter-btn" data-media-cat="${cat.id}" aria-pressed="${cat.id === 'all'}"><span>${cat.label}</span><span class="media-filter-count" data-no-i18n>${n}</span></button>`;
  }).join('');

  const render = () => {
    const items = MEDIA_ITEMS.filter((it) => activeCat === 'all' || it.category === activeCat);
    if (countEl) countEl.textContent = `${items.length} görsel kart listeleniyor (toplam ${MEDIA_ITEMS.length})`;

    grid.innerHTML = items
      .map((item, idx) => {
        const isVideo = item.type === 'video';
        const thumbHtml = isVideo
          ? `<button type="button" class="media-card__thumb media-card__thumb--video" data-open-promo-video aria-label="${item.title} videosunu oynat">
              <img src="${item.poster}" alt="${item.alt}" width="1920" height="1080" loading="${idx < 3 ? 'eager' : 'lazy'}" decoding="async">
              <span class="media-card__type-badge">
                <i class="bi bi-play-circle-fill text-info" aria-hidden="true"></i>
                <span>${item.duration || item.categoryLabel}</span>
              </span>
              <span class="media-card__play" aria-hidden="true">
                <i class="bi bi-play-fill"></i>
              </span>
            </button>`
          : `<a href="${item.src}" class="media-card__thumb glightbox" data-gallery="delta-media-hub" data-title="${item.title}" data-description="${item.description}" aria-label="${item.title} görselini büyüt">
              <img src="${item.poster}" alt="${item.alt}" width="1376" height="768" loading="${idx < 3 ? 'eager' : 'lazy'}" decoding="async">
              <span class="media-card__type-badge">
                <i class="bi bi-image-fill text-info" aria-hidden="true"></i>
                <span>${item.categoryLabel}</span>
              </span>
            </a>`;

        return `
          <div class="col-md-6 col-lg-4 d-flex filter-pop-in pop-d${idx % 3}" data-reveal data-reveal-delay="${(idx % 3) * 60}">
            <article class="media-card w-100">
              ${thumbHtml}
              <div class="media-card__body">
                <div class="small fw-semibold text-info text-uppercase mb-1">${item.categoryLabel}</div>
                <h3 class="h6 fw-bold mb-2">${item.title}</h3>
                <p class="small text-secondary mb-0">${item.description}</p>
              </div>
            </article>
          </div>`;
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
    filtersEl.querySelectorAll('[data-media-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    render();
  });

  render();
}
