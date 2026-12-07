import { PROGRAMS_TRACKS, PROGRAMS_FAQ } from '../data/programs.js';
import { normalizeText } from '../core/utils.js';
import { observeMotionElements } from '../modules/motion.js';
import { refreshKineticBindings } from '../modules/kinetic.js';

const PROGRAM_STAGES = [
  { id: 'all', label: 'Tüm Programlar' },
  { id: 'early', label: 'Ön Kuluçka & Millî Teknoloji', ids: ['on-kulucka', 'milli-teknoloji-programi'] },
  { id: 'incubation', label: 'Kuluçka & Yapay Zekâ', ids: ['kulucka', 'delta-ai-lab'] },
  { id: 'growth', label: 'Mentörlük & Ölçeklenme', ids: ['mentorluk', 'olceklenme'] }
];

const MATCHER_PROFILES = {
  idea: {
    ids: ['on-kulucka', 'milli-teknoloji-programi'],
    note: 'Fikir doğrulama ve proje tabanlı Ar-Ge çıktılarınızı girişime dönüştürmek için Ön Kuluçka ile Millî Teknoloji & TEKNOFEST Köprüsü ideal başlangıçtır.'
  },
  mvp: {
    ids: ['kulucka', 'mentorluk'],
    note: 'Projeden girişime geçen ekipler için Kuluçka & Şirketleşme Süreci ile KOSGEB destekli Eğitim, Mentörlük & Danışmanlık başlıkları öne çıkıyor.'
  },
  ai: {
    ids: ['delta-ai-lab', 'olceklenme'],
    note: 'Yapay zekâ, büyük veri ve 8 dönüşüm sektöründe büyüyen girişimler için Yapay Zekâ ve Dijitalleşme İhtisası ile Kuluçka Sonrası Uluslararası Açılım süreci öne çıkıyor.'
  }
};

let recommendedIds = [];

document.addEventListener('DOMContentLoaded', () => {
  initProgramMatcher();
  initProgramFilters();
  renderFaq();
  initFaqFilter();
  observeMotionElements();
});

function initProgramMatcher() {
  const wrap = document.getElementById('programMatcher');
  const noteEl = document.getElementById('programMatcherNote');
  if (!wrap || !noteEl) return;

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-match-profile]');
    if (!btn) return;
    const key = btn.dataset.matchProfile;
    const isSame = btn.getAttribute('aria-pressed') === 'true';
    wrap.querySelectorAll('[data-match-profile]').forEach((b) => b.setAttribute('aria-pressed', 'false'));

    if (isSame) {
      recommendedIds = [];
      noteEl.hidden = true;
    } else {
      btn.setAttribute('aria-pressed', 'true');
      const profile = MATCHER_PROFILES[key];
      recommendedIds = profile ? profile.ids : [];
      noteEl.textContent = profile ? profile.note : '';
      noteEl.hidden = !profile;
    }

    document.querySelectorAll('#programsGrid .program-card').forEach((card) => {
      card.classList.toggle('is-recommended', recommendedIds.includes(card.id));
    });
  });
}

function initProgramFilters() {
  const filtersWrap = document.getElementById('programStageFilters');
  const grid = document.getElementById('programsGrid');
  if (!grid) return;

  let activeStage = 'all';

  if (filtersWrap) {
    filtersWrap.innerHTML = PROGRAM_STAGES.map((st) => {
      const count = st.id === 'all' ? PROGRAMS_TRACKS.length : st.ids.length;
      return `
        <button type="button" class="sector-filter-btn" data-program-stage="${st.id}" aria-pressed="${st.id === 'all'}">
          <span>${st.label}</span>
          <span class="media-filter-count" data-no-i18n>${count}</span>
        </button>`;
    }).join('');

    filtersWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-program-stage]');
      if (!btn) return;
      activeStage = btn.dataset.programStage || 'all';
      filtersWrap.querySelectorAll('[data-program-stage]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderProgramTracks(activeStage);
    });
  }

  renderProgramTracks(activeStage);
}

function renderProgramTracks(stageId = 'all') {
  const grid = document.getElementById('programsGrid');
  if (!grid) return;

  const stageObj = PROGRAM_STAGES.find((s) => s.id === stageId);
  const items = stageObj && stageObj.ids ? PROGRAMS_TRACKS.filter((p) => stageObj.ids.includes(p.id)) : PROGRAMS_TRACKS;
  const colClass = items.length === 3 ? 'col-md-6 col-lg-4' : 'col-md-6';

  grid.innerHTML = items
    .map((p, idx) => {
      const isRec = recommendedIds.includes(p.id);
      return `
      <div class="${colClass} d-flex filter-pop-in pop-d${idx % 3}" data-reveal data-reveal-delay="${(idx % 3) * 70}">
        <article id="${p.id}" class="program-card w-100${isRec ? ' is-recommended' : ''}">
          <div class="program-card__header">
            <div class="program-card__icon" aria-hidden="true">
              <i class="bi ${p.icon}"></i>
            </div>
            <div class="text-end">
              <span class="badge rounded-pill text-bg-primary px-3 py-2">${p.badge}</span>
              <div class="small text-secondary mt-1 fw-medium">${p.duration}</div>
            </div>
          </div>

          <h2 class="h4 fw-bold mb-2">${p.title}</h2>
          <p class="text-secondary small mb-3 flex-grow-1">${p.description}</p>

          <ul class="list-unstyled d-flex flex-wrap gap-2 mb-4">
            ${p.outcomes
              .map(
                (o) =>
                  `<li class="badge rounded-pill text-bg-light border text-dark fw-medium px-3 py-2"><i class="bi bi-check2 text-info me-1" aria-hidden="true"></i>${o}</li>`
              )
              .join('')}
          </ul>

          <div>
            <a href="${p.ctaHref}" class="btn-tekmer btn-sm">
              <span>${p.ctaText}</span>
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </article>
      </div>`;
    })
    .join('');

  observeMotionElements(grid);
  refreshKineticBindings(grid);
}

function renderFaq() {
  const acc = document.getElementById('programsFaqAccordion');
  if (!acc) return;

  acc.innerHTML = PROGRAMS_FAQ.map(
    (item, i) => `
      <div class="accordion-item" data-faq-text="${normalizeText(`${item.question} ${item.answer}`)}">
        <h3 class="accordion-header" id="heading-${item.id}">
          <button
            class="accordion-button ${i === 0 ? '' : 'collapsed'}"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapse-${item.id}"
            aria-expanded="${i === 0 ? 'true' : 'false'}"
            aria-controls="collapse-${item.id}"
          >
            ${item.question}
          </button>
        </h3>
        <div
          id="collapse-${item.id}"
          class="accordion-collapse collapse ${i === 0 ? 'show' : ''}"
          aria-labelledby="heading-${item.id}"
          data-bs-parent="#programsFaqAccordion"
        >
          <div class="accordion-body text-secondary small">
            ${item.answer}
          </div>
        </div>
      </div>
    `
  ).join('');
}

function initFaqFilter() {
  const input = document.getElementById('faqQuickSearch');
  const clearBtn = document.getElementById('faqQuickClear');
  const acc = document.getElementById('programsFaqAccordion');
  const emptyEl = document.getElementById('faqSearchEmpty');
  if (!input || !acc) return;

  const filter = () => {
    const q = normalizeText(input.value.trim());
    if (clearBtn) clearBtn.hidden = !q.length;
    let visible = 0;
    acc.querySelectorAll('.accordion-item').forEach((item) => {
      const match = !q || (item.dataset.faqText || '').includes(q);
      item.hidden = !match;
      if (match) visible += 1;
    });
    if (emptyEl) emptyEl.hidden = visible > 0;
  };

  input.addEventListener('input', filter);
  clearBtn?.addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
}
