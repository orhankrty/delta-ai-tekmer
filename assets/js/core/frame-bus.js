const frameTasks = new Map();
const scrollListeners = new Set();
const scrollEndListeners = new Set();
const resizeListeners = new Set();
let rectCache = new WeakMap();

let rafId = 0;
let lastNow = 0;
let scrollRaf = 0;
let resizeRaf = 0;
let scrollIdleTimer = 0;
let scrollingNow = false;
let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
let lastScrollAt = 0;
let smoothVelocity = 0;
let scrollDir = 1;
let cachedVh = typeof window !== 'undefined' ? window.innerHeight || 800 : 800;
let cachedVw = typeof window !== 'undefined' ? window.innerWidth || 1280 : 1280;
let cachedMaxScroll = 1;
let busBound = false;

function refreshDocMetrics() {
  cachedVh = window.innerHeight || 800;
  cachedVw = window.innerWidth || 1280;
  cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - cachedVh);
}

function finishScroll() {
  clearTimeout(scrollIdleTimer);
  scrollIdleTimer = 0;
  if (!scrollingNow) return;
  scrollingNow = false;
  smoothVelocity = 0;
  const state = buildViewportState(0, scrollDir);
  scrollEndListeners.forEach((fn) => fn(state));
}

function ensureBus() {
  if (busBound || typeof window === 'undefined') return;
  busBound = true;
  refreshDocMetrics();

  window.addEventListener(
    'scroll',
    () => {
      rectCache = new WeakMap();
      scrollingNow = true;
      clearTimeout(scrollIdleTimer);
      scrollIdleTimer = setTimeout(finishScroll, 130);
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(flushScroll);
      }
    },
    { passive: true }
  );

  if ('onscrollend' in window) {
    window.addEventListener('scrollend', finishScroll, { passive: true });
  }

  if ('ResizeObserver' in window && document.body) {
    const ro = new ResizeObserver((entries) => {
      const h = entries[0]?.contentRect?.height;
      if (h) cachedMaxScroll = Math.max(1, h - cachedVh);
    });
    ro.observe(document.body);
  }

  window.addEventListener('load', refreshDocMetrics, { passive: true });

  window.addEventListener(
    'resize',
    () => {
      rectCache = new WeakMap();
      if (!resizeRaf) {
        resizeRaf = requestAnimationFrame(flushResize);
      }
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastNow = 0;
    } else if (frameTasks.size > 0 && !rafId) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(tickBus);
    }
  });
}

function buildViewportState(velocity = 0, dir = scrollDir) {
  const y = window.scrollY;
  return {
    scrollY: y,
    vh: cachedVh,
    vw: cachedVw,
    progress: Math.max(0, Math.min(1, y / cachedMaxScroll)),
    velocity,
    dir
  };
}

function flushScroll() {
  scrollRaf = 0;
  const now = performance.now();
  const y = window.scrollY;
  const dy = y - lastScrollY;
  const elapsed = Math.max(8, now - (lastScrollAt || now - 16));
  const instVel = Math.max(-4.5, Math.min(4.5, dy / elapsed));
  smoothVelocity = smoothVelocity * 0.55 + instVel * 0.45;
  if (Math.abs(dy) > 0.5) scrollDir = dy > 0 ? 1 : -1;
  lastScrollY = y;
  lastScrollAt = now;

  const state = buildViewportState(smoothVelocity, scrollDir);
  scrollListeners.forEach((fn) => fn(state));
}

function flushResize() {
  resizeRaf = 0;
  refreshDocMetrics();
  const state = buildViewportState(0, scrollDir);
  resizeListeners.forEach((fn) => fn(state));
  scrollListeners.forEach((fn) => fn(state));
}

function tickBus(now) {
  rafId = 0;
  if (document.hidden || frameTasks.size === 0) {
    lastNow = 0;
    return;
  }
  const elapsed = lastNow ? Math.max(1, now - lastNow) : 16.6667;
  const dt = Math.min(2.2, elapsed / 16.6667);
  lastNow = now;

  frameTasks.forEach((fn) => {
    fn(now, dt);
  });

  if (frameTasks.size > 0 && !document.hidden) {
    rafId = requestAnimationFrame(tickBus);
  }
}

export function registerFrameTask(id, fn) {
  ensureBus();
  frameTasks.set(id, fn);
  if (!rafId && !document.hidden) {
    lastNow = performance.now();
    rafId = requestAnimationFrame(tickBus);
  }
}

export function unregisterFrameTask(id) {
  frameTasks.delete(id);
  if (frameTasks.size === 0 && rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
    lastNow = 0;
  }
}

export function isScrolling() {
  return scrollingNow;
}

export function subscribeScroll(fn, immediate = true) {
  ensureBus();
  scrollListeners.add(fn);
  if (immediate) fn(buildViewportState(0, 1));
  return () => scrollListeners.delete(fn);
}

export function subscribeScrollEnd(fn) {
  ensureBus();
  scrollEndListeners.add(fn);
  return () => scrollEndListeners.delete(fn);
}

export function subscribeResize(fn) {
  ensureBus();
  resizeListeners.add(fn);
  return () => resizeListeners.delete(fn);
}

export function getCachedRect(el) {
  let r = rectCache.get(el);
  if (!r) {
    r = el.getBoundingClientRect();
    rectCache.set(el, r);
  }
  return r;
}

export function invalidateRectCache(el) {
  if (el) rectCache.delete(el);
  else rectCache = new WeakMap();
}
