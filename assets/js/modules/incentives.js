/**
 * Samsun TEKMER — Etkileşimli 5746 Sayılı Kanun Teşvik Simülatörü
 * Girişimcinin ekip büyüklüğü ve eğitim düzeyine göre stopaj (%80/%90/%95),
 * SGK işveren primi (%50) ve Ar-Ge indirimi (%100) avantajlarını somutlaştırır.
 */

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

  let currentTier = 'yuksek';

  const render = () => {
    const teamCount = Number(teamRange?.value || 5);
    const tier = EDUCATION_TIERS[currentTier] || EDUCATION_TIERS.lisans;

    if (teamBadge) teamBadge.textContent = `${teamCount} Ar-Ge Personeli`;
    if (stopajValEl) stopajValEl.textContent = `%${tier.stopajRate}`;
    if (stopajBarEl) {
      stopajBarEl.style.width = `${tier.stopajRate}%`;
      stopajBarEl.setAttribute('aria-valuenow', String(tier.stopajRate));
    }
    if (noteEl) noteEl.textContent = tier.note;

    tierButtons.forEach((btn) => {
      const isSelected = btn.dataset.eduTier === currentTier;
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (summaryEl) {
      summaryEl.textContent = `${teamCount} kişilik ${tier.label} ekibinde 5746 sayılı Kanun kapsamında %${tier.stopajRate} gelir vergisi stopajı teşviki, %50 SGK işveren hissesi desteği, %100 Ar-Ge indirimi ile damga ve gümrük vergisi istisnalarından yararlanabilirsiniz.`;
    }
  };

  if (teamRange) {
    teamRange.addEventListener('input', render);
  }

  tierButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTier = btn.dataset.eduTier || 'lisans';
      render();
    });
  });

  render();
}
