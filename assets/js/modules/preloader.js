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
            <svg viewBox="0 0 72 68" width="76" height="72" fill="none">
              <defs>
                <linearGradient id="plFL" x1="0%" y1="100%" x2="80%" y2="0%">
                  <stop offset="0%" stop-color="#d6eeff"/>
                  <stop offset="100%" stop-color="#ffffff"/>
                </linearGradient>
                <linearGradient id="plFR" x1="10%" y1="0%" x2="90%" y2="100%">
                  <stop offset="0%" stop-color="#7ee6ff"/>
                  <stop offset="100%" stop-color="#009ce0"/>
                </linearGradient>
              </defs>
              <g transform="translate(0, 1)">
                <path class="tekmer-preloader__facet tekmer-preloader__facet--a" d="M34.3 2.9 C35.1 1.5 36.9 1.5 37.7 2.9 L42.5 13.8 L20.7 53.5 H38.0 L32.2 64 H3.6 C1.8 64 0.8 62.1 1.7 60.5 Z" fill="url(#plFL)" stroke="#ffffff" stroke-width="1.2"/>
                <path class="tekmer-preloader__facet tekmer-preloader__facet--b" d="M45.7 19.6 L68.3 60.5 C69.2 62.1 68.2 64 66.4 64 H37.4 L43.2 53.5 H51.3 L38.2 29.6 Z" fill="url(#plFR)" stroke="#7ce4ff" stroke-width="1.2"/>
                <polygon class="tekmer-preloader__core-spark" points="36,36.5 42.6,48.5 29.4,48.5" fill="#6cd6ff"/>
              </g>
            </svg>
            <span class="tekmer-preloader__sheen"></span>
          </div>
        </div>
        <div class="tekmer-preloader__brand">
          <span class="tekmer-preloader__title"><span>DELTA</span><span class="tekmer-preloader__ai">AI</span><span class="tekmer-preloader__tekmer">TEKMER</span></span>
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