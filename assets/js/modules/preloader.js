import { prefersReducedMotion } from '../core/utils.js';

const SESSION_KEY = 'tekmer_preloader_seen';
const COPY_BY_LANG = {
  tr: {
    sub: 'Fikirden Girişime, Projeden Ticarileşmeye',
    phases: ['Samsun Üniversitesi · KOSGEB Onaylı TEKMER', 'Yapay Zekâ & Dörtlü Sarmal Ekosistemi', 'Ballıca Kampüsü Hazır'],
    skip: 'Geçmek için tıklayın · Esc'
  },
  en: {
    sub: 'From Idea to Venture, From Project to Commercialization',
    phases: ['Samsun University · KOSGEB-Approved TEKMER', 'AI & Quadruple Helix Ecosystem', 'Ballıca Campus Ready'],
    skip: 'Click or press Esc to skip'
  },
  de: {
    sub: 'Von der Idee zum Start-up, vom Projekt zur Kommerzialisierung',
    phases: ['Universität Samsun · KOSGEB-Zertifiziertes TEKMER', 'KI- & Quadruple-Helix-Ökosystem', 'Ballıca-Campus bereit'],
    skip: 'Zum Überspringen klicken · Esc'
  },
  ar: {
    sub: 'من الفكرة إلى الريادة، ومن المشروع إلى التسويق التجاري',
    phases: ['جامعة سامسون · مركز TEKMER المعتمد من KOSGEB', 'منظومة الذكاء الاصطناعي والحلزون الرباعي', 'حرم باليجا جاهز للاستكشاف'],
    skip: 'انقر أو اضغط Esc للتخطي'
  }
};
const RING_CIRC = 389.56;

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
  const copy = COPY_BY_LANG[savedLang] || COPY_BY_LANG.tr;
  const isRepeat = sessionStorage.getItem(SESSION_KEY) === '1';

  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'tekmerPreloader';
    overlay.className = 'tekmer-preloader';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.prepend(overlay);
  }

  if (isRepeat) overlay.classList.add('is-repeat');

  if (!overlay.querySelector('.tekmer-preloader__stage')) {
    overlay.innerHTML = `
      <div class="tekmer-preloader__grid" aria-hidden="true"></div>
      <div class="tekmer-preloader__inner">
        <div class="tekmer-preloader__stage">
          <svg class="tekmer-preloader__ring-svg" viewBox="0 0 148 148" width="148" height="148" aria-hidden="true">
            <defs>
              <linearGradient id="plArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#0082c8"/>
                <stop offset="55%" stop-color="#29bdf5"/>
                <stop offset="100%" stop-color="#ffffff"/>
              </linearGradient>
            </defs>
            <circle class="tekmer-preloader__ticks" cx="74" cy="74" r="69" fill="none" stroke="rgba(108,214,255,0.22)" stroke-width="1" stroke-dasharray="2 8.8"/>
            <circle class="tekmer-preloader__track" cx="74" cy="74" r="62" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="2.2"/>
            <circle class="tekmer-preloader__arc" cx="74" cy="74" r="62" fill="none" stroke="url(#plArcGrad)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="${RING_CIRC}" stroke-dashoffset="${RING_CIRC}"/>
          </svg>
          <div class="tekmer-preloader__crest" aria-hidden="true">
            <svg viewBox="0 0 82 82" width="76" height="76" fill="none">
              <defs>
                <linearGradient id="plCrestBg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#0b1f5e"/>
                  <stop offset="58%" stop-color="#14328e"/>
                  <stop offset="100%" stop-color="#094a85"/>
                </linearGradient>
                <linearGradient id="plCrestRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#8be9ff"/>
                  <stop offset="100%" stop-color="#ffffff" stop-opacity="0.5"/>
                </linearGradient>
                <linearGradient id="plFL" x1="15%" y1="100%" x2="80%" y2="0%">
                  <stop offset="0%" stop-color="#d2ecff"/>
                  <stop offset="100%" stop-color="#ffffff"/>
                </linearGradient>
                <linearGradient id="plFR" x1="18%" y1="0%" x2="88%" y2="100%">
                  <stop offset="0%" stop-color="#8be9ff"/>
                  <stop offset="52%" stop-color="#29bdf5"/>
                  <stop offset="100%" stop-color="#0082c8"/>
                </linearGradient>
                <linearGradient id="plFB" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stop-color="#b4e2ff"/>
                  <stop offset="100%" stop-color="#29bdf5"/>
                </linearGradient>
              </defs>
              <rect class="tekmer-preloader__shield" x="4" y="4" width="74" height="74" rx="17" fill="url(#plCrestBg)" stroke="url(#plCrestRim)" stroke-width="1.4"/>
              <rect x="7.8" y="7.8" width="66.4" height="66.4" rx="13.5" fill="none" stroke="rgba(124,228,255,0.28)" stroke-width="1"/>
              <path class="tekmer-preloader__facet tekmer-preloader__facet--a" d="M41 17 L46.6 26.8 L30.2 55.2 L24.6 64 H16.8 C14.6 64 13.3 61.6 14.4 59.7 L38.4 18.1 C39.1 16.8 40.4 16.6 41 17 Z" fill="url(#plFL)" stroke="#ffffff" stroke-width="1.15"/>
              <path class="tekmer-preloader__facet tekmer-preloader__facet--b" d="M46.6 26.8 L67.6 59.7 C68.7 61.6 67.4 64 65.2 64 H57.4 L41 35.6 L46.6 26.8 Z" fill="url(#plFR)" stroke="#7ce4ff" stroke-width="1.15"/>
              <path class="tekmer-preloader__facet tekmer-preloader__facet--c" d="M30.2 55.2 H51.8 L57.4 64 H24.6 Z" fill="url(#plFB)" stroke="#6cd6ff" stroke-width="1.15"/>
              <path class="tekmer-preloader__core-spark" d="M41 41.2 L45.4 47.6 L41 52 L36.6 47.6 Z" fill="#ffffff"/>
            </svg>
            <span class="tekmer-preloader__sheen"></span>
          </div>
        </div>
        <div class="tekmer-preloader__brand">
          <span class="tekmer-preloader__title">DELTA <span class="tekmer-preloader__ai">AI</span> TEKMER</span>
          <span class="tekmer-preloader__sub">${copy.sub}</span>
        </div>
        <div class="tekmer-preloader__progress-block" data-no-i18n>
          <div class="tekmer-preloader__telemetry">
            <span class="tekmer-preloader__dot"></span>
            <span class="tekmer-preloader__phase">${copy.phases[0]}</span>
            <span class="tekmer-preloader__sep">·</span>
            <span class="tekmer-preloader__pct">00%</span>
          </div>
          <div class="tekmer-preloader__bar" aria-hidden="true">
            <span class="tekmer-preloader__bar-fill"></span>
          </div>
        </div>
      </div>
      <div class="tekmer-preloader__skip" data-no-i18n>${copy.skip}</div>`;
  } else {
    const subEl = overlay.querySelector('.tekmer-preloader__sub');
    if (subEl) subEl.textContent = copy.sub;
  }

  const arcEl = overlay.querySelector('.tekmer-preloader__arc');
  const pctEl = overlay.querySelector('.tekmer-preloader__pct');
  const phaseEl = overlay.querySelector('.tekmer-preloader__phase');
  const barFillEl = overlay.querySelector('.tekmer-preloader__bar-fill');

  const targetDuration = isRepeat ? 1350 : 2450;
  const holdDelay = isRepeat ? 200 : 320;
  const exitDuration = isRepeat ? 560 : 720;
  const startTime = performance.now();
  let rafId = 0;
  let lastPhaseIdx = 0;

  const setProgress = (val) => {
    const clamped = Math.max(0, Math.min(100, val));
    if (arcEl) {
      arcEl.style.strokeDashoffset = (RING_CIRC * (1 - clamped / 100)).toFixed(2);
    }
    if (pctEl) {
      pctEl.textContent = `${String(Math.round(clamped)).padStart(2, '0')}%`;
    }
    if (barFillEl) {
      barFillEl.style.transform = `scaleX(${(clamped / 100).toFixed(4)})`;
    }
    const phaseIdx = clamped >= 75 ? 2 : clamped >= 33 ? 1 : 0;
    if (phaseEl && phaseIdx !== lastPhaseIdx) {
      lastPhaseIdx = phaseIdx;
      phaseEl.textContent = copy.phases[phaseIdx];
    }
  };

  const dismiss = (immediate = false) => {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    sessionStorage.setItem(SESSION_KEY, '1');
    setProgress(100);
    overlay.classList.add('is-complete');
    const waitHold = immediate ? 40 : holdDelay;
    const waitExit = immediate ? 420 : exitDuration;
    setTimeout(() => {
      overlay.classList.add('is-exiting');
      dispatchDone();
      setTimeout(() => {
        overlay.classList.add('is-done');
        overlay.remove();
      }, waitExit);
    }, waitHold);
  };

  const tick = (now) => {
    if (finished) return;
    const linear = Math.min(1, (now - startTime) / targetDuration);
    const eased = linear < 0.5 ? 2 * linear * linear : 1 - Math.pow(-2 * linear + 2, 2) / 2;
    setProgress(Math.min(99, eased * 100));
    if (linear >= 1 && document.readyState !== 'loading') dismiss(false);
    else rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);
  overlay.addEventListener('click', () => dismiss(true), { once: true });
  const onEsc = (e) => {
    if (e.key === 'Escape') {
      dismiss(true);
      window.removeEventListener('keydown', onEsc);
    }
  };
  window.addEventListener('keydown', onEsc);
  setTimeout(() => dismiss(false), 5400);
}

function dispatchDone() {
  document.documentElement.classList.add('is-preloader-done');
  window.dispatchEvent(new CustomEvent('tekmer:preloader-done'));
}