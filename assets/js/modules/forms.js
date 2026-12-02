/**
 * Samsun TEKMER — Başvuru & İletişim Form Motoru (IMask.js v7 + WCAG 2.2 AA)
 * --------------------------------------------------------------------------
 * - IMask.js v7 ile Türkiye telefon maskesi: 0 (5XX) XXX XX XX (sabit hat uyumlu)
 * - Canlı karakter sayaçları (data-max-chars)
 * - 3 adımlı görsel ilerleme çubuğu canlı senkronizasyonu (basvuru.html)
 * - Gerçek isteğe bağlı alanlar (Firma Adı & Üniversite/Bölüm zorunlu değildir)
 * - WCAG 3.3.1 / 3.3.3 erişilebilir hata özeti (role="alert") + aria-invalid
 * - Demo gönderim onay kartı & takip numarası (backend API entegrasyonuna hazır)
 */

document.addEventListener('DOMContentLoaded', () => {
  initPhoneMasks();
  initCharCounters();
  initTopicChips();
  initCampusStatus();
  initTekmerForm('startupApplicationForm', {
    prefix: 'STKM',
    formTitle: 'Girişim Başvurunuz',
    hasStepper: true
  });
  initTekmerForm('contactMessageForm', {
    prefix: 'ILTS',
    formTitle: 'İletişim Mesajınız',
    hasStepper: false
  });
});

/**
 * İletişim Formu Hızlı Konu Çipleri ↔ <select> Çift Yönlü Senkronizasyonu
 */
function initTopicChips() {
  const wrap = document.querySelector('[data-topic-chips]');
  const select = document.getElementById('contactSubject');
  if (!wrap || !select) return;

  const chips = Array.from(wrap.querySelectorAll('[data-topic-value]'));
  const syncFromSelect = () => {
    chips.forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.topicValue === select.value));
    });
  };

  wrap.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-topic-value]');
    if (!chip) return;
    select.value = chip.dataset.topicValue;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    syncFromSelect();
    document.getElementById('contactMessage')?.focus();
  });

  select.addEventListener('change', syncFromSelect);
  syncFromSelect();
}

/**
 * Türkiye Saat Dilimine (Europe/Istanbul) Göre Canlı Kampüs Mesai Durumu
 */
function initCampusStatus() {
  const pill = document.querySelector('[data-campus-status]');
  const textEl = document.querySelector('[data-campus-status-text]');
  if (!pill || !textEl) return;

  const STATUS_COPY = {
    tr: { open: 'Şu An Açık • 18:00’e kadar', closed: 'Mesai Dışı • Hafta İçi 08:30' },
    en: { open: 'Open Now • Until 18:00', closed: 'Closed Now • Weekdays 08:30' },
    de: { open: 'Jetzt geöffnet • Bis 18:00', closed: 'Geschlossen • Mo–Fr 08:30' },
    ar: { open: 'مفتوح الآن • حتى 18:00', closed: 'خارج الدوام • الإثنين–الجمعة 08:30' }
  };

  const render = () => {
    let isOpen = false;
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Istanbul',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(new Date());
      const wk = parts.find((p) => p.type === 'weekday')?.value || '';
      const hr = Number(parts.find((p) => p.type === 'hour')?.value || 0);
      const mn = Number(parts.find((p) => p.type === 'minute')?.value || 0);
      const mins = hr * 60 + mn;
      const isWeekday = !['Sat', 'Sun'].includes(wk);
      isOpen = isWeekday && mins >= 8 * 60 + 30 && mins < 18 * 60;
    } catch {
      isOpen = true;
    }
    const lang = document.documentElement.lang || 'tr';
    const copy = STATUS_COPY[lang] || STATUS_COPY.tr;
    pill.classList.toggle('is-closed', !isOpen);
    textEl.textContent = isOpen ? copy.open : copy.closed;
  };

  render();
  window.addEventListener('tekmer:langchange', render);
}

/**
 * Türkiye telefon numarası maskesi — IMask.js v7 (CDN kapalıysa yerel biçimleyici)
 */
function initPhoneMasks() {
  const inputs = document.querySelectorAll('[data-phone-mask]');
  inputs.forEach((input) => {
    if (typeof window.IMask === 'function') {
      window.IMask(input, {
        mask: '0 (000) 000 00 00',
        lazy: true,
        placeholderChar: '_'
      });
    } else {
      input.addEventListener('input', () => {
        const digits = input.value.replace(/\D/g, '').slice(0, 11);
        let formatted = digits;
        if (digits.length > 1) formatted = `${digits[0]} (${digits.slice(1, 4)}`;
        if (digits.length >= 4) formatted = `${digits[0]} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}`;
        if (digits.length >= 7) formatted += ` ${digits.slice(7, 9)}`;
        if (digits.length >= 9) formatted += ` ${digits.slice(9, 11)}`;
        input.value = formatted.trim();
      });
    }
  });
}

/**
 * Canlı metin alanı karakter sayaçları
 */
function initCharCounters() {
  document.querySelectorAll('[data-max-chars]').forEach((field) => {
    const max = Number(field.dataset.maxChars) || 1000;
    const counterId = field.dataset.counterTarget;
    const counterEl = counterId ? document.getElementById(counterId) : null;
    if (!counterEl) return;

    const update = () => {
      if (field.value.length > max) {
        field.value = field.value.slice(0, max);
      }
      const len = field.value.length;
      counterEl.textContent = `${len} / ${max} karakter`;
      counterEl.classList.toggle('is-near-limit', len >= max * 0.85 && len < max);
      counterEl.classList.toggle('is-at-limit', len >= max);
    };

    update();
    field.addEventListener('input', update);
  });
}

/**
 * Kurumsal form doğrulama, erişilebilir hata özeti ve demo gönderim akışı
 */
function initTekmerForm(formId, config) {
  const form = document.getElementById(formId);
  if (!form) return;

  const summaryBox = form.querySelector('[data-error-summary]');
  const summaryList = form.querySelector('[data-error-list]');
  const successPanel = document.getElementById(`${formId}Success`);
  const refCodeEl = successPanel?.querySelector('[data-ref-code]');
  const applicantNameEl = successPanel?.querySelector('[data-applicant-name]');
  const resetBtn = successPanel?.querySelector('[data-reset-form]');

  const fields = Array.from(form.querySelectorAll('input, select, textarea')).filter(
    (el) => el.type !== 'hidden' && el.type !== 'submit' && el.type !== 'button'
  );

  // Canlı stepper güncellemesi (basvuru.html)
  const syncStepper = config.hasStepper ? createStepperSync(form) : () => {};

  fields.forEach((field) => {
    if (!field.hasAttribute('aria-invalid')) {
      field.setAttribute('aria-invalid', 'false');
    }
    const ev = field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'input';
    field.addEventListener(ev, () => {
      if (field.classList.contains('is-invalid') || field.dataset.touched === '1') {
        validateField(field);
      }
      syncStepper(field);
    });
    // Modern Web Guidance: kullanıcı alanı terk ettiğinde (blur) nazik doğrulama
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

    const errors = [];
    fields.forEach((field) => {
      const msg = validateField(field);
      if (msg) {
        errors.push({
          id: field.id,
          label: getFieldLabel(field),
          message: msg
        });
      }
    });

    if (errors.length > 0) {
      renderErrorSummary(summaryBox, summaryList, errors);
      announceA11y(
        `Formda ${errors.length} adet düzeltilmesi gereken alan bulunuyor. Hata özetine odaklanıldı.`
      );
      syncStepper();
      return;
    }

    hideErrorSummary(summaryBox);

    // Demo takip kodu üretimi (Backend API bağlandığında fetch(form.dataset.endpoint) buraya eklenir)
    const refNumber = `${config.prefix}-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    const nameField = form.querySelector('[name="fullName"]');

    if (successPanel) {
      if (refCodeEl) refCodeEl.textContent = refNumber;
      if (applicantNameEl && nameField) {
        applicantNameEl.textContent = nameField.value.trim();
      }
      form.hidden = true;
      successPanel.hidden = false;
      successPanel.focus({ preventScroll: false });
      successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    announceA11y(
      `${config.formTitle} demo modunda başarıyla alındı. Takip numaranız: ${refNumber}.`
    );
  });

  if (resetBtn && successPanel) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      fields.forEach((f) => {
        f.classList.remove('is-valid', 'is-invalid');
        f.removeAttribute('aria-invalid');
      });
      initCharCounters();
      hideErrorSummary(summaryBox);
      successPanel.hidden = true;
      form.hidden = false;
      syncStepper();
      const firstInput = fields[0];
      if (firstInput) firstInput.focus();
    });
  }
}

/**
 * Tekil alan doğrulama kuralı
 */
function validateField(field) {
  const isRequired = field.hasAttribute('required');
  const val = field.type === 'checkbox' ? field.checked : field.value.trim();
  const feedbackEl = document.getElementById(`${field.id}Feedback`);
  let errorMsg = '';

  if (field.type === 'checkbox') {
    if (isRequired && !val) {
      errorMsg = field.dataset.errorMsg || 'Devam etmek için bu onayı işaretlemelisiniz.';
    }
  } else if (isRequired && !val) {
    errorMsg = field.dataset.errorMsg || 'Bu alanın doldurulması zorunludur.';
  } else if (val) {
    // Tip & format kontrolleri (yalnızca doluysa çalışır; isteğe bağlı alanları boşken zorlamaz)
    if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
      errorMsg = 'Lütfen geçerli bir e-posta adresi girin (ör. ad@firma.com.tr).';
    } else if (field.hasAttribute('data-phone-mask')) {
      const digits = val.replace(/\D/g, '');
      if (digits.length !== 11 || !digits.startsWith('0')) {
        errorMsg = 'Lütfen 11 haneli geçerli bir telefon numarası girin (ör. 0 (532) 000 00 00).';
      }
    } else if (field.type === 'url') {
      try {
        const candidate = /^https?:\/\//i.test(val) ? val : `https://${val}`;
        const parsed = new URL(candidate);
        if (!parsed.hostname.includes('.')) {
          errorMsg = 'Lütfen geçerli bir web adresi girin (ör. https://girisiminiz.com).';
        }
      } catch {
        errorMsg = 'Lütfen geçerli bir web adresi girin (ör. https://girisiminiz.com).';
      }
    } else if (field.dataset.minChars && val.length < Number(field.dataset.minChars)) {
      errorMsg = `Lütfen en az ${field.dataset.minChars} karakter açıklama yazın (şu an ${val.length}).`;
    }
  }

  const linkError = (shown) => {
    const errId = field.dataset.error || `${field.id}Feedback`;
    const ids = (field.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errId);
    if (shown) ids.push(errId);
    if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
    else field.removeAttribute('aria-describedby');
  };

  if (errorMsg) {
    field.classList.add('is-invalid');
    field.classList.remove('is-valid');
    field.setAttribute('aria-invalid', 'true');
    linkError(true);
    if (feedbackEl) feedbackEl.textContent = errorMsg;
  } else {
    field.classList.remove('is-invalid');
    field.setAttribute('aria-invalid', 'false');
    linkError(false);
    if (val) {
      field.classList.add('is-valid');
    } else {
      field.classList.remove('is-valid');
    }
  }

  return errorMsg;
}

function getFieldLabel(field) {
  if (field.dataset.fieldName) return field.dataset.fieldName;
  const label = document.querySelector(`label[for="${field.id}"]`);
  if (!label) return field.name || 'Alan';
  return label.textContent.replace(/\*/g, '').replace(/\(İsteğe Bağlı\)/gi, '').trim();
}

function renderErrorSummary(box, list, errors) {
  if (!box || !list) return;
  list.innerHTML = errors
    .map(
      (err) =>
        `<li><a href="#${err.id}">${err.label}:</a> ${err.message}</li>`
    )
    .join('');

  box.hidden = false;
  box.focus({ preventScroll: false });
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });

  list.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (target) {
        target.focus();
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}

function hideErrorSummary(box) {
  if (box) box.hidden = true;
}

/**
 * 3 adımlı görsel başvuru çubuğu durumunu anlık senkronize eder
 */
function createStepperSync(form) {
  const stepperItems = Array.from(document.querySelectorAll('[data-stepper-item]'));
  const sections = Array.from(form.querySelectorAll('[data-form-step]'));
  if (!stepperItems.length || !sections.length) return () => {};

  return (activeField) => {
    const activeSection = activeField?.closest('[data-form-step]')?.dataset.formStep || '1';

    sections.forEach((sec) => {
      const stepNo = sec.dataset.formStep;
      const item = stepperItems.find((el) => el.dataset.stepperItem === stepNo);
      if (!item) return;

      const requiredFields = Array.from(sec.querySelectorAll('[required]'));
      const isComplete = requiredFields.every((f) => {
        if (f.type === 'checkbox') return f.checked;
        const v = f.value.trim();
        if (!v) return false;
        if (f.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        if (f.hasAttribute('data-phone-mask')) return v.replace(/\D/g, '').length === 11;
        if (f.dataset.minChars) return v.length >= Number(f.dataset.minChars);
        return true;
      });

      item.classList.toggle('is-complete', isComplete);
      item.classList.toggle('is-active', stepNo === activeSection && !isComplete);
      const numEl = item.querySelector('.apply-stepper__num');
      if (numEl) {
        numEl.innerHTML = isComplete
          ? '<i class="bi bi-check-lg" aria-hidden="true"></i>'
          : stepNo;
      }
    });
  };
}

function announceA11y(message) {
  const live = document.getElementById('a11yLiveRegion');
  if (!live) return;
  live.textContent = '';
  requestAnimationFrame(() => {
    live.textContent = message;
  });
}
