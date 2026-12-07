import { SITE_CONFIG } from '../core/site-config.js';
import { ANNOUNCEMENTS_DATA } from '../data/programs.js';
import { initHomeMedia } from '../modules/hero.js';
import { initFlipCards } from '../modules/flip-cards.js';
import { initIncentiveSimulator } from '../modules/incentives.js';
import { initParticles } from '../modules/particles.js';
import { observeMotionElements } from '../modules/motion.js';

document.addEventListener('DOMContentLoaded', () => {
  renderMetrics();
  renderAnnouncements();
  renderEcosystemMarquee();
  initFlipCards();
  observeMotionElements();
  initIncentiveSimulator();
  initHomeMedia();
  initParticles();
  initInteractiveProcessSteps();
});

const PROCESS_DETAILS = [
  { tag: 'Adım 01 • Fikir & Proje', title: 'Fikirden Projeye Dönüşüm', tip: 'Öğrenciler, akademisyenler, girişimciler, araştırmacılar ve teknoloji geliştiriciler yapay zekâ ve dijitalleşme odağında yenilikçi fikirlerini projeye dönüştürür.', cta: 'Ön Bilgi Formuna Git', href: 'basvuru.html' },
  { tag: 'Adım 02 • Ön Kuluçka', title: 'Ön Kuluçka, Eğitim & Mentörlük', tip: 'Eğitim, mentörlük, proje tabanlı yaklaşım ve Samsun Üniversitesi akademik bilgi birikimiyle projenin girişim modeli olgunlaştırılır.', cta: 'Kabul Kapsamını Gör', href: 'degerlendirme-kurulu.html' },
  { tag: 'Adım 03 • Kuluçka & Ar-Ge', title: 'Kuluçka, Ar-Ge & Prototipleme', tip: 'Ballıca Kampüsü’nde fiziksel çalışma alanı, Ar-Ge, prototipleme, Millî Teknoloji Atölyesi ve TEKNOFEST kapasitesiyle ürün geliştirilir.', cta: 'Ekosistem Turunu Aç', href: 'sanal-tur.html?oda=ortak-calisma' },
  { tag: 'Adım 04 • Şirketleşme', title: 'Şirketleşme & Fikrî Mülkiyet', tip: 'Teknoloji tabanlı yeni şirketlerin kurulması ile fikrî ve sınai mülkiyet haklarının korunmasına yönelik bütüncül destek sunulur.', cta: 'Destek Alanlarını İncele', href: 'hizmetlerimiz.html#sirketlesme' },
  { tag: 'Adım 05 • Kuluçka Sonrası', title: 'Finansman & Uluslararası Açılım', tip: 'Finansmana erişim, yatırımcı bağlantıları ve Dörtlü Sarmal iş birliği ağıyla ulusal ve uluslararası pazarlara ölçeklenme desteklenir.', cta: 'İş Birliği Ağına Git', href: 'is-birligi-agi.html' }
];

function initInteractiveProcessSteps() {
  const list = document.getElementById('processTimeline');
  const tagEl = document.getElementById('processStepTag');
  const titleEl = document.getElementById('processStepTitle');
  const tipEl = document.getElementById('processStepTip');
  const ctaEl = document.getElementById('processStepCta');
  const beamFill = document.getElementById('processBeamFill');
  if (!list || !tagEl) return;

  const steps = Array.from(list.querySelectorAll('.process-step[data-step-index]'));
  const select = (idx) => {
    const data = PROCESS_DETAILS[idx] || PROCESS_DETAILS[0];
    steps.forEach((s, i) => {
      s.classList.toggle('is-selected', i === idx);
      s.setAttribute('aria-pressed', String(i === idx));
      s.classList.toggle('is-lit', i <= idx);
    });
    if (beamFill) {
      beamFill.style.setProperty('--beam-ratio', ((idx + 1) / steps.length).toFixed(2));
    }
    tagEl.textContent = data.tag;
    if (titleEl) titleEl.textContent = data.title;
    if (tipEl) tipEl.textContent = data.tip;
    if (ctaEl) {
      ctaEl.setAttribute('href', data.href);
      const span = ctaEl.querySelector('span');
      if (span) span.textContent = data.cta;
    }
  };

  steps.forEach((step) => {
    const idx = Number(step.dataset.stepIndex) || 0;
    step.addEventListener('click', () => select(idx));
    step.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select(idx);
      }
    });
  });
}

function renderMetrics() {
  const container = document.getElementById('homeMetricsGrid');
  if (!container) return;

  container.innerHTML = SITE_CONFIG.metrics
    .map((m, i) => {
      const decimals = m.decimals || 0;
      const formatted = new Intl.NumberFormat(
        'tr-TR',
        decimals > 0 ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals } : undefined
      ).format(m.value);
      return `
      <div class="col-6 col-lg-3" data-reveal data-reveal-delay="${i * 75}">
        <div class="stat-card">
          <div
            class="stat-card__value"
            data-counter="${m.value}"
            data-decimals="${decimals}"
            data-prefix="${m.prefix}"
            data-suffix="${m.suffix}"
          >${m.prefix}${formatted}${m.suffix}</div>
          <div class="stat-card__label">${m.label}</div>
          <p class="stat-card__sub">${m.sub}</p>
        </div>
      </div>
    `;
    })
    .join('');
}

function renderAnnouncements() {
  const wrapper = document.getElementById('announcementsWrapper');
  if (!wrapper) return;

  wrapper.innerHTML = ANNOUNCEMENTS_DATA.map((item) => {
    const isExt = Boolean(item.external);
    const linkAttrs = isExt ? ' target="_blank" rel="noopener noreferrer"' : '';
    const arrowIcon = isExt ? 'bi-box-arrow-up-right' : 'bi-arrow-right';
    return `
      <div class="swiper-slide h-auto">
        <article class="news-card">
          <div class="news-card__media">
            <img
              src="${item.image}"
              alt="${item.title}"
              width="640"
              height="400"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="news-card__body">
            <div class="news-card__meta">
              <span>${item.category}</span>
              <span aria-hidden="true"> • </span>
              <span>${item.date}</span>
            </div>
            <h3 class="news-card__title">${item.title}</h3>
            <p class="small text-secondary mb-3 flex-grow-1">${item.summary}</p>
            <a href="${item.link}"${linkAttrs} class="fw-semibold text-decoration-none d-inline-flex align-items-center gap-1">
              <span>${item.linkLabel}</span>
              <i class="bi ${arrowIcon}" aria-hidden="true"></i>
            </a>
          </div>
        </article>
      </div>
    `;
  }).join('');
}

function renderEcosystemMarquee() {
  const track = document.getElementById('ecosystemMarqueeTrack');
  if (track) {
    const chips = SITE_CONFIG.ecosystemStrip
      .map(
        (item) => `
        <a href="firmalar.html" class="marquee-logo-chip text-decoration-none">
          <i class="bi ${item.icon}" aria-hidden="true"></i>
          <span>${item.name}</span>
          <span class="badge text-bg-light border fw-normal">${item.sector}</span>
        </a>
      `
      )
      .join('');

    track.innerHTML = `${chips}<div class="marquee-clone d-flex gap-3" aria-hidden="true">${chips}</div>`;
  }

  const reverseTrack = document.getElementById('ecosystemMarqueeReverseTrack');
  if (reverseTrack) {
    const pillars = [
      { icon: 'bi-award-fill', label: '19,5 Milyon TL KOSGEB', tag: '3 Yıl Geri Ödemesiz', href: 'biz-kimiz.html#destek-rehberi' },
      { icon: 'bi-mortarboard-fill', label: 'Samsun Üniversitesi', tag: 'Ballıca Kampüsü', href: 'biz-kimiz.html' },
      { icon: 'bi-diagram-3-fill', label: 'Dörtlü Sarmal Modeli', tag: '4 Paydaş', href: 'biz-kimiz.html#dortlu-sarmal' },
      { icon: 'bi-graph-up-arrow', label: 'İlk 3 Yıl: 24 Girişim', tag: '5 Yılda 30', href: 'biz-kimiz.html#destek-rehberi' },
      { icon: 'bi-tools', label: 'Millî Teknoloji Atölyesi', tag: 'TEKNOFEST', href: 'hizmetlerimiz.html#arge-prototipleme' },
      { icon: 'bi-rocket-takeoff-fill', label: 'Ön Kuluçka & Kuluçka', tag: 'Bütüncül Destek', href: 'programlarimiz.html' },
      { icon: 'bi-patch-check-fill', label: 'Fikrî & Sınai Mülkiyet', tag: 'Hak Koruması', href: 'hizmetlerimiz.html#fikri-mulkiyet' },
      { icon: 'bi-cash-coin', label: 'Finansman & Yatırımcı', tag: 'Yatırımcı Bağlantısı', href: 'is-birligi-agi.html' },
      { icon: 'bi-badge-hd-fill', label: '360° Ekosistem Kokpiti', tag: '8 İstasyon', href: 'sanal-tur.html' },
      { icon: 'bi-globe2', label: '2026 Sonu Açılış', tag: '12+ Ölçeklenme', href: 'basvuru.html' }
    ];

    const revChips = pillars
      .map(
        (p) => `
        <a href="${p.href}" class="marquee-logo-chip marquee-logo-chip--accent text-decoration-none">
          <i class="bi ${p.icon}" aria-hidden="true"></i>
          <span>${p.label}</span>
          <span class="badge border fw-normal">${p.tag}</span>
        </a>
      `
      )
      .join('');

    reverseTrack.innerHTML = `${revChips}<div class="marquee-clone d-flex gap-3" aria-hidden="true">${revChips}</div>`;
  }
}
