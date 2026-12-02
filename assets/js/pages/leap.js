/**
 * Samsun TEKMER — LEAP & Invest-Up Sayfa Modülü
 */

import { LEAP_INVESTORS, INVESTUP_METRICS } from '../data/leap.js';
import { observeMotionElements } from '../modules/motion.js';
import { prefersReducedMotion } from '../modules/a11y-toolbar.js';

document.addEventListener('DOMContentLoaded', () => {
  renderInvestors();
  renderInvestUpMetrics();
  observeMotionElements();

  if (typeof window.GLightbox !== 'undefined') {
    window.GLightbox({
      selector: '.glightbox',
      touchNavigation: true,
      loop: true,
      openEffect: prefersReducedMotion() ? 'none' : 'zoom'
    });
  }
});

function createInvestorPortrait(initials, idx) {
  const bgs = [
    ['#061029', '#0e1d61'],
    ['#071836', '#0d3258'],
    ['#0c1a4b', '#192b75']
  ];
  const [c1, c2] = bgs[idx % bgs.length];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260">
      <defs>
        <linearGradient id="ig" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#ig)"/>
      <ellipse cx="200" cy="130" rx="145" ry="56" transform="rotate(-18 200 130)" fill="none" stroke="#29bdf5" stroke-opacity="0.28" stroke-width="2"/>
      <circle cx="200" cy="122" r="46" fill="rgba(255,255,255,0.09)" stroke="#29bdf5" stroke-opacity="0.55" stroke-width="2"/>
      <text x="200" y="135" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="700" font-size="32" fill="#ffffff">${initials}</text>
      <text x="200" y="205" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="500" font-size="11" letter-spacing="1.6" fill="rgba(255,255,255,0.65)">LEAP INVESTMENT NETWORK</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function renderInvestors() {
  const grid = document.getElementById('leapInvestorsGrid');
  if (!grid) return;

  grid.innerHTML = LEAP_INVESTORS.map(
    (inv, idx) => `
      <div class="col-md-6 col-lg-4" data-reveal data-reveal-delay="${(idx % 3) * 70}">
        <article class="board-card">
          <div class="board-card__media" style="aspect-ratio: 16 / 10;">
            <img src="${createInvestorPortrait(inv.initials, idx)}" alt="${inv.name} — ${inv.role}" width="400" height="260" loading="lazy" decoding="async">
            <span class="board-card__role-pill">${inv.role}</span>
          </div>
          <div class="board-card__body">
            <h3 class="board-card__name">${inv.name}</h3>
            <div class="board-card__org">${inv.organization}</div>
            <div class="mt-auto pt-2 border-top d-flex align-items-center justify-content-between small">
              <span class="text-secondary">Odak:</span>
              <span class="badge rounded-pill text-bg-light border text-primary">${inv.focus}</span>
            </div>
          </div>
        </article>
      </div>
    `
  ).join('');
}

function renderInvestUpMetrics() {
  const row = document.getElementById('investupMetricsRow');
  if (!row) return;

  row.innerHTML = INVESTUP_METRICS.map(
    (m) => `
      <div class="col-6 col-lg-3">
        <div class="investup-stat h-100">
          <div class="investup-stat__val" data-counter="${m.value}" data-suffix="${m.suffix}">${m.value}${m.suffix}</div>
          <div class="investup-stat__lbl">${m.label}</div>
        </div>
      </div>
    `
  ).join('');
}
