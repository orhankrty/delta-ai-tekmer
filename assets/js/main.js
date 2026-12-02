/**
 * Samsun TEKMER — Global Başlatıcı (Tüm Sayfalarda Ortak Çalışır)
 * - site-config.js'den ortak telefon, adres, e-posta ve sosyal medya hidrasyonu
 * - Sticky Navbar scroll durumu + aktif menü aria-current="page"
 * - Erişilebilirlik araç çubuğu + Hareket motoru
 * - Başa Dön butonu + E-Bülten doğrulama + Ortak KVKK Modalı
 */

import { SITE_CONFIG } from './config/site-config.js';
import { initPreloader } from './modules/preloader.js';
import { initA11yToolbar } from './modules/a11y-toolbar.js';
import { initMotion } from './modules/motion.js';
import { initAmbientCanvases } from './modules/ambient-canvas.js';
import { initKineticEngine } from './modules/kinetic.js';
import { initI18n } from './modules/i18n.js';
import { initSiteSearch } from './modules/site-search.js';

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  hydrateSiteConfig();
  markActiveNavigation();
  initStickyHeader();
  initBackToTop();
  initA11yToolbar();
  initMotion();
  initAmbientCanvases();
  initKineticEngine();
  initSiteSearch();
  initI18n();
  initNewsletterForm();
  initMarqueeControls();
});

function hydrateSiteConfig() {
  const { contact, brand, cooperation, socials } = SITE_CONFIG;

  document.querySelectorAll('[data-site-phone]').forEach((el) => {
    el.textContent = contact.phoneDisplay;
    if (el.tagName === 'A') el.setAttribute('href', contact.phoneHref);
  });

  document.querySelectorAll('[data-site-phone-href]').forEach((el) => {
    el.setAttribute('href', contact.phoneHref);
  });

  document.querySelectorAll('[data-site-email]').forEach((el) => {
    el.textContent = contact.email;
    if (el.tagName === 'A') el.setAttribute('href', `mailto:${contact.email}`);
  });

  document.querySelectorAll('[data-site-address]').forEach((el) => {
    el.textContent = contact.fullAddress;
  });

  document.querySelectorAll('[data-site-hours]').forEach((el) => {
    el.textContent = contact.workingHours;
  });

  document.querySelectorAll('[data-site-map]').forEach((iframe) => {
    if (iframe.tagName === 'IFRAME' && contact.mapEmbedUrl && iframe.getAttribute('src') !== contact.mapEmbedUrl) {
      iframe.setAttribute('src', contact.mapEmbedUrl);
    }
  });

  document.querySelectorAll('[data-site-year]').forEach((el) => {
    el.textContent = String(brand.year);
  });

  document.querySelectorAll('[data-cooperation-caption]').forEach((el) => {
    el.innerHTML = cooperation.captionHtml;
  });

  document.querySelectorAll('[data-site-socials]').forEach((list) => {
    list.innerHTML = socials
      .map(
        (s) =>
          `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${brand.name} ${s.label}"><i class="bi ${s.icon}" aria-hidden="true"></i></a></li>`
      )
      .join('');
  });
}

function markActiveNavigation() {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.tekmer-navbar a.nav-link, .tekmer-offcanvas a.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    const normalized = href.split('#')[0];
    if (normalized === currentFile || (currentFile === '' && normalized === 'index.html')) {
      link.setAttribute('aria-current', 'page');
    }
  });

  document.querySelectorAll('.tekmer-navbar .dropdown-menu a[href]').forEach((item) => {
    const href = item.getAttribute('href');
    if (!href) return;
    const normalized = href.split('#')[0];
    if (normalized === currentFile) {
      item.setAttribute('aria-current', 'page');
      if (item.classList.contains('dropdown-item')) item.classList.add('active');
      const parentToggle = item.closest('.dropdown')?.querySelector('.dropdown-toggle');
      if (parentToggle) parentToggle.classList.add('is-parent-active');
    }
  });
}

function initStickyHeader() {
  const header = document.querySelector('.tekmer-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const toggle = () => {
    btn.classList.toggle('is-visible', window.scrollY > 420);
  };
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0 });
    const skip = document.querySelector('.skip-link');
    if (skip) skip.focus({ preventScroll: true });
  });
}

function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  const input = form.querySelector('input[type="email"]');
  const feedback = document.getElementById('newsletterFeedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input || !feedback) return;

    const value = input.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!isValid) {
      input.setAttribute('aria-invalid', 'true');
      input.classList.add('is-invalid');
      feedback.className = 'small mt-2 text-warning fw-medium';
      feedback.textContent = 'Lütfen geçerli bir e-posta adresi girin (ör. ad@firma.com.tr).';
      input.focus();
      return;
    }

    input.removeAttribute('aria-invalid');
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    feedback.className = 'small mt-2 text-info fw-medium';
    feedback.textContent =
      'Kaydınız alındı (Demo Modu). Samsun TEKMER duyuruları ve çağrıları e-posta adresinize iletilecektir.';
    form.reset();
    setTimeout(() => input.classList.remove('is-valid'), 4000);
  });
}

function initMarqueeControls() {
  const toggleBtn = document.getElementById('marqueePauseBtn');
  const viewports = document.querySelectorAll('#ecosystemMarquee, [data-marquee-viewport]');
  if (!toggleBtn || !viewports.length) return;

  toggleBtn.addEventListener('click', () => {
    const nextPaused = !viewports[0].classList.contains('is-paused');
    viewports.forEach((vp) => vp.classList.toggle('is-paused', nextPaused));
    toggleBtn.innerHTML = nextPaused
      ? '<i class="bi bi-play-fill" aria-hidden="true"></i><span>Akışı Devam Ettir</span>'
      : '<i class="bi bi-pause-fill" aria-hidden="true"></i><span>Akışı Duraklat</span>';
  });
}
