import { prefersReducedMotion } from '../core/utils.js';
import { getCachedRect, invalidateRectCache, registerFrameTask, unregisterFrameTask, subscribeScroll, subscribeResize } from '../core/frame-bus.js';

const SPOTLIGHT_SELECTORS = '.stat-card, .pillar-card, .mv-card, .helix-card, .board-card, .law-card, .quick-nav-card, .service-block, .program-card, .company-card, .media-card, .news-card, .contact-info-card, .bento-card, .hero-showcase-card, .incentive-sim, .process-step, .form-card, .tour-info-panel, .services-finder-card';
const DARK_SPOTLIGHT_SELECTORS = '.hero-showcase-card, .bento-card';
const TILT_SELECTORS = '.hero-showcase-card, .bento-card, .stat-card, .pillar-card, .mv-card, .helix-card, .program-card, .board-card, .company-card';
const MAGNETIC_SELECTORS = '.btn-tekmer-accent, .btn-tekmer, .back-to-top';
const BEAM_BORDER_SELECTORS = '.hero-showcase-card, .incentive-sim, .bento-card--featured, .cta-showcase, .ecosystem-banner, .tour-cockpit, .form-card, .newsletter-band';
const RIPPLE_SELECTORS = '.btn-tekmer, .btn-tekmer-accent, .btn-tekmer-outline, .btn-tekmer-glass, .edu-pill-btn, .sector-filter-btn, .service-goal-chip, .tour-strip-card, .tour-portal-pill';

const PAGE_SATELLITES = {
  'biz-kimiz.html': [['bi-award-fill', 'KOSGEB Onaylı', '19,5 Milyon TL Destek'], ['bi-diagram-3-fill', 'Dörtlü Sarmal', '5746 & Samsun Üni.']],
  'yonetim-kurulu.html': [['bi-shield-check', 'Kurumsal Yönetişim', 'Dörtlü Sarmal Yapı'], ['bi-diagram-3-fill', 'Stratejik Liderlik', 'Üniversite – Sanayi']],
  'degerlendirme-kurulu.html': [['bi-mortarboard-fill', 'Bilimsel Hakemlik', 'Seçici & Değerlendirme'], ['bi-clock-history', 'Şeffaf Süreç', 'Bağımsız İnceleme']],
  'hizmetlerimiz.html': [['bi-grid-3x3-gap-fill', 'Bütüncül Destek', '9 Yetkinlik Alanı'], ['bi-mortarboard-fill', 'Ballıca Kampüsü', 'Samsun Üniversitesi']],
  'programlarimiz.html': [['bi-rocket-takeoff-fill', 'Gelişim Rotaları', '6 Aktif Program'], ['bi-people-fill', 'KOSGEB Destekli', 'Eğitim & Mentörlük']],
  'is-birligi-agi.html': [['bi-diagram-3-fill', 'Dörtlü Sarmal', '4 Paydaşlı İş Birliği'], ['bi-award-fill', 'Stratejik Hedef', '30 Girişim · 12+ Global']],
  'firmalar.html': [['bi-grid-1x2-fill', 'Dönüşüm Ekosistemi', '8 Stratejik Sektör'], ['bi-cpu-fill', 'Çekirdek İhtisas', 'Yapay Zekâ & Büyük Veri']],
  'sanal-tur.html': [['bi-compass-fill', 'Ekosistem Kokpiti', '8 İnteraktif İstasyon'], ['bi-badge-vr-fill', 'Çift Görünüm', '2.5D Sahne + 360° Küre']],
  'basvuru.html': [['bi-send-check-fill', 'Hızlı Ön Başvuru', '3 Basit Bölüm'], ['bi-shield-lock-fill', 'Ücretsiz İnceleme', 'Gizlilik Güvencesi']],
  'iletisim.html': [['bi-geo-alt-fill', 'Yerleşke Konumu', 'Ballıca Kampüsü'], ['bi-clock-fill', 'Çalışma Saatleri', 'Hafta İçi 08:30–18:00']],
  'kvkk.html': [['bi-file-earmark-lock-fill', 'Yasal Uyumluluk', '6698 Sayılı KVKK'], ['bi-eye-slash-fill', 'Şeffaf Gizlilik', 'Sıfır Takip Çerezi']]
};

const slidingPillGroups = [];
let engineInitialized = false;
let tickerTimer = null;
let tickerPausedByUser = false;

export function initKineticEngine() {
  if (!engineInitialized) {
    injectSymmetricalAmbientDecor();
    injectInnerPageSatellites();
    initGyroscopeOrbits();
    upgradeInnerHeroWaves();
    initUnifiedPointerEngine();
    initViewportAnimationGate();
    initHashSpotlight();
    initNavbarKineticPill();
    initSplitTitleReveal();
    initSlidingFilterPills();
    initLegalTocSpy();
    initScrollParallaxFallback();
    initProcessBeam();
    initHeroWordTicker();
    initClickShockwaves();
    initSectionDotRail();
    initVelocityMarquee();

    window.addEventListener('tekmer:motionchange', (e) => {
      if (e.detail?.reduced) {
        stopHeroTicker();
        resetAllTransforms();
      } else {
        startHeroTicker();
        document.getElementById('a11yOsMotionChip')?.remove();
      }
    });
    window.addEventListener('tekmer:langchange', () => requestAnimationFrame(syncAllSlidingFilterPills));
    engineInitialized = true;
  }
  refreshKineticBindings(document);
}

export function refreshKineticBindings(scope = document) {
  const isFine = Boolean(window.matchMedia?.('(pointer: fine)').matches);
  scope.querySelectorAll(SPOTLIGHT_SELECTORS).forEach((card) => {
    if (card.dataset.spotBound) return;
    card.dataset.spotBound = '1';
    card.classList.add('kinetic-spot');
    if (card.matches(DARK_SPOTLIGHT_SELECTORS)) card.classList.add('kinetic-spot--dark');
  });
  scope.querySelectorAll(BEAM_BORDER_SELECTORS).forEach((el) => el.classList.add('kinetic-beam-border'));
  if (isFine) {
    scope.querySelectorAll(TILT_SELECTORS).forEach((c) => {
      if (!c.dataset.tiltBound) {
        c.dataset.tiltBound = '1';
        c.classList.add('kinetic-tilt');
      }
    });
    scope.querySelectorAll(MAGNETIC_SELECTORS).forEach((b) => {
      b.dataset.magneticBound = '1';
    });
  }
  syncAllSlidingFilterPills();
}

function injectSymmetricalAmbientDecor() {
  document.querySelectorAll('.hero-section, .page-hero').forEach((hero) => {
    if (hero.querySelector('.kinetic-stage')) return;
    const stage = document.createElement('div');
    stage.className = 'kinetic-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = '<div class="aurora-orb aurora-orb--cyan aurora-orb--tl aurora-orb--drift-a"></div><div class="aurora-orb aurora-orb--sky aurora-orb--br aurora-orb--drift-b"></div><div class="float-geo float-geo--delta float-geo--delta-drift-a geo-pos-1"></div><div class="float-geo float-geo--ring float-geo--spin geo-pos-2"></div><div class="float-geo float-geo--delta-sm float-geo--delta-drift-b geo-pos-3"></div>';
    hero.insertBefore(stage, hero.firstChild);
  });

  document.querySelectorAll('main > section.section-pad, main > section.section-pad-sm').forEach((sec, idx) => {
    if (sec.querySelector('.kinetic-stage')) return;
    sec.classList.add('kinetic-section');
    const divider = document.createElement('div');
    divider.className = 'section-beam-divider';
    divider.setAttribute('aria-hidden', 'true');
    sec.prepend(divider);

    const stage = document.createElement('div');
    stage.className = 'kinetic-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML =
      idx % 2 === 0
        ? '<div class="aurora-orb aurora-orb--cyan aurora-orb--tr aurora-orb--drift-a" data-parallax="slow"></div><div class="aurora-orb aurora-orb--navy aurora-orb--bl aurora-orb--drift-b"></div><div class="float-geo float-geo--delta float-geo--delta-drift-a geo-pos-1" data-parallax="med"></div><div class="float-geo float-geo--ring float-geo--spin geo-pos-2" data-parallax="slow"></div>'
        : '<div class="aurora-orb aurora-orb--sky aurora-orb--tl aurora-orb--drift-b" data-parallax="slow"></div><div class="aurora-orb aurora-orb--navy aurora-orb--br aurora-orb--drift-a"></div><div class="float-geo float-geo--dot-grid geo-pos-3" data-parallax="med"></div><div class="float-geo float-geo--delta-sm float-geo--delta-drift-b geo-pos-4" data-parallax="slow"></div>';
    sec.insertBefore(stage, sec.firstChild);
  });
}

function injectInnerPageSatellites() {
  const file = window.location.pathname.split('/').pop() || 'index.html';
  const pair = PAGE_SATELLITES[file];
  const container = document.querySelector('.page-hero > .container');
  if (!pair || !container || container.querySelector('.page-hero-satellites')) return;

  const row = document.createElement('div');
  row.className = 'row align-items-center g-4';
  const leftCol = document.createElement('div');
  leftCol.className = 'col-lg-8';
  Array.from(container.childNodes).forEach((n) => leftCol.appendChild(n));

  const rightCol = document.createElement('div');
  rightCol.className = 'col-lg-4 d-none d-lg-flex justify-content-end';
  rightCol.innerHTML = `<div class="page-hero-satellites">${pair
    .map(
      ([icon, kicker, val]) =>
        `<div class="page-hero-sat"><span class="page-hero-sat__icon" aria-hidden="true"><i class="bi ${icon}"></i></span><span><span class="page-hero-sat__kicker">${kicker}</span><span class="page-hero-sat__val">${val}</span></span></div>`
    )
    .join('')}</div>`;
  row.append(leftCol, rightCol);
  container.appendChild(row);
}

function initGyroscopeOrbits() {
  document.querySelectorAll('.hero-section, .page-hero').forEach((host) => {
    if (host.querySelector('.kinetic-gyro')) return;
    const gyro = document.createElement('div');
    gyro.className = 'kinetic-gyro';
    gyro.setAttribute('aria-hidden', 'true');
    gyro.innerHTML = '<div class="kinetic-gyro__ring kinetic-gyro__ring--a"><span class="kinetic-gyro__dot"></span></div><div class="kinetic-gyro__ring kinetic-gyro__ring--b"><span class="kinetic-gyro__dot"></span></div><div class="kinetic-gyro__ring kinetic-gyro__ring--c"></div>';
    host.appendChild(gyro);
  });
}

function upgradeInnerHeroWaves() {
  const layers = [
    ['back', 'rgba(255,255,255,0.20)', 'M0,42 C240,78 480,10 720,42 C960,74 1200,12 1440,42 L1440,80 L0,80 Z'],
    ['mid', 'rgba(255,255,255,0.42)', 'M0,52 C280,20 520,76 760,48 C1000,22 1220,74 1440,52 L1440,80 L0,80 Z'],
    ['front', 'var(--tekmer-bg)', 'M0,58 C320,82 640,26 960,56 C1180,74 1320,46 1440,58 L1440,80 L0,80 Z']
  ];
  const html = layers
    .map(
      ([name, fill, d]) =>
        `<div class="living-wave__layer living-wave__layer--${name}"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="${fill}" d="${d}"/></svg><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="${fill}" d="${d}"/></svg></div>`
    )
    .join('');

  document.querySelectorAll('.page-hero__wave').forEach((wrap) => {
    if (wrap.classList.contains('living-wave')) return;
    wrap.classList.add('living-wave');
    wrap.innerHTML = html;
  });
}

function initUnifiedPointerEngine() {
  if (!window.matchMedia?.('(pointer: fine)').matches) return;

  let ring = document.querySelector('.kinetic-cursor-ring');
  let dot = document.querySelector('.kinetic-cursor-dot');
  if (!ring) {
    ring = document.createElement('div');
    ring.className = 'kinetic-cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    dot = document.createElement('div');
    dot.className = 'kinetic-cursor-dot';
    dot.setAttribute('aria-hidden', 'true');
    document.body.append(ring, dot);
  }

  const hero = document.querySelector('.hero-section');
  const parallaxLayers = hero ? Array.from(hero.querySelectorAll('[data-mouse-parallax]')) : [];
  const hoverSelector = 'a, button, .bento-card, .flip-card, .company-card, .media-card, .tour-room-btn, input[type="range"]';

  let activeSpot = null;
  let activeTilt = null;
  let activeMag = null;
  let cursorActive = false;
  let targetX = -100;
  let targetY = -100;
  let curX = -100;
  let curY = -100;
  let pointerRaf = 0;
  let haloActive = false;
  let lastTarget = null;

  const clearHover = () => {
    if (activeTilt) {
      activeTilt.classList.remove('is-tilting');
      activeTilt.style.transform = '';
      activeTilt = null;
    }
    if (activeMag) {
      activeMag.classList.remove('is-magnetic-active');
      activeMag.style.transform = '';
      activeMag = null;
    }
    activeSpot = null;
  };

  const invalidate = () => {
    clearHover();
    if (hero) invalidateRectCache(hero);
  };
  subscribeScroll(invalidate, false);
  subscribeResize(invalidate);

  const tickHalo = (_now, dt) => {
    if (!cursorActive || prefersReducedMotion()) {
      haloActive = false;
      unregisterFrameTask('kinetic-cursor-halo');
      return;
    }
    const factor = Math.min(0.45, 0.18 * dt);
    const dx = targetX - curX;
    const dy = targetY - curY;
    curX += dx * factor;
    curY += dy * factor;
    ring.style.setProperty('--cursor-x', `${curX.toFixed(1)}px`);
    ring.style.setProperty('--cursor-y', `${curY.toFixed(1)}px`);
    dot.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;
    if (Math.abs(dx) <= 0.3 && Math.abs(dy) <= 0.3) {
      curX = targetX;
      curY = targetY;
      ring.style.setProperty('--cursor-x', `${curX.toFixed(1)}px`);
      ring.style.setProperty('--cursor-y', `${curY.toFixed(1)}px`);
      haloActive = false;
      unregisterFrameTask('kinetic-cursor-halo');
    }
  };

  const processFrame = () => {
    pointerRaf = 0;
    if (prefersReducedMotion()) return;
    const t = lastTarget;

    const spot = t?.closest?.('.kinetic-spot') || null;
    if (spot !== activeSpot) {
      activeSpot = spot;
    }
    if (activeSpot) {
      const r = getCachedRect(activeSpot);
      const localX = targetX - r.left;
      const localY = targetY - r.top;
      activeSpot.style.setProperty('--spot-x', `${localX.toFixed(1)}px`);
      activeSpot.style.setProperty('--spot-y', `${localY.toFixed(1)}px`);
      const normX = r.width > 0 ? (localX / r.width - 0.5) * 2 : 0;
      activeSpot.style.setProperty('--sheen-shift', `${(normX * 42).toFixed(1)}px`);
    }

    const tilt = t?.closest?.('.kinetic-tilt') || null;
    if (tilt !== activeTilt) {
      if (activeTilt) {
        activeTilt.classList.remove('is-tilting');
        activeTilt.style.transform = '';
      }
      activeTilt = tilt;
    }
    if (activeTilt) {
      const r = getCachedRect(activeTilt);
      const maxTilt = activeTilt.classList.contains('hero-showcase-card') ? 3.5 : 4.2;
      const rx = ((targetY - r.top) / r.height - 0.5) * -2 * maxTilt;
      const ry = ((targetX - r.left) / r.width - 0.5) * 2 * maxTilt;
      activeTilt.classList.add('is-tilting');
      activeTilt.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    }

    const mag = t?.closest?.('[data-magnetic-bound]') || null;
    if (mag !== activeMag) {
      if (activeMag) {
        activeMag.classList.remove('is-magnetic-active');
        activeMag.style.transform = '';
      }
      activeMag = mag;
    }
    if (activeMag) {
      const r = getCachedRect(activeMag);
      const dx = ((targetX - r.left) / r.width - 0.5) * 10;
      const dy = ((targetY - r.top) / r.height - 0.5) * 10;
      activeMag.classList.add('is-magnetic-active');
      activeMag.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 1.5).toFixed(1)}px, 0)`;
    }

    if (hero && parallaxLayers.length && t?.closest?.('.hero-section')) {
      const r = getCachedRect(hero);
      const nx = (targetX - r.left) / r.width - 0.5;
      const ny = (targetY - r.top) / r.height - 0.5;
      parallaxLayers.forEach((el) => {
        const depth = Number(el.dataset.mouseParallax) || 12;
        el.style.transform = `translate3d(${(nx * depth * -1).toFixed(1)}px, ${(ny * depth * -1).toFixed(1)}px, 0)`;
      });
    }
  };

  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
      targetX = e.clientX;
      targetY = e.clientY;
      lastTarget = e.target;
      if (!cursorActive) {
        curX = targetX;
        curY = targetY;
        cursorActive = true;
        ring.classList.add('is-visible');
        dot.classList.add('is-visible');
      }
      ring.classList.toggle('is-hovering', Boolean(e.target?.closest?.(hoverSelector)));
      if (!pointerRaf) pointerRaf = requestAnimationFrame(processFrame);
      if (!haloActive) {
        haloActive = true;
        registerFrameTask('kinetic-cursor-halo', tickHalo);
      }
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerleave',
    () => {
      cursorActive = false;
      haloActive = false;
      unregisterFrameTask('kinetic-cursor-halo');
      ring.classList.remove('is-visible', 'is-hovering');
      dot.classList.remove('is-visible');
      clearHover();
      parallaxLayers.forEach((el) => {
        el.style.transform = '';
      });
    },
    { passive: true }
  );
}

function initViewportAnimationGate() {
  if (!('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.hero-section, .page-hero, .kinetic-section, .section-dark, .cta-showcase, .ecosystem-banner, .newsletter-band');
  if (!targets.length) return;
  const obs = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle('is-offscreen', !entry.isIntersecting)),
    { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
  );
  targets.forEach((el) => obs.observe(el));
}

function initHashSpotlight() {
  const pulse = () => {
    const id = window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : '';
    const el = id ? document.getElementById(id) : null;
    if (!el || prefersReducedMotion()) return;
    el.classList.remove('search-target-pulse');
    void el.offsetWidth;
    el.classList.add('search-target-pulse');
    setTimeout(() => el.classList.remove('search-target-pulse'), 1800);
  };
  window.addEventListener('hashchange', pulse);
  if (window.location.hash) setTimeout(pulse, 450);
}

function initNavbarKineticPill() {
  const nav = document.querySelector('#desktopNavbar .navbar-nav');
  if (!nav || nav.querySelector('.nav-kinetic-pill')) return;
  const pill = document.createElement('span');
  pill.className = 'nav-kinetic-pill';
  pill.setAttribute('aria-hidden', 'true');
  nav.prepend(pill);

  const moveTo = (el) => {
    if (prefersReducedMotion() || window.innerWidth < 1200) {
      pill.classList.remove('is-visible');
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    pill.style.width = `${elRect.width}px`;
    pill.style.height = `${elRect.height}px`;
    pill.style.transform = `translate3d(${(elRect.left - navRect.left).toFixed(1)}px, ${(elRect.top - navRect.top).toFixed(1)}px, 0)`;
    pill.classList.add('is-visible');
  };

  nav.querySelectorAll(':scope > .nav-item > .nav-link').forEach((link) => {
    link.addEventListener('pointerenter', () => moveTo(link), { passive: true });
    link.addEventListener('focus', () => moveTo(link));
  });
  nav.addEventListener('pointerleave', () => pill.classList.remove('is-visible'), { passive: true });
}

function initSplitTitleReveal() {
  const titles = document.querySelectorAll('.hero-title, .page-hero__title');
  if (!titles.length) return;
  document.documentElement.classList.add('js-split-ready');

  titles.forEach((h1) => {
    if (h1.dataset.splitBound) return;
    h1.dataset.splitBound = '1';
    const plainText = h1.textContent.replace(/\s+/g, ' ').trim();
    if (plainText) h1.setAttribute('aria-label', plainText);

    const walk = (node, insideGradient) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else {
            const mask = document.createElement('span');
            mask.className = 'split-word-mask';
            mask.setAttribute('aria-hidden', 'true');
            const span = document.createElement('span');
            span.className = insideGradient ? 'split-word text-gradient' : 'split-word';
            span.textContent = part;
            mask.appendChild(span);
            frag.appendChild(mask);
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const hasGrad = node.classList.contains('text-gradient');
        if (hasGrad) node.classList.remove('text-gradient');
        Array.from(node.childNodes).forEach((c) => walk(c, insideGradient || hasGrad));
      }
    };
    Array.from(h1.childNodes).forEach((c) => walk(c, false));
  });
}

function initSlidingFilterPills() {
  ['.tekmer-tabs', '#sectorFilters', '#mediaFilters', '#programStageFilters', '#networkChannelFilters'].forEach((sel) => {
    const group = document.querySelector(sel);
    if (!group || group.dataset.slidingBound) return;
    group.dataset.slidingBound = '1';
    group.classList.add('has-sliding-pill');

    const sync = () => {
      let pill = group.querySelector(':scope > .filter-kinetic-pill');
      if (!pill) {
        pill = document.createElement('span');
        pill.className = 'filter-kinetic-pill';
        pill.setAttribute('aria-hidden', 'true');
        group.prepend(pill);
      }
      const active = group.querySelector('[aria-pressed="true"], .nav-link.active');
      if (!active) {
        pill.classList.remove('is-visible');
        return;
      }
      const gRect = group.getBoundingClientRect();
      const aRect = active.getBoundingClientRect();
      if (!aRect.width) return;
      pill.style.width = `${aRect.width}px`;
      pill.style.height = `${aRect.height}px`;
      pill.style.transform = `translate3d(${(aRect.left - gRect.left).toFixed(1)}px, ${(aRect.top - gRect.top).toFixed(1)}px, 0)`;
      pill.classList.add('is-visible');
    };

    group.addEventListener('click', () => requestAnimationFrame(() => requestAnimationFrame(sync)));
    group.addEventListener('shown.bs.tab', sync);
    window.addEventListener('resize', sync, { passive: true });
    slidingPillGroups.push(sync);
    requestAnimationFrame(sync);
  });
}

function syncAllSlidingFilterPills() {
  requestAnimationFrame(() => slidingPillGroups.forEach((fn) => fn()));
}

function initLegalTocSpy() {
  const links = Array.from(document.querySelectorAll('.legal-toc__link'));
  const sections = Array.from(document.querySelectorAll('.legal-section[id]'));
  if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;
  const setActive = (id) => links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
  setActive(sections[0].id);
  const obs = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
    { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 }
  );
  sections.forEach((sec) => obs.observe(sec));
}

function initScrollParallaxFallback() {
  if (typeof CSS !== 'undefined' && CSS.supports?.('(animation-timeline: view()) and (animation-range: entry)')) return;
  const nodes = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!nodes.length) return;
  subscribeScroll(({ vh }) => {
    if (prefersReducedMotion()) {
      nodes.forEach((el) => el.style.setProperty('--parallax-y', '0px'));
      return;
    }
    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const ratio = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      el.style.setProperty('--parallax-y', `${(ratio * (el.dataset.parallax === 'med' ? 36 : 20)).toFixed(1)}px`);
    });
  });
}

function initProcessBeam() {
  const wrap = document.querySelector('.process-timeline-wrap');
  const fill = document.getElementById('processBeamFill');
  if (!wrap || !fill) return;
  const steps = Array.from(wrap.querySelectorAll('.process-step'));
  subscribeScroll(({ vh }) => {
    if (prefersReducedMotion()) {
      fill.style.setProperty('--beam-ratio', '1');
      steps.forEach((s) => s.classList.add('is-lit'));
      return;
    }
    const rect = wrap.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0.16, (vh * 0.78 - rect.top) / Math.max(1, rect.height + vh * 0.25)));
    fill.style.setProperty('--beam-ratio', ratio.toFixed(3));
    const lit = Math.max(1, Math.ceil(ratio * steps.length));
    steps.forEach((s, i) => s.classList.toggle('is-lit', i < lit));
  });
}

function initHeroWordTicker() {
  const container = document.getElementById('heroWordTicker');
  if (!container) return;
  const words = Array.from(container.querySelectorAll('.hero-ticker__word'));
  if (words.length < 2) return;
  let index = 0;
  words.forEach((w, i) => w.classList.toggle('is-active', i === 0));

  const heroToggle = document.getElementById('heroAutoplayToggle');
  heroToggle?.addEventListener('click', () => {
    tickerPausedByUser = heroToggle.getAttribute('aria-pressed') === 'true';
    if (tickerPausedByUser) stopHeroTicker();
    else startHeroTicker();
  });

  container._advance = () => {
    const prev = words[index];
    index = (index + 1) % words.length;
    const next = words[index];
    prev.classList.remove('is-active');
    prev.classList.add('is-leaving');
    next.classList.remove('is-leaving');
    next.classList.add('is-active');
    setTimeout(() => prev.classList.remove('is-leaving'), 560);
  };
  if (!prefersReducedMotion()) startHeroTicker();
}

function startHeroTicker() {
  const container = document.getElementById('heroWordTicker');
  if (!container?._advance || tickerPausedByUser || prefersReducedMotion() || tickerTimer) return;
  tickerTimer = setInterval(() => {
    if (!document.hidden && !prefersReducedMotion() && !tickerPausedByUser) container._advance();
  }, 3200);
}

function stopHeroTicker() {
  if (tickerTimer) {
    clearInterval(tickerTimer);
    tickerTimer = null;
  }
}

function resetAllTransforms() {
  document.querySelectorAll('.kinetic-tilt, .is-magnetic-active, [data-mouse-parallax]').forEach((el) => {
    el.style.transform = '';
    el.classList.remove('is-tilting', 'is-magnetic-active');
  });
}

function initClickShockwaves() {
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (prefersReducedMotion() || e.button !== 0) return;
      const host = e.target?.closest?.(RIPPLE_SELECTORS);
      if (!host) return;
      const r = getCachedRect(host);
      const size = Math.max(r.width, r.height, 44);
      const wave = document.createElement('span');
      wave.className = 'kinetic-ripple';
      wave.setAttribute('aria-hidden', 'true');
      wave.style.setProperty('--rip-x', `${(e.clientX - r.left).toFixed(1)}px`);
      wave.style.setProperty('--rip-y', `${(e.clientY - r.top).toFixed(1)}px`);
      wave.style.setProperty('--rip-size', `${Math.round(size)}px`);
      host.classList.add('kinetic-ripple-host');
      host.appendChild(wave);
      wave.addEventListener('animationend', () => wave.remove(), { once: true });
      setTimeout(() => wave.remove(), 750);
    },
    { passive: true }
  );
}

function initSectionDotRail() {
  if (!('IntersectionObserver' in window) || document.querySelector('.section-dot-rail')) return;
  const sections = Array.from(document.querySelectorAll('main > section')).filter((sec) => {
    const h = sec.querySelector('h1, h2');
    return Boolean(h && h.textContent.trim().length > 1);
  });
  if (sections.length < 3) return;

  const rail = document.createElement('nav');
  rail.className = 'section-dot-rail';
  rail.setAttribute('aria-label', 'Sayfa bölümleri hızlı gezinti');

  const items = sections.map((sec, idx) => {
    if (!sec.id) sec.id = `bolum-${idx + 1}`;
    const heading = sec.querySelector('h1, h2');
    const rawLabel = (heading?.getAttribute('aria-label') || heading?.textContent || '').replace(/\s+/g, ' ').trim();
    const shortLabel = rawLabel.length > 34 ? `${rawLabel.slice(0, 32)}…` : rawLabel;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'section-dot-rail__btn';
    btn.dataset.targetSection = sec.id;
    btn.setAttribute('aria-label', rawLabel);
    btn.innerHTML = `<span class="section-dot-rail__dot" aria-hidden="true"></span><span class="section-dot-rail__tip">${shortLabel}</span>`;
    btn.addEventListener('click', () => {
      sec.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    });
    rail.appendChild(btn);
    return { sec, btn };
  });

  document.body.appendChild(rail);

  const setActive = (id) => {
    items.forEach(({ sec, btn }) => {
      const match = sec.id === id;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-current', match ? 'true' : 'false');
    });
  };
  setActive(sections[0].id);

  const obs = new IntersectionObserver(
    (entries) => {
      let best = null;
      entries.forEach((en) => {
        if (en.isIntersecting && (!best || en.intersectionRatio > best.intersectionRatio)) {
          best = en;
        }
      });
      if (best) setActive(best.target.id);
    },
    { rootMargin: '-28% 0px -48% 0px', threshold: [0.05, 0.25, 0.5] }
  );
  sections.forEach((sec) => obs.observe(sec));
}

function initVelocityMarquee() {
  const tracks = Array.from(document.querySelectorAll('.marquee-track'));
  if (!tracks.length) return;
  let decayTimer = 0;

  subscribeScroll(({ velocity }) => {
    if (prefersReducedMotion()) return;
    const boost = Math.min(2.4, Math.abs(velocity) * 0.85);
    const rate = 1 + boost;
    tracks.forEach((track) => {
      const anims = track.getAnimations?.();
      if (anims && anims[0]) anims[0].playbackRate = rate;
    });
    clearTimeout(decayTimer);
    decayTimer = setTimeout(() => {
      tracks.forEach((track) => {
        const anims = track.getAnimations?.();
        if (anims && anims[0]) anims[0].playbackRate = 1;
      });
    }, 180);
  }, false);
}
