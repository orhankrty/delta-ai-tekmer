import { MANAGEMENT_BOARD, EVALUATION_BOARD, SELECTION_COMMITTEE } from '../data/boards.js';
import { createMonogramSvg, ensureProfileModal } from '../core/utils.js';
import { observeMotionElements } from './motion.js';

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

function ensureMemberModal() {
  ensureProfileModal({
    id: 'boardMemberModal',
    titleId: 'boardMemberModalTitle',
    prefix: 'bm',
    bodyAttr: 'bio',
    noteIcon: 'bi-shield-check',
    noteTitle: 'Dörtlü Sarmal Yönetim Kurulu Yapısı',
    noteBody: 'DELTA AI TEKMER, Samsun Üniversitesi öncülüğünde üniversite, özel sektör, sivil toplum kuruluşları ve KOSGEB temsilcilerinden oluşan 10 koltuklu Dörtlü Sarmal yönetim kurulu yapısıyla faaliyet göstermektedir.',
    ctaHtml: '<a href="https://samsun.edu.tr" target="_blank" rel="noopener noreferrer" class="btn-tekmer btn-sm" data-bm-source><span data-bm-source-label>Resmî Duyuru</span><i class="bi bi-box-arrow-up-right" aria-hidden="true"></i></a>'
  });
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
      const imgSrc = m.photo || createMonogramSvg({ initials: m.initials, idx, subtitle: m.seatLabel || m.organization });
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
