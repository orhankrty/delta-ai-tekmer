/**
 * Samsun TEKMER — 4 Dilli Birebir Çeviri & RTL Motoru (TR · EN · DE · AR)
 * --------------------------------------------------------------------------
 * - TR varsayılan (0 KB ek yük); EN / DE / AR yalnızca seçildiğinde lazy-load edilir
 * - WeakMap ile tüm orijinal Türkçe metin ve nitelikler kayıpsız saklanır
 * - MutationObserver ile dinamik JS bileşenlerini (Simülatör, 360° Tur, Kurullar,
 *   Firmalar, Galeri, Form Hata/Onayları, Arama) anında seçili dile çevirir
 * - Arapça (AR) için otomatik <html lang="ar" dir="rtl">, Bootstrap 5.3.9 RTL CSS
 *   değişimi ve Cairo Arapça yazı tipi yüklemesi yapar
 */

const STORAGE_KEY = 'tekmer_lang';
const SUPPORTED = ['tr', 'en', 'de', 'ar'];

const BS_LTR_URL = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css';
const BS_RTL_URL = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.rtl.min.css';
const CAIRO_FONT_URL = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap';

const LANG_META = {
  tr: { code: 'TR', label: 'Türkçe', dir: 'ltr' },
  en: { code: 'EN', label: 'English', dir: 'ltr' },
  de: { code: 'DE', label: 'Deutsch', dir: 'ltr' },
  ar: { code: 'AR', label: 'العربية', dir: 'rtl' }
};

const dictCache = new Map();
const originalTextMap = new WeakMap();
const originalAttrMap = new WeakMap();
const originalTitle = document.title;
const metaDescEl = document.querySelector('meta[name="description"]');
const originalMetaDesc = metaDescEl?.getAttribute('content') || '';

let currentLang = 'tr';
let observer = null;
let isApplying = false;

// Dinamik sayısal/şablon metin çeviri kuralları (4 dilde eksiksiz)
const DYNAMIC_RULES = [
  {
    re: /^(\d+)\s+Ar-Ge Personeli$/,
    en: (m) => `${m[1]} R&D Personnel`,
    de: (m) => `${m[1]} F&E-Mitarbeitende`,
    ar: (m) => `${m[1]} باحث ومطوّر`
  },
  {
    re: /^(\d+)\s+Kişi$/,
    en: (m) => `${m[1]} People`,
    de: (m) => `${m[1]} Pers.`,
    ar: (m) => `${m[1]} أشخاص`
  },
  {
    re: /^(\d+)\s+kişilik\s+(.+?)\s+ekibinde 5746 sayılı Kanun kapsamında %(\d+) gelir vergisi stopaj[ıi]? teşviki, %50 SGK işveren hissesi desteği, %100 Ar-Ge indirimi ile damga ve gümrük vergisi istisnalarından yararlanabilirsiniz\.$/,
    en: (m) =>
      `With a ${m[1]}-person ${translatePhrase(m[2], 'en')} team under Law No. 5746, you qualify for ${m[3]}% income tax withholding exemption, 50% SSI employer support, 100% R&D deduction, plus stamp and customs duty exemptions.`,
    de: (m) =>
      `Mit einem ${m[1]}-köpfigen Team (${translatePhrase(m[2], 'de')}) profitieren Sie nach Gesetz Nr. 5746 von ${m[3]} % Lohnsteuerbefreiung, 50 % Sozialversicherungszuschuss, 100 % F&E-Abzug sowie Stempel- und Zollbefreiungen.`,
    ar: (m) =>
      `مع فريق مكون من ${m[1]} أفراد (${translatePhrase(m[2], 'ar')}) بموجب القانون 5746، تستفيد من إعفاء ضريبة الدخل بنسبة ${m[3]}%، ودعم الضمان الاجتماعي بنسبة 50%، وخصم البحث والتطوير 100%، إضافة إلى إعفاءات الدمغة والجمارك.`
  },
  {
    re: /^(\d+)\s+firma gösteriliyor \(toplam (\d+)\)$/,
    en: (m) => `Showing ${m[1]} companies (total ${m[2]})`,
    de: (m) => `${m[1]} Unternehmen angezeigt (gesamt ${m[2]})`,
    ar: (m) => `عرض ${m[1]} شركة (الإجمالي ${m[2]})`
  },
  {
    re: /^(\d+)\s+medya öğesi listeleniyor \(toplam (\d+)\)$/,
    en: (m) => `Showing ${m[1]} media items (total ${m[2]})`,
    de: (m) => `${m[1]} Medienelemente angezeigt (gesamt ${m[2]})`,
    ar: (m) => `عرض ${m[1]} عنصر وسائط (الإجمالي ${m[2]})`
  },
  {
    re: /^(\d+)\s*\/\s*(\d+)\s+karakter$/,
    en: (m) => `${m[1]} / ${m[2]} characters`,
    de: (m) => `${m[1]} / ${m[2]} Zeichen`,
    ar: (m) => `${m[1]} / ${m[2]} حرف`
  },
  {
    re: /^(\d+)\.\s+(.+)$/,
    en: (m) => `${m[1]}. ${translatePhrase(m[2], 'en')}`,
    de: (m) => `${m[1]}. ${translatePhrase(m[2], 'de')}`,
    ar: (m) => `${m[1]}. ${translatePhrase(m[2], 'ar')}`
  },
  {
    re: /^360° Tur:\s+(.+)$/,
    en: (m) => `360° Tour: ${translatePhrase(m[1], 'en')}`,
    de: (m) => `360°-Tour: ${translatePhrase(m[1], 'de')}`,
    ar: (m) => `جولة 360°: ${translatePhrase(m[1], 'ar')}`
  },
  {
    re: /^Vitrin görseli (\d+) \/ (\d+)$/,
    en: (m) => `Showcase slide ${m[1]} of ${m[2]}`,
    de: (m) => `Showcase-Folie ${m[1]} von ${m[2]}`,
    ar: (m) => `شريحة العرض ${m[1]} من ${m[2]}`
  },
  {
    re: /^Formda (\d+) adet düzeltilmesi gereken alan bulunuyor\. Hata özetine odaklanıldı\.$/,
    en: (m) => `There are ${m[1]} fields that need attention. Focus moved to error summary.`,
    de: (m) => `${m[1]} Felder müssen überprüft werden. Fokus auf die Fehlerübersicht gesetzt.`,
    ar: (m) => `يوجد ${m[1]} حقول تحتاج إلى تصحيح. تم نقل التركيز إلى ملخص الأخطاء.`
  },
  {
    re: /^Lütfen en az (\d+) karakter açıklama yazın \(şu an (\d+)\)\.$/,
    en: (m) => `Please write at least ${m[1]} characters (currently ${m[2]}).`,
    de: (m) => `Bitte geben Sie mindestens ${m[1]} Zeichen ein (aktuell ${m[2]}).`,
    ar: (m) => `يرجى كتابة ${m[1]} حرفاً على الأقل (حالياً ${m[2]}).`
  },
  {
    re: /^©\s*(\d{4})\s*Samsun TEKMER\. Tüm hakları saklıdır\.$/,
    en: (m) => `© ${m[1]} Samsun TEKMER. All rights reserved.`,
    de: (m) => `© ${m[1]} Samsun TEKMER. Alle Rechte vorbehalten.`,
    ar: (m) => `© ${m[1]} سامسون تيكمر. جميع الحقوق محفوظة.`
  },
  {
    re: /^(\d{2}:\d{2})\s+\(Örnek\)$/,
    en: (m) => `${m[1]} (Sample)`,
    de: (m) => `${m[1]} (Beispiel)`,
    ar: (m) => `${m[1]} (نموذج)`
  },
  {
    re: /^(.+)\s+web sitesini yeni sekmede aç$/,
    en: (m) => `Open ${m[1]} website in a new tab`,
    de: (m) => `${m[1]} Website in neuem Tab öffnen`,
    ar: (m) => `فتح موقع ${m[1]} في علامة تبويب جديدة`
  },
  {
    re: /^(.+)\s+videosunu aç$/,
    en: (m) => `Open ${translatePhrase(m[1], 'en')} video`,
    de: (m) => `Video „${translatePhrase(m[1], 'de')}“ öffnen`,
    ar: (m) => `تشغيل فيديو ${translatePhrase(m[1], 'ar')}`
  },
  {
    re: /^(.+)\s+fotoğrafını büyüt$/,
    en: (m) => `Enlarge ${translatePhrase(m[1], 'en')} photo`,
    de: (m) => `Foto „${translatePhrase(m[1], 'de')}“ vergrößern`,
    ar: (m) => `تكبير صورة ${translatePhrase(m[1], 'ar')}`
  },
  {
    re: /^360 derece sanal turda (.+) alanına geçildi\.$/,
    en: (m) => `Navigated to ${translatePhrase(m[1], 'en')} in the 360° virtual tour.`,
    de: (m) => `In der 360°-Tour zu ${translatePhrase(m[1], 'de')} gewechselt.`,
    ar: (m) => `تم الانتقال إلى ${translatePhrase(m[1], 'ar')} في جولة 360° الافتراضية.`
  }
];

// Satır içi <strong> vb. etiketler arasındaki kısa bağlaç/kırıntı metinlerin garantili çevirisi
const INLINE_FRAGMENTS = {
  en: {
    ve: 'and',
    ile: 'with',
    veya: 'or',
    'İş Birliği ile': 'In Cooperation With',
    'Akademik / Ekosistem Paydaşları': 'Academic & Ecosystem Partners',
    'Animasyonları Aç': 'Enable Animations',
    'Akışı Duraklat': 'Pause Stream',
    'Akışı Devam Ettir': 'Resume Stream',
    'Detaylı Bilgi': 'Learn More',
    'Samsun TEKMER': 'Samsun TEKMER'
  },
  de: {
    ve: 'und',
    ile: 'mit',
    veya: 'oder',
    'İş Birliği ile': 'in Zusammenarbeit mit',
    'Akademik / Ekosistem Paydaşları': 'Akademische & Ökosystem-Partner',
    'Animasyonları Aç': 'Animationen aktivieren',
    'Akışı Duraklat': 'Laufband pausieren',
    'Akışı Devam Ettir': 'Laufband fortsetzen',
    'Detaylı Bilgi': 'Mehr erfahren',
    'Samsun TEKMER': 'Samsun TEKMER'
  },
  ar: {
    ve: 'و',
    ile: 'مع',
    veya: 'أو',
    'İş Birliği ile': 'بالتعاون مع',
    'Akademik / Ekosistem Paydaşları': 'الشركاء الأكاديميون وشركاء المنظومة',
    'Animasyonları Aç': 'تفعيل الحركات',
    'Akışı Duraklat': 'إيقاف الشريط مؤقتاً',
    'Akışı Devam Ettir': 'استئناف الشريط',
    'Detaylı Bilgi': 'مزيد من التفاصيل',
    'Samsun TEKMER': 'سامسون تيكمر',
    KOSGEB: 'كوسغيب (KOSGEB)'
  }
};

export function getCurrentLang() {
  return currentLang;
}

export function initI18n() {
  // Dil değiştirme butonlarını dinle (Navbar + Mobil Offcanvas)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-set-lang]');
    if (!btn) return;
    e.preventDefault();
    const target = btn.dataset.setLang;
    if (SUPPORTED.includes(target)) {
      setLanguage(target);
    }
  });

  // Dinamik DOM değişikliklerini otomatik çevir (Simülatör, 360° Tur, Kurullar, Firmalar vb.)
  observer = new MutationObserver((mutations) => {
    if (isApplying || currentLang === 'tr') return;
    const dict = dictCache.get(currentLang);
    if (!dict) return;

    isApplying = true;
    try {
      mutations.forEach((m) => {
        if (m.type === 'characterData' && m.target) {
          translateTextNode(m.target, currentLang);
        } else if (m.type === 'childList') {
          m.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              translateSubtree(node, currentLang);
            } else if (node.nodeType === Node.TEXT_NODE) {
              translateTextNode(node, currentLang);
            }
          });
        }
      });
    } finally {
      observer?.takeRecords();
      isApplying = false;
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });

  const saved = localStorage.getItem(STORAGE_KEY);
  const initial = SUPPORTED.includes(saved) ? saved : 'tr';
  syncLanguageUI(initial);

  if (initial !== 'tr') {
    setLanguage(initial);
  }
}

export async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return;

  if (lang !== 'tr' && !dictCache.has(lang)) {
    try {
      const mod = await import(`../i18n/${lang}.js`);
      dictCache.set(lang, mod.DICT || {});
    } catch {
      return;
    }
  }

  currentLang = lang;
  localStorage.setItem(STORAGE_KEY, lang);

  const meta = LANG_META[lang];
  const root = document.documentElement;
  root.setAttribute('lang', lang);
  root.setAttribute('dir', meta.dir);

  applyBootstrapDirection(meta.dir === 'rtl');
  if (lang === 'ar') {
    ensureArabicFont();
  }

  isApplying = true;
  try {
    document.title = lang === 'tr' ? originalTitle : translatePhrase(originalTitle, lang);
    if (metaDescEl && originalMetaDesc) {
      metaDescEl.setAttribute(
        'content',
        lang === 'tr' ? originalMetaDesc : translatePhrase(originalMetaDesc, lang)
      );
    }

    translateSubtree(document.body, lang);
  } finally {
    observer?.takeRecords();
    isApplying = false;
  }

  syncLanguageUI(lang);
  window.dispatchEvent(new CustomEvent('tekmer:langchange', { detail: { lang, dir: meta.dir } }));

  const live = document.getElementById('a11yLiveRegion');
  if (live) {
    live.textContent = '';
    requestAnimationFrame(() => {
      live.textContent = `Dil / Language: ${meta.label}`;
    });
  }
}

export function translateText(text, lang = currentLang) {
  if (!text || lang === 'tr') return text;
  return translatePhrase(text, lang);
}

function translatePhrase(raw, lang) {
  const dict = dictCache.get(lang);
  if (!dict || !raw) return raw;

  const trimmed = raw.replace(/\s+/g, ' ').trim();
  if (!trimmed) return raw;

  // 1) Birebir eşleşme (öncelik ana sözlük, ardından garantili kısa bağlaçlar)
  if (dict[trimmed]) return dict[trimmed];
  if (INLINE_FRAGMENTS[lang]?.[trimmed]) return INLINE_FRAGMENTS[lang][trimmed];

  // 2) Tırnak / noktalama varyasyon esnekliği (eğri vs düz kesme işareti)
  const normApos = trimmed.replace(/'/g, '’');
  if (dict[normApos]) return dict[normApos];
  const straightApos = trimmed.replace(/’/g, "'");
  if (dict[straightApos]) return dict[straightApos];

  // 3) Dinamik sayısal/şablon kuralları
  for (const rule of DYNAMIC_RULES) {
    const match = trimmed.match(rule.re);
    if (match && rule[lang]) {
      return rule[lang](match);
    }
  }

  // 4) "Başlık | Samsun TEKMER" veya "Bölüm — Alt Bölüm" bileşik ifadeleri
  if (trimmed.includes(' | ')) {
    const parts = trimmed.split(' | ');
    const mapped = parts.map((p) => (p === 'Samsun TEKMER' ? (lang === 'ar' ? 'سامسون تيكمر' : p) : translatePhrase(p, lang)));
    if (mapped.some((v, i) => v !== parts[i])) return mapped.join(' | ');
  }

  if (trimmed.includes(' — ')) {
    const parts = trimmed.split(' — ');
    const mapped = parts.map((p) => translatePhrase(p, lang));
    if (mapped.some((v, i) => v !== parts[i])) return mapped.join(' — ');
  }

  if (trimmed.includes(' • ')) {
    const parts = trimmed.split(' • ');
    const mapped = parts.map((p) => translatePhrase(p, lang));
    if (mapped.some((v, i) => v !== parts[i])) return mapped.join(' • ');
  }

  // 5) "Örn. ..." veya "Label: Değer" desenleri
  if (trimmed.endsWith(':') && dict[trimmed.slice(0, -1)]) {
    return `${dict[trimmed.slice(0, -1)]}:`;
  }

  return raw;
}

function translateSubtree(root, lang) {
  if (!root || root.nodeType !== Node.ELEMENT_NODE) return;
  if (root.hasAttribute('data-no-i18n')) return;

  // Başlık bölünmüş kelimelerini (.split-word-mask) bütün olarak çevir
  const splitHeadings = root.matches?.('[data-split-bound]')
    ? [root]
    : Array.from(root.querySelectorAll?.('[data-split-bound]') || []);

  splitHeadings.forEach((h1) => {
    translateSplitHeading(h1, lang);
  });

  // Metin düğümlerini dolaş
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    translateTextNode(node, lang);
    node = walker.nextNode();
  }

  // Nitelikleri dolaş (placeholder, title, aria-label)
  const attrTargets = root.matches?.('[placeholder], [title], [aria-label]')
    ? [root, ...root.querySelectorAll('[placeholder], [title], [aria-label]')]
    : Array.from(root.querySelectorAll?.('[placeholder], [title], [aria-label]') || []);

  attrTargets.forEach((el) => {
    if (el.closest('[data-no-i18n]')) return;
    let saved = originalAttrMap.get(el);
    if (!saved) {
      saved = {};
      ['placeholder', 'title', 'aria-label'].forEach((attr) => {
        if (el.hasAttribute(attr)) saved[attr] = el.getAttribute(attr);
      });
      originalAttrMap.set(el, saved);
    }

    Object.entries(saved).forEach(([attr, orig]) => {
      if (!orig) return;
      const nextAttr = lang === 'tr' ? orig : translatePhrase(orig, lang);
      if (el.getAttribute(attr) !== nextAttr) {
        el.setAttribute(attr, nextAttr);
      }
    });
  });
}

function translateTextNode(node, lang) {
  const parent = node.parentElement;
  if (!parent) return;
  const tag = parent.tagName;
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'NOSCRIPT') return;
  if (parent.closest('[data-no-i18n]') || parent.closest('[data-split-bound]') || parent.closest('#siteSearchDialog')) return;

  const raw = node.nodeValue || '';
  if (!raw.trim()) return;

  let orig = originalTextMap.get(node);
  if (orig === undefined) {
    orig = raw;
    originalTextMap.set(node, orig);
  }

  if (lang === 'tr') {
    if (node.nodeValue !== orig) node.nodeValue = orig;
    return;
  }

  const leading = orig.match(/^\s*/)?.[0] || '';
  const trailing = orig.match(/\s*$/)?.[0] || '';
  const core = orig.trim();
  const translated = translatePhrase(core, lang);
  if (translated !== core) {
    const nextVal = `${leading}${translated}${trailing}`;
    if (node.nodeValue !== nextVal) {
      node.nodeValue = nextVal;
    }
  }
}

function translateSplitHeading(h1, lang) {
  // Orijinal HTML yapısını sakla (kelime bölünmesinden önceki temiz aria-label + gradyan parçası)
  if (!h1.dataset.origHtml) {
    h1.dataset.origHtml = h1.innerHTML;
  }
  if (!h1.dataset.origLabel) {
    h1.dataset.origLabel = h1.getAttribute('aria-label') || h1.textContent.replace(/\s+/g, ' ').trim();
  }

  if (lang === 'tr') {
    h1.innerHTML = h1.dataset.origHtml;
    h1.setAttribute('aria-label', h1.dataset.origLabel);
    return;
  }

  // Orijinal düz metin ve gradyan kısmını ayırıp çevir
  const temp = document.createElement('div');
  temp.innerHTML = h1.dataset.origHtml;

  const plainWords = [];
  const gradWords = [];
  temp.querySelectorAll('.split-word').forEach((sp) => {
    if (sp.classList.contains('text-gradient')) {
      gradWords.push(sp.textContent.trim());
    } else {
      plainWords.push(sp.textContent.trim());
    }
  });

  const fullOrig = h1.dataset.origLabel;
  const plainTr = plainWords.join(' ');
  const gradTr = gradWords.join(' ');

  const plainTrans = plainTr ? translatePhrase(plainTr, lang) : '';
  const gradTrans = gradTr ? translatePhrase(gradTr, lang) : '';

  // Her iki parça da sözlükte tanımlı veya çevrildiyse gradyan vurgusunu koru (özel isimler dahil)
  const dict = dictCache.get(lang) || {};
  const isHandled = (src, out) =>
    !src || out !== src || Object.prototype.hasOwnProperty.call(dict, src) || Boolean(INLINE_FRAGMENTS[lang]?.[src]);
  const useSplit = Boolean((plainTr || gradTr) && isHandled(plainTr, plainTrans) && isHandled(gradTr, gradTrans));
  const fullTrans = translatePhrase(fullOrig, lang);

  if (useSplit) {
    h1.setAttribute('aria-label', `${plainTrans} ${gradTrans}`.trim());
    const pHtml = plainTrans
      ? plainTrans
          .split(/\s+/)
          .map((w, i) => `<span class="split-word-mask" aria-hidden="true"><span class="split-word" style="--word-delay:${i * 45}ms">${w}</span></span>`)
          .join(' ')
      : '';
    const offset = plainTrans ? plainTrans.split(/\s+/).length : 0;
    const gHtml = gradTrans
      ? gradTrans
          .split(/\s+/)
          .map((w, i) => `<span class="split-word-mask" aria-hidden="true"><span class="split-word text-gradient" style="--word-delay:${(offset + i) * 45}ms">${w}</span></span>`)
          .join(' ')
      : '';
    h1.innerHTML = `${pHtml}${pHtml && gHtml ? ' ' : ''}${gHtml}`;
  } else if (fullTrans !== fullOrig) {
    h1.setAttribute('aria-label', fullTrans);
    const words = fullTrans.split(/\s+/);
    const splitAt = Math.max(1, words.length - Math.max(1, gradWords.length));
    h1.innerHTML = words
      .map((w, i) => {
        const isG = gradWords.length > 0 && i >= splitAt;
        return `<span class="split-word-mask" aria-hidden="true"><span class="split-word${isG ? ' text-gradient' : ''}" style="--word-delay:${i * 45}ms">${w}</span></span>`;
      })
      .join(' ');
  }
}

function applyBootstrapDirection(isRtl) {
  const link = document.querySelector('link[href*="bootstrap@5.3.9/dist/css/bootstrap"]');
  if (!link) return;
  const target = isRtl ? BS_RTL_URL : BS_LTR_URL;
  if (link.getAttribute('href') !== target) {
    // RTL swap sırasında integrity özniteliğini temizle (LTR hash'i RTL ile uyuşmaz)
    link.removeAttribute('integrity');
    link.setAttribute('href', target);
  }
}

function ensureArabicFont() {
  if (document.getElementById('tekmerArabicFont')) return;
  const link = document.createElement('link');
  link.id = 'tekmerArabicFont';
  link.rel = 'stylesheet';
  link.href = CAIRO_FONT_URL;
  document.head.appendChild(link);
}

function syncLanguageUI(lang) {
  const meta = LANG_META[lang] || LANG_META.tr;
  document.querySelectorAll('[data-current-lang-code]').forEach((el) => {
    el.textContent = meta.code;
  });

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    const active = btn.dataset.setLang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-current', active ? 'true' : 'false');
    if (btn.hasAttribute('aria-pressed')) {
      btn.setAttribute('aria-pressed', String(active));
    }
  });
}
