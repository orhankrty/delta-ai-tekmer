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
  { tag: 'Adım 01 • ~5 Dakika', title: 'Online Ön Başvuru', tip: 'Şirket kuruluşu şartı olmadan yalnızca projenizin yenilikçi yönü, ekip yapısı ve alan ihtiyacınızla başvurunuzu oluşturabilirsiniz.', cta: 'Başvuru Formuna Git', href: 'basvuru.html' },
  { tag: 'Adım 02 • ~10 İş Günü', title: 'Değerlendirme Kurulu', tip: 'KOSGEB, akademi ve sektör uzmanlarından oluşan bağımsız kurul önünde 10 dakikalık proje sunumu gerçekleştirilir.', cta: 'Kurul Kriterlerini Gör', href: 'degerlendirme-kurulu.html' },
  { tag: 'Adım 03 • Esnek Alan', title: 'Sözleşme & Yerleşim', tip: 'Ekibinizin büyüklüğüne uygun kapalı ofis, esnek kübik veya ortak çalışma alanı seçilerek 7/24 kartlı erişim tanımlanır.', cta: 'Ofisleri 360° İncele', href: 'sanal-tur.html?oda=kiralik-ofisler' },
  { tag: 'Adım 04 • Ücretsiz Rehberlik', title: 'Şirket / Şube Tescili', tip: 'Mali müşavirlik ve hukuk danışmanlarımız eşliğinde Ballıca Kampüsü adresinde şirket veya şube tescili tamamlanır.', cta: 'Danışmanlık Detayı', href: 'hizmetlerimiz.html#danismanlik' },
  { tag: 'Adım 05 • %100 Aktif', title: '5746 & Ekosistem', tip: '%80–95 stopaj teşviki, %50 SGK desteği, %100 Ar-Ge indirimi, FabLab prototipleme ve LEAP yatırımcı ağı hemen devreye girer.', cta: '5746 Rehberini İncele', href: 'biz-kimiz.html#tesvikler' }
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
    .map(
      (m, i) => `
      <div class="col-6 col-lg-3" data-reveal data-reveal-delay="${i * 75}">
        <div class="stat-card">
          <div
            class="stat-card__value"
            data-counter="${m.value}"
            data-prefix="${m.prefix}"
            data-suffix="${m.suffix}"
          >${m.prefix}${new Intl.NumberFormat('tr-TR').format(m.value)}${m.suffix}</div>
          <div class="stat-card__label">${m.label}</div>
          <p class="stat-card__sub">${m.sub}</p>
        </div>
      </div>
    `
    )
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
      { icon: 'bi-percent', label: '5746 Ar-Ge İndirimi', tag: '%100 Matrah', href: 'biz-kimiz.html#tesvikler' },
      { icon: 'bi-award-fill', label: 'KOSGEB İŞGEM/TEKMER', tag: 'Resmi Destek', href: 'biz-kimiz.html' },
      { icon: 'bi-cpu-fill', label: 'FabLab Prototipleme', tag: '3D & CNC', href: 'hizmetlerimiz.html#fablab' },
      { icon: 'bi-graph-up-arrow', label: 'LEAP Yatırım Ağı', tag: 'Akıllı Sermaye', href: 'leap.html' },
      { icon: 'bi-badge-vr-fill', label: '360° Sanal Ofis Turu', tag: '8 Mekan', href: 'sanal-tur.html' },
      { icon: 'bi-mic-fill', label: 'Podcast & Medya Stüdyosu', tag: 'Yayın Hazır', href: 'hizmetlerimiz.html#podcast' },
      { icon: 'bi-geo-alt-fill', label: 'Ballıca Kampüsü', tag: '19 Mayıs / Samsun', href: 'iletisim.html' },
      { icon: 'bi-shield-check', label: 'Ücretsiz Danışmanlık', tag: 'Hukuk & Mali', href: 'hizmetlerimiz.html#danismanlik' },
      { icon: 'bi-lightning-charge-fill', label: 'Invest-Up Samsun', tag: 'Demo Day', href: 'leap.html#invest-up' },
      { icon: 'bi-clock-history', label: '7/24 Kartlı Erişim', tag: 'Güvenli Ofis', href: 'hizmetlerimiz.html#ofisler' }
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
