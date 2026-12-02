/**
 * Samsun TEKMER — Erişilebilir 3D Flip Hizmet Kartları
 * Hover yanında dokunmatik cihazlar ve klavye (Enter/Space/Tab) ile
 * sorunsuz açılıp kapanır.
 */

import { SERVICES_DATA } from '../data/services.js';

export function initFlipCards() {
  const grid = document.getElementById('homeServicesGrid');
  if (!grid) return;

  grid.innerHTML = SERVICES_DATA.map((service, index) => {
    const delay = (index % 3) * 70;
    return `
      <div class="col-md-6 col-lg-4" data-reveal data-reveal-delay="${delay}">
        <article class="flip-card" data-flip-card>
          <button
            type="button"
            class="flip-card__toggle"
            aria-label="${service.title} detayını göster"
            aria-expanded="false"
            data-flip-toggle
          >
            <i class="bi bi-arrow-repeat" aria-hidden="true"></i>
          </button>
          <div class="flip-card__inner">
            <div class="flip-card__face flip-card__front">
              <div class="flip-card__icon" aria-hidden="true">
                <i class="bi ${service.icon}"></i>
              </div>
              <h3>${service.title}</h3>
              <p class="flip-card__hint">${service.highlight}</p>
            </div>
            <div class="flip-card__face flip-card__back">
              <div>
                <h3>${service.title}</h3>
                <p>${service.shortDesc}</p>
              </div>
              <a href="hizmetlerimiz.html#${service.id}" class="btn-tekmer btn-sm py-2 px-3">
                <span>Detaylı Bilgi</span>
                <i class="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </article>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-flip-card]').forEach((card) => {
    const toggleBtn = card.querySelector('[data-flip-toggle]');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const flipped = card.classList.toggle('is-flipped');
      toggleBtn.setAttribute('aria-expanded', String(flipped));
    });
  });
}
