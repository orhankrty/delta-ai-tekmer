/**
 * Samsun TEKMER — Erişilebilirlik Hızlı Kontrol Çubuğu (WCAG 2.2 AA+)
 * Hareketi Azalt, Yazı Boyutu (%100 / %112 / %125) ve Yüksek Kontrast
 * tercihlerini yönetir ve localStorage ile tüm sayfalarda senkron tutar.
 */

const STORAGE_KEYS = {
  reducedMotion: 'tekmer_a11y_reduced_motion',
  contrast: 'tekmer_a11y_contrast',
  textScale: 'tekmer_a11y_text_scale'
};

export function initA11yToolbar() {
  const root = document.documentElement;
  const motionSwitch = document.getElementById('a11yReducedMotion');
  const contrastSwitch = document.getElementById('a11yHighContrast');
  const scaleButtons = document.querySelectorAll('[data-a11y-scale]');
  const resetBtn = document.getElementById('a11yReset');
  const liveRegion = document.getElementById('a11yLiveRegion');

  const announce = (msg) => {
    if (!liveRegion) return;
    liveRegion.textContent = '';
    requestAnimationFrame(() => {
      liveRegion.textContent = msg;
    });
  };

  const syncUI = () => {
    const isReduced = root.getAttribute('data-reduced-motion') === 'true';
    const isHighContrast = root.getAttribute('data-contrast') === 'high';
    const currentScale = root.getAttribute('data-text-scale') || 'md';

    if (motionSwitch) motionSwitch.checked = isReduced;
    if (contrastSwitch) contrastSwitch.checked = isHighContrast;

    scaleButtons.forEach((btn) => {
      const active = btn.dataset.a11yScale === currentScale;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('btn-primary', active);
      btn.classList.toggle('btn-outline-secondary', !active);
    });
  };

  if (motionSwitch) {
    motionSwitch.addEventListener('change', () => {
      const enabled = motionSwitch.checked;
      root.setAttribute('data-reduced-motion', String(enabled));
      localStorage.setItem(STORAGE_KEYS.reducedMotion, String(enabled));
      window.dispatchEvent(new CustomEvent('tekmer:motionchange', { detail: { reduced: enabled } }));
      announce(enabled ? 'Hareket azaltma modu etkinleştirildi.' : 'Standart animasyonlar etkinleştirildi.');
    });
  }

  if (contrastSwitch) {
    contrastSwitch.addEventListener('change', () => {
      const enabled = contrastSwitch.checked;
      if (enabled) {
        root.setAttribute('data-contrast', 'high');
        localStorage.setItem(STORAGE_KEYS.contrast, 'high');
        announce('Yüksek kontrast modu açıldı.');
      } else {
        root.removeAttribute('data-contrast');
        localStorage.removeItem(STORAGE_KEYS.contrast);
        announce('Standart renk kontrastına dönüldü.');
      }
    });
  }

  scaleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const scale = btn.dataset.a11yScale || 'md';
      if (scale === 'md') {
        root.removeAttribute('data-text-scale');
        localStorage.removeItem(STORAGE_KEYS.textScale);
      } else {
        root.setAttribute('data-text-scale', scale);
        localStorage.setItem(STORAGE_KEYS.textScale, scale);
      }
      syncUI();
      const labels = { md: '%100 standart', lg: '%112 büyük', xl: '%125 ekstra büyük' };
      announce(`Yazı boyutu ${labels[scale] || scale} olarak ayarlandı.`);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      root.removeAttribute('data-reduced-motion');
      root.removeAttribute('data-contrast');
      root.removeAttribute('data-text-scale');
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
      syncUI();
      window.dispatchEvent(new CustomEvent('tekmer:motionchange', { detail: { reduced: false } }));
      announce('Erişilebilirlik ayarları varsayılana sıfırlandı.');
    });
  }

  // Dropdown içindeki etkileşimlerde menünün kapanmasını engelle
  const menu = document.querySelector('.a11y-menu');
  if (menu) {
    menu.addEventListener('click', (e) => e.stopPropagation());
  }

  syncUI();
}

export function prefersReducedMotion() {
  const userChoice = document.documentElement.getAttribute('data-reduced-motion');
  if (userChoice === 'true') return true;
  if (userChoice === 'false') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
