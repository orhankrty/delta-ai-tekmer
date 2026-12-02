/**
 * Samsun TEKMER — Zenginleştirilmiş Markalı Orbital Preloader Kontrolcüsü (v5)
 * --------------------------------------------------------------------------
 * - İlk girişte ~1.85 sn, site içi geçişlerde ~1.05 sn keyifli orbital açılış
 * - Canlı 0% → 100% yüzde sayacı + yumuşak ilerleme çubuğu + 4 dil slogan desteği
 * - Tıklama veya Esc ile anında geçilebilir; 2.6 sn mutlak emniyet zaman aşımı
 * - Bittiğinde `tekmer:preloader-done` yayınlayarak kelime bazlı başlık girişini başlatır
 * - Hareketi Azalt / Yüksek Kontrast modunda 0ms anında atlanır
 */

import { prefersReducedMotion } from './a11y-toolbar.js';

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
    if (overlay) {
      overlay.classList.add('is-done');
      overlay.remove();
    }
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
    overlay.innerHTML = `
      <div class="tekmer-preloader__inner">
        <div class="tekmer-preloader__orbit">
          <div class="tekmer-preloader__ring tekmer-preloader__ring--outer">
            <span class="tekmer-preloader__comet"></span>
          </div>
          <div class="tekmer-preloader__ring tekmer-preloader__ring--inner"></div>
          <div class="tekmer-preloader__core">ST</div>
        </div>
        <div class="tekmer-preloader__brand">
          <span class="tekmer-preloader__title">SAMSUN TEKMER</span>
          <span class="tekmer-preloader__sub">${subText}</span>
        </div>
        <div class="tekmer-preloader__progress-wrap">
          <progress class="tekmer-preloader__bar" max="100" value="0" aria-label="Sayfa yükleniyor"></progress>
          <span class="tekmer-preloader__pct">0%</span>
        </div>
      </div>
    `;
    document.body.prepend(overlay);
  } else {
    const subEl = overlay.querySelector('.tekmer-preloader__sub');
    if (subEl) subEl.textContent = subText;
    // Eski statik HTML'de yüzde etiketi yoksa ekle
    if (!overlay.querySelector('.tekmer-preloader__pct')) {
      const bar = overlay.querySelector('.tekmer-preloader__bar');
      if (bar) {
        const wrap = document.createElement('div');
        wrap.className = 'tekmer-preloader__progress-wrap';
        bar.parentNode.insertBefore(wrap, bar);
        wrap.appendChild(bar);
        const pct = document.createElement('span');
        pct.className = 'tekmer-preloader__pct';
        pct.textContent = '0%';
        wrap.appendChild(pct);
      }
    }
  }

  const bar = overlay.querySelector('.tekmer-preloader__bar');
  const pctEl = overlay.querySelector('.tekmer-preloader__pct');
  const seenBefore = sessionStorage.getItem(SESSION_KEY) === '1';
  const targetDuration = seenBefore ? 1050 : 1850;
  const maxDuration = 2600;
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

  // Yumuşak 0% → 100% animasyonlu sayaç
  const tick = (now) => {
    if (finished) return;
    const elapsed = now - startTime;
    const linear = Math.min(1, elapsed / targetDuration);
    // Ease-out cubic eğrisi ile akıcı ilerleme
    const eased = 1 - Math.pow(1 - linear, 2.4);
    const val = Math.min(99, Math.round(eased * 100));
    if (bar) bar.value = val;
    if (pctEl) pctEl.textContent = `${val}%`;

    if (linear >= 1 && document.readyState !== 'loading') {
      dismiss();
    } else {
      rafId = requestAnimationFrame(tick);
    }
  };
  rafId = requestAnimationFrame(tick);

  // Tıklama veya Esc ile isteyen kullanıcı anında geçebilir
  overlay.addEventListener('click', dismiss, { once: true });
  const onEsc = (e) => {
    if (e.key === 'Escape') {
      dismiss();
      window.removeEventListener('keydown', onEsc);
    }
  };
  window.addEventListener('keydown', onEsc);

  // Mutlak emniyet zaman aşımı
  setTimeout(dismiss, maxDuration);
}

function dispatchDone() {
  document.documentElement.classList.add('is-preloader-done');
  window.dispatchEvent(new CustomEvent('tekmer:preloader-done'));
}
