import { prefersReducedMotion } from '../core/utils.js';

const SESSION_KEY = 'tekmer_preloader_seen';
const SUB_BY_LANG = {
  tr: 'Yeni Dünyada Yerinizi Alın',
  en: 'Take Your Place in the New World',
  de: 'Nehmen Sie Ihren Platz in der neuen Welt ein',
  ar: 'احجز مكانك في العالم الجديد'
};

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

  if (!overlay.querySelector('.tekmer-preloader__orbit')) {
    overlay.innerHTML = `
      <div class="tekmer-preloader__inner">
        <div class="tekmer-preloader__orbit">
          <div class="tekmer-preloader__ring tekmer-preloader__ring--outer"><span class="tekmer-preloader__comet"></span></div>
          <div class="tekmer-preloader__ring tekmer-preloader__ring--inner"></div>
          <div class="tekmer-preloader__core" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
              <path d="M18 4 L32 30 H4 Z" stroke="#6cd6ff" stroke-width="2.4" stroke-linejoin="round"/>
              <path d="M18 12 L25.5 26.5 H10.5 Z" fill="#ffffff"/>
              <circle cx="18" cy="4" r="2.4" fill="#ffffff"/>
            </svg>
          </div>
        </div>
        <div class="tekmer-preloader__brand">
          <span class="tekmer-preloader__title">DELTA AI TEKMER</span>
          <span class="tekmer-preloader__sub">${subText}</span>
        </div>
        <div class="tekmer-preloader__progress-wrap">
          <progress class="tekmer-preloader__bar" max="100" value="0" aria-label="Sayfa yükleniyor"></progress>
          <span class="tekmer-preloader__pct">0%</span>
        </div>
      </div>`;
  } else {
    const subEl = overlay.querySelector('.tekmer-preloader__sub');
    if (subEl) subEl.textContent = subText;
  }

  const bar = overlay.querySelector('.tekmer-preloader__bar');
  const pctEl = overlay.querySelector('.tekmer-preloader__pct');
  const targetDuration = sessionStorage.getItem(SESSION_KEY) === '1' ? 1050 : 1850;
  const startTime = performance.now();
  let rafId = 0;

  const dismiss = () => {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    sessionStorage.setItem(SESSION_KEY, '1');
    if (bar) bar.value = 100;
    if (pctEl) pctEl.textContent = '100%';
    setTimeout(() => {
      overlay.classList.add('is-exiting');
      dispatchDone();
      setTimeout(() => {
        overlay.classList.add('is-done');
        overlay.remove();
      }, 640);
    }, 80);
  };

  const tick = (now) => {
    if (finished) return;
    const linear = Math.min(1, (now - startTime) / targetDuration);
    const val = Math.min(99, Math.round((1 - Math.pow(1 - linear, 2.4)) * 100));
    if (bar) bar.value = val;
    if (pctEl) pctEl.textContent = `${val}%`;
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
  setTimeout(dismiss, 2600);
}

function dispatchDone() {
  document.documentElement.classList.add('is-preloader-done');
  window.dispatchEvent(new CustomEvent('tekmer:preloader-done'));
}
