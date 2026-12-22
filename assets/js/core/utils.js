let toastTimer = null;

export const store = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {}
  }
};

export function syncMotionAttr() {
  const root = document.documentElement;
  const reduced = root.getAttribute('data-reduced-motion') === 'true';
  const next = reduced ? 'off' : 'on';
  if (root.getAttribute('data-motion') !== next) {
    root.setAttribute('data-motion', next);
  }
  return reduced;
}

export function prefersReducedMotion() {
  return document.documentElement.getAttribute('data-reduced-motion') === 'true';
}

export function announceA11y(message, targetId = 'a11yLiveRegion') {
  const live = document.getElementById(targetId);
  if (!live) return;
  live.textContent = '';
  requestAnimationFrame(() => {
    live.textContent = message;
  });
}

export function normalizeText(str) {
  return String(str || '')
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i');
}

export function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message, icon = 'bi-check-circle-fill') {
  let el = document.getElementById('tekmerToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'tekmerToast';
    el.className = 'tekmer-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.innerHTML = `<i class="bi ${icon}" aria-hidden="true"></i><span>${escapeHtml(message)}</span>`;
  requestAnimationFrame(() => el.classList.add('is-visible'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2400);
}

export async function copyToClipboard(text, message, icon = 'bi-check2-circle') {
  if (!text) return false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.className = 'visually-hidden';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(message || text, icon);
    return true;
  } catch {
    showToast(text, 'bi-info-circle');
    return false;
  }
}

export function positionFloatingPill(pill, host, target) {
  if (!pill || !host || !target) return false;
  const hRect = host.getBoundingClientRect();
  const tRect = target.getBoundingClientRect();
  if (!tRect.width || !hRect.width) return false;
  pill.style.width = `${tRect.width.toFixed(1)}px`;
  pill.style.height = `${tRect.height.toFixed(1)}px`;
  pill.style.transform = `translate3d(${(tRect.left - hRect.left).toFixed(1)}px, ${(tRect.top - hRect.top).toFixed(1)}px, 0)`;
  pill.classList.add('is-visible');
  return true;
}

export function formatTrNumber(value, decimals = 0) {
  return new Intl.NumberFormat(
    'tr-TR',
    decimals > 0 ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals } : undefined
  ).format(value);
}

export function initLightbox(selector = '.glightbox', prevInstance = null) {
  if (typeof window.GLightbox === 'undefined') return null;
  prevInstance?.destroy?.();
  const reduced = prefersReducedMotion();
  return window.GLightbox({
    selector,
    touchNavigation: true,
    loop: true,
    openEffect: reduced ? 'none' : 'zoom',
    closeEffect: reduced ? 'none' : 'fade'
  });
}

const DELTA_MARK_LEFT = 'M34.3 2.9 C35.1 1.5 36.9 1.5 37.7 2.9 L42.5 13.8 L20.7 53.5 H38.0 L32.2 64 H3.6 C1.8 64 0.8 62.1 1.7 60.5 Z';
const DELTA_MARK_RIGHT = 'M45.7 19.6 L68.3 60.5 C69.2 62.1 68.2 64 66.4 64 H37.4 L43.2 53.5 H51.3 L38.2 29.6 Z';
const DELTA_MARK_CORE = '36,36.5 42.6,48.5 29.4,48.5';

export function createMonogramSvg({ initials, subtitle = 'DELTA AI TEKMER', idx = 0, compact = false }) {
  const palettes = compact
    ? [['#061029', '#0e1d61', '#29bdf5'], ['#071836', '#0d3258', '#29bdf5'], ['#0c1a4b', '#192b75', '#29bdf5']]
    : [['#061029', '#0e1d61', '#29bdf5'], ['#0b1a4a', '#192b75', '#00a0e0'], ['#071836', '#0d3258', '#6cd6ff'], ['#0a153a', '#292b58', '#29bdf5']];
  const [bg1, bg2, accent] = palettes[idx % palettes.length];
  const cleanSub = String(subtitle || 'DELTA AI TEKMER').replace(/[<>&"]/g, '').toUpperCase().slice(0, 34);
  const h = compact ? 260 : 300;
  const wm = compact ? 'translate(115, 22) scale(2.35)' : 'translate(108, 36) scale(2.55)';
  const badge = compact ? 'translate(20, 16) scale(0.30)' : 'translate(22, 18) scale(0.32)';
  const badgeRight = compact ? '#38ccff' : accent;
  const extraRing = compact ? '' : `<circle cx="330" cy="45" r="110" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="2"/>`;
  const ell = compact
    ? `cx="200" cy="130" rx="145" ry="56" transform="rotate(-18 200 130)" stroke-opacity="0.24"`
    : `cx="200" cy="150" rx="150" ry="62" transform="rotate(-22 200 150)" stroke-opacity="0.22"`;
  const cy = compact ? 122 : 128;
  const r = compact ? 46 : 52;
  const textY = compact ? 135 : 141;
  const fontSize = compact ? '32' : (initials.length > 2 ? '30' : '36');
  const subY = compact ? 205 : 212;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 ${h}" width="400" height="${h}"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="400" height="${h}" fill="url(#g)"/><g transform="${wm}" opacity="0.16"><path d="${DELTA_MARK_LEFT}" fill="none" stroke="#ffffff" stroke-width="1"/><path d="${DELTA_MARK_RIGHT}" fill="none" stroke="${accent}" stroke-width="1"/><polygon points="${DELTA_MARK_CORE}" fill="${accent}" fill-opacity="0.45"/></g><g transform="${badge}" opacity="0.88"><path d="${DELTA_MARK_LEFT}" fill="#ffffff"/><path d="${DELTA_MARK_RIGHT}" fill="${badgeRight}"/><polygon points="${DELTA_MARK_CORE}" fill="#7ce4ff"/></g>${extraRing}<ellipse ${ell} fill="none" stroke="${accent}" stroke-width="1.8"/><circle cx="200" cy="${cy}" r="${r}" fill="rgba(255,255,255,0.09)" stroke="${accent}" stroke-opacity="0.55" stroke-width="2"/><text x="200" y="${textY}" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="700" font-size="${fontSize}" letter-spacing="${compact ? '0' : '2'}" fill="#ffffff">${initials}</text><text x="200" y="${subY}" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="600" font-size="11" letter-spacing="1.6" fill="rgba(255,255,255,0.72)">${cleanSub}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function bindClearableInput(input, clearBtn, onChange) {
  if (!input) return;
  input.addEventListener('input', () => onChange(input.value));
  clearBtn?.addEventListener('click', () => {
    input.value = '';
    onChange('');
    input.focus();
  });
}

export function ensureProfileModal({ id, titleId, prefix, bodyAttr, noteIcon, noteTitle, noteBody, ctaHtml }) {
  if (document.getElementById(id)) return;
  const el = document.createElement('div');
  el.className = 'modal fade';
  el.id = id;
  el.tabIndex = -1;
  el.setAttribute('aria-labelledby', titleId);
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content tekmer-soft-modal">
        <div class="modal-header border-0 pb-0">
          <div class="d-flex align-items-center gap-3">
            <div class="board-modal-avatar" data-${prefix}-initials aria-hidden="true">Δ</div>
            <div>
              <h2 class="modal-title h5 fw-bold text-primary mb-1" id="${titleId}" data-${prefix}-name></h2>
              <div class="d-flex flex-wrap gap-2">
                <span class="badge rounded-pill text-bg-primary fw-medium" data-${prefix}-role></span>
                <span class="badge rounded-pill text-bg-light border text-primary fw-medium" data-${prefix}-focus></span>
              </div>
            </div>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Pencereyi kapat"></button>
        </div>
        <div class="modal-body pt-3">
          <div class="small fw-semibold text-info mb-2" data-${prefix}-org></div>
          <p class="small text-secondary mb-3" data-${prefix}-${bodyAttr}></p>
          <div class="company-modal-note small">
            <div class="fw-bold text-primary mb-1"><i class="bi ${noteIcon} text-info me-1" aria-hidden="true"></i>${noteTitle}</div>
            <span class="text-secondary">${noteBody}</span>
          </div>
        </div>
        <div class="modal-footer border-0 pt-0">
          <button type="button" class="btn btn-outline-secondary btn-sm rounded-pill px-3" data-bs-dismiss="modal">Kapat</button>
          ${ctaHtml}
        </div>
      </div>
    </div>`;
  document.body.appendChild(el);
}
