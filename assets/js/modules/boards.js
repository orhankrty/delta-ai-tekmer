import { MANAGEMENT_BOARD, EVALUATION_BOARD, SELECTION_COMMITTEE } from '../data/boards.js';
import { observeMotionElements } from './motion.js';
import { refreshKineticBindings } from './kinetic.js';

const ALL_MEMBERS = [...MANAGEMENT_BOARD, ...EVALUATION_BOARD, ...SELECTION_COMMITTEE];

const CRITERIA_WEIGHTS = [
  { id: 'c1', label: 'Yenilikçilik & Ar-Ge', pct: 35, tip: 'Teknik özgünlük, algoritma veya donanım mimarisi ve mevcut çözümlerden ayrışan Ar-Ge niteliğini somutlaştırın.' },
  { id: 'c2', label: 'Pazar & Ticarileşme', pct: 25, tip: 'Hedef müşteri segmenti, B2B/B2C gelir modeli ve ilk 12 aylık ticarileşme yol haritasını netleştirin.' },
  { id: 'c3', label: 'Ekip Yetkinliği', pct: 25, tip: 'Kurucu ortakların tamamlayıcı yetkinlikleri, teknik teslim kapasitesi ve projeye ayrılan zaman oranını belirtin.' },
  { id: 'c4', label: 'Katma Değer & Etki', pct: 15, tip: 'İhracat potansiyeli, bölgesel nitelikli istihdam ve Delta AI TEKMER ekosistemine sağlayacağınız sinerjiyi vurgulayın.' }
];

document.addEventListener('DOMContentLoaded', () => {
  ensureMemberModal();
  renderBoardGrid('managementBoardGrid', MANAGEMENT_BOARD);
  renderBoardGrid('evaluationBoardGrid', EVALUATION_BOARD);
  renderBoardGrid('selectionBoardGrid', SELECTION_COMMITTEE);
  initCriteriaWeightExplorer();
  observeMotionElements();
  initBoardHashTabs();
});

function createMonogramPortrait(initials, seedIndex) {
  const palettes = [
    ['#061029', '#0e1d61', '#29bdf5'],
    ['#0b1a4a', '#192b75', '#00a0e0'],
    ['#071836', '#0d3258', '#6cd6ff'],
    ['#0a153a', '#292b58', '#29bdf5']
  ];
  const [bg1, bg2, accent] = palettes[seedIndex % palettes.length];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g)"/>
      <path d="M200 32 L292 204 H108 Z" fill="none" stroke="${accent}" stroke-opacity="0.18" stroke-width="1.6"/>
      <circle cx="330" cy="45" r="110" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="2"/>
      <ellipse cx="200" cy="150" rx="150" ry="62" transform="rotate(-22 200 150)" fill="none" stroke="${accent}" stroke-opacity="0.25" stroke-width="2"/>
      <circle cx="200" cy="134" r="54" fill="rgba(255,255,255,0.09)" stroke="${accent}" stroke-opacity="0.55" stroke-width="2"/>
      <text x="200" y="148" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="700" font-size="36" letter-spacing="2" fill="#ffffff">${initials}</text>
      <text x="200" y="218" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="600" font-size="11.5" letter-spacing="2" fill="rgba(255,255,255,0.68)">Δ DELTA AI TEKMER</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function ensureMemberModal() {
  if (document.getElementById('boardMemberModal')) return;
  const wrap = document.createElement('div');
  wrap.className = 'modal fade';
  wrap.id = 'boardMemberModal';
  wrap.tabIndex = -1;
  wrap.setAttribute('aria-labelledby', 'boardMemberModalTitle');
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = `
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content tekmer-soft-modal">
        <div class="modal-header border-0 pb-0">
          <div class="d-flex align-items-center gap-3">
            <div class="board-modal-avatar" data-bm-initials aria-hidden="true">AY</div>
            <div>
              <h2 class="modal-title h5 fw-bold text-primary mb-1" id="boardMemberModalTitle" data-bm-name></h2>
              <div class="d-flex flex-wrap gap-2">
                <span class="badge rounded-pill text-bg-primary fw-medium" data-bm-role></span>
                <span class="badge rounded-pill text-bg-light border text-primary fw-medium" data-bm-focus></span>
              </div>
            </div>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Pencereyi kapat"></button>
        </div>
        <div class="modal-body pt-3">
          <div class="small fw-semibold text-info mb-2" data-bm-org></div>
          <p class="small text-secondary mb-3" data-bm-bio></p>
          <div class="company-modal-note small">
            <div class="fw-bold text-primary mb-1"><i class="bi bi-shield-check text-info me-1" aria-hidden="true"></i>Kurumsal Yönetişim &amp; Tarafsızlık</div>
            <span class="text-secondary">Delta AI TEKMER kurulları, 5746 sayılı Kanun ve KOSGEB TEKMER ilkeleri çerçevesinde bağımsız değerlendirme yürütür.</span>
          </div>
        </div>
        <div class="modal-footer border-0 pt-0">
          <button type="button" class="btn btn-outline-secondary btn-sm rounded-pill px-3" data-bs-dismiss="modal">Kapat</button>
          <a href="#" target="_blank" rel="noopener noreferrer" class="btn-tekmer btn-sm" data-bm-linkedin>
            <i class="bi bi-linkedin" aria-hidden="true"></i>
            <span>LinkedIn Profili</span>
          </a>
        </div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
}

function openMemberModal(memberId) {
  const m = ALL_MEMBERS.find((x) => x.id === memberId);
  const modalEl = document.getElementById('boardMemberModal');
  if (!m || !modalEl) return;

  modalEl.querySelector('[data-bm-initials]').textContent = m.initials;
  modalEl.querySelector('[data-bm-name]').textContent = m.name;
  modalEl.querySelector('[data-bm-role]').textContent = m.role;
  modalEl.querySelector('[data-bm-focus]').textContent = m.focus;
  modalEl.querySelector('[data-bm-org]').textContent = m.organization;
  modalEl.querySelector('[data-bm-bio]').textContent = m.bio;
  const lnk = modalEl.querySelector('[data-bm-linkedin]');
  if (lnk) {
    lnk.setAttribute('href', m.linkedin);
    lnk.setAttribute('aria-label', `${m.name} LinkedIn profili (yeni sekmede açılır)`);
  }

  window.bootstrap?.Modal?.getOrCreateInstance(modalEl)?.show();
}

function renderBoardGrid(containerId, members) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const colClass = members.length === 4 ? 'col-md-6 col-xl-3' : 'col-md-6 col-lg-4';
  container.classList.add('justify-content-center', 'align-items-stretch');

  container.innerHTML = members
    .map((m, idx) => {
      const imgSrc = m.photo || createMonogramPortrait(m.initials, idx);
      const delay = (idx % 3) * 70;
      return `
        <div class="${colClass} d-flex" data-reveal data-reveal-delay="${delay}">
          <article class="board-card w-100">
            <div class="board-card__media">
              <img
                src="${imgSrc}"
                alt="${m.name} — ${m.role}"
                width="400"
                height="300"
                loading="lazy"
                decoding="async"
              >
              <span class="board-card__role-pill">${m.role}</span>
            </div>
            <div class="board-card__body">
              <h3 class="board-card__name">${m.name}</h3>
              <div class="board-card__org">${m.organization}</div>
              <p class="board-card__bio">${m.bio}</p>
              <div class="board-card__footer">
                <span class="badge rounded-pill text-bg-light border text-secondary fw-medium">
                  ${m.focus}
                </span>
                <div class="d-inline-flex align-items-center gap-2">
                  <button type="button" class="company-detail-btn" data-open-member="${m.id}">
                    <span>İncele</span>
                    <i class="bi bi-arrows-angle-expand" aria-hidden="true"></i>
                  </button>
                  <a
                    href="${m.linkedin}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="board-card__linkedin"
                    aria-label="${m.name} LinkedIn profili (yeni sekmede açılır)"
                  >
                    <i class="bi bi-linkedin" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
    })
    .join('');

  if (!container.dataset.memberModalBound) {
    container.dataset.memberModalBound = '1';
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-member]');
      if (btn) openMemberModal(btn.dataset.openMember);
    });
  }
  refreshKineticBindings(container);
}

function initCriteriaWeightExplorer() {
  const wrap = document.getElementById('criteriaWeightExplorer');
  const tipEl = document.getElementById('criteriaWeightTip');
  const scoreEl = document.getElementById('criteriaWeightScore');
  if (!wrap || !tipEl) return;

  const cards = Array.from(document.querySelectorAll('[data-criteria-card]'));
  const select = (id) => {
    const item = CRITERIA_WEIGHTS.find((c) => c.id === id) || CRITERIA_WEIGHTS[0];
    wrap.querySelectorAll('[data-criteria-btn]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.criteriaBtn === item.id));
    });
    cards.forEach((c) => c.classList.toggle('is-criteria-active', c.dataset.criteriaCard === item.id));
    tipEl.textContent = item.tip;
    if (scoreEl) scoreEl.textContent = `%${item.pct}`;
  };

  wrap.innerHTML = CRITERIA_WEIGHTS.map(
    (c, i) => `
      <button type="button" class="criteria-weight-pill" data-criteria-btn="${c.id}" aria-pressed="${i === 0}">
        <span>${c.label}</span>
        <strong data-no-i18n>%${c.pct}</strong>
      </button>`
  ).join('');

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-criteria-btn]');
    if (btn) select(btn.dataset.criteriaBtn);
  });

  cards.forEach((card) => {
    card.addEventListener('click', () => select(card.dataset.criteriaCard));
  });

  select(CRITERIA_WEIGHTS[0].id);
}

function initBoardHashTabs() {
  const selectionTabBtn = document.getElementById('tab-secici-btn');
  const liveRegion = document.getElementById('a11yLiveRegion');
  if (!selectionTabBtn || typeof window.bootstrap === 'undefined') return;

  const activateIfHash = () => {
    if (window.location.hash === '#secici-kurul') {
      const tab = window.bootstrap.Tab.getOrCreateInstance(selectionTabBtn);
      tab.show();
      if (liveRegion) {
        liveRegion.textContent = 'Seçici Kurul sekmesi görüntülendi.';
      }
    }
  };

  activateIfHash();
  window.addEventListener('hashchange', activateIfHash);

  document.querySelectorAll('#boardTabs [data-bs-toggle="tab"]').forEach((tabEl) => {
    tabEl.addEventListener('shown.bs.tab', () => {
      observeMotionElements();
    });
  });
}
