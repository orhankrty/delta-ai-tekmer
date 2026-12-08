import { prefersReducedMotion } from '../core/utils.js';
import { subscribeScroll } from '../core/frame-bus.js';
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

    window.addEventListener('tekmer:langchange', () => {
      finalizeAllCounters(document);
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

  subscribeScroll(({ scrollY, vh }) => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - vh;
    const ratio = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    doc.style.setProperty('--scroll-progress', ratio.toFixed(4));
  });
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

const LOCALE_BY_LANG = {
  tr: 'tr-TR',
  en: 'en-US',
  de: 'de-DE',
  ar: 'ar-EG'
};

const formatterCache = new Map();

const formatNumber = (n, decimals = 0) => {
  const lang = document.documentElement.lang || 'tr';
  const locale = LOCALE_BY_LANG[lang] || 'tr-TR';
  const key = `${locale}:${decimals}`;
  let fmt = formatterCache.get(key);
  if (!fmt) {
    fmt = new Intl.NumberFormat(
      locale,
      decimals > 0 ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals } : undefined
    );
    formatterCache.set(key, fmt);
  }
  return fmt.format(decimals > 0 ? n : Math.round(n));
};

function formatCounterDisplay(value, prefix, suffix, decimals = 0) {
  const lang = document.documentElement.lang || 'tr';
  const num = formatNumber(value, decimals);
  if (prefix === '%' && suffix === "'e kadar") {
    if (lang === 'en') return `Up to ${num}%`;
    if (lang === 'de') return `Bis zu ${num} %`;
    if (lang === 'ar') return `حتى ${num}%`;
  }
  if (prefix === '%' && !suffix) {
    if (lang === 'en') return `${num}%`;
    if (lang === 'de') return `${num} %`;
    if (lang === 'ar') return `${num}%`;
  }
  if (suffix === ' M ₺') {
    if (lang === 'en') return `${num}M TL`;
    if (lang === 'de') return `${num} Mio. TL`;
    if (lang === 'ar') return `${num} مليون ₺`;
  }
  if (suffix === ' Girişim') {
    if (lang === 'en') return `${num} Startups`;
    if (lang === 'de') return `${num} Start-ups`;
    if (lang === 'ar') return `${num} شركة`;
  }
  return `${prefix}${num}${suffix}`;
}

function setFinalCounter(el) {
  const target = Number(el.dataset.counter || 0);
  const decimals = Number(el.dataset.decimals || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  el.textContent = formatCounterDisplay(target, prefix, suffix, decimals);
}

function finalizeAllCounters(scope) {
  scope.querySelectorAll('[data-counter]').forEach(setFinalCounter);
}

function animateCounter(el) {
  const target = Number(el.dataset.counter || 0);
  const decimals = Number(el.dataset.decimals || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 1150;
  const start = performance.now();
  let lastText = el.textContent;

  const tick = (now) => {
    if (prefersReducedMotion()) {
      setFinalCounter(el);
      return;
    }
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const nextText = formatCounterDisplay(target * eased, prefix, suffix, decimals);
    if (nextText !== lastText) {
      lastText = nextText;
      el.textContent = nextText;
    }
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      setFinalCounter(el);
      el.classList.add('is-counted');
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
