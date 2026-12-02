/**
 * Samsun TEKMER — Kurul Profil Kartları & Sekme Yönetimi
 * - Gerçek portre fotoğrafı eklenene kadar kurumsal SVG monogram üretir
 * - degerlendirme-kurulu.html#secici-kurul hash yönlendirmesini otomatik açar
 */

import { MANAGEMENT_BOARD, EVALUATION_BOARD, SELECTION_COMMITTEE } from '../data/boards.js';
import { observeMotionElements } from './motion.js';

document.addEventListener('DOMContentLoaded', () => {
  renderBoardGrid('managementBoardGrid', MANAGEMENT_BOARD);
  renderBoardGrid('evaluationBoardGrid', EVALUATION_BOARD);
  renderBoardGrid('selectionBoardGrid', SELECTION_COMMITTEE);
  observeMotionElements();
  initBoardHashTabs();
});

function createMonogramPortrait(initials, seedIndex) {
  const palettes = [
    ['#061029', '#0e1d61', '#29bdf5'],
    ['#0b1a4a', '#192b75', '#00a0e0'],
    ['#071836', '#0d3258', '#6cd6ff'],
    ['#0a153a', '#292b58', '#29bdf5']
  ];
  const [bg1, bg2, accent] = palettes[seedIndex % palettes.length];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g)"/>
      <circle cx="330" cy="45" r="110" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="2"/>
      <ellipse cx="200" cy="150" rx="150" ry="62" transform="rotate(-22 200 150)" fill="none" stroke="${accent}" stroke-opacity="0.25" stroke-width="2"/>
      <circle cx="200" cy="134" r="54" fill="rgba(255,255,255,0.09)" stroke="${accent}" stroke-opacity="0.55" stroke-width="2"/>
      <text x="200" y="148" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="700" font-size="36" letter-spacing="2" fill="#ffffff">${initials}</text>
      <text x="200" y="218" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="500" font-size="12" letter-spacing="1.6" fill="rgba(255,255,255,0.62)">SAMSUN TEKMER</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function renderBoardGrid(containerId, members) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const colClass = members.length === 4 ? 'col-md-6 col-xl-3' : 'col-md-6 col-lg-4';
  container.classList.add('justify-content-center');

  container.innerHTML = members
    .map((m, idx) => {
      const imgSrc = m.photo || createMonogramPortrait(m.initials, idx);
      const delay = (idx % 4) * 70;
      return `
        <div class="${colClass}" data-reveal data-reveal-delay="${delay}">
          <article class="board-card">
            <div class="board-card__media">
              <img
                src="${imgSrc}"
                alt="${m.name} — ${m.role}"
                width="400"
                height="300"
                loading="lazy"
                decoding="async"
              >
              <span class="board-card__role-pill">${m.role}</span>
            </div>
            <div class="board-card__body">
              <h3 class="board-card__name">${m.name}</h3>
              <div class="board-card__org">${m.organization}</div>
              <p class="board-card__bio">${m.bio}</p>
              <div class="board-card__footer">
                <span class="badge rounded-pill text-bg-light border text-secondary fw-medium">
                  ${m.focus}
                </span>
                <a
                  href="${m.linkedin}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="board-card__linkedin"
                  aria-label="${m.name} LinkedIn profili (yeni sekmede açılır)"
                >
                  <i class="bi bi-linkedin" aria-hidden="true"></i>
                  <span>Profil</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      `;
    })
    .join('');
}

function initBoardHashTabs() {
  const selectionTabBtn = document.getElementById('tab-secici-btn');
  const liveRegion = document.getElementById('a11yLiveRegion');
  if (!selectionTabBtn || typeof window.bootstrap === 'undefined') return;

  const activateIfHash = () => {
    if (window.location.hash === '#secici-kurul') {
      const tab = window.bootstrap.Tab.getOrCreateInstance(selectionTabBtn);
      tab.show();
      if (liveRegion) {
        liveRegion.textContent = 'Seçici Kurul sekmesi görüntülendi.';
      }
    }
  };

  activateIfHash();
  window.addEventListener('hashchange', activateIfHash);

  // Sekme değiştiğinde görünmeyen paneldeki kartları da reveal için gözlemle
  document.querySelectorAll('#boardTabs [data-bs-toggle="tab"]').forEach((tabEl) => {
    tabEl.addEventListener('shown.bs.tab', () => {
      observeMotionElements();
    });
  });
}
