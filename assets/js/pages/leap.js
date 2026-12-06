import { LEAP_INVESTORS, INVESTUP_METRICS } from '../data/leap.js';
import { prefersReducedMotion } from '../core/utils.js';
import { observeMotionElements } from '../modules/motion.js';
import { refreshKineticBindings } from '../modules/kinetic.js';

const INVESTOR_GROUPS = [
  { id: 'all', label: 'Tüm Yatırımcılar', match: () => true },
  { id: 'ai-saas', label: 'Yapay Zeka & SaaS', match: (f) => /Yapay Zeka|SaaS|FinTech/i.test(f) },
  { id: 'deep-hw', label: 'Donanım & Sanayi', match: (f) => /Endüstriyel|Donanım|IoT/i.test(f) },
  { id: 'health-energy', label: 'Sağlık & Altyapı', match: (f) => /Enerji|Sağlık|Altyapı/i.test(f) }
];

const FUNDING_STAGES = {
  preseed: {
    title: 'Ön Tohum (Pre-Seed)',
    ticket: '25K – 150K USD',
    focus: 'Çalışan MVP, doğrulanmış problem ve güçlü kurucu çekirdek ekip',
    support: '5746 şirketleşme desteği, ücretsiz hukuk/hissedarlık danışmanlığı, ilk kurumsal PoC eşleşmesi.'
  },
  seed: {
    title: 'Tohum (Seed)',
    ticket: '150K – 750K USD',
    focus: 'İlk tekrarlayan B2B/B2C gelir, ölçülebilir büyüme ve ölçeklenebilir teknoloji',
    support: 'LEAP melek/VC sendikasyonu, Invest-Up Demo Day sahnesi ve uluslararası pazar mentorluğu.'
  },
  scale: {
    title: 'Köprü & Ölçeklenme (Scale-Up)',
    ticket: '750K+ USD',
    focus: 'Ulusal liderlik, Avrupa/MENA ihracat ivmesi ve derin Ar-Ge portföyü',
    support: 'CVC kurumsal stratejik ortaklıklar, global fon bağlantıları ve 5746 Ar-Ge ekip büyüme teşvikleri.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ensureInvestorModal();
  initFundingExplorer();
  initInvestorFilters();
  renderInvestUpMetrics();
  observeMotionElements();

  if (typeof window.GLightbox !== 'undefined') {
    window.GLightbox({
      selector: '.glightbox',
      touchNavigation: true,
      loop: true,
      openEffect: prefersReducedMotion() ? 'none' : 'zoom'
    });
  }
});

function createInvestorPortrait(initials, idx) {
  const bgs = [['#061029', '#0e1d61'], ['#071836', '#0d3258'], ['#0c1a4b', '#192b75']];
  const [c1, c2] = bgs[idx % bgs.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260"><defs><linearGradient id="ig" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="260" fill="url(#ig)"/><path d="M200 24 L286 184 H114 Z" fill="none" stroke="#29bdf5" stroke-opacity="0.18" stroke-width="1.6"/><ellipse cx="200" cy="130" rx="145" ry="56" transform="rotate(-18 200 130)" fill="none" stroke="#29bdf5" stroke-opacity="0.28" stroke-width="2"/><circle cx="200" cy="122" r="46" fill="rgba(255,255,255,0.09)" stroke="#29bdf5" stroke-opacity="0.55" stroke-width="2"/><text x="200" y="135" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="700" font-size="32" fill="#ffffff">${initials}</text><text x="200" y="205" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="600" font-size="11" letter-spacing="1.8" fill="rgba(255,255,255,0.68)">Δ DELTA AI • LEAP NETWORK</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function ensureInvestorModal() {
  if (document.getElementById('investorDetailModal')) return;
  const el = document.createElement('div');
  el.className = 'modal fade';
  el.id = 'investorDetailModal';
  el.tabIndex = -1;
  el.setAttribute('aria-labelledby', 'investorModalTitle');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content tekmer-soft-modal">
        <div class="modal-header border-0 pb-0">
          <div class="d-flex align-items-center gap-3">
            <div class="board-modal-avatar" data-inv-initials aria-hidden="true">LE</div>
            <div>
              <h2 class="modal-title h5 fw-bold text-primary mb-1" id="investorModalTitle" data-inv-name></h2>
              <div class="d-flex flex-wrap gap-2">
                <span class="badge rounded-pill text-bg-primary fw-medium" data-inv-role></span>
                <span class="badge rounded-pill text-bg-light border text-primary fw-medium" data-inv-focus></span>
              </div>
            </div>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Pencereyi kapat"></button>
        </div>
        <div class="modal-body pt-3">
          <div class="small fw-semibold text-info mb-2" data-inv-org></div>
          <p class="small text-secondary mb-3">
            LEAP &amp; Delta AI TEKMER akıllı sermaye ağı kapsamında erken aşama girişimlere stratejik mentorluk, kurumsal PoC bağlantısı ve yatırım turu rehberliği sağlar.
          </p>
          <div class="company-modal-note small">
            <div class="fw-bold text-primary mb-1"><i class="bi bi-graph-up-arrow text-info me-1" aria-hidden="true"></i>Sunum &amp; Eşleşme Kanalı</div>
            <span class="text-secondary">Yatırımcı eşleşmeleri Delta AI TEKMER Seçici Kurul ve Invest-Up Samsun Demo Day süreçleri üzerinden yürütülür.</span>
          </div>
        </div>
        <div class="modal-footer border-0 pt-0">
          <button type="button" class="btn btn-outline-secondary btn-sm rounded-pill px-3" data-bs-dismiss="modal">Kapat</button>
          <a href="basvuru.html" class="btn-tekmer btn-sm"><span>Girişiminle Başvur</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    </div>`;
  document.body.appendChild(el);
}

function openInvestorModal(idx) {
  const inv = LEAP_INVESTORS[idx];
  const modalEl = document.getElementById('investorDetailModal');
  if (!inv || !modalEl) return;
  modalEl.querySelector('[data-inv-initials]').textContent = inv.initials;
  modalEl.querySelector('[data-inv-name]').textContent = inv.name;
  modalEl.querySelector('[data-inv-role]').textContent = inv.role;
  modalEl.querySelector('[data-inv-focus]').textContent = inv.focus;
  modalEl.querySelector('[data-inv-org]').textContent = inv.organization;
  window.bootstrap?.Modal?.getOrCreateInstance(modalEl)?.show();
}

function initFundingExplorer() {
  const wrap = document.getElementById('leapFundingExplorer');
  if (!wrap) return;
  const ticketEl = document.getElementById('leapStageTicket');
  const focusEl = document.getElementById('leapStageFocus');
  const supportEl = document.getElementById('leapStageSupport');

  const select = (key) => {
    const st = FUNDING_STAGES[key] || FUNDING_STAGES.preseed;
    wrap.querySelectorAll('[data-funding-stage]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.fundingStage === key));
    });
    if (ticketEl) ticketEl.textContent = st.ticket;
    if (focusEl) focusEl.textContent = st.focus;
    if (supportEl) supportEl.textContent = st.support;
  };

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-funding-stage]');
    if (btn) select(btn.dataset.fundingStage);
  });

  select('preseed');
}

function initInvestorFilters() {
  const wrap = document.getElementById('investorFocusFilters');
  let activeGroup = 'all';

  if (wrap) {
    wrap.innerHTML = INVESTOR_GROUPS.map((g) => {
      const count = LEAP_INVESTORS.filter((inv) => g.match(inv.focus)).length;
      return `
        <button type="button" class="sector-filter-btn" data-inv-group="${g.id}" aria-pressed="${g.id === 'all'}">
          <span>${g.label}</span>
          <span class="media-filter-count" data-no-i18n>${count}</span>
        </button>`;
    }).join('');

    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-inv-group]');
      if (!btn) return;
      activeGroup = btn.dataset.invGroup || 'all';
      wrap.querySelectorAll('[data-inv-group]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderInvestors(activeGroup);
    });
  }

  renderInvestors(activeGroup);
}

function renderInvestors(groupId = 'all') {
  const grid = document.getElementById('leapInvestorsGrid');
  if (!grid) return;

  const group = INVESTOR_GROUPS.find((g) => g.id === groupId) || INVESTOR_GROUPS[0];
  const filtered = LEAP_INVESTORS.map((inv, rawIdx) => ({ inv, rawIdx })).filter(({ inv }) => group.match(inv.focus));

  grid.innerHTML = filtered
    .map(
      ({ inv, rawIdx }, idx) => `
      <div class="col-md-6 col-lg-4 d-flex filter-pop-in pop-d${idx % 3}" data-reveal data-reveal-delay="${(idx % 3) * 70}">
        <article class="board-card w-100">
          <div class="board-card__media ratio-16x10">
            <img src="${createInvestorPortrait(inv.initials, idx)}" alt="${inv.name} — ${inv.role}" width="400" height="260" loading="lazy" decoding="async">
            <span class="board-card__role-pill">${inv.role}</span>
          </div>
          <div class="board-card__body">
            <h3 class="board-card__name">${inv.name}</h3>
            <div class="board-card__org">${inv.organization}</div>
            <div class="mt-auto pt-2 border-top d-flex align-items-center justify-content-between gap-2 small">
              <span class="badge rounded-pill text-bg-light border text-primary">${inv.focus}</span>
              <button type="button" class="company-detail-btn" data-open-investor="${rawIdx}">
                <span>İncele</span>
                <i class="bi bi-arrows-angle-expand" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </article>
      </div>`
    )
    .join('');

  if (!grid.dataset.invModalBound) {
    grid.dataset.invModalBound = '1';
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-investor]');
      if (btn) openInvestorModal(Number(btn.dataset.openInvestor));
    });
  }

  observeMotionElements(grid);
  refreshKineticBindings(grid);
}

function renderInvestUpMetrics() {
  const row = document.getElementById('investupMetricsRow');
  if (!row) return;
  row.innerHTML = INVESTUP_METRICS.map(
    (m) => `
      <div class="col-6 col-lg-3">
        <div class="investup-stat h-100">
          <div class="investup-stat__val" data-counter="${m.value}" data-suffix="${m.suffix}">${m.value}${m.suffix}</div>
          <div class="investup-stat__lbl">${m.label}</div>
        </div>
      </div>`
  ).join('');
}
