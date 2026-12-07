import { announceA11y, prefersReducedMotion } from '../core/utils.js';

const DRAFT_KEY = 'delta_ai_tekmer_app_draft_v1';

const CAMPUS_INFO_TABS = {
  campus: {
    title: 'Samsun Üniversitesi Ballıca Kampüsü',
    badge: '2026 Yılı Sonu',
    desc: 'DELTA AI Yapay Zekâ ve Dijitalleşme Teknoloji Merkezi’nin 2026 yılı sonunda Samsun Üniversitesi Ballıca Kampüsü’nde faaliyetlerine başlaması hedeflenmektedir.'
  },
  kosgeb: {
    title: 'KOSGEB Resmî Onay ve 19,5 Milyon TL Destek',
    badge: '3 Yıl Geri Ödemesiz',
    desc: 'KOSGEB Teknoloji Merkezi Destek Programı kapsamında merkezin kuruluş desteği başvurusu ve TEKMER adı kullanım hakkı resmî olarak onaylanmıştır.'
  },
  sources: {
    title: 'Samsun Üniversitesi Resmî Duyuru Kanalları',
    badge: 'samsun.edu.tr',
    desc: 'Kuruluş hazırlıkları, iş birlikleri, başvuru çağrıları ve faaliyete geçiş duyuruları Samsun Üniversitesi’nin resmî internet sitesi üzerinden kamuoyuyla paylaşılmaktadır.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initPhoneMasks();
  initCharCounters();
  initTopicChips();
  initTransportTabs();
  initTekmerForm('startupApplicationForm', { formTitle: 'Ön Bilgi Formunuz', hasStepper: true, persistDraft: true });
  initTekmerForm('contactMessageForm', { formTitle: 'İletişim Mesajınız', hasStepper: false, persistDraft: false });
});

function initTransportTabs() {
  const wrap = document.getElementById('transportModeTabs');
  const titleEl = document.getElementById('transportTitle');
  const durEl = document.getElementById('transportDuration');
  const descEl = document.getElementById('transportDesc');
  if (!wrap || !titleEl) return;

  const select = (mode) => {
    const info = CAMPUS_INFO_TABS[mode] || CAMPUS_INFO_TABS.campus;
    wrap.querySelectorAll('[data-transport-mode]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.transportMode === mode));
    });
    titleEl.textContent = info.title;
    if (durEl) durEl.textContent = info.badge;
    if (descEl) descEl.textContent = info.desc;
  };

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-transport-mode]');
    if (btn) select(btn.dataset.transportMode);
  });
}

function initTopicChips() {
  const wrap = document.querySelector('[data-topic-chips]');
  const select = document.getElementById('contactSubject');
  if (!wrap || !select) return;
  const chips = Array.from(wrap.querySelectorAll('[data-topic-value]'));
  const sync = () => chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.topicValue === select.value)));

  const preset = new URLSearchParams(window.location.search).get('konu');
  if (preset && select.querySelector(`option[value="${preset}"]`)) select.value = preset;

  wrap.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-topic-value]');
    if (!chip) return;
    select.value = chip.dataset.topicValue;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    sync();
  });
  select.addEventListener('change', sync);
  sync();
}

function initPhoneMasks() {
  document.querySelectorAll('[data-phone-mask]').forEach((input) => {
    if (typeof window.IMask === 'function') {
      window.IMask(input, { mask: '0 (000) 000 00 00', lazy: true, placeholderChar: '_' });
    } else {
      input.addEventListener('input', () => {
        const d = input.value.replace(/\D/g, '').slice(0, 11);
        let out = d;
        if (d.length > 1) out = `${d[0]} (${d.slice(1, 4)}`;
        if (d.length >= 4) out = `${d[0]} (${d.slice(1, 4)}) ${d.slice(4, 7)}`;
        if (d.length >= 7) out += ` ${d.slice(7, 9)}`;
        if (d.length >= 9) out += ` ${d.slice(9, 11)}`;
        input.value = out.trim();
      });
    }
  });
}

function initCharCounters() {
  document.querySelectorAll('[data-max-chars]').forEach((field) => {
    const max = Number(field.dataset.maxChars) || 1000;
    const counterEl = field.dataset.counterTarget ? document.getElementById(field.dataset.counterTarget) : null;
    if (!counterEl) return;
    const update = () => {
      if (field.value.length > max) field.value = field.value.slice(0, max);
      const len = field.value.length;
      counterEl.textContent = `${len} / ${max} karakter`;
      counterEl.classList.toggle('is-near-limit', len >= max * 0.85 && len < max);
      counterEl.classList.toggle('is-at-limit', len >= max);
    };
    update();
    if (!field.dataset.counterBound) {
      field.dataset.counterBound = '1';
      field.addEventListener('input', update);
    }
  });
}

function initTekmerForm(formId, config) {
  const form = document.getElementById(formId);
  if (!form) return;
  const summaryBox = form.querySelector('[data-error-summary]');
  const summaryList = form.querySelector('[data-error-list]');
  const successPanel = document.getElementById(`${formId}Success`);
  const fields = Array.from(form.querySelectorAll('input, select, textarea')).filter(
    (el) => !['hidden', 'submit', 'button'].includes(el.type)
  );
  const syncStepper = config.hasStepper ? createStepperSync(form) : () => {};
  const draftPill = config.persistDraft ? document.getElementById('applyDraftPill') : null;
  const draftClearBtn = config.persistDraft ? document.getElementById('applyDraftClear') : null;

  const saveDraft = () => {
    if (!config.persistDraft) return;
    const payload = {};
    let hasValue = false;
    fields.forEach((f) => {
      if (!f.name || f.type === 'checkbox') return;
      if (f.value.trim()) {
        payload[f.name] = f.value;
        hasValue = true;
      }
    });
    try {
      if (hasValue) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
        if (draftPill) draftPill.hidden = false;
      } else {
        localStorage.removeItem(DRAFT_KEY);
        if (draftPill) draftPill.hidden = true;
      }
    } catch {

    }
  };

  const clearDraft = () => {
    if (!config.persistDraft) return;
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {

    }
    if (draftPill) draftPill.hidden = true;
  };

  if (config.persistDraft) {
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        let restored = false;
        fields.forEach((f) => {
          if (f.name && f.type !== 'checkbox' && typeof saved[f.name] === 'string' && saved[f.name]) {
            f.value = saved[f.name];
            restored = true;
          }
        });
        if (restored) {
          if (draftPill) draftPill.hidden = false;
          initCharCounters();
        }
      }
    } catch {

    }

    draftClearBtn?.addEventListener('click', () => {
      form.reset();
      fields.forEach((f) => {
        f.classList.remove('is-valid', 'is-invalid');
        f.setAttribute('aria-invalid', 'false');
        delete f.dataset.touched;
      });
      clearDraft();
      initCharCounters();
      syncStepper();
    });
  }

  fields.forEach((field) => {
    if (!field.hasAttribute('aria-invalid')) field.setAttribute('aria-invalid', 'false');
    const ev = field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'input';
    field.addEventListener(ev, () => {
      if (field.classList.contains('is-invalid') || field.dataset.touched === '1') validateField(field);
      syncStepper(field);
      saveDraft();
    });
    field.addEventListener('blur', () => {
      if (field.value.trim() || field.hasAttribute('required')) {
        field.dataset.touched = '1';
        validateField(field);
      }
    });
    field.addEventListener('focus', () => syncStepper(field));
  });
  syncStepper();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = fields
      .map((field) => ({ field, msg: validateField(field) }))
      .filter(({ msg }) => Boolean(msg))
      .map(({ field, msg }) => ({ id: field.id, label: getFieldLabel(field), message: msg }));

    if (errors.length) {
      renderErrorSummary(summaryBox, summaryList, errors);
      announceA11y(`Formda ${errors.length} adet düzeltilmesi gereken alan bulunuyor. Hata özetine odaklanıldı.`);
      syncStepper();
      return;
    }

    if (summaryBox) summaryBox.hidden = true;
    clearDraft();
    if (successPanel) {
      const nameEl = successPanel.querySelector('[data-applicant-name]');
      const nameField = form.querySelector('[name="fullName"]');
      if (nameEl && nameField) nameEl.textContent = nameField.value.trim();
      form.hidden = true;
      successPanel.hidden = false;
      triggerSuccessSpark(successPanel);
      successPanel.focus({ preventScroll: false });
      successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    announceA11y(`${config.formTitle} başarıyla doğrulandı.`);
  });

  successPanel?.querySelector('[data-reset-form]')?.addEventListener('click', () => {
    form.reset();
    fields.forEach((f) => {
      f.classList.remove('is-valid', 'is-invalid');
      f.setAttribute('aria-invalid', 'false');
      delete f.dataset.touched;
    });
    initCharCounters();
    if (summaryBox) summaryBox.hidden = true;
    successPanel.hidden = true;
    form.hidden = false;
    syncStepper();
    fields[0]?.focus();
  });
}

function triggerSuccessSpark(panel) {
  if (prefersReducedMotion()) return;
  const icon = panel.querySelector('.form-success-panel__icon');
  if (!icon) return;
  icon.classList.remove('is-sparking');
  void icon.offsetWidth;
  icon.classList.add('is-sparking');
}

function validateField(field) {
  const isRequired = field.hasAttribute('required');
  const val = field.type === 'checkbox' ? field.checked : field.value.trim();
  const feedbackEl = document.getElementById(`${field.id}Feedback`);
  let errorMsg = '';

  if (field.type === 'checkbox') {
    if (isRequired && !val) errorMsg = field.dataset.errorMsg || 'Devam etmek için bu onayı işaretlemelisiniz.';
  } else if (isRequired && !val) {
    errorMsg = field.dataset.errorMsg || 'Bu alanın doldurulması zorunludur.';
  } else if (val) {
    if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
      errorMsg = 'Lütfen geçerli bir e-posta adresi girin.';
    } else if (field.hasAttribute('data-phone-mask')) {
      const digits = val.replace(/\D/g, '');
      if (digits.length !== 11 || !digits.startsWith('0')) errorMsg = 'Lütfen 0 ile başlayan 11 haneli geçerli bir telefon numarası girin.';
    } else if (field.type === 'url') {
      try {
        const parsed = new URL(/^https?:\/\//i.test(val) ? val : `https://${val}`);
        if (!parsed.hostname.includes('.')) errorMsg = 'Lütfen geçerli bir web adresi girin.';
      } catch {
        errorMsg = 'Lütfen geçerli bir web adresi girin.';
      }
    } else if (field.dataset.minChars && val.length < Number(field.dataset.minChars)) {
      errorMsg = `Lütfen en az ${field.dataset.minChars} karakter açıklama yazın (şu an ${val.length}).`;
    }
  }

  const errId = field.dataset.error || `${field.id}Feedback`;
  const ids = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errId);
  if (errorMsg) ids.push(errId);
  if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
  else field.removeAttribute('aria-describedby');

  field.classList.toggle('is-invalid', Boolean(errorMsg));
  field.classList.toggle('is-valid', !errorMsg && Boolean(val));
  field.setAttribute('aria-invalid', errorMsg ? 'true' : 'false');
  if (errorMsg && feedbackEl) feedbackEl.textContent = errorMsg;
  return errorMsg;
}

function getFieldLabel(field) {
  if (field.dataset.fieldName) return field.dataset.fieldName;
  const label = document.querySelector(`label[for="${field.id}"]`);
  return label ? label.textContent.replace(/\*/g, '').replace(/\(İsteğe Bağlı\)/gi, '').trim() : field.name || 'Alan';
}

function renderErrorSummary(box, list, errors) {
  if (!box || !list) return;
  list.innerHTML = errors.map((e) => `<li><a href="#${e.id}">${e.label}:</a> ${e.message}</li>`).join('');
  box.hidden = false;
  box.focus({ preventScroll: false });
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  list.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const t = document.getElementById(link.getAttribute('href').slice(1));
      t?.focus();
      t?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

function createStepperSync(form) {
  const stepperItems = Array.from(document.querySelectorAll('[data-stepper-item]'));
  const sections = Array.from(form.querySelectorAll('[data-form-step]'));
  const reqFields = Array.from(form.querySelectorAll('[required]'));
  const progBar = document.getElementById('applyProgressBar');
  const progPct = document.getElementById('applyProgressPct');
  if (!stepperItems.length || !sections.length) return () => {};

  const isFieldComplete = (f) => {
    if (f.type === 'checkbox') return f.checked;
    const v = f.value.trim();
    if (!v) return false;
    if (f.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (f.hasAttribute('data-phone-mask')) return v.replace(/\D/g, '').length === 11;
    if (f.dataset.minChars) return v.length >= Number(f.dataset.minChars);
    return true;
  };

  return (activeField) => {
    const activeSection = activeField?.closest('[data-form-step]')?.dataset.formStep || '1';
    sections.forEach((sec) => {
      const stepNo = sec.dataset.formStep;
      const item = stepperItems.find((el) => el.dataset.stepperItem === stepNo);
      if (!item) return;
      const complete = Array.from(sec.querySelectorAll('[required]')).every(isFieldComplete);
      item.classList.toggle('is-complete', complete);
      item.classList.toggle('is-active', stepNo === activeSection && !complete);
      const numEl = item.querySelector('.apply-stepper__num');
      if (numEl) numEl.innerHTML = complete ? '<i class="bi bi-check-lg" aria-hidden="true"></i>' : stepNo;
    });

    if (reqFields.length) {
      const done = reqFields.filter(isFieldComplete).length;
      const pct = Math.round((done / reqFields.length) * 100);
      if (progBar) progBar.value = pct;
      if (progPct) progPct.textContent = `%${pct}`;
    }
  };
}
