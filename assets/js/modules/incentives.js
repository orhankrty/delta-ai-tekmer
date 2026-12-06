import { showToast } from '../core/utils.js';

const EDUCATION_TIERS = {
  lisans: {
    label: 'Lisans / Diğer Ar-Ge Personeli',
    stopajRate: 80,
    note: 'Diğer Ar-Ge ve destek personeli için %80 gelir vergisi stopajı teşviki uygulanır.'
  },
  yuksek: {
    label: 'Yüksek Lisans / Temel Bilimler Lisans',
    stopajRate: 90,
    note: 'Yüksek lisans mezunları ve temel bilimler lisans mezunları için %90 stopaj teşviki uygulanır.'
  },
  doktora: {
    label: 'Doktora / Temel Bilimler Yüksek Lisans',
    stopajRate: 95,
    note: 'Doktoralı personel ve temel bilimler yüksek lisans mezunları için %95 stopaj teşviki uygulanır.'
  }
};

export function initIncentiveSimulator() {
  const root = document.getElementById('incentiveSimulator');
  if (!root) return;

  const teamRange = document.getElementById('simTeamSize');
  const teamBadge = document.getElementById('simTeamValue');
  const tierButtons = root.querySelectorAll('[data-edu-tier]');
  const stopajValEl = document.getElementById('simStopajRate');
  const stopajBarEl = document.getElementById('simStopajBar');
  const noteEl = document.getElementById('simTierNote');
  const summaryEl = document.getElementById('simLiveSummary');
  const copyBtn = document.getElementById('simCopySummaryBtn');

  let currentTier = 'yuksek';
  let latestSummary = '';

  const render = () => {
    const teamCount = Number(teamRange?.value || 5);
    const tier = EDUCATION_TIERS[currentTier] || EDUCATION_TIERS.lisans;

    if (teamBadge) teamBadge.textContent = `${teamCount} Ar-Ge Personeli`;
    if (stopajValEl) stopajValEl.textContent = `%${tier.stopajRate}`;
    if (stopajBarEl) {
      stopajBarEl.classList.remove('w-80', 'w-90', 'w-95');
      stopajBarEl.classList.add(`w-${tier.stopajRate}`);
      stopajBarEl.setAttribute('aria-valuenow', String(tier.stopajRate));
    }
    if (noteEl) noteEl.textContent = tier.note;
    tierButtons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.eduTier === currentTier)));
    latestSummary = `Delta AI TEKMER 5746 Özeti: ${teamCount} kişilik ${tier.label} ekibinde %${tier.stopajRate} gelir vergisi stopajı teşviki, %50 SGK işveren hissesi desteği, %100 Ar-Ge indirimi ile damga ve gümrük vergisi istisnası.`;
    if (summaryEl) {
      summaryEl.textContent = `${teamCount} kişilik ${tier.label} ekibinde 5746 sayılı Kanun kapsamında %${tier.stopajRate} gelir vergisi stopajı teşviki, %50 SGK işveren hissesi desteği, %100 Ar-Ge indirimi ile damga ve gümrük vergisi istisnalarından yararlanabilirsiniz.`;
    }
  };

  copyBtn?.addEventListener('click', async () => {
    if (!latestSummary) return;
    const COPIED = {
      tr: '5746 teşvik özeti panoya kopyalandı',
      en: 'Law 5746 summary copied to clipboard',
      de: '5746-Förderübersicht kopiert',
      ar: 'تم نسخ ملخص حوافز القانون 5746'
    };
    const lang = document.documentElement.lang || 'tr';
    try {
      await navigator.clipboard?.writeText(latestSummary);
      showToast(COPIED[lang] || COPIED.tr, 'bi-clipboard-check');
    } catch {
      showToast(latestSummary, 'bi-info-circle');
    }
  });

  teamRange?.addEventListener('input', render);
  tierButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTier = btn.dataset.eduTier || 'lisans';
      render();
    });
  });

  render();
}
