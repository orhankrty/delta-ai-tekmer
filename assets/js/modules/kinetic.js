/**
 * Samsun TEKMER — Global Soft-Kinetic Etkileşim Orkestratörü (v3)
 * --------------------------------------------------------------------------
 * 12 sayfanın tamamına tek merkezden simetrik atmosfer ve dokunsal hareket katar:
 * 1) Simetrik Aurora Küreleri + Yüzen Mimari Cam Geometriler (Auto-Injector)
 * 2) İç Sayfa .page-hero Yaşayan 3 Katmanlı Karadeniz SVG Dalgaları
 * 3) Fareyi İzleyen @property Spotlight Kart Parıltıları
 * 4) Yumuşak ±4.5° 3D Perspektif Tilt (Fine-pointer masaüstü)
 * 5) Manyetik CTA Buton Çekimi (±5px, yaylı geri dönüş)
 * 6) Kayan Glassmorphism Navbar Seçim Kapsülü
 * 7) Hero Yüzen Uydular için Mouse-Parallax & Scroll Parallax Fallback
 * 8) 5 Adımlı Kabul Süreci Scroll-Bağlı Işık Demeti
 * 9) Hero Dikey Kayan Odak Sektörü Bandı (WCAG Duraklatma Uyumlu)
 */

import { prefersReducedMotion } from './a11y-toolbar.js';

const SPOTLIGHT_SELECTORS = [
  '.stat-card',
  '.pillar-card',
  '.mv-card',
  '.board-card',
  '.law-card',
  '.quick-nav-card',
  '.service-block',
  '.program-card',
  '.company-card',
  '.media-card',
  '.news-card',
  '.contact-info-card',
  '.bento-card',
  '.hero-showcase-card',
  '.incentive-sim',
  '.process-step',
  '.form-card',
  '.tour-shell'
].join(', ');

const DARK_SPOTLIGHT_SELECTORS = '.hero-showcase-card, .bento-card';

const TILT_SELECTORS = [
  '.hero-showcase-card',
  '.bento-card',
  '.stat-card',
  '.pillar-card',
  '.mv-card',
  '.program-card'
].join(', ');

const MAGNETIC_SELECTORS = '.btn-tekmer-accent, .btn-tekmer, .back-to-top';

const BEAM_BORDER_SELECTORS = [
  '.hero-showcase-card',
  '.incentive-sim',
  '.bento-card--featured',
  '.cta-showcase',
  '.investup-banner',
  '.tour-shell',
  '.form-card',
  '.newsletter-band'
].join(', ');

let engineInitialized = false;
let tickerTimer = null;
let tickerPausedByUser = false;

export function initKineticEngine() {
  if (!engineInitialized) {
    injectSymmetricalAmbientDecor();
    injectInnerPageSatellites();
    initGyroscopeOrbits();
    upgradeInnerHeroWaves();
    initDelegatedSpotlight();
    initNavbarKineticPill();
    initDesktopDropdownHover();
    initAmbientCursorHalo();
    initSplitTitleReveal();
    initSlidingFilterPills();
    initLegalTocSpy();
    injectMotionResumeChip();
    initMouseParallax();
    initScrollParallaxFallback();
    initProcessBeam();
    initHeroWordTicker();

    window.addEventListener('tekmer:motionchange', (e) => {
      if (e.detail?.reduced) {
        stopHeroTicker();
        resetAllTransforms();
      } else {
        startHeroTicker();
        document.getElementById('a11yOsMotionChip')?.remove();
      }
    });

    window.addEventListener('tekmer:langchange', () => {
      requestAnimationFrame(() => syncAllSlidingFilterPills());
    });

    engineInitialized = true;
  }

  refreshKineticBindings(document);
}

/**
 * Dinamik olarak DOM'a eklenen kartlara (home.js, boards.js, directory.js vb.)
 * spotlight, dönen çerçeve huzmesi, soft-tilt ve manyetik bağları idempotent biçimde ekler.
 */
export function refreshKineticBindings(scope = document) {
  bindSpotlightCards(scope);
  bindBeamBorders(scope);
  bindSoftTilt(scope);
  bindMagneticButtons(scope);
  syncAllSlidingFilterPills();
}

/**
 * 1. Tüm sayfalarda simetrik aurora küreleri & ince yüzen cam geometriler ekler
 */
function injectSymmetricalAmbientDecor() {
  // İç sayfa hero'larına yumuşak aurora + simetrik yüzen geometri
  document.querySelectorAll('.page-hero').forEach((hero) => {
    if (hero.querySelector('.kinetic-stage')) return;
    const stage = document.createElement('div');
    stage.className = 'kinetic-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = `
      <div class="aurora-orb aurora-orb--cyan aurora-orb--tl aurora-orb--drift-a"></div>
      <div class="aurora-orb aurora-orb--sky aurora-orb--br aurora-orb--drift-b"></div>
      <div class="float-geo float-geo--hex float-geo--drift-b geo-pos-1"></div>
      <div class="float-geo float-geo--ring float-geo--spin geo-pos-2"></div>
      <div class="float-geo float-geo--cross float-geo--drift-a geo-pos-3"></div>
    `;
    hero.insertBefore(stage, hero.firstChild);
  });

  // Açık & yüzey bölümlerine (sırayla sol/sağ simetrik) hafif aurora + geometri + bölüm ışık ayırıcısı ekle
  const sections = document.querySelectorAll('main > section.section-pad, main > section.section-pad-sm');
  sections.forEach((sec, idx) => {
    if (sec.querySelector('.kinetic-stage')) return;
    sec.classList.add('kinetic-section');

    const divider = document.createElement('div');
    divider.className = 'section-beam-divider';
    divider.setAttribute('aria-hidden', 'true');
    sec.prepend(divider);

    const isEven = idx % 2 === 0;
    const stage = document.createElement('div');
    stage.className = 'kinetic-stage';
    stage.setAttribute('aria-hidden', 'true');
    stage.innerHTML = isEven
      ? `
        <div class="aurora-orb aurora-orb--cyan aurora-orb--tr aurora-orb--drift-a" data-parallax="slow"></div>
        <div class="aurora-orb aurora-orb--navy aurora-orb--bl aurora-orb--drift-b"></div>
        <div class="float-geo float-geo--ring float-geo--spin geo-pos-1" data-parallax="med"></div>
        <div class="float-geo float-geo--hex float-geo--drift-b geo-pos-2" data-parallax="slow"></div>
      `
      : `
        <div class="aurora-orb aurora-orb--sky aurora-orb--tl aurora-orb--drift-b" data-parallax="slow"></div>
        <div class="aurora-orb aurora-orb--navy aurora-orb--br aurora-orb--drift-a"></div>
        <div class="float-geo float-geo--dot-grid geo-pos-3" data-parallax="med"></div>
        <div class="float-geo float-geo--cross float-geo--drift-a geo-pos-4" data-parallax="slow"></div>
      `;
    sec.insertBefore(stage, sec.firstChild);
  });
}

/**
 * 1b. 11 İç Sayfa .page-hero Sağ Tarafına Bağlamsal İkiz Yüzen Cam Uydu Kartları
 */
const PAGE_SATELLITES = {
  'biz-kimiz.html': [
    { icon: 'bi-percent', kicker: '5746 Kanun', val: '%100 Ar-Ge İndirimi' },
    { icon: 'bi-award-fill', kicker: 'KOSGEB Programı', val: 'Özel Sektör TEKMER' }
  ],
  'yonetim-kurulu.html': [
    { icon: 'bi-shield-check', kicker: 'Kurumsal Yönetişim', val: 'Şeffaf & Denetlenebilir' },
    { icon: 'bi-diagram-3-fill', kicker: 'Stratejik Liderlik', val: 'Üniversite – Sanayi' }
  ],
  'degerlendirme-kurulu.html': [
    { icon: 'bi-mortarboard-fill', kicker: 'Bilimsel Hakemlik', val: 'Seçici & Değerlendirme' },
    { icon: 'bi-clock-history', kicker: 'Hızlı Süreç', val: 'Ortalama 10 İş Günü' }
  ],
  'hizmetlerimiz.html': [
    { icon: 'bi-building-check', kicker: 'Fiziksel Altyapı', val: '9 Tam Hizmet Alanı' },
    { icon: 'bi-key-fill', kicker: 'Kesintisiz Çalışma', val: '7/24 Kartlı Erişim' }
  ],
  'programlarimiz.html': [
    { icon: 'bi-rocket-takeoff-fill', kicker: 'Gelişim Rotaları', val: '5 Aktif Program' },
    { icon: 'bi-people-fill', kicker: 'Uzman Desteği', val: 'Ücretsiz Mentorluk' }
  ],
  'leap.html': [
    { icon: 'bi-graph-up-arrow', kicker: 'Akıllı Sermaye', val: 'LEAP Yatırım Ağı' },
    { icon: 'bi-lightning-charge-fill', kicker: 'Yıllık Zirve', val: 'Invest-Up Samsun' }
  ],
  'firmalar.html': [
    { icon: 'bi-grid-1x2-fill', kicker: 'Büyüyen Topluluk', val: '12+ Teknoloji Girişimi' },
    { icon: 'bi-cpu-fill', kicker: 'Geniş Yelpaze', val: '7 Ar-Ge Sektörü' }
  ],
  'sanal-tur.html': [
    { icon: 'bi-badge-vr-fill', kicker: 'Etkileşimli Gezi', val: '8 Farklı 360° Mekân' },
    { icon: 'bi-camera-reels-fill', kicker: 'Medya Arşivi', val: 'HD Video & Fotoğraf' }
  ],
  'basvuru.html': [
    { icon: 'bi-send-check-fill', kicker: 'Hızlı Ön Başvuru', val: '3 Basit Bölüm' },
    { icon: 'bi-shield-lock-fill', kicker: 'Ücretsiz İnceleme', val: 'Gizlilik Güvencesi' }
  ],
  'iletisim.html': [
    { icon: 'bi-geo-alt-fill', kicker: 'Yerleşke Konumu', val: 'Ballıca Kampüsü' },
    { icon: 'bi-clock-fill', kicker: 'Çalışma Saatleri', val: 'Hafta İçi 08:30–18:00' }
  ],
  'kvkk.html': [
    { icon: 'bi-file-earmark-lock-fill', kicker: 'Yasal Uyumluluk', val: '6698 Sayılı KVKK' },
    { icon: 'bi-eye-slash-fill', kicker: 'Şeffaf Gizlilik', val: 'Sıfır Takip Çerezi' }
  ]
};

function injectInnerPageSatellites() {
  const file = window.location.pathname.split('/').pop() || 'index.html';
  const pair = PAGE_SATELLITES[file];
  if (!pair) return;

  const container = document.querySelector('.page-hero > .container');
  if (!container || container.querySelector('.page-hero-satellites')) return;

  const existing = Array.from(container.childNodes);
  const row = document.createElement('div');
  row.className = 'row align-items-center g-4';

  const leftCol = document.createElement('div');
  leftCol.className = 'col-lg-8';
  existing.forEach((n) => leftCol.appendChild(n));

  const rightCol = document.createElement('div');
  rightCol.className = 'col-lg-4 d-none d-lg-flex justify-content-end';
  rightCol.innerHTML = `
    <div class="page-hero-satellites">
      ${pair
        .map(
          (s) => `
        <div class="page-hero-sat">
          <span class="page-hero-sat__icon" aria-hidden="true"><i class="bi ${s.icon}"></i></span>
          <span>
            <span class="page-hero-sat__kicker">${s.kicker}</span>
            <span class="page-hero-sat__val">${s.val}</span>
          </span>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  row.append(leftCol, rightCol);
  container.appendChild(row);
}

/**
 * 2. Tüm 11 iç sayfadaki statik .page-hero__wave dalgasını 3 hızlı yaşayan SVG dalgaya yükseltir
 */
function upgradeInnerHeroWaves() {
  document.querySelectorAll('.page-hero__wave').forEach((wrap) => {
    if (wrap.classList.contains('living-wave')) return;
    wrap.classList.add('living-wave');
    const pathBack = 'M0,42 C240,78 480,10 720,42 C960,74 1200,12 1440,42 L1440,80 L0,80 Z';
    const pathMid = 'M0,52 C280,20 520,76 760,48 C1000,22 1220,74 1440,52 L1440,80 L0,80 Z';
    const pathFront = 'M0,58 C320,82 640,26 960,56 C1180,74 1320,46 1440,58 L1440,80 L0,80 Z';

    wrap.innerHTML = `
      <div class="living-wave__layer living-wave__layer--back">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="rgba(255,255,255,0.20)" d="${pathBack}"/></svg>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="rgba(255,255,255,0.20)" d="${pathBack}"/></svg>
      </div>
      <div class="living-wave__layer living-wave__layer--mid">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="rgba(255,255,255,0.42)" d="${pathMid}"/></svg>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="rgba(255,255,255,0.42)" d="${pathMid}"/></svg>
      </div>
      <div class="living-wave__layer living-wave__layer--front">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="var(--tekmer-bg)" d="${pathFront}"/></svg>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path fill="var(--tekmer-bg)" d="${pathFront}"/></svg>
      </div>
    `;
  });
}

/**
 * 3. Tek Delege Pointer Spotlight Yöneticisi (WeakMap Rect Önbellekli — 0 Layout Thrash)
 */
const spotRectCache = new WeakMap();

function initDelegatedSpotlight() {
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer) return;

  let currentCard = null;
  let raf = 0;
  let lastX = 0;
  let lastY = 0;

  document.addEventListener(
    'pointermove',
    (e) => {
      if (prefersReducedMotion()) return;
      const card = e.target?.closest?.('.kinetic-spot');
      if (!card) {
        currentCard = null;
        return;
      }
      if (card !== currentCard) {
        currentCard = card;
        spotRectCache.set(card, card.getBoundingClientRect());
      }
      lastX = e.clientX;
      lastY = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!currentCard) return;
        const rect = spotRectCache.get(currentCard) || currentCard.getBoundingClientRect();
        currentCard.style.setProperty('--spot-x', `${(lastX - rect.left).toFixed(1)}px`);
        currentCard.style.setProperty('--spot-y', `${(lastY - rect.top).toFixed(1)}px`);
      });
    },
    { passive: true }
  );

  // Scroll veya resize sonrasında önbellek tazele
  const clearCurrent = () => {
    currentCard = null;
  };
  window.addEventListener('scroll', clearCurrent, { passive: true });
  window.addEventListener('resize', clearCurrent, { passive: true });
}

function bindSpotlightCards(scope) {
  const cards = scope.querySelectorAll(SPOTLIGHT_SELECTORS);
  cards.forEach((card) => {
    if (card.dataset.spotBound) return;
    card.dataset.spotBound = '1';
    card.classList.add('kinetic-spot');
    if (card.matches(DARK_SPOTLIGHT_SELECTORS)) {
      card.classList.add('kinetic-spot--dark');
    }
  });
}

/**
 * 4. Yumuşak 3D Perspektif Tilt (±4.5° — kurumsal sakinlikte, sadece masaüstü)
 */
function bindSoftTilt(scope) {
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer) return;

  scope.querySelectorAll(TILT_SELECTORS).forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.classList.add('kinetic-tilt');

    const maxTilt = card.classList.contains('hero-showcase-card') ? 3.8 : 4.5;
    let raf = 0;

    card.addEventListener(
      'pointermove',
      (e) => {
        if (prefersReducedMotion()) return;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -2 * maxTilt;
          const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * maxTilt;
          card.classList.add('is-tilting');
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
          raf = 0;
        });
      },
      { passive: true }
    );

    card.addEventListener(
      'pointerleave',
      () => {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        card.classList.remove('is-tilting');
        card.style.transform = '';
      },
      { passive: true }
    );
  });
}

/**
 * 5. Manyetik CTA Butonları (±5px yumuşak çekim + yaylı dönüş)
 */
function bindMagneticButtons(scope) {
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer) return;

  scope.querySelectorAll(MAGNETIC_SELECTORS).forEach((btn) => {
    if (btn.dataset.magneticBound) return;
    btn.dataset.magneticBound = '1';

    const strength = 5.5;
    let raf = 0;

    btn.addEventListener(
      'pointermove',
      (e) => {
        if (prefersReducedMotion()) return;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const rect = btn.getBoundingClientRect();
          const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * strength;
          const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * strength;
          btn.classList.add('is-magnetic-active');
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 1.5).toFixed(1)}px, 0)`;
          raf = 0;
        });
      },
      { passive: true }
    );

    btn.addEventListener(
      'pointerleave',
      () => {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        btn.classList.remove('is-magnetic-active');
        btn.style.transform = '';
      },
      { passive: true }
    );
  });
}

/**
 * 6. Masaüstü Navbar Kayan Cam Kapsül Göstergesi
 */
function initNavbarKineticPill() {
  const nav = document.querySelector('#desktopNavbar .navbar-nav');
  if (!nav || nav.querySelector('.nav-kinetic-pill')) return;

  const pill = document.createElement('span');
  pill.className = 'nav-kinetic-pill';
  pill.setAttribute('aria-hidden', 'true');
  nav.prepend(pill);

  const links = nav.querySelectorAll(':scope > .nav-item > .nav-link');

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

  links.forEach((link) => {
    link.addEventListener('pointerenter', () => moveTo(link), { passive: true });
    link.addEventListener('focus', () => moveTo(link));
  });

  nav.addEventListener(
    'pointerleave',
    () => pill.classList.remove('is-visible'),
    { passive: true }
  );
}

/**
 * 7. Hero Yüzen Uydu Rozetleri & Orbital Halkalar için İmleç Paralaksı
 */
function initMouseParallax() {
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer) return;

  const hero = document.querySelector('.hero-section');
  if (!hero) return;

  const layers = hero.querySelectorAll('[data-mouse-parallax]');
  if (!layers.length) return;

  let raf = 0;
  hero.addEventListener(
    'pointermove',
    (e) => {
      if (prefersReducedMotion()) return;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        layers.forEach((el) => {
          const depth = Number(el.dataset.mouseParallax) || 12;
          const tx = (nx * depth * -1).toFixed(1);
          const ty = (ny * depth * -1).toFixed(1);
          el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        });
        raf = 0;
      });
    },
    { passive: true }
  );

  hero.addEventListener(
    'pointerleave',
    () => {
      layers.forEach((el) => {
        el.style.transform = '';
      });
    },
    { passive: true }
  );
}

/**
 * 8. CSS animation-timeline: view() desteklemeyen tarayıcılar için hafif Scroll Parallax yedeği
 */
function initScrollParallaxFallback() {
  const supportsViewTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (supportsViewTimeline) return;

  const nodes = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!nodes.length) return;

  let raf = 0;
  const update = () => {
    raf = 0;
    if (prefersReducedMotion()) {
      nodes.forEach((el) => el.style.setProperty('--parallax-y', '0px'));
      return;
    }
    const vh = window.innerHeight || 800;
    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const ratio = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const amp = el.dataset.parallax === 'med' ? 36 : 20;
      el.style.setProperty('--parallax-y', `${(ratio * amp).toFixed(1)}px`);
    });
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/**
 * 9. 5 Adımda Kabul Süreci — Scroll İlerlemesine Bağlı Cyan Işık Demeti
 */
function initProcessBeam() {
  const wrap = document.querySelector('.process-timeline-wrap');
  const fill = document.getElementById('processBeamFill');
  if (!wrap || !fill) return;

  const steps = Array.from(wrap.querySelectorAll('.process-step'));
  let raf = 0;

  const update = () => {
    raf = 0;
    if (prefersReducedMotion()) {
      fill.style.setProperty('--beam-ratio', '1');
      steps.forEach((s) => s.classList.add('is-lit'));
      return;
    }

    const rect = wrap.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const raw = (vh * 0.78 - rect.top) / Math.max(1, rect.height + vh * 0.25);
    const ratio = Math.min(1, Math.max(0.16, raw));
    fill.style.setProperty('--beam-ratio', ratio.toFixed(3));

    const litCount = Math.max(1, Math.ceil(ratio * steps.length));
    steps.forEach((step, idx) => {
      step.classList.toggle('is-lit', idx < litCount);
    });
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

/**
 * 10. Hero Kayan Odak Sektörü Kelime Bandı (WCAG Duraklatma ile Tam Senkronize)
 */
function initHeroWordTicker() {
  const container = document.getElementById('heroWordTicker');
  if (!container) return;

  const words = Array.from(container.querySelectorAll('.hero-ticker__word'));
  if (words.length < 2) return;

  let index = 0;
  words.forEach((w, i) => w.classList.toggle('is-active', i === 0));

  // Hero autoplay/duraklat düğmesi ile senkronize çalışır
  const heroToggle = document.getElementById('heroAutoplayToggle');
  if (heroToggle) {
    heroToggle.addEventListener('click', () => {
      tickerPausedByUser = heroToggle.getAttribute('aria-pressed') === 'true';
      if (tickerPausedByUser) {
        stopHeroTicker();
      } else {
        startHeroTicker();
      }
    });
  }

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

  if (!prefersReducedMotion()) {
    startHeroTicker();
  }
}

function startHeroTicker() {
  const container = document.getElementById('heroWordTicker');
  if (!container || !container._advance || tickerPausedByUser || prefersReducedMotion() || tickerTimer) {
    return;
  }
  tickerTimer = setInterval(() => {
    if (!document.hidden && !prefersReducedMotion() && !tickerPausedByUser) {
      container._advance();
    }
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

/**
 * 11. Amiral kartlara dönen ışıklı cyan çerçeve huzmesi (.kinetic-beam-border) ekler
 */
function bindBeamBorders(scope) {
  scope.querySelectorAll(BEAM_BORDER_SELECTORS).forEach((el) => {
    el.classList.add('kinetic-beam-border');
  });
}

/**
 * 12. Hero & tüm iç sayfa .page-hero alanlarına 3D jiroskopik yörünge halkaları enjekte eder
 */
function initGyroscopeOrbits() {
  document.querySelectorAll('.hero-section, .page-hero').forEach((host) => {
    if (host.querySelector('.kinetic-gyro')) return;
    const gyro = document.createElement('div');
    gyro.className = 'kinetic-gyro';
    gyro.setAttribute('aria-hidden', 'true');
    gyro.innerHTML = `
      <div class="kinetic-gyro__ring kinetic-gyro__ring--a"><span class="kinetic-gyro__dot"></span></div>
      <div class="kinetic-gyro__ring kinetic-gyro__ring--b"><span class="kinetic-gyro__dot"></span></div>
      <div class="kinetic-gyro__ring kinetic-gyro__ring--c"></div>
    `;
    host.appendChild(gyro);
  });
}

/**
 * 13. Masaüstü Yumuşak İmleç Halesi (Fine-pointer only; OS imlecini gizlemez)
 */
function initAmbientCursorHalo() {
  const isFine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (!isFine || document.querySelector('.kinetic-cursor-ring')) return;

  const ring = document.createElement('div');
  ring.className = 'kinetic-cursor-ring';
  ring.setAttribute('aria-hidden', 'true');

  const dot = document.createElement('div');
  dot.className = 'kinetic-cursor-dot';
  dot.setAttribute('aria-hidden', 'true');

  document.body.append(ring, dot);

  let targetX = -100;
  let targetY = -100;
  let curX = -100;
  let curY = -100;
  let active = false;
  let rafId = 0;

  const hoverSelector = 'a, button, .bento-card, .flip-card, .company-card, .media-card, .tour-room-btn, input[type="range"]';

  const tick = () => {
    if (!active || prefersReducedMotion()) {
      rafId = 0;
      return;
    }
    curX += (targetX - curX) * 0.16;
    curY += (targetY - curY) * 0.16;
    ring.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
    dot.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;
    rafId = requestAnimationFrame(tick);
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        curX = targetX;
        curY = targetY;
        active = true;
        ring.classList.add('is-visible');
        dot.classList.add('is-visible');
      }
      const hovering = Boolean(e.target?.closest?.(hoverSelector));
      ring.classList.toggle('is-hovering', hovering);
      if (!rafId) rafId = requestAnimationFrame(tick);
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerleave',
    () => {
      active = false;
      ring.classList.remove('is-visible', 'is-hovering');
      dot.classList.remove('is-visible');
    },
    { passive: true }
  );
}

/**
 * 14. Kelime Bazlı Kinetik Başlık Girişi (aria-label korunarak tam erişilebilir)
 */
function initSplitTitleReveal() {
  const titles = document.querySelectorAll('.hero-title, .page-hero__title');
  if (!titles.length) return;

  document.documentElement.classList.add('js-split-ready');

  titles.forEach((h1) => {
    if (h1.dataset.splitBound) return;
    h1.dataset.splitBound = '1';
    const plainText = h1.textContent.replace(/\s+/g, ' ').trim();
    if (plainText) h1.setAttribute('aria-label', plainText);

    let wordIdx = 0;
    const walk = (node, insideGradient = false) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const mask = document.createElement('span');
            mask.className = 'split-word-mask';
            mask.setAttribute('aria-hidden', 'true');
            const span = document.createElement('span');
            span.className = insideGradient ? 'split-word text-gradient' : 'split-word';
            span.style.setProperty('--word-delay', `${wordIdx * 55}ms`);
            span.textContent = part;
            mask.appendChild(span);
            frag.appendChild(mask);
            wordIdx += 1;
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const hasGrad = node.classList.contains('text-gradient');
        if (hasGrad) {
          // background-clip:text iç içe inline-block alt öğelerde saydam kalır;
          // sınıfı yaprak .split-word öğelerine aktarıp dış sarmalayıcıdan kaldırıyoruz
          node.classList.remove('text-gradient');
        }
        Array.from(node.childNodes).forEach((child) => walk(child, insideGradient || hasGrad));
      }
    };

    Array.from(h1.childNodes).forEach((child) => walk(child, false));
  });
}

/**
 * 15. 5 Öğeli Soft Mega-Navbar — Masaüstü Hover-Preview + Klavye/Tıklama Erişilebilirliği
 */
function initDesktopDropdownHover() {
  const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  if (!canHover) return;

  const dropdownItems = document.querySelectorAll('.tekmer-navbar .nav-item.dropdown');
  dropdownItems.forEach((item) => {
    const toggle = item.querySelector('[data-bs-toggle="dropdown"]');
    if (!toggle) return;

    let closeTimer = null;

    item.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 1200) return;
      clearTimeout(closeTimer);
      if (window.bootstrap?.Dropdown) {
        const inst = window.bootstrap.Dropdown.getOrCreateInstance(toggle);
        inst.show();
      }
    });

    item.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch' || window.innerWidth < 1200) return;
      closeTimer = setTimeout(() => {
        if (window.bootstrap?.Dropdown) {
          const inst = window.bootstrap.Dropdown.getOrCreateInstance(toggle);
          inst.hide();
        }
      }, 140);
    });
  });
}

/**
 * 16. Tüm Sekme & Filtre Çubuklarında Kayan Yaylı Kapsül Göstergesi
 */
const slidingPillGroups = [];

function initSlidingFilterPills() {
  const selectors = ['.tekmer-tabs', '#sectorFilters', '#mediaFilters'];
  selectors.forEach((sel) => {
    const group = document.querySelector(sel);
    if (!group || group.dataset.slidingBound) return;
    group.dataset.slidingBound = '1';
    group.classList.add('has-sliding-pill');

    const ensurePill = () => {
      let pill = group.querySelector(':scope > .filter-kinetic-pill');
      if (!pill) {
        pill = document.createElement('span');
        pill.className = 'filter-kinetic-pill';
        pill.setAttribute('aria-hidden', 'true');
        group.prepend(pill);
      }
      return pill;
    };

    const sync = () => {
      const pill = ensurePill();
      const active = group.querySelector('[aria-pressed="true"], .nav-link.active');
      if (!active) {
        pill.classList.remove('is-visible');
        return;
      }
      const gRect = group.getBoundingClientRect();
      const aRect = active.getBoundingClientRect();
      if (aRect.width === 0) return;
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
  requestAnimationFrame(() => {
    slidingPillGroups.forEach((fn) => fn());
  });
}

/**
 * 17. İşletim sistemi reduced-motion aktifken tek tıkla tam hareketi açan kibar TopBar çipi
 */
function injectMotionResumeChip() {
  const userChoice = document.documentElement.getAttribute('data-reduced-motion');
  const osReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!osReduced || userChoice === 'false' || userChoice === 'true') return;

  const topbarActions = document.querySelector('.tekmer-topbar .ms-auto');
  if (!topbarActions || document.getElementById('a11yOsMotionChip')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'a11yOsMotionChip';
  btn.className = 'a11y-motion-chip';
  btn.innerHTML = '<i class="bi bi-stars" aria-hidden="true"></i><span>Animasyonları Aç</span>';
  btn.addEventListener('click', () => {
    document.documentElement.setAttribute('data-reduced-motion', 'false');
    localStorage.setItem('tekmer_a11y_reduced_motion', 'false');
    const sw = document.getElementById('a11yReducedMotion');
    if (sw) sw.checked = false;
    window.dispatchEvent(new CustomEvent('tekmer:motionchange', { detail: { reduced: false } }));
    btn.remove();
  });
  topbarActions.prepend(btn);
}

/**
 * 18. KVKK Sayfası Sticky İçindekiler ScrollSpy (Aktif Madde Vurgusu)
 */
function initLegalTocSpy() {
  const links = Array.from(document.querySelectorAll('.legal-toc__link'));
  const sections = Array.from(document.querySelectorAll('.legal-section[id]'));
  if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

  const setActive = (id) => {
    links.forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
    });
  };

  setActive(sections[0].id);

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 }
  );

  sections.forEach((sec) => obs.observe(sec));
}
