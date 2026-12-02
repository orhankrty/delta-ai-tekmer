/**
 * Samsun TEKMER — Markalı Orbital Preloader Kontrolcüsü
 * --------------------------------------------------------------------------
 * - İlk girişte ~680ms zarif orbital intro + yumuşak iris/curtain çözülmesi
 * - Site içi sayfa geçişlerinde ultra-akıcı ~260ms mikro perde geçişi
 * - Mutlak 1200ms emniyet zaman aşımı (CDN gecikse bile asla kilitlenmez)
 * - Bittiğinde `tekmer:preloader-done` olayını yayınlayarak başlık koreografisini başlatır
 * - Hareketi Azalt / Yüksek Kontrast modunda anında 0ms geçiş sağlar
 */

import { prefersReducedMotion } from './a11y-toolbar.js';

const SESSION_KEY = 'tekmer_preloader_seen';
let finished = false;

export function initPreloader() {
  const isHighContrast = document.documentElement.getAttribute('data-contrast') === 'high';
  let overlay = document.getElementById('tekmerPreloader');

  // Hareketi Azalt veya Yüksek Kontrast aktifse anında atla
  if (prefersReducedMotion() || isHighContrast) {
    if (overlay) {
      overlay.classList.add('is-done');
      overlay.remove();
    }
    dispatchDone();
    return;
  }

  // Sayfada statik preloader yoksa dinamik olarak enjekte et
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
          <span class="tekmer-preloader__sub">Yeni Dünyada Yerinizi Alın</span>
        </div>
        <progress class="tekmer-preloader__bar" max="100" value="35" aria-label="Sayfa yükleniyor"></progress>
      </div>
    `;
    document.body.prepend(overlay);
  }

  const bar = overlay.querySelector('.tekmer-preloader__bar');
  const seenBefore = sessionStorage.getItem(SESSION_KEY) === '1';
  const minDuration = seenBefore ? 240 : 660;
  const maxDuration = 1200;
  const startTime = performance.now();

  // Yumuşak ilerleme göstergesi
  if (bar) {
    requestAnimationFrame(() => {
      bar.value = 72;
    });
  }

  const dismiss = () => {
    if (finished) return;
    finished = true;
    sessionStorage.setItem(SESSION_KEY, '1');

    if (bar) bar.value = 100;

    setTimeout(() => {
      overlay.classList.add('is-exiting');
      dispatchDone();

      setTimeout(() => {
        overlay.classList.add('is-done');
        overlay.remove();
      }, 640);
    }, 60);
  };

  const scheduleDismiss = () => {
    const elapsed = performance.now() - startTime;
    const wait = Math.max(0, minDuration - elapsed);
    setTimeout(dismiss, wait);
  };

  if (document.readyState === 'complete') {
    scheduleDismiss();
  } else {
    window.addEventListener('load', scheduleDismiss, { once: true });
  }

  // Mutlak emniyet zaman aşımı: harici kaynak yavaşlasa da asla takılmaz
  setTimeout(dismiss, maxDuration);
}

function dispatchDone() {
  document.documentElement.classList.add('is-preloader-done');
  window.dispatchEvent(new CustomEvent('tekmer:preloader-done'));
}
