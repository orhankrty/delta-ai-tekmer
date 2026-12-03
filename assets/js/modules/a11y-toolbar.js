import { announceA11y, prefersReducedMotion, syncMotionAttr } from '../core/utils.js';

const STORAGE_KEYS = {
  reducedMotion: 'tekmer_a11y_reduced_motion',
  contrast: 'tekmer_a11y_contrast',
  textScale: 'tekmer_a11y_text_scale'
};

export { prefersReducedMotion };

export function initA11yToolbar() {
  const root = document.documentElement;
  const motionSwitch = document.getElementById('a11yReducedMotion');
  const contrastSwitch = document.getElementById('a11yHighContrast');
  const scaleButtons = document.querySelectorAll('[data-a11y-scale]');
  const resetBtn = document.getElementById('a11yReset');

  const syncUI = () => {
    const isReduced = syncMotionAttr();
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

  motionSwitch?.addEventListener('change', () => {
    const enabled = motionSwitch.checked;
    if (enabled) {
      root.setAttribute('data-reduced-motion', 'true');
      localStorage.setItem(STORAGE_KEYS.reducedMotion, 'true');
    } else {
      root.removeAttribute('data-reduced-motion');
      localStorage.removeItem(STORAGE_KEYS.reducedMotion);
    }
    syncMotionAttr();
    window.dispatchEvent(new CustomEvent('tekmer:motionchange', { detail: { reduced: enabled } }));
    announceA11y(enabled ? 'Hareket azaltma modu etkinleştirildi.' : 'Standart animasyonlar etkinleştirildi.');
  });

  contrastSwitch?.addEventListener('change', () => {
    const enabled = contrastSwitch.checked;
    if (enabled) {
      root.setAttribute('data-contrast', 'high');
      localStorage.setItem(STORAGE_KEYS.contrast, 'high');
      announceA11y('Yüksek kontrast modu açıldı.');
    } else {
      root.removeAttribute('data-contrast');
      localStorage.removeItem(STORAGE_KEYS.contrast);
      announceA11y('Standart renk kontrastına dönüldü.');
    }
  });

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
      announceA11y(`Yazı boyutu ${labels[scale] || scale} olarak ayarlandı.`);
    });
  });

  resetBtn?.addEventListener('click', () => {
    root.removeAttribute('data-reduced-motion');
    root.removeAttribute('data-contrast');
    root.removeAttribute('data-text-scale');
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    syncUI();
    window.dispatchEvent(new CustomEvent('tekmer:motionchange', { detail: { reduced: prefersReducedMotion() } }));
    announceA11y('Erişilebilirlik ayarları varsayılana sıfırlandı.');
  });

  document.querySelector('.a11y-menu')?.addEventListener('click', (e) => e.stopPropagation());
  syncUI();
}
