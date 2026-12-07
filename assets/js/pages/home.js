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
  { tag: 'Adım 01 • ~5 Dakika', title: 'Online Ön Başvuru', tip: 'Şirket kuruluşu şartı olmadan öğrenci, akademisyen, araştırmacı veya girişimci olarak projenizin yenilikçi yönü ve ekip yapısıyla başvurabilirsiniz.', cta: 'Başvuru Formuna Git', href: 'basvuru.html' },
  { tag: 'Adım 02 • ~10 İş Günü', title: 'Değerlendirme Kurulu', tip: 'Samsun Üniversitesi akademisyenleri, KOSGEB ve sektör temsilcilerinden oluşan bağımsız kurul önünde projenizi sunarsınız.', cta: 'Kurul Kriterlerini Gör', href: 'degerlendirme-kurulu.html' },
  { tag: 'Adım 03 • Kuluçka & Alan', title: 'Kuluçka & Çalışma Ortamı', tip: 'Ön kuluçka veya kuluçka programına kabul sonrası Samsun Üniversitesi Ballıca Kampüsü’ndeki yalın çalışma ortamına yerleşim sağlanır.', cta: 'Ekosistem Turunu Aç', href: 'sanal-tur.html?oda=ortak-calisma' },
  { tag: 'Adım 04 • Rehberlik & 5746', title: 'Şirketleşme & 5746 Tescil', tip: 'Şirketleşme, fikrî ve sınai mülkiyet koruması ile 5746 sayılı Kanun kapsamındaki vergi ve SGK teşvik süreçleri aktif hâle getirilir.', cta: '5746 Rehberini İncele', href: 'biz-kimiz.html#tesvikler' },
  { tag: 'Adım 05 • Ölçeklenme', title: 'Finansman & Ölçeklenme', tip: 'KOSGEB, TÜBİTAK hibeleri, yatırımcı bağlantıları ve Dörtlü Sarmal iş birliği ağıyla ulusal ve uluslararası pazarlara açılım desteklenir.', cta: 'İş Birliği Ağına Git', href: 'is-birligi-agi.html' }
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

  wrapper.innerHTML = ANNOUNCEMENTS_DATA.map(
    (item) => `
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
            <a href="${item.link}" class="fw-semibold text-decoration-none d-inline-flex align-items-center gap-1">
              <span>${item.linkLabel}</span>
              <i class="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </article>
      </div>
    `
  ).join('');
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
      { icon: 'bi-award-fill', label: '19,5 Milyon TL KOSGEB', tag: '3 Yıl Hibe', href: 'biz-kimiz.html' },
      { icon: 'bi-mortarboard-fill', label: 'Samsun Üniversitesi', tag: 'Ballıca Kampüsü', href: 'biz-kimiz.html' },
      { icon: 'bi-diagram-3-fill', label: 'Dörtlü Sarmal Modeli', tag: '4 Paydaş', href: 'biz-kimiz.html#dortlu-sarmal' },
      { icon: 'bi-percent', label: '5746 Ar-Ge İndirimi', tag: '%100 Matrah', href: 'biz-kimiz.html#tesvikler' },
      { icon: 'bi-tools', label: 'Millî Teknoloji Atölyesi', tag: 'TEKNOFEST', href: 'hizmetlerimiz.html#arge-prototipleme' },
      { icon: 'bi-rocket-takeoff-fill', label: 'Ön Kuluçka & Kuluçka', tag: '24 / 30 Girişim', href: 'programlarimiz.html' },
      { icon: 'bi-patch-check-fill', label: 'Fikrî & Sınai Mülkiyet', tag: 'Patent & Telif', href: 'hizmetlerimiz.html#fikri-mulkiyet' },
      { icon: 'bi-cash-coin', label: 'Finansman & Yatırımcı', tag: 'Hibe & Fon', href: 'is-birligi-agi.html' },
      { icon: 'bi-badge-vr-fill', label: '360° Ekosistem Kokpiti', tag: '8 İstasyon', href: 'sanal-tur.html' },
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
