import { ECOSYSTEM_CHANNELS, ECOSYSTEM_TARGETS } from '../data/ecosystem-network.js';
import { createMonogramSvg, ensureProfileModal, formatTrNumber, initLightbox } from '../core/utils.js';
import { observeMotionElements } from '../modules/motion.js';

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
  initLightbox('.glightbox');
});

function ensureChannelModal() {
  ensureProfileModal({
    id: 'channelDetailModal',
    titleId: 'channelModalTitle',
    prefix: 'ch',
    bodyAttr: 'summary',
    noteIcon: 'bi-diagram-3-fill',
    noteTitle: 'Dörtlü Sarmal İş Birliği',
    noteBody: 'Üniversite, özel sektör, sivil toplum kuruluşları ve kamu destek mekanizmaları Samsun Üniversitesi öncülüğünde bir araya getirilmektedir.',
    ctaHtml: '<a href="basvuru.html" class="btn-tekmer btn-sm"><span>Girişiminle Başvur</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>'
  });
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
            <img src="${createMonogramSvg({ initials: ch.initials, subtitle: 'DELTA AI TEKMER • DÖRTLÜ SARMAL', idx, compact: true })}" alt="${ch.name} — ${ch.role}" width="400" height="260" loading="lazy" decoding="async">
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
}

function renderEcosystemTargets() {
  const row = document.getElementById('ecosystemTargetsRow');
  if (!row) return;
  row.innerHTML = ECOSYSTEM_TARGETS.map((m) => {
    const decimals = m.decimals || 0;
    const formatted = formatTrNumber(m.value, decimals);
    return `
      <div class="col-6 col-lg-3">
        <div class="ecosystem-stat h-100">
          <div class="ecosystem-stat__val" data-counter="${m.value}" data-decimals="${decimals}" data-prefix="${m.prefix || ''}" data-suffix="${m.suffix || ''}">${m.prefix || ''}${formatted}${m.suffix || ''}</div>
          <div class="ecosystem-stat__lbl">${m.label}</div>
        </div>
      </div>`;
  }).join('');
}
