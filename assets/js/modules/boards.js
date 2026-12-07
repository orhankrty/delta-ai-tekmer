import { MANAGEMENT_BOARD, EVALUATION_BOARD, SELECTION_COMMITTEE } from '../data/boards.js';
import { observeMotionElements } from './motion.js';
import { refreshKineticBindings } from './kinetic.js';

const ALL_MEMBERS = [...MANAGEMENT_BOARD, ...EVALUATION_BOARD, ...SELECTION_COMMITTEE];

const JOURNEY_STAGES = [
  { id: 'c1', label: 'Fikirden Projeye', step: 'Aşama 1 / 4', tip: 'Yapay zekâ, yazılım, büyük veri, veri analitiği ve dijitalleşme odağında yenilikçi fikirlerin teknoloji tabanlı projelere dönüştürülmesi hedeflenir.' },
  { id: 'c2', label: 'Projeden Girişime', step: 'Aşama 2 / 4', tip: 'Ön kuluçka, eğitim, mentörlük, Millî Teknoloji Atölyesi, TEKNOFEST ve Ar-Ge prototipleme destekleriyle projeler girişime dönüşür.' },
  { id: 'c3', label: 'Şirketleşme & Mülkiyet', step: 'Aşama 3 / 4', tip: 'Kuluçka sürecinde teknoloji tabanlı yeni şirketlerin kurulması ile fikrî ve sınai mülkiyet hakları süreçleri desteklenir.' },
  { id: 'c4', label: 'Ticarileşme & Ölçeklenme', step: 'Aşama 4 / 4', tip: 'Finansmana erişim, yatırımcı bağlantıları ve Dörtlü Sarmal ağıyla ticarileşebilir ürünlerin ulusal ve uluslararası pazarlara ulaşması desteklenir.' }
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

function createMonogramPortrait(initials, seedIndex, subtitle = 'DELTA AI TEKMER') {
  const palettes = [
    ['#061029', '#0e1d61', '#29bdf5'],
    ['#0b1a4a', '#192b75', '#00a0e0'],
    ['#071836', '#0d3258', '#6cd6ff'],
    ['#0a153a', '#292b58', '#29bdf5']
  ];
  const [bg1, bg2, accent] = palettes[seedIndex % palettes.length];
  const cleanSub = String(subtitle || 'DELTA AI TEKMER').replace(/[<>&"]/g, '').toUpperCase().slice(0, 34);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g)"/>
      <g transform="translate(108, 36) scale(2.55)" opacity="0.16">
        <path d="M34.3 2.9 C35.1 1.5 36.9 1.5 37.7 2.9 L42.5 13.8 L20.7 53.5 H38.0 L32.2 64 H3.6 C1.8 64 0.8 62.1 1.7 60.5 Z" fill="none" stroke="#ffffff" stroke-width="1"/>
        <path d="M45.7 19.6 L68.3 60.5 C69.2 62.1 68.2 64 66.4 64 H37.4 L43.2 53.5 H51.3 L38.2 29.6 Z" fill="none" stroke="${accent}" stroke-width="1"/>
        <polygon points="36,36.5 42.6,48.5 29.4,48.5" fill="${accent}" fill-opacity="0.45"/>
      </g>
      <g transform="translate(22, 18) scale(0.32)" opacity="0.88">
        <path d="M34.3 2.9 C35.1 1.5 36.9 1.5 37.7 2.9 L42.5 13.8 L20.7 53.5 H38.0 L32.2 64 H3.6 C1.8 64 0.8 62.1 1.7 60.5 Z" fill="#ffffff"/>
        <path d="M45.7 19.6 L68.3 60.5 C69.2 62.1 68.2 64 66.4 64 H37.4 L43.2 53.5 H51.3 L38.2 29.6 Z" fill="${accent}"/>
        <polygon points="36,36.5 42.6,48.5 29.4,48.5" fill="#7ce4ff"/>
      </g>
      <circle cx="330" cy="45" r="110" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="2"/>
      <ellipse cx="200" cy="150" rx="150" ry="62" transform="rotate(-22 200 150)" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="1.8"/>
      <circle cx="200" cy="128" r="52" fill="rgba(255,255,255,0.09)" stroke="${accent}" stroke-opacity="0.55" stroke-width="2"/>
      <text x="200" y="141" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="700" font-size="${initials.length > 2 ? '30' : '36'}" letter-spacing="2" fill="#ffffff">${initials}</text>
      <text x="200" y="212" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="600" font-size="11" letter-spacing="1.6" fill="rgba(255,255,255,0.72)">${cleanSub}</text>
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
            <div class="board-modal-avatar" data-bm-initials aria-hidden="true">Δ</div>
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
            <div class="fw-bold text-primary mb-1"><i class="bi bi-shield-check text-info me-1" aria-hidden="true"></i>Dörtlü Sarmal Yönetim Kurulu Yapısı</div>
            <span class="text-secondary">DELTA AI TEKMER, Samsun Üniversitesi öncülüğünde üniversite, özel sektör, sivil toplum kuruluşları ve KOSGEB temsilcilerinden oluşan 10 koltuklu Dörtlü Sarmal yönetim kurulu yapısıyla faaliyet göstermektedir.</span>
          </div>
        </div>
        <div class="modal-footer border-0 pt-0">
          <button type="button" class="btn btn-outline-secondary btn-sm rounded-pill px-3" data-bs-dismiss="modal">Kapat</button>
          <a href="https://samsun.edu.tr" target="_blank" rel="noopener noreferrer" class="btn-tekmer btn-sm" data-bm-source>
            <span data-bm-source-label>Resmî Duyuru</span>
            <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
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

  const avatarEl = modalEl.querySelector('[data-bm-initials]');
  if (avatarEl) {
    if (m.photo) {
      avatarEl.innerHTML = `<img src="${m.photo}" alt="${m.name}" class="board-modal-avatar__img" width="56" height="56">`;
    } else {
      avatarEl.textContent = m.initials;
    }
  }
  modalEl.querySelector('[data-bm-name]').textContent = m.name;
  modalEl.querySelector('[data-bm-role]').textContent = m.role;
  modalEl.querySelector('[data-bm-focus]').textContent = m.focus;
  modalEl.querySelector('[data-bm-org]').textContent = m.organization;
  modalEl.querySelector('[data-bm-bio]').textContent = m.bio;
  const lnk = modalEl.querySelector('[data-bm-source]');
  const lnkLbl = modalEl.querySelector('[data-bm-source-label]');
  if (lnk) {
    lnk.setAttribute('href', m.sourceUrl || 'https://samsun.edu.tr');
    lnk.setAttribute('aria-label', `${m.name} resmî duyuru bağlantısı (yeni sekmede açılır)`);
  }
  if (lnkLbl) {
    lnkLbl.textContent = m.sourceLabel || 'Resmî Duyuru';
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
      const imgSrc = m.photo || createMonogramPortrait(m.initials, idx, m.seatLabel || m.organization);
      const delay = (idx % 3) * 65;
      const cardClasses = [
        'board-card',
        'w-100',
        m.isChair ? 'board-card--chair' : '',
        m.photo ? 'board-card--photo' : ''
      ]
        .filter(Boolean)
        .join(' ');
      const imgW = m.photo ? 800 : 400;
      const imgH = m.photo ? 600 : 300;
      return `
        <div class="${colClass} d-flex" data-reveal data-reveal-delay="${delay}">
          <article class="${cardClasses}">
            <div class="board-card__media">
              <img
                src="${imgSrc}"
                alt="${m.name} — ${m.role}"
                width="${imgW}"
                height="${imgH}"
                loading="${idx < 3 ? 'eager' : 'lazy'}"
                decoding="async"
              >
              <span class="board-card__role-pill${m.isChair ? ' board-card__role-pill--chair' : ''}">${m.role}</span>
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
                    href="${m.sourceUrl || 'https://samsun.edu.tr'}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="board-card__linkedin"
                    aria-label="${m.name} kurumsal profil bağlantısı (yeni sekmede açılır)"
                  >
                    <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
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
    const item = JOURNEY_STAGES.find((c) => c.id === id) || JOURNEY_STAGES[0];
    wrap.querySelectorAll('[data-criteria-btn]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.criteriaBtn === item.id));
    });
    cards.forEach((c) => c.classList.toggle('is-criteria-active', c.dataset.criteriaCard === item.id));
    tipEl.textContent = item.tip;
    if (scoreEl) scoreEl.textContent = item.step;
  };

  wrap.innerHTML = JOURNEY_STAGES.map(
    (c, i) => `
      <button type="button" class="criteria-weight-pill" data-criteria-btn="${c.id}" aria-pressed="${i === 0}">
        <span>${c.label}</span>
        <strong data-no-i18n>0${i + 1}</strong>
      </button>`
  ).join('');

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-criteria-btn]');
    if (btn) select(btn.dataset.criteriaBtn);
  });

  cards.forEach((card) => {
    card.addEventListener('click', () => select(card.dataset.criteriaCard));
  });

  select(JOURNEY_STAGES[0].id);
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
        liveRegion.textContent = 'İhtisas ve Destek Süreçleri sekmesi görüntülendi.';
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
