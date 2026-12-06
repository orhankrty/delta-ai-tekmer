const frameTasks = new Map();
const scrollListeners = new Set();
const resizeListeners = new Set();
let rectCache = new WeakMap();

let rafId = 0;
let lastNow = 0;
let scrollRaf = 0;
let resizeRaf = 0;
let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
let lastScrollAt = 0;
let smoothVelocity = 0;
let scrollDir = 1;
let busBound = false;

function ensureBus() {
  if (busBound || typeof window === 'undefined') return;
  busBound = true;

  window.addEventListener(
    'scroll',
    () => {
      rectCache = new WeakMap();
      if (!scrollRaf) {
        scrollRaf = requestAnimationFrame(flushScroll);
      }
    },
    { passive: true }
  );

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

function flushScroll() {
  scrollRaf = 0;
  const now = performance.now();
  const y = window.scrollY;
  const vh = window.innerHeight || 800;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  const dy = y - lastScrollY;
  const elapsed = Math.max(8, now - (lastScrollAt || now - 16));
  const instVel = Math.max(-4.5, Math.min(4.5, dy / elapsed));
  smoothVelocity = smoothVelocity * 0.55 + instVel * 0.45;
  if (Math.abs(dy) > 0.5) scrollDir = dy > 0 ? 1 : -1;
  lastScrollY = y;
  lastScrollAt = now;

  const state = {
    scrollY: y,
    vh,
    vw: window.innerWidth || 1280,
    progress: Math.max(0, Math.min(1, y / maxScroll)),
    velocity: smoothVelocity,
    dir: scrollDir
  };
  scrollListeners.forEach((fn) => fn(state));
}

function flushResize() {
  resizeRaf = 0;
  const y = window.scrollY;
  const vh = window.innerHeight || 800;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  const state = {
    scrollY: y,
    vh,
    vw: window.innerWidth || 1280,
    progress: Math.max(0, Math.min(1, y / maxScroll)),
    velocity: 0,
    dir: scrollDir
  };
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

export function subscribeScroll(fn, immediate = true) {
  ensureBus();
  scrollListeners.add(fn);
  if (immediate) {
    const y = window.scrollY;
    const vh = window.innerHeight || 800;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    fn({
      scrollY: y,
      vh,
      vw: window.innerWidth || 1280,
      progress: Math.max(0, Math.min(1, y / maxScroll)),
      velocity: 0,
      dir: 1
    });
  }
  return () => scrollListeners.delete(fn);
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
