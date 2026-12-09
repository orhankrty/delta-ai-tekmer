import { SITE_CONFIG } from './core/site-config.js';
import { bindClearableInput, copyToClipboard, normalizeText, positionFloatingPill, syncMotionAttr } from './core/utils.js';
import { subscribeScroll } from './core/frame-bus.js';
import { mountSiteShell } from './modules/shell.js';
import { initPreloader } from './modules/preloader.js';
import { initA11yToolbar } from './modules/a11y-toolbar.js';
import { initMotion } from './modules/motion.js';
import { initAmbientCanvases } from './modules/ambient-canvas.js';
import { initKineticEngine } from './modules/kinetic.js';
import { initI18n } from './modules/i18n.js';
import { initSiteSearch } from './modules/site-search.js';
import { initPromoVideoPlayer } from './modules/video-player.js';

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
  initPromoVideoPlayer();
  initI18n();
  initCopyToClipboard();
  initNewsletterForm();
  initMarqueeControls();
  initHScrollHints();
  initLegalUtilities();
});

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

    const lang = document.documentElement.lang || 'tr';
    const ok = await copyToClipboard(text, `${COPIED[lang] || COPIED.tr}: ${text}`);
    const icon = ok ? btn?.querySelector('i') : null;
    if (icon && !btn.dataset.copyMorphing) {
      btn.dataset.copyMorphing = '1';
      const prevClass = icon.className;
      icon.className = 'bi bi-check2-circle text-success copy-morph-pop';
      setTimeout(() => {
        icon.className = prevClass;
        delete btn.dataset.copyMorphing;
      }, 1450);
    }
  });
}

function hydrateSiteConfig() {
  const { contact, brand, cooperation, socials } = SITE_CONFIG;

  document.querySelectorAll('[data-site-address]').forEach((el) => {
    el.textContent = contact.fullAddress;
  });
  document.querySelectorAll('[data-site-launch]').forEach((el) => {
    el.textContent = contact.launchNote;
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
          `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${brand.name} — ${s.label}"><i class="bi ${s.icon}" aria-hidden="true"></i></a></li>`
      )
      .join('');
  });
}

function syncActiveDropdownItems() {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const currentHash = window.location.hash || '';
  document.querySelectorAll('.tekmer-navbar .dropdown-menu a[href]').forEach((item) => {
    const href = item.getAttribute('href') || '';
    const [pathPart, hashPart] = href.split('#');
    const isSamePage = pathPart === currentFile;
    const isExactMatch = isSamePage && (!hashPart || currentHash === `#${hashPart}`);
    if (isExactMatch) {
      item.setAttribute('aria-current', 'page');
      if (item.classList.contains('dropdown-item')) item.classList.add('active');
    } else {
      item.removeAttribute('aria-current');
      if (item.classList.contains('dropdown-item')) item.classList.remove('active');
    }
    if (isSamePage) {
      item.closest('.dropdown')?.querySelector('.dropdown-toggle')?.classList.add('is-parent-active');
    }
  });
}

function markActiveNavigation() {
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.tekmer-navbar a.nav-link, .tekmer-offcanvas a.nav-link, .offcanvas-sublinks a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    const normalized = href.split('#')[0];
    if (normalized === currentFile || (currentFile === '' && normalized === 'index.html')) {
      link.setAttribute('aria-current', 'page');
    }
  });

  syncActiveDropdownItems();
  window.addEventListener('hashchange', syncActiveDropdownItems);

  document.querySelectorAll('.tekmer-navbar .dropdown-menu a[href*="#"]').forEach((item) => {
    item.addEventListener('click', () => {
      const [pathPart] = (item.getAttribute('href') || '').split('#');
      if (pathPart !== currentFile) return;
      const toggle = item.closest('.dropdown')?.querySelector(':scope > .dropdown-toggle');
      if (toggle) window.bootstrap?.Dropdown?.getInstance(toggle)?.hide();
    });
  });
}

function initStickyHeader() {
  const header = document.querySelector('.tekmer-header');
  if (!header) return;
  const root = document.documentElement;
  let lastH = 0;
  const syncNavHeight = () => {
    const h = Math.round(header.getBoundingClientRect().height);
    if (h > 0 && h !== lastH) {
      lastH = h;
      root.style.setProperty('--tekmer-nav-h', `${h}px`);
    }
  };
  syncNavHeight();
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(syncNavHeight);
    ro.observe(header);
  } else {
    window.addEventListener('resize', syncNavHeight, { passive: true });
  }
  let wasScrolled = null;
  subscribeScroll(({ scrollY }) => {
    const next = scrollY > 36;
    if (next !== wasScrolled) {
      wasScrolled = next;
      header.classList.toggle('is-scrolled', next);
    }
  });
}

function clampDropdownToViewport(item) {
  const menu = item?.querySelector(':scope > .dropdown-menu');
  if (!menu || menu.classList.contains('tekmer-mega-menu') || window.innerWidth < 1200) {
    if (menu) menu.style.removeProperty('--dd-shift-x');
    return;
  }

  menu.style.setProperty('--dd-shift-x', '0px');
  const pad = 16;
  const vw = document.documentElement.clientWidth || window.innerWidth;
  const mRect = menu.getBoundingClientRect();
  if (!mRect.width) return;

  let shift = 0;
  if (mRect.right > vw - pad) shift = (vw - pad) - mRect.right;
  if (mRect.left + shift < pad) shift = pad - mRect.left;
  menu.style.setProperty('--dd-shift-x', `${Math.round(shift)}px`);
}

function initSmartNavDropdowns() {
  initDropdownHoverPills();
  const items = Array.from(document.querySelectorAll('.tekmer-navbar .navbar-nav > .nav-item.dropdown'));
  if (!items.length) return;

  items.forEach((item) => {
    item.addEventListener('show.bs.dropdown', () => {
      requestAnimationFrame(() => clampDropdownToViewport(item));
    });
    item.addEventListener('shown.bs.dropdown', () => {
      clampDropdownToViewport(item);
    });
  });

  window.addEventListener('resize', () => {
    items.forEach((item) => {
      if (item.querySelector(':scope > .dropdown-menu.show')) clampDropdownToViewport(item);
    });
  }, { passive: true });

  if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;

  const isAnyOpen = () => items.some((it) => it.querySelector(':scope > .dropdown-toggle')?.getAttribute('aria-expanded') === 'true');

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
      const delay = isAnyOpen() ? 0 : 75;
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
      }, delay);
    });

    item.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 1200) return;
      clearTimeout(enterTimer);
      if (pinned) return;
      leaveTimer = setTimeout(() => {
        if (previewed && !pinned) getApi()?.hide();
      }, 220);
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

function initDropdownHoverPills() {
  if (!window.matchMedia?.('(pointer: fine)').matches) return;
  document.querySelectorAll('.tekmer-dd-panel, .mega-services-list, .tekmer-lang-menu').forEach((host) => {
    if (host.dataset.ddPillBound) return;
    host.dataset.ddPillBound = '1';
    const pill = document.createElement('span');
    pill.className = 'dd-hover-pill';
    pill.setAttribute('aria-hidden', 'true');
    host.prepend(pill);

    const moveTo = (el) => {
      if (document.documentElement.getAttribute('data-motion') === 'off') {
        pill.classList.remove('is-visible');
        return;
      }
      positionFloatingPill(pill, host, el);
    };

    host.querySelectorAll('.dropdown-item').forEach((item) => {
      item.addEventListener('pointerenter', () => moveTo(item), { passive: true });
      item.addEventListener('focus', () => moveTo(item));
    });
    host.addEventListener('pointerleave', () => pill.classList.remove('is-visible'), { passive: true });
    host.closest('.dropdown')?.addEventListener('hidden.bs.dropdown', () => pill.classList.remove('is-visible'));
  });
}

function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  const arc = btn.querySelector('.back-to-top__arc');
  const ringCirc = 135.09;
  let wasVisible = null;
  let lastOffset = ringCirc;
  subscribeScroll(({ scrollY, progress }) => {
    const next = scrollY > 420;
    if (next !== wasVisible) {
      wasVisible = next;
      btn.classList.toggle('is-visible', next);
    }
    if (arc && next) {
      const ratio = Math.max(0, Math.min(1, progress || 0));
      const offset = ringCirc * (1 - ratio);
      if (Math.abs(offset - lastOffset) >= 1.5 || ratio <= 0.01 || ratio >= 0.99) {
        lastOffset = offset;
        arc.style.strokeDashoffset = offset.toFixed(1);
      }
    }
  });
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
      feedback.textContent = 'Lütfen geçerli bir e-posta adresi girin.';
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    feedback.className = 'small mt-2 text-info fw-medium';
    feedback.textContent = 'Talebiniz kaydedildi. Resmî çağrı ve duyurular samsun.edu.tr üzerinden paylaşılmaktadır.';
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

function initLegalUtilities() {
  const article = document.querySelector('.legal-article');
  const bar = document.getElementById('legalReadProgress');
  const pctEl = document.getElementById('legalReadPct');
  const printBtn = document.getElementById('legalPrintBtn');
  if (!article) return;

  if (bar && pctEl) {
    let lastPct = -1;
    subscribeScroll(({ vh }) => {
      const rect = article.getBoundingClientRect();
      const total = Math.max(1, article.offsetHeight - vh * 0.55);
      const scrolled = Math.min(total, Math.max(0, -rect.top + 120));
      const pct = Math.round((scrolled / total) * 100);
      if (pct !== lastPct) {
        lastPct = pct;
        bar.value = pct;
        pctEl.textContent = `%${pct}`;
      }
    });
  }

  printBtn?.addEventListener('click', () => window.print());

  article.querySelectorAll('.legal-section[id] > h2').forEach((h2) => {
    const sec = h2.closest('.legal-section[id]');
    if (!sec || h2.querySelector('.legal-anchor-copy')) return;
    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'legal-anchor-copy';
    copyBtn.dataset.copyText = `${window.location.origin}${window.location.pathname}#${sec.id}`;
    copyBtn.setAttribute('aria-label', 'Bölüm bağlantısını kopyala');
    copyBtn.setAttribute('title', 'Bölüm bağlantısını kopyala');
    copyBtn.innerHTML = '<i class="bi bi-link-45deg" aria-hidden="true"></i>';
    h2.appendChild(copyBtn);
  });

  const searchInput = document.getElementById('legalClauseSearch');
  const clearBtn = document.getElementById('legalClauseClear');
  if (searchInput) {
    const sections = Array.from(article.querySelectorAll('.legal-section'));
    bindClearableInput(searchInput, clearBtn, (val) => {
      const q = normalizeText(val.trim());
      if (clearBtn) clearBtn.hidden = !q.length;
      sections.forEach((sec) => {
        sec.hidden = Boolean(q) && !normalizeText(sec.textContent || '').includes(q);
      });
    });
  }
}
