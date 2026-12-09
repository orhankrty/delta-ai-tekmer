import { SERVICES_DATA } from '../data/services.js';
import { observeMotionElements } from '../modules/motion.js';
import { bindClearableInput, initLightbox, normalizeText, prefersReducedMotion } from '../core/utils.js';
import { subscribeScrollEnd } from '../core/frame-bus.js';

const SERVICE_GOALS = {
  all: null,
  incubation: ['on-kulucka', 'calisma-alani', 'egitim-mentorluk'],
  ai: ['yapay-zeka-veri', 'arge-prototipleme'],
  incentive: ['sirketlesme', 'fikri-mulkiyet'],
  growth: ['finansman-yatirim', 'global-isbirligi']
};

const SERVICE_TOUR_ROOM = {
  'on-kulucka': 'giris-danisma',
  'calisma-alani': 'ortak-calisma',
  'yapay-zeka-veri': 'yapay-zeka-odagi',
  'arge-prototipleme': 'milli-teknoloji',
  'egitim-mentorluk': 'mentorluk-egitim',
  sirketlesme: 'giris-danisma',
  'fikri-mulkiyet': 'mentorluk-egitim',
  'finansman-yatirim': 'finansman-yatirim',
  'global-isbirligi': 'global-olceklenme'
};

document.addEventListener('DOMContentLoaded', () => {
  renderSubnav();
  renderServiceBlocks();
  initServiceQuickFinder();
  observeMotionElements();
  initSubnavControls();
  initServiceScrollSpy();
  initLightbox('.glightbox');
});

function renderSubnav() {
  const track = document.getElementById('servicesSubnavTrack');
  if (!track) return;

  track.innerHTML = SERVICES_DATA.map(
    (s, i) => `
      <a
        href="#${s.id}"
        class="services-subnav__link ${i === 0 ? 'is-active' : ''}"
        data-service-nav="${s.id}"
      >
        <i class="bi ${s.icon}" aria-hidden="true"></i>
        <span>${s.title}</span>
      </a>
    `
  ).join('');
}

function renderServiceBlocks() {
  const container = document.getElementById('servicesListContainer');
  if (!container) return;

  container.innerHTML = SERVICES_DATA.map((s, idx) => {
    const isReversed = idx % 2 === 1;
    const mediaOrder = isReversed ? 'order-lg-2' : 'order-lg-1';
    const textOrder = isReversed ? 'order-lg-1' : 'order-lg-2';
    const num = String(idx + 1).padStart(2, '0');

    return `
      <section id="${s.id}" class="service-block" aria-labelledby="heading-${s.id}">
        <div class="container">
          <div class="row align-items-center g-4 g-lg-5">
            <div class="col-lg-6 ${mediaOrder}" data-reveal="${isReversed ? 'right' : 'left'}">
              <a
                href="${s.image}"
                class="service-media-card glightbox"
                data-gallery="services-gallery"
                data-title="${s.title} — ${s.category}"
                data-description="${s.shortDesc}"
                aria-label="${s.title} görselini büyüt"
              >
                <img
                  src="${s.image}"
                  alt="${s.imageAlt}"
                  width="${s.imageWidth}"
                  height="${s.imageHeight}"
                  loading="${idx === 0 ? 'eager' : 'lazy'}"
                  decoding="async"
                >
                <span class="service-media-card__zoom">
                  <i class="bi bi-arrows-fullscreen" aria-hidden="true"></i>
                  <span>Görseli Büyüt</span>
                </span>
              </a>
            </div>

            <div class="col-lg-6 ${textOrder}" data-reveal="${isReversed ? 'left' : 'right'}">
              <div class="d-flex align-items-center gap-2 mb-2">
                <span class="section-eyebrow mb-0">
                  <i class="bi ${s.icon}" aria-hidden="true"></i>
                  <span>${num} • ${s.category}</span>
                </span>
                <span class="badge rounded-pill text-bg-light border text-primary">${s.highlight}</span>
              </div>

              <h2 id="heading-${s.id}" class="section-title mb-3">${s.title}</h2>

              ${s.paragraphs.map((p) => `<p class="text-secondary mb-3">${p}</p>`).join('')}

              <ul class="service-features" aria-label="${s.title} öne çıkan özellikler">
                ${s.features
                  .map((f) => `<li><i class="bi bi-check-circle-fill" aria-hidden="true"></i><span>${f}</span></li>`)
                  .join('')}
              </ul>

              <div class="d-flex flex-wrap gap-2">
                <a href="basvuru.html" class="btn-tekmer">
                  <span>Bu Destekten Yararlan</span>
                  <i class="bi bi-arrow-right" aria-hidden="true"></i>
                </a>
                <a href="sanal-tur.html?oda=${SERVICE_TOUR_ROOM[s.id] || 'giris-danisma'}" class="btn-tekmer-outline">
                  <i class="bi bi-compass" aria-hidden="true"></i>
                  <span>İstasyonu Kokpitte Gör</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }).join('');
}

function initServiceQuickFinder() {
  const input = document.getElementById('serviceQuickSearch');
  const clearBtn = document.getElementById('serviceQuickClear');
  const statusEl = document.getElementById('servicesFilterStatus');
  const goalButtons = Array.from(document.querySelectorAll('[data-service-goal]'));
  const blocks = Array.from(document.querySelectorAll('.service-block[id]'));
  if (!blocks.length) return;

  let activeGoal = 'all';

  const applyFilter = () => {
    const q = normalizeText((input?.value || '').trim());
    if (clearBtn) clearBtn.hidden = !q.length;
    const allowedIds = SERVICE_GOALS[activeGoal];
    let shown = 0;

    blocks.forEach((sec) => {
      const svc = SERVICES_DATA.find((s) => s.id === sec.id);
      const goalOk = !allowedIds || allowedIds.includes(sec.id);
      const textBlob = normalizeText(
        `${svc?.title || ''} ${svc?.category || ''} ${svc?.shortDesc || ''} ${(svc?.features || []).join(' ')}`
      );
      const queryOk = !q || textBlob.includes(q);
      const match = goalOk && queryOk;
      sec.hidden = !match;
      if (match) shown += 1;
    });

    if (statusEl) {
      const isFiltered = activeGoal !== 'all' || Boolean(q);
      statusEl.hidden = !isFiltered;
      statusEl.textContent = shown
        ? `${shown} destek alanı gösteriliyor (toplam ${SERVICES_DATA.length})`
        : 'Aramanızla eşleşen destek alanı bulunamadı. Farklı bir anahtar kelime deneyin.';
    }
  };

  bindClearableInput(input, clearBtn, applyFilter);

  goalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGoal = btn.dataset.serviceGoal || 'all';
      goalButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      applyFilter();
    });
  });
}

function initSubnavControls() {
  const subnav = document.querySelector('.services-subnav');
  const track = document.getElementById('servicesSubnavTrack');
  const prevBtn = document.getElementById('servicesSubnavPrev');
  const nextBtn = document.getElementById('servicesSubnavNext');
  if (!subnav || !track) return;

  const root = document.documentElement;
  let lastH = 0;
  const syncHeight = () => {
    const h = Math.round(subnav.getBoundingClientRect().height);
    if (h > 0 && h !== lastH) {
      lastH = h;
      root.style.setProperty('--tekmer-subnav-h', `${h}px`);
    }
  };

  const syncArrows = () => {
    if (!prevBtn || !nextBtn) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const offset = Math.abs(track.scrollLeft);
    prevBtn.hidden = maxScroll <= 4 || offset <= 4;
    nextBtn.hidden = maxScroll <= 4 || offset >= maxScroll - 4;
  };

  const scrollByStep = (dir) => {
    const isRtl = document.documentElement.dir === 'rtl';
    const step = Math.max(220, Math.round(track.clientWidth * 0.55));
    track.scrollBy({
      left: (isRtl ? -dir : dir) * step,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
  };

  prevBtn?.addEventListener('click', () => scrollByStep(-1));
  nextBtn?.addEventListener('click', () => scrollByStep(1));
  track.addEventListener('scroll', syncArrows, { passive: true });
  window.addEventListener('tekmer:langchange', () => requestAnimationFrame(() => {
    syncHeight();
    syncArrows();
  }));

  syncHeight();
  syncArrows();
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => {
      syncHeight();
      syncArrows();
    });
    ro.observe(subnav);
    ro.observe(track);
  } else {
    window.addEventListener('resize', () => {
      syncHeight();
      syncArrows();
    }, { passive: true });
  }

  if (!window.CSS?.supports?.('container-type', 'scroll-state') && 'IntersectionObserver' in window) {
    const sentinel = document.createElement('div');
    sentinel.className = 'visually-hidden';
    sentinel.setAttribute('aria-hidden', 'true');
    subnav.parentNode?.insertBefore(sentinel, subnav);
    let io = null;
    const bindSentinel = () => {
      io?.disconnect();
      const navH = parseFloat(getComputedStyle(root).getPropertyValue('--tekmer-nav-h')) || 72;
      io = new IntersectionObserver(
        ([entry]) => subnav.classList.toggle('is-stuck', !entry.isIntersecting && entry.boundingClientRect.top <= navH + 2),
        { rootMargin: `-${Math.round(navH)}px 0px 0px 0px`, threshold: 0 }
      );
      io.observe(sentinel);
    };
    bindSentinel();
    window.addEventListener('resize', bindSentinel, { passive: true });
  }
}

function initServiceScrollSpy() {
  const sections = document.querySelectorAll('.service-block[id]');
  const navLinks = document.querySelectorAll('[data-service-nav]');
  const track = document.getElementById('servicesSubnavTrack');
  if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

  let activeLink = null;
  let lastCenteredLink = null;
  const centerActiveTab = () => {
    if (!track || !activeLink || activeLink === lastCenteredLink) return;
    lastCenteredLink = activeLink;
    if (track.scrollWidth <= track.clientWidth + 2) return;
    const trackRect = track.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const delta = linkRect.left + linkRect.width * 0.5 - (trackRect.left + trackRect.width * 0.5);
    track.scrollBy({ left: delta, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  subscribeScrollEnd(centerActiveTab);

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const match = link.dataset.serviceNav === id;
      link.classList.toggle('is-active', match);
      if (match) {
        link.setAttribute('aria-current', 'location');
        activeLink = link;
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));

  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) setActive(initialHash);
}
