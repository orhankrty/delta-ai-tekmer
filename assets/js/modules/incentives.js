import { showToast } from '../core/utils.js';

const PROFILES = {
  ogrenci: {
    label: 'Öğrenci / TEKNOFEST',
    title: 'Üniversite Teknoloji Altyapısı',
    note: 'Samsun Üniversitesi’nin Millî Teknoloji Atölyesi, TEKNOFEST çalışmaları ve proje tabanlı eğitim yaklaşımıyla fikirlerin projeye ve girişime dönüşümü desteklenir.'
  },
  akademisyen: {
    label: 'Akademisyen / Araştırmacı',
    title: 'Akademik Birikim & Ar-Ge Köprüsü',
    note: 'Samsun Üniversitesi’nin araştırma projeleri, akademik bilgi birikimi ve üniversite–sanayi iş birlikleriyle Ar-Ge çıktılarının ekonomik ve toplumsal değere dönüşümü hedeflenir.'
  },
  girisimci: {
    label: 'Girişimci / Teknoloji Geliştirici',
    title: 'İhtisas & 8 Dönüşüm Sektörü Odağı',
    note: 'Yapay zekâ, yazılım, büyük veri, veri analitiği ve dijitalleşme teknolojilerinde savunma, havacılık, sağlık, otomotiv, makine-imalat, tarım, lojistik ve enerji çözümleri desteklenir.'
  },
  isdunyasi: {
    label: 'İş Dünyası Ortağı',
    title: 'Dörtlü Sarmal İş Birliği Ortamı',
    note: 'Özel sektörün üretim deneyimi ve pazar bilgisi; üniversitenin araştırma altyapısı, STK iş birliği ağları ve kamu destek mekanizmalarıyla bir araya getirilir.'
  }
};

const STAGES = {
  'on-kulucka': {
    label: 'Ön Kuluçka',
    stepLabel: 'Evre 1 / 3',
    widthClass: 'w-33',
    valuenow: 33,
    supports: 'Eğitim, mentörlük, proje geliştirme ve yenilikçi fikirlerin teknoloji tabanlı projeye dönüşümü.'
  },
  kulucka: {
    label: 'Kuluçka',
    stepLabel: 'Evre 2 / 3',
    widthClass: 'w-66',
    valuenow: 66,
    supports: 'Fiziksel çalışma alanı, Ar-Ge, prototipleme, şirketleşme ile fikrî ve sınai mülkiyet hakları desteği.'
  },
  'kulucka-sonrasi': {
    label: 'Kuluçka Sonrası',
    stepLabel: 'Evre 3 / 3',
    widthClass: 'w-100',
    valuenow: 100,
    supports: 'Finansmana erişim, yatırımcı bağlantıları ve ulusal/uluslararası pazarlara açılma desteği.'
  }
};

export function initIncentiveSimulator() {
  const root = document.getElementById('incentiveSimulator');
  if (!root) return;

  const profileButtons = root.querySelectorAll('[data-eco-profile]');
  const stageButtons = root.querySelectorAll('[data-eco-stage]');
  const stageStepEl = document.getElementById('simStageStep');
  const stageBarEl = document.getElementById('simStageBar');
  const stageNoteEl = document.getElementById('simStageNote');
  const profileTitleEl = document.getElementById('simProfileTitle');
  const profileNoteEl = document.getElementById('simProfileNote');
  const summaryEl = document.getElementById('simLiveSummary');
  const copyBtn = document.getElementById('simCopySummaryBtn');

  let currentProfile = 'girisimci';
  let currentStage = 'kulucka';
  let latestSummary = '';

  const render = () => {
    const profile = PROFILES[currentProfile] || PROFILES.girisimci;
    const stage = STAGES[currentStage] || STAGES.kulucka;

    if (stageStepEl) stageStepEl.textContent = stage.stepLabel;
    if (stageBarEl) {
      stageBarEl.classList.remove('w-33', 'w-66', 'w-100');
      stageBarEl.classList.add(stage.widthClass);
      stageBarEl.setAttribute('aria-valuenow', String(stage.valuenow));
    }
    if (stageNoteEl) stageNoteEl.textContent = stage.supports;
    if (profileTitleEl) profileTitleEl.textContent = profile.title;
    if (profileNoteEl) profileNoteEl.textContent = profile.note;

    profileButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.ecoProfile === currentProfile)));
    stageButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.ecoStage === currentStage)));

    latestSummary = `DELTA AI TEKMER Destek Özeti (${profile.label} • ${stage.label}): ${stage.supports} Samsun Üniversitesi Ballıca Kampüsü’nde 2026 yılı sonu açılış hedefi, 19,5 Milyon TL KOSGEB kuruluş desteği ve 5 yılda 30 girişim vizyonuyla yürütülür.`;
    if (summaryEl) {
      summaryEl.textContent = `${profile.label} profili için ${stage.label} evresinde: ${stage.supports}`;
    }
  };

  copyBtn?.addEventListener('click', async () => {
    if (!latestSummary) return;
    const COPIED = {
      tr: 'Destek özeti panoya kopyalandı',
      en: 'Support summary copied to clipboard',
      de: 'Förderübersicht in die Zwischenablage kopiert',
      ar: 'تم نسخ ملخص الدعم إلى الحافظة'
    };
    const lang = document.documentElement.lang || 'tr';
    try {
      await navigator.clipboard?.writeText(latestSummary);
      showToast(COPIED[lang] || COPIED.tr, 'bi-clipboard-check');
    } catch {
      showToast(latestSummary, 'bi-info-circle');
    }
  });

  profileButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentProfile = btn.dataset.ecoProfile || 'girisimci';
      render();
    });
  });

  stageButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentStage = btn.dataset.ecoStage || 'kulucka';
      render();
    });
  });

  render();
}
