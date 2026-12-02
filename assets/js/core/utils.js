let toastTimer = null;

export function syncMotionAttr() {
  const root = document.documentElement;
  const userChoice = root.getAttribute('data-reduced-motion');
  const osReduce = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const reduced = userChoice === 'true' || (userChoice !== 'false' && osReduce);
  root.setAttribute('data-motion', reduced ? 'off' : 'on');
  return reduced;
}

export function prefersReducedMotion() {
  return syncMotionAttr();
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

export function showToast(message, icon = 'bi-check-circle-fill') {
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
