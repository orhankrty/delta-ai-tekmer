import { ECOSYSTEM_CHANNELS, ECOSYSTEM_TARGETS } from '../data/ecosystem-network.js';
import { prefersReducedMotion } from '../core/utils.js';
import { observeMotionElements } from '../modules/motion.js';
import { refreshKineticBindings } from '../modules/kinetic.js';

const CHANNEL_GROUPS = [
  { id: 'all', label: 'Tüm Kanallar', match: () => true },
  { id: 'university', label: 'Üniversite & Ar-Ge', match: (c) => /Üniversite/i.test(c.role) },
  { id: 'industry', label: 'Sanayi & STK', match: (c) => /Özel Sektör|STK/i.test(c.role) },
  { id: 'finance', label: 'Kamu & Finansman', match: (c) => /Kamu|Finansman/i.test(c.role) }
];

const GROWTH_STAGES = {
  preincubation: {
    channel: 'Ön Kuluçka & Millî Teknoloji Altyapısı',
    focus: 'Teknoloji tabanlı fikirlerin projeye dönüşümü, öğrenci/akademisyen/araştırmacı iş birliği',
    support: 'Eğitim, mentörlük, proje tabanlı eğitim yaklaşımı, Millî Teknoloji Atölyesi ve TEKNOFEST katkısı.'
  },
  incubation: {
    channel: 'Kuluçka, Şirketleşme & Fikrî Mülkiyet',
    focus: 'Projelerin girişime dönüşümü, Ar-Ge, prototipleme ve 8 öncelikli sektörde çözüm geliştirme',
    support: 'Ballıca Kampüsü fiziksel çalışma alanı, Ar-Ge, prototipleme, şirketleşme ile fikrî ve sınai mülkiyet hakları desteği.'
  },
  scaleup: {
    channel: 'Kuluçka Sonrası, Finansman & Uluslararası Açılım',
    focus: 'Ticarileşebilir ürün ve hizmetlerin büyümesi, ulusal ve uluslararası pazarlara erişim',
    support: 'Finansmana erişim, yatırımcı bağlantıları ve Dörtlü Sarmal ağıyla en az 12 girişimin daha geniş pazarlara ölçeklenmesi.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ensureChannelModal();
  initStageExplorer();
  initChannelFilters();
  renderEcosystemTargets();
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

function createChannelVisual(initials, idx) {
  const bgs = [['#061029', '#0e1d61'], ['#071836', '#0d3258'], ['#0c1a4b', '#192b75']];
  const [c1, c2] = bgs[idx % bgs.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260"><defs><linearGradient id="cg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="260" fill="url(#cg)"/><g transform="translate(115, 22) scale(2.35)" opacity="0.16"><path d="M34.3 2.9 C35.1 1.5 36.9 1.5 37.7 2.9 L42.5 13.8 L20.7 53.5 H38.0 L32.2 64 H3.6 C1.8 64 0.8 62.1 1.7 60.5 Z" fill="none" stroke="#ffffff" stroke-width="1"/><path d="M45.7 19.6 L68.3 60.5 C69.2 62.1 68.2 64 66.4 64 H37.4 L43.2 53.5 H51.3 L38.2 29.6 Z" fill="none" stroke="#29bdf5" stroke-width="1"/><polygon points="36,36.5 42.6,48.5 29.4,48.5" fill="#29bdf5" fill-opacity="0.45"/></g><g transform="translate(20, 16) scale(0.30)" opacity="0.88"><path d="M34.3 2.9 C35.1 1.5 36.9 1.5 37.7 2.9 L42.5 13.8 L20.7 53.5 H38.0 L32.2 64 H3.6 C1.8 64 0.8 62.1 1.7 60.5 Z" fill="#ffffff"/><path d="M45.7 19.6 L68.3 60.5 C69.2 62.1 68.2 64 66.4 64 H37.4 L43.2 53.5 H51.3 L38.2 29.6 Z" fill="#38ccff"/><polygon points="36,36.5 42.6,48.5 29.4,48.5" fill="#7ce4ff"/></g><ellipse cx="200" cy="130" rx="145" ry="56" transform="rotate(-18 200 130)" fill="none" stroke="#29bdf5" stroke-opacity="0.24" stroke-width="1.8"/><circle cx="200" cy="122" r="46" fill="rgba(255,255,255,0.09)" stroke="#29bdf5" stroke-opacity="0.55" stroke-width="2"/><text x="200" y="135" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="700" font-size="32" fill="#ffffff">${initials}</text><text x="200" y="205" text-anchor="middle" font-family="Poppins, Segoe UI, sans-serif" font-weight="600" font-size="11" letter-spacing="1.6" fill="rgba(255,255,255,0.72)">DELTA AI TEKMER • DÖRTLÜ SARMAL</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function ensureChannelModal() {
  if (document.getElementById('channelDetailModal')) return;
  const el = document.createElement('div');
  el.className = 'modal fade';
  el.id = 'channelDetailModal';
  el.tabIndex = -1;
  el.setAttribute('aria-labelledby', 'channelModalTitle');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content tekmer-soft-modal">
        <div class="modal-header border-0 pb-0">
          <div class="d-flex align-items-center gap-3">
            <div class="board-modal-avatar" data-ch-initials aria-hidden="true">Δ</div>
            <div>
              <h2 class="modal-title h5 fw-bold text-primary mb-1" id="channelModalTitle" data-ch-name></h2>
              <div class="d-flex flex-wrap gap-2">
                <span class="badge rounded-pill text-bg-primary fw-medium" data-ch-role></span>
                <span class="badge rounded-pill text-bg-light border text-primary fw-medium" data-ch-focus></span>
              </div>
            </div>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Pencereyi kapat"></button>
        </div>
        <div class="modal-body pt-3">
          <div class="small fw-semibold text-info mb-2" data-ch-org></div>
          <p class="small text-secondary mb-3" data-ch-summary></p>
          <div class="company-modal-note small">
            <div class="fw-bold text-primary mb-1"><i class="bi bi-diagram-3-fill text-info me-1" aria-hidden="true"></i>Dörtlü Sarmal İş Birliği</div>
            <span class="text-secondary">Üniversite, özel sektör, sivil toplum kuruluşları ve kamu destek mekanizmaları Samsun Üniversitesi öncülüğünde bir araya getirilmektedir.</span>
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

function openChannelModal(idx) {
  const ch = ECOSYSTEM_CHANNELS[idx];
  const modalEl = document.getElementById('channelDetailModal');
  if (!ch || !modalEl) return;
  modalEl.querySelector('[data-ch-initials]').textContent = ch.initials;
  modalEl.querySelector('[data-ch-name]').textContent = ch.name;
  modalEl.querySelector('[data-ch-role]').textContent = ch.role;
  modalEl.querySelector('[data-ch-focus]').textContent = ch.focus;
  modalEl.querySelector('[data-ch-org]').textContent = ch.organization;
  modalEl.querySelector('[data-ch-summary]').textContent = ch.summary;
  window.bootstrap?.Modal?.getOrCreateInstance(modalEl)?.show();
}

function initStageExplorer() {
  const wrap = document.getElementById('ecosystemStageExplorer');
  if (!wrap) return;
  const channelEl = document.getElementById('networkStageChannel');
  const focusEl = document.getElementById('networkStageFocus');
  const supportEl = document.getElementById('networkStageSupport');

  const select = (key) => {
    const st = GROWTH_STAGES[key] || GROWTH_STAGES.preincubation;
    wrap.querySelectorAll('[data-network-stage]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.networkStage === key));
    });
    if (channelEl) channelEl.textContent = st.channel;
    if (focusEl) focusEl.textContent = st.focus;
    if (supportEl) supportEl.textContent = st.support;
  };

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-network-stage]');
    if (btn) select(btn.dataset.networkStage);
  });

  select('preincubation');
}

function initChannelFilters() {
  const wrap = document.getElementById('networkChannelFilters');
  let activeGroup = 'all';

  if (wrap) {
    wrap.innerHTML = CHANNEL_GROUPS.map((g) => {
      const count = ECOSYSTEM_CHANNELS.filter((ch) => g.match(ch)).length;
      return `
        <button type="button" class="sector-filter-btn" data-ch-group="${g.id}" aria-pressed="${g.id === 'all'}">
          <span>${g.label}</span>
          <span class="media-filter-count" data-no-i18n>${count}</span>
        </button>`;
    }).join('');

    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ch-group]');
      if (!btn) return;
      activeGroup = btn.dataset.chGroup || 'all';
      wrap.querySelectorAll('[data-ch-group]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderChannels(activeGroup);
    });
  }

  renderChannels(activeGroup);
}

function renderChannels(groupId = 'all') {
  const grid = document.getElementById('ecosystemChannelsGrid');
  if (!grid) return;

  const group = CHANNEL_GROUPS.find((g) => g.id === groupId) || CHANNEL_GROUPS[0];
  const filtered = ECOSYSTEM_CHANNELS.map((ch, rawIdx) => ({ ch, rawIdx })).filter(({ ch }) => group.match(ch));

  grid.innerHTML = filtered
    .map(
      ({ ch, rawIdx }, idx) => `
      <div class="col-md-6 col-lg-4 d-flex filter-pop-in pop-d${idx % 3}" data-reveal data-reveal-delay="${(idx % 3) * 70}">
        <article class="board-card w-100">
          <div class="board-card__media ratio-16x10">
            <img src="${createChannelVisual(ch.initials, idx)}" alt="${ch.name} — ${ch.role}" width="400" height="260" loading="lazy" decoding="async">
            <span class="board-card__role-pill">${ch.role}</span>
          </div>
          <div class="board-card__body">
            <h3 class="board-card__name">${ch.name}</h3>
            <div class="board-card__org">${ch.organization}</div>
            <p class="board-card__bio">${ch.summary}</p>
            <div class="mt-auto pt-2 border-top d-flex align-items-center justify-content-between gap-2 small">
              <span class="badge rounded-pill text-bg-light border text-primary">${ch.focus}</span>
              <button type="button" class="company-detail-btn" data-open-channel="${rawIdx}">
                <span>İncele</span>
                <i class="bi bi-arrows-angle-expand" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </article>
      </div>`
    )
    .join('');

  if (!grid.dataset.chModalBound) {
    grid.dataset.chModalBound = '1';
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-channel]');
      if (btn) openChannelModal(Number(btn.dataset.openChannel));
    });
  }

  observeMotionElements(grid);
  refreshKineticBindings(grid);
}

function renderEcosystemTargets() {
  const row = document.getElementById('ecosystemTargetsRow');
  if (!row) return;
  row.innerHTML = ECOSYSTEM_TARGETS.map((m) => {
    const decimals = m.decimals || 0;
    const formatted = new Intl.NumberFormat(
      'tr-TR',
      decimals > 0 ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals } : undefined
    ).format(m.value);
    return `
      <div class="col-6 col-lg-3">
        <div class="ecosystem-stat h-100">
          <div class="ecosystem-stat__val" data-counter="${m.value}" data-decimals="${decimals}" data-prefix="${m.prefix || ''}" data-suffix="${m.suffix || ''}">${m.prefix || ''}${formatted}${m.suffix || ''}</div>
          <div class="ecosystem-stat__lbl">${m.label}</div>
        </div>
      </div>`;
  }).join('');
}
