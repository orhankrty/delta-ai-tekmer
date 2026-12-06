import { prefersReducedMotion } from '../core/utils.js';

const SESSION_KEY = 'tekmer_preloader_seen';
const SUB_BY_LANG = {
  tr: 'Yeni Dünyada Yerinizi Alın',
  en: 'Take Your Place in the New World',
  de: 'Nehmen Sie Ihren Platz in der neuen Welt ein',
  ar: 'احجز مكانك في العالم الجديد'
};
const RING_CIRC = 326.73;

let finished = false;

export function initPreloader() {
  const isHighContrast = document.documentElement.getAttribute('data-contrast') === 'high';
  let overlay = document.getElementById('tekmerPreloader');

  if (prefersReducedMotion() || isHighContrast) {
    overlay?.classList.add('is-done');
    overlay?.remove();
    dispatchDone();
    return;
  }

  const savedLang = localStorage.getItem('tekmer_lang') || 'tr';
  const subText = SUB_BY_LANG[savedLang] || SUB_BY_LANG.tr;

  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'tekmerPreloader';
    overlay.className = 'tekmer-preloader';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.prepend(overlay);
  }

  if (!overlay.querySelector('.tekmer-preloader__stage')) {
    overlay.innerHTML = `
      <div class="tekmer-preloader__grid" aria-hidden="true"></div>
      <div class="tekmer-preloader__inner">
        <div class="tekmer-preloader__stage">
          <svg class="tekmer-preloader__ring-svg" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
            <defs>
              <linearGradient id="plArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#0082c8"/>
                <stop offset="55%" stop-color="#29bdf5"/>
                <stop offset="100%" stop-color="#ffffff"/>
              </linearGradient>
            </defs>
            <circle class="tekmer-preloader__ticks" cx="60" cy="60" r="56" fill="none" stroke="rgba(108,214,255,0.2)" stroke-width="1" stroke-dasharray="2 7.77"/>
            <circle class="tekmer-preloader__track" cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="2"/>
            <circle class="tekmer-preloader__arc" cx="60" cy="60" r="52" fill="none" stroke="url(#plArcGrad)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="${RING_CIRC}" stroke-dashoffset="${RING_CIRC}"/>
          </svg>
          <div class="tekmer-preloader__prism" aria-hidden="true">
            <svg viewBox="0 0 84 78" width="66" height="62" fill="none">
              <defs>
                <linearGradient id="plFL" x1="15%" y1="100%" x2="80%" y2="0%">
                  <stop offset="0%" stop-color="#c4e4ff"/>
                  <stop offset="100%" stop-color="#ffffff"/>
                </linearGradient>
                <linearGradient id="plFR" x1="20%" y1="0%" x2="88%" y2="100%">
                  <stop offset="0%" stop-color="#7ce4ff"/>
                  <stop offset="55%" stop-color="#29bdf5"/>
                  <stop offset="100%" stop-color="#0082c8"/>
                </linearGradient>
                <linearGradient id="plFB" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stop-color="#9ad4ff"/>
                  <stop offset="100%" stop-color="#00a4e8"/>
                </linearGradient>
              </defs>
              <path class="tekmer-preloader__facet tekmer-preloader__facet--a" d="M42 7.6 L49.2 20.1 L27.65 57.5 L20.4 70 L10.2 70 C6.9 70 4.9 66.4 6.5 63.6 L38.3 8.5 C39.3 6.8 41.2 6.8 42 7.6 Z" fill="url(#plFL)" stroke="#ffffff" stroke-width="1.2"/>
              <path class="tekmer-preloader__facet tekmer-preloader__facet--b" d="M49.2 20.1 L77.5 63.6 C79.1 66.4 77.1 70 73.8 70 L63.6 70 L42 32.65 L49.2 20.1 Z" fill="url(#plFR)" stroke="#7ce4ff" stroke-width="1.2"/>
              <path class="tekmer-preloader__facet tekmer-preloader__facet--c" d="M27.65 57.5 L56.35 57.5 L63.6 70 L20.4 70 Z" fill="url(#plFB)" stroke="#6cd6ff" stroke-width="1.2"/>
              <path class="tekmer-preloader__core-spark" d="M42 40.5 L47.2 49.5 L42 54.5 L36.8 49.5 Z" fill="#ffffff"/>
            </svg>
            <span class="tekmer-preloader__sheen"></span>
          </div>
        </div>
        <div class="tekmer-preloader__brand">
          <span class="tekmer-preloader__title">DELTA <span class="tekmer-preloader__ai">AI</span> TEKMER</span>
          <span class="tekmer-preloader__sub">${subText}</span>
        </div>
        <div class="tekmer-preloader__telemetry" data-no-i18n>
          <span class="tekmer-preloader__dot"></span>
          <span class="tekmer-preloader__pct">00%</span>
        </div>
      </div>`;
  } else {
    const subEl = overlay.querySelector('.tekmer-preloader__sub');
    if (subEl) subEl.textContent = subText;
  }

  const arcEl = overlay.querySelector('.tekmer-preloader__arc');
  const pctEl = overlay.querySelector('.tekmer-preloader__pct');
  const targetDuration = sessionStorage.getItem(SESSION_KEY) === '1' ? 920 : 1450;
  const startTime = performance.now();
  let rafId = 0;

  const setProgress = (val) => {
    const clamped = Math.max(0, Math.min(100, val));
    if (arcEl) {
      arcEl.style.strokeDashoffset = (RING_CIRC * (1 - clamped / 100)).toFixed(2);
    }
    if (pctEl) {
      pctEl.textContent = `${String(Math.round(clamped)).padStart(2, '0')}%`;
    }
  };

  const dismiss = () => {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    sessionStorage.setItem(SESSION_KEY, '1');
    setProgress(100);
    setTimeout(() => {
      overlay.classList.add('is-exiting');
      dispatchDone();
      setTimeout(() => {
        overlay.classList.add('is-done');
        overlay.remove();
      }, 620);
    }, 70);
  };

  const tick = (now) => {
    if (finished) return;
    const linear = Math.min(1, (now - startTime) / targetDuration);
    const eased = 1 - Math.pow(1 - linear, 2.5);
    setProgress(Math.min(99, eased * 100));
    if (linear >= 1 && document.readyState !== 'loading') dismiss();
    else rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);
  overlay.addEventListener('click', dismiss, { once: true });
  const onEsc = (e) => {
    if (e.key === 'Escape') {
      dismiss();
      window.removeEventListener('keydown', onEsc);
    }
  };
  window.addEventListener('keydown', onEsc);
  setTimeout(dismiss, 2400);
}

function dispatchDone() {
  document.documentElement.classList.add('is-preloader-done');
  window.dispatchEvent(new CustomEvent('tekmer:preloader-done'));
}
