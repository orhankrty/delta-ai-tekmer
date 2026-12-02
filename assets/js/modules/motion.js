/**
 * Samsun TEKMER — Mantık Hiyerarşili Hareket Motoru
 * 1) Opt-in Scroll Reveal (IntersectionObserver + deterministik stagger)
 * 2) Animasyonlu Etki Sayaçları (1 kez çalışır, tabular-nums)
 * 3) Scroll ilerleme çubuğu JS fallback (CSS scroll() desteklemeyen tarayıcılar için)
 * 4) Dinamik render edilen DOM düğümleri için observeMotionElements() desteği
 */

import { prefersReducedMotion } from './a11y-toolbar.js';
import { refreshKineticBindings } from './kinetic.js';

let revealObserver = null;
let counterObserver = null;
let initialized = false;

export function initMotion() {
  if (!initialized) {
    document.documentElement.classList.add('js-motion-ready');
    initScrollProgressFallback();

    window.addEventListener('tekmer:motionchange', (e) => {
      if (e.detail?.reduced) {
        revealAllNow(document);
        finalizeAllCounters(document);
        revealObserver?.disconnect();
        counterObserver?.disconnect();
      }
    });

    initialized = true;
  }

  observeMotionElements(document);
}

export function observeMotionElements(scope = document) {
  bindScrollReveal(scope);
  bindCounters(scope);
  refreshKineticBindings(scope);
}

function initScrollProgressFallback() {
  const supportsScrollTimeline =
    typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline: scroll()');
  if (supportsScrollTimeline) return;

  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    doc.style.setProperty('--scroll-progress', ratio.toFixed(4));
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
}

function revealAllNow(scope) {
  scope.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
}

function bindScrollReveal(scope) {
  const nodes = scope.querySelectorAll('[data-reveal]:not([data-reveal-bound])');
  if (!nodes.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    nodes.forEach((el) => {
      el.dataset.revealBound = '1';
      el.classList.add('is-visible');
    });
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.dataset.revealDelay;
            if (delay) {
              el.style.setProperty('--reveal-delay', `${delay}ms`);
            }
            el.classList.add('is-visible');
            revealObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
  }

  nodes.forEach((el) => {
    el.dataset.revealBound = '1';
    revealObserver.observe(el);
  });
}

const formatNumber = (n) => new Intl.NumberFormat('tr-TR').format(Math.round(n));

function setFinalCounter(el) {
  const target = Number(el.dataset.counter || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  el.textContent = `${prefix}${formatNumber(target)}${suffix}`;
}

function finalizeAllCounters(scope) {
  scope.querySelectorAll('[data-counter]').forEach(setFinalCounter);
}

function animateCounter(el) {
  const target = Number(el.dataset.counter || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 1150;
  const start = performance.now();

  const tick = (now) => {
    if (prefersReducedMotion()) {
      setFinalCounter(el);
      return;
    }
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${prefix}${formatNumber(target * eased)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      setFinalCounter(el);
    }
  };

  requestAnimationFrame(tick);
}

function bindCounters(scope) {
  const counters = scope.querySelectorAll('[data-counter]:not([data-counter-bound])');
  if (!counters.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    counters.forEach((el) => {
      el.dataset.counterBound = '1';
      setFinalCounter(el);
    });
    return;
  }

  if (!counterObserver) {
    counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
  }

  counters.forEach((el) => {
    el.dataset.counterBound = '1';
    counterObserver.observe(el);
  });
}
