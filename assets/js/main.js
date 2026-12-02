import { SITE_CONFIG } from './core/site-config.js';
import { showToast, syncMotionAttr } from './core/utils.js';
import { mountSiteShell } from './modules/shell.js';
import { initPreloader } from './modules/preloader.js';
import { initA11yToolbar } from './modules/a11y-toolbar.js';
import { initMotion } from './modules/motion.js';
import { initAmbientCanvases } from './modules/ambient-canvas.js';
import { initKineticEngine } from './modules/kinetic.js';
import { initI18n } from './modules/i18n.js';
import { initSiteSearch } from './modules/site-search.js';

document.addEventListener('DOMContentLoaded', () => {
  syncMotionAttr();
  mountSiteShell();
  initPreloader();
  hydrateSiteConfig();
  markActiveNavigation();
  initStickyHeader();
  initSmartNavDropdowns();
  initBackToTop();
  initA11yToolbar();
  initMotion();
  initAmbientCanvases();
  initKineticEngine();
  initSiteSearch();
  initI18n();
  initCopyToClipboard();
  initNewsletterForm();
  initMarqueeControls();
  initHScrollHints();
});

export { showToast };

function initCopyToClipboard() {
  const COPIED = {
    tr: 'Panoya kopyalandı',
    en: 'Copied to clipboard',
    de: 'In die Zwischenablage kopiert',
    ar: 'تم النسخ إلى الحافظة'
  };

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy-text]');
    const text = btn?.dataset.copyText || '';
    if (!text) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.className = 'visually-hidden';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      const lang = document.documentElement.lang || 'tr';
      showToast(`${COPIED[lang] || COPIED.tr}: ${text}`, 'bi-check2-circle');
    } catch {
      showToast(text, 'bi-info-circle');
    }
  });
}

function hydrateSiteConfig() {
  const { contact, brand, cooperation, socials } = SITE_CONFIG;

  document.querySelectorAll('[data-site-phone]').forEach((el) => {
    el.textContent = contact.phoneDisplay;
    if (el.tagName === 'A') el.setAttribute('href', contact.phoneHref);
  });
  document.querySelectorAll('[data-site-phone-href]').forEach((el) => el.setAttribute('href', contact.phoneHref));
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
    if (!href || href.split('#')[0] !== currentFile) return;
    item.setAttribute('aria-current', 'page');
    if (item.classList.contains('dropdown-item')) item.classList.add('active');
    item.closest('.dropdown')?.querySelector('.dropdown-toggle')?.classList.add('is-parent-active');
  });
}

function initStickyHeader() {
  const header = document.querySelector('.tekmer-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 36);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initSmartNavDropdowns() {
  if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
  const items = Array.from(document.querySelectorAll('.tekmer-navbar .navbar-nav > .nav-item.dropdown'));
  if (!items.length) return;

  items.forEach((item) => {
    const toggle = item.querySelector(':scope > .dropdown-toggle');
    if (!toggle) return;
    let enterTimer = 0;
    let leaveTimer = 0;
    let previewed = false;
    let pinned = false;

    const getApi = () => window.bootstrap?.Dropdown?.getOrCreateInstance(toggle);

    item.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 1200) return;
      clearTimeout(leaveTimer);
      enterTimer = setTimeout(() => {
        items.forEach((other) => {
          if (other === item) return;
          const ot = other.querySelector(':scope > .dropdown-toggle');
          if (ot?.getAttribute('aria-expanded') === 'true') window.bootstrap?.Dropdown?.getInstance(ot)?.hide();
        });
        if (toggle.getAttribute('aria-expanded') !== 'true') {
          previewed = true;
          getApi()?.show();
        }
      }, 90);
    });

    item.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 1200) return;
      clearTimeout(enterTimer);
      if (pinned) return;
      leaveTimer = setTimeout(() => {
        if (previewed && !pinned) getApi()?.hide();
      }, 160);
    });

    toggle.addEventListener(
      'click',
      (e) => {
        if (previewed && !pinned && toggle.getAttribute('aria-expanded') === 'true') {
          pinned = true;
          previewed = false;
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      true
    );

    item.addEventListener('hidden.bs.dropdown', () => {
      previewed = false;
      pinned = false;
    });

    item.addEventListener('focusout', (e) => {
      if (e.relatedTarget && !item.contains(e.relatedTarget) && toggle.getAttribute('aria-expanded') === 'true') {
        getApi()?.hide();
      }
    });
  });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  const toggle = () => btn.classList.toggle('is-visible', window.scrollY > 420);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0 });
    document.querySelector('.skip-link')?.focus({ preventScroll: true });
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
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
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
    feedback.textContent = 'Kaydınız alındı (Demo Modu). Samsun TEKMER duyuruları ve çağrıları e-posta adresinize iletilecektir.';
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

function initHScrollHints() {
  document.querySelectorAll('.services-subnav__track').forEach((el) => el.classList.add('tekmer-hscroll'));
  if (window.CSS?.supports?.('animation-timeline', 'scroll(self inline)')) return;
  document.querySelectorAll('.tekmer-hscroll').forEach((scroller) => {
    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last || first === last) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, intersectionRatio }) => {
          scroller.classList.toggle(target === first ? 'more-start' : 'more-end', intersectionRatio < 1);
        });
      },
      { root: scroller, threshold: 1, rootMargin: '1px' }
    );
    io.observe(first);
    io.observe(last);
  });
}
