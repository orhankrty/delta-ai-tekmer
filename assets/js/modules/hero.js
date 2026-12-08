import { prefersReducedMotion } from '../core/utils.js';

export function initHomeMedia() {
  initHeroSwiper();
  initAnnouncementsSwiper();
}

function initHeroSwiper() {
  const el = document.getElementById('heroSwiper');
  if (!el || typeof window.Swiper === 'undefined') return;

  const reduced = prefersReducedMotion();
  const pauseBtn = document.getElementById('heroAutoplayToggle');
  const statusRegion = document.getElementById('heroSlideStatus');

  const swiper = new window.Swiper(el, {
    loop: true,
    speed: reduced ? 0 : 900,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    autoplay: reduced
      ? false
      : {
          delay: 5500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        },
    keyboard: {
      enabled: true,
      onlyInViewport: true
    },
    navigation: {
      prevEl: '#heroPrev',
      nextEl: '#heroNext'
    },
    pagination: {
      el: '#heroPagination',
      clickable: true
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Önceki görsel',
      nextSlideMessage: 'Sonraki görsel',
      firstSlideMessage: 'İlk görsel',
      lastSlideMessage: 'Son görsel',
      paginationBulletMessage: '{{index}}. görsele geç'
    },
    on: {
      slideChange(instance) {
        if (statusRegion) {
          const total = instance.slides.length;
          statusRegion.textContent = `Vitrin görseli ${instance.realIndex + 1} / ${total}`;
        }
      }
    }
  });

  let isPaused = reduced;

  const syncPauseBtn = () => {
    if (!pauseBtn) return;
    pauseBtn.setAttribute('aria-pressed', String(isPaused));
    pauseBtn.innerHTML = isPaused
      ? '<i class="bi bi-play-fill" aria-hidden="true"></i><span>Oynat</span>'
      : '<i class="bi bi-pause-fill" aria-hidden="true"></i><span>Duraklat</span>';
  };

  syncPauseBtn();

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      if (isPaused) {
        swiper.params.autoplay = {
          delay: 5500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        };
        swiper.autoplay.start();
        isPaused = false;
      } else {
        swiper.autoplay.stop();
        isPaused = true;
      }
      syncPauseBtn();
    });
  }

  window.addEventListener('tekmer:motionchange', (e) => {
    if (e.detail?.reduced) {
      swiper.autoplay.stop();
      isPaused = true;
      syncPauseBtn();
    }
  });

  const heroSection = el.closest('.hero-section');
  if (heroSection && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        if (isPaused || prefersReducedMotion()) return;
        if (entries[0]?.isIntersecting) swiper.autoplay?.start?.();
        else swiper.autoplay?.stop?.();
      },
      { threshold: 0.02 }
    ).observe(heroSection);
  }
}

function initAnnouncementsSwiper() {
  const el = document.getElementById('announcementsSwiper');
  if (!el || typeof window.Swiper === 'undefined') return;

  new window.Swiper(el, {
    slidesPerView: 1,
    spaceBetween: 20,
    keyboard: {
      enabled: true,
      onlyInViewport: true
    },
    navigation: {
      prevEl: '#newsPrev',
      nextEl: '#newsNext'
    },
    a11y: {
      enabled: true,
      prevSlideMessage: 'Önceki duyuru',
      nextSlideMessage: 'Sonraki duyuru'
    },
    breakpoints: {
      576: { slidesPerView: 1.3 },
      768: { slidesPerView: 2 },
      1200: { slidesPerView: 3 }
    }
  });
}
