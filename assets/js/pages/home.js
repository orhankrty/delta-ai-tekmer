/**
 * Samsun TEKMER — Ana Sayfa Modül Orkestratörü
 * Sıralı mantık hiyerarşisi içinde ana sayfa dinamiklerini başlatır.
 */

import { SITE_CONFIG } from '../config/site-config.js';
import { ANNOUNCEMENTS_DATA } from '../data/programs.js';
import { initHomeMedia } from '../modules/hero.js';
import { initFlipCards } from '../modules/flip-cards.js';
import { initIncentiveSimulator } from '../modules/incentives.js';
import { initParticles } from '../modules/particles.js';
import { observeMotionElements } from '../modules/motion.js';

document.addEventListener('DOMContentLoaded', () => {
  renderMetrics();
  renderAnnouncements();
  renderEcosystemMarquee();
  initFlipCards();
  observeMotionElements();
  initIncentiveSimulator();
  initHomeMedia();
  initParticles();
});

function renderMetrics() {
  const container = document.getElementById('homeMetricsGrid');
  if (!container) return;

  container.innerHTML = SITE_CONFIG.metrics
    .map(
      (m, i) => `
      <div class="col-6 col-lg-3" data-reveal data-reveal-delay="${i * 75}">
        <div class="stat-card">
          <div
            class="stat-card__value"
            data-counter="${m.value}"
            data-prefix="${m.prefix}"
            data-suffix="${m.suffix}"
          >${m.prefix}${new Intl.NumberFormat('tr-TR').format(m.value)}${m.suffix}</div>
          <div class="stat-card__label">${m.label}</div>
          <p class="stat-card__sub">${m.sub}</p>
        </div>
      </div>
    `
    )
    .join('');
}

function renderAnnouncements() {
  const wrapper = document.getElementById('announcementsWrapper');
  if (!wrapper) return;

  wrapper.innerHTML = ANNOUNCEMENTS_DATA.map(
    (item) => `
      <div class="swiper-slide h-auto">
        <article class="news-card">
          <div class="news-card__media">
            <img
              src="${item.image}"
              alt="${item.title}"
              width="640"
              height="400"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="news-card__body">
            <div class="news-card__meta">
              <span>${item.category}</span>
              <span aria-hidden="true"> • </span>
              <span>${item.date}</span>
            </div>
            <h3 class="news-card__title">${item.title}</h3>
            <p class="small text-secondary mb-3 flex-grow-1">${item.summary}</p>
            <a href="${item.link}" class="fw-semibold text-decoration-none d-inline-flex align-items-center gap-1">
              <span>${item.linkLabel}</span>
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </article>
      </div>
    `
  ).join('');
}

function renderEcosystemMarquee() {
  const track = document.getElementById('ecosystemMarqueeTrack');
  if (!track) return;

  const chips = SITE_CONFIG.ecosystemStrip
    .map(
      (item) => `
      <div class="marquee-logo-chip">
        <i class="bi ${item.icon}" aria-hidden="true"></i>
        <span>${item.name}</span>
        <span class="badge text-bg-light border fw-normal">${item.sector}</span>
      </div>
    `
    )
    .join('');

  // Kesintisiz döngü için 2. kopya (ekran okuyuculardan ve hareket-azaltma modundan gizli)
  track.innerHTML = `${chips}<div class="marquee-clone d-flex gap-3" aria-hidden="true">${chips}</div>`;
}
