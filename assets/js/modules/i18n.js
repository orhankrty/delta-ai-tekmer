import { announceA11y, store } from '../core/utils.js';

const STORAGE_KEY = 'tekmer_lang';
const SUPPORTED = ['tr', 'en', 'de', 'ar'];
const BOOTSTRAP_CSS = {
  ltr: {
    href: 'assets/vendor/bootstrap/bootstrap.min.css',
    integrity: 'sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX'
  },
  rtl: {
    href: 'assets/vendor/bootstrap/bootstrap.rtl.min.css',
    integrity: 'sha384-fFMX5LqaHoT6olm8r/JTe3Dg4+vFEFXrVlhIo8IGs96iA+JhgKLLYwY4y2fHeyMY'
  }
};
const ARABIC_FONT = {
  href: 'assets/vendor/fonts/cairo/cairo.css',
  integrity: 'sha384-8MEbRLuyCkf6qQl0yGhKgGfphUy9tQEptAlG1e5U3r9RhZ8GF8bGAV3k+B2yU+pK'
};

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
let observerConnected = false;
let isApplying = false;

const DYNAMIC_RULES = [
  {
    re: /^(.+?)\s+profili için\s+(.+?)\s+evresinde:\s+(.+)$/,
    en: (m) => `For ${translatePhrase(m[1], 'en')} at the ${translatePhrase(m[2], 'en')} stage: ${translatePhrase(m[3], 'en')}`,
    de: (m) => `Für ${translatePhrase(m[1], 'de')} in der Phase ${translatePhrase(m[2], 'de')}: ${translatePhrase(m[3], 'de')}`,
    ar: (m) => `لفئة ${translatePhrase(m[1], 'ar')} في مرحلة ${translatePhrase(m[2], 'ar')}: ${translatePhrase(m[3], 'ar')}`
  },
  { re: /^Evre (\d+) \/ (\d+)$/, en: (m) => `Stage ${m[1]} / ${m[2]}`, de: (m) => `Phase ${m[1]} / ${m[2]}`, ar: (m) => `المرحلة ${m[1]} / ${m[2]}` },
  { re: /^Aşama (\d+) \/ (\d+)$/, en: (m) => `Step ${m[1]} / ${m[2]}`, de: (m) => `Schritt ${m[1]} / ${m[2]}`, ar: (m) => `الخطوة ${m[1]} / ${m[2]}` },
  { re: /^(\d+)\s+odak alanı gösteriliyor \(toplam (\d+)\)$/, en: (m) => `Showing ${m[1]} focus areas (total ${m[2]})`, de: (m) => `${m[1]} Fokusbereiche angezeigt (gesamt ${m[2]})`, ar: (m) => `عرض ${m[1]} مجال تركيز (الإجمالي ${m[2]})` },
  { re: /^(\d+)\s+(?:hizmet|destek) alanı gösteriliyor \(toplam (\d+)\)$/, en: (m) => `Showing ${m[1]} support areas (total ${m[2]})`, de: (m) => `${m[1]} Förderbereiche angezeigt (gesamt ${m[2]})`, ar: (m) => `عرض ${m[1]} مجال دعم (الإجمالي ${m[2]})` },
  { re: /^(\d+)\s+görsel kart listeleniyor \(toplam (\d+)\)$/, en: (m) => `Showing ${m[1]} visual cards (total ${m[2]})`, de: (m) => `${m[1]} Bildkarten angezeigt (gesamt ${m[2]})`, ar: (m) => `عرض ${m[1]} بطاقة مرئية (الإجمالي ${m[2]})` },
  { re: /^(\d+)\s*\/\s*(\d+)\s+karakter$/, en: (m) => `${m[1]} / ${m[2]} characters`, de: (m) => `${m[1]} / ${m[2]} Zeichen`, ar: (m) => `${m[1]} / ${m[2]} حرف` },
  { re: /^(\d+)\.\s+(.+)$/, en: (m) => `${m[1]}. ${translatePhrase(m[2], 'en')}`, de: (m) => `${m[1]}. ${translatePhrase(m[2], 'de')}`, ar: (m) => `${m[1]}. ${translatePhrase(m[2], 'ar')}` },
  { re: /^360° Tur:\s+(.+)$/, en: (m) => `360° Tour: ${translatePhrase(m[1], 'en')}`, de: (m) => `360°-Tour: ${translatePhrase(m[1], 'de')}`, ar: (m) => `جولة 360°: ${translatePhrase(m[1], 'ar')}` },
  { re: /^Vitrin görseli (\d+) \/ (\d+)$/, en: (m) => `Showcase slide ${m[1]} of ${m[2]}`, de: (m) => `Showcase-Folie ${m[1]} von ${m[2]}`, ar: (m) => `شريحة العرض ${m[1]} من ${m[2]}` },
  { re: /^Formda (\d+) adet düzeltilmesi gereken alan bulunuyor\. Hata özetine odaklanıldı\.$/, en: (m) => `There are ${m[1]} fields that need attention. Focus moved to error summary.`, de: (m) => `${m[1]} Felder müssen überprüft werden. Fokus auf die Fehlerübersicht gesetzt.`, ar: (m) => `يوجد ${m[1]} حقول تحتاج إلى تصحيح. تم نقل التركيز إلى ملخص الأخطاء.` },
  { re: /^Lütfen en az (\d+) karakter açıklama yazın \(şu an (\d+)\)\.$/, en: (m) => `Please write at least ${m[1]} characters (currently ${m[2]}).`, de: (m) => `Bitte geben Sie mindestens ${m[1]} Zeichen ein (aktuell ${m[2]}).`, ar: (m) => `يرجى كتابة ${m[1]} حرفاً على الأقل (حالياً ${m[2]}).` },
  { re: /^©\s*(\d{4})\s*Delta AI TEKMER\. Tüm hakları saklıdır\.$/, en: (m) => `© ${m[1]} Delta AI TEKMER. All rights reserved.`, de: (m) => `© ${m[1]} Delta AI TEKMER. Alle Rechte vorbehalten.`, ar: (m) => `© ${m[1]} دلتا AI تيكمر. جميع الحقوق محفوظة.` },
  { re: /^(\d+)\s*\/\s*(\d+)\s+Keşfedildi$/, en: (m) => `${m[1]} / ${m[2]} Explored`, de: (m) => `${m[1]} / ${m[2]} Erkundet`, ar: (m) => `تم استكشاف ${m[1]} / ${m[2]}` },
  {
    re: /^(K|KD|D|GD|G|GB|B|KB)\s*•\s*(\d+)°$/,
    en: (m) => `${({ K: 'N', KD: 'NE', D: 'E', GD: 'SE', G: 'S', GB: 'SW', B: 'W', KB: 'NW' })[m[1]]} • ${m[2]}°`,
    de: (m) => `${({ K: 'N', KD: 'NO', D: 'O', GD: 'SO', G: 'S', GB: 'SW', B: 'W', KB: 'NW' })[m[1]]} • ${m[2]}°`,
    ar: (m) => `${({ K: 'ش', KD: 'ش.ق', D: 'ق', GD: 'ج.ق', G: 'ج', GB: 'ج.غ', B: 'غ', KB: 'ش.غ' })[m[1]]} • ${m[2]}°`
  },
  { re: /^(.+)\s+resmî duyurusunu yeni sekmede aç$/, en: (m) => `Open official announcement for ${translatePhrase(m[1], 'en')} in a new tab`, de: (m) => `Offizielle Mitteilung zu ${translatePhrase(m[1], 'de')} in neuem Tab öffnen`, ar: (m) => `فتح الإعلان الرسمي لـ ${translatePhrase(m[1], 'ar')} في علامة تبويب جديدة` },
  { re: /^(.+)\s+resmî duyuru bağlantısı \(yeni sekmede açılır\)$/, en: (m) => `${translatePhrase(m[1], 'en')} official announcement link (opens in a new tab)`, de: (m) => `Offizielle Mitteilung zu ${translatePhrase(m[1], 'de')} (öffnet in neuem Tab)`, ar: (m) => `رابط الإعلان الرسمي لـ ${translatePhrase(m[1], 'ar')} (يفتح في علامة تبويب جديدة)` },
  { re: /^(.+)\s+kurumsal profil bağlantısı \(yeni sekmede açılır\)$/, en: (m) => `${translatePhrase(m[1], 'en')} institutional profile link (opens in a new tab)`, de: (m) => `Institutionelles Profil von ${translatePhrase(m[1], 'de')} (öffnet in neuem Tab)`, ar: (m) => `رابط الملف المؤسسي لـ ${translatePhrase(m[1], 'ar')} (يفتح في علامة تبويب جديدة)` },
  { re: /^(.+)\s+detayını göster$/, en: (m) => `Show details for ${translatePhrase(m[1], 'en')}`, de: (m) => `Details zu ${translatePhrase(m[1], 'de')} anzeigen`, ar: (m) => `عرض تفاصيل ${translatePhrase(m[1], 'ar')}` },
  { re: /^(.+)\s+görselini büyüt$/, en: (m) => `Enlarge ${translatePhrase(m[1], 'en')} image`, de: (m) => `Bild für ${translatePhrase(m[1], 'de')} vergrößern`, ar: (m) => `تكبير صورة ${translatePhrase(m[1], 'ar')}` },
  { re: /^(.+)\s+videosunu oynat$/, en: (m) => `Play ${translatePhrase(m[1], 'en')} video`, de: (m) => `Video „${translatePhrase(m[1], 'de')}“ abspielen`, ar: (m) => `تشغيل فيديو ${translatePhrase(m[1], 'ar')}` },
  { re: /^(.+)\s+öne çıkan özellikler$/, en: (m) => `${translatePhrase(m[1], 'en')} key highlights`, de: (m) => `Highlights: ${translatePhrase(m[1], 'de')}`, ar: (m) => `أبرز مزايا ${translatePhrase(m[1], 'ar')}` },
  { re: /^(\d+)\.\s+görsele geç$/, en: (m) => `Go to slide ${m[1]}`, de: (m) => `Zu Folie ${m[1]} wechseln`, ar: (m) => `الانتقال إلى الشريحة ${m[1]}` },
  { re: /^(.+)\s+fotoğrafını büyüt$/, en: (m) => `Enlarge ${translatePhrase(m[1], 'en')} photo`, de: (m) => `Foto „${translatePhrase(m[1], 'de')}“ vergrößern`, ar: (m) => `تكبير صورة ${translatePhrase(m[1], 'ar')}` },
  { re: /^(?:360 derece )?[Ss]anal turda (.+) alanına geçildi\.$/, en: (m) => `Navigated to ${translatePhrase(m[1], 'en')} in the virtual tour.`, de: (m) => `In der virtuellen Tour zu ${translatePhrase(m[1], 'de')} gewechselt.`, ar: (m) => `تم الانتقال إلى ${translatePhrase(m[1], 'ar')} في الجولة الافتراضية.` }
];

const INLINE_FRAGMENTS = {
  en: { ve: 'and', ile: 'with', veya: 'or', 'Öncülüğünde •': 'Led by •', 'Resmî Onaylı •': 'Officially Approved •', 'İş Birliği': 'Cooperation', 'İş Birliği ile': 'In Cooperation With', 'Samsun Üniversitesi': 'Samsun University', 'Dörtlü Sarmal': 'Quadruple Helix', 'Animasyonları Aç': 'Enable Animations', 'Akışı Duraklat': 'Pause Stream', 'Akışı Devam Ettir': 'Resume Stream', 'Detaylı Bilgi': 'Learn More', 'Delta AI TEKMER': 'Delta AI TEKMER', 'DELTA AI TEKMER': 'DELTA AI TEKMER' },
  de: { ve: 'und', ile: 'mit', veya: 'oder', 'Öncülüğünde •': 'Unter Leitung von •', 'Resmî Onaylı •': 'Offiziell genehmigt •', 'İş Birliği': 'Kooperation', 'İş Birliği ile': 'in Zusammenarbeit mit', 'Samsun Üniversitesi': 'Universität Samsun', 'Dörtlü Sarmal': 'Quadruple Helix', 'Animasyonları Aç': 'Animationen aktivieren', 'Akışı Duraklat': 'Laufband pausieren', 'Akışı Devam Ettir': 'Laufband fortsetzen', 'Detaylı Bilgi': 'Mehr erfahren', 'Delta AI TEKMER': 'Delta AI TEKMER', 'DELTA AI TEKMER': 'DELTA AI TEKMER' },
  ar: { ve: 'و', ile: 'مع', veya: 'أو', 'Öncülüğünde •': 'بقيادة •', 'Resmî Onaylı •': 'معتمد رسمياً •', 'İş Birliği': 'تعاون', 'İş Birliği ile': 'بالتعاون مع', 'Samsun Üniversitesi': 'جامعة سامسون', 'Dörtlü Sarmal': 'الحلزون الرباعي', 'Animasyonları Aç': 'تفعيل الحركات', 'Akışı Duraklat': 'إيقاف الشريط مؤقتاً', 'Akışı Devam Ettir': 'استئناف الشريط', 'Detaylı Bilgi': 'مزيد من التفاصيل', 'Delta AI TEKMER': 'دلتا AI تيكمر', 'DELTA AI TEKMER': 'دلتا AI تيكمر', KOSGEB: 'كوسغيب (KOSGEB)' }
};

export function getCurrentLang() {
  return currentLang;
}

export function initI18n() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-set-lang]');
    if (!btn) return;
    e.preventDefault();
    if (SUPPORTED.includes(btn.dataset.setLang)) setLanguage(btn.dataset.setLang);
  });

  observer = new MutationObserver((mutations) => {
    if (isApplying || currentLang === 'tr' || !dictCache.has(currentLang)) return;
    isApplying = true;
    try {
      mutations.forEach((m) => {
        if (m.type === 'characterData' && m.target) translateTextNode(m.target, currentLang);
        else if (m.type === 'childList') {
          m.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) translateSubtree(node, currentLang);
            else if (node.nodeType === Node.TEXT_NODE) translateTextNode(node, currentLang);
          });
        }
      });
    } finally {
      observer?.takeRecords();
      isApplying = false;
    }
  });

  const saved = store.get(STORAGE_KEY);
  const initial = SUPPORTED.includes(saved) ? saved : 'tr';
  syncLanguageUI(initial);
  if (initial !== 'tr') setLanguage(initial);
}

function syncObserverState(lang) {
  if (!observer) return;
  if (lang === 'tr') {
    if (observerConnected) {
      observer.disconnect();
      observerConnected = false;
    }
  } else if (!observerConnected) {
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    observerConnected = true;
  }
}

async function setLanguage(lang) {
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
  store.set(STORAGE_KEY, lang);

  const meta = LANG_META[lang];
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', meta.dir);
  applyBootstrapDirection(meta.dir === 'rtl');
  if (lang === 'ar') ensureArabicFont();

  isApplying = true;
  try {
    document.title = lang === 'tr' ? originalTitle : translatePhrase(originalTitle, lang);
    if (metaDescEl && originalMetaDesc) {
      metaDescEl.setAttribute('content', lang === 'tr' ? originalMetaDesc : translatePhrase(originalMetaDesc, lang));
    }
    translateSubtree(document.body, lang);
    document.documentElement.dataset.i18nApplied = lang;
  } finally {
    observer?.takeRecords();
    isApplying = false;
    syncObserverState(lang);
  }

  syncLanguageUI(lang);
  window.dispatchEvent(new CustomEvent('tekmer:langchange', { detail: { lang, dir: meta.dir } }));
  announceA11y(`Dil / Language: ${meta.label}`);
}

export function translateText(text, lang = currentLang) {
  return !text || lang === 'tr' ? text : translatePhrase(text, lang);
}

function translatePhrase(raw, lang) {
  const dict = dictCache.get(lang);
  if (!dict || !raw) return raw;
  const trimmed = raw.replace(/\s+/g, ' ').trim();
  if (!trimmed) return raw;

  if (dict[trimmed]) return dict[trimmed];
  if (INLINE_FRAGMENTS[lang]?.[trimmed]) return INLINE_FRAGMENTS[lang][trimmed];

  const curly = trimmed.replace(/'/g, '’');
  if (dict[curly]) return dict[curly];
  const straight = trimmed.replace(/’/g, "'");
  if (dict[straight]) return dict[straight];

  for (const rule of DYNAMIC_RULES) {
    const match = trimmed.match(rule.re);
    if (match && rule[lang]) return rule[lang](match);
  }

  for (const sep of [' | ', ' — ', ' • ']) {
    if (trimmed.includes(sep)) {
      const parts = trimmed.split(sep);
      const mapped = parts.map((p) => (p === 'Delta AI TEKMER' ? (lang === 'ar' ? 'دلتا AI تيكمر' : p) : translatePhrase(p, lang)));
      if (mapped.some((v, i) => v !== parts[i])) return mapped.join(sep);
    }
  }

  if (trimmed.endsWith(':') && dict[trimmed.slice(0, -1)]) return `${dict[trimmed.slice(0, -1)]}:`;
  return raw;
}

function translateSubtree(root, lang) {
  if (!root || root.nodeType !== Node.ELEMENT_NODE || root.hasAttribute('data-no-i18n')) return;

  const splits = root.matches?.('[data-split-bound]') ? [root] : Array.from(root.querySelectorAll?.('[data-split-bound]') || []);
  splits.forEach((h1) => translateSplitHeading(h1, lang));

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    translateTextNode(node, lang);
    node = walker.nextNode();
  }

  const attrs = ['placeholder', 'title', 'aria-label'];
  const sel = '[placeholder], [title], [aria-label]';
  const targets = root.matches?.(sel) ? [root, ...root.querySelectorAll(sel)] : Array.from(root.querySelectorAll?.(sel) || []);
  targets.forEach((el) => {
    if (el.closest('[data-no-i18n]')) return;
    let saved = originalAttrMap.get(el);
    if (!saved) {
      saved = {};
      attrs.forEach((a) => {
        if (el.hasAttribute(a)) saved[a] = el.getAttribute(a);
      });
      originalAttrMap.set(el, saved);
    }
    Object.entries(saved).forEach(([a, orig]) => {
      if (!orig) return;
      const next = lang === 'tr' ? orig : translatePhrase(orig, lang);
      if (el.getAttribute(a) !== next) el.setAttribute(a, next);
    });
  });
}

function translateTextNode(node, lang) {
  const parent = node.parentElement;
  if (!parent) return;
  if (['SCRIPT', 'STYLE', 'CODE', 'NOSCRIPT'].includes(parent.tagName)) return;
  if (parent.closest('[data-no-i18n], [data-split-bound], #siteSearchDialog')) return;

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
    if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
  }
}

function wrapSplitWords(text, isGradient) {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => `<span class="split-word-mask" aria-hidden="true"><span class="split-word${isGradient ? ' text-gradient' : ''}">${w}</span></span>`)
    .join(' ');
}

function translateSplitHeading(h1, lang) {
  if (!h1.dataset.origHtml) h1.dataset.origHtml = h1.innerHTML;
  if (!h1.dataset.origLabel) h1.dataset.origLabel = h1.getAttribute('aria-label') || h1.textContent.replace(/\s+/g, ' ').trim();

  if (lang === 'tr') {
    h1.innerHTML = h1.dataset.origHtml;
    h1.setAttribute('aria-label', h1.dataset.origLabel);
    return;
  }

  const temp = document.createElement('div');
  temp.innerHTML = h1.dataset.origHtml;
  const plainWords = [];
  const gradWords = [];
  temp.querySelectorAll('.split-word').forEach((sp) => {
    (sp.classList.contains('text-gradient') ? gradWords : plainWords).push(sp.textContent.trim());
  });

  const plainTr = plainWords.join(' ');
  const gradTr = gradWords.join(' ');
  const plainTrans = plainTr ? translatePhrase(plainTr, lang) : '';
  const gradTrans = gradTr ? translatePhrase(gradTr, lang) : '';
  const dict = dictCache.get(lang) || {};
  const isHandled = (src, out) => !src || out !== src || Object.prototype.hasOwnProperty.call(dict, src) || Boolean(INLINE_FRAGMENTS[lang]?.[src]);

  if ((plainTr || gradTr) && isHandled(plainTr, plainTrans) && isHandled(gradTr, gradTrans)) {
    h1.setAttribute('aria-label', `${plainTrans} ${gradTrans}`.trim());
    const pHtml = plainTrans ? wrapSplitWords(plainTrans, false) : '';
    const gHtml = gradTrans ? wrapSplitWords(gradTrans, true) : '';
    h1.innerHTML = `${pHtml}${pHtml && gHtml ? ' ' : ''}${gHtml}`;
  } else {
    const fullTrans = translatePhrase(h1.dataset.origLabel, lang);
    if (fullTrans !== h1.dataset.origLabel) {
      h1.setAttribute('aria-label', fullTrans);
      const words = fullTrans.split(/\s+/);
      const splitAt = Math.max(1, words.length - Math.max(1, gradWords.length));
      h1.innerHTML = words
        .map((w, i) => `<span class="split-word-mask" aria-hidden="true"><span class="split-word${gradWords.length > 0 && i >= splitAt ? ' text-gradient' : ''}">${w}</span></span>`)
        .join(' ');
    }
  }
}

function applyBootstrapDirection(isRtl) {
  const link = document.getElementById('tekmerBootstrapCss') || document.querySelector('link[href*="bootstrap"]');
  if (!link) return;
  const target = isRtl ? BOOTSTRAP_CSS.rtl : BOOTSTRAP_CSS.ltr;
  if (link.getAttribute('href') !== target.href) {
    link.setAttribute('integrity', target.integrity);
    link.setAttribute('href', target.href);
  }
}

function ensureArabicFont() {
  if (document.getElementById('tekmerArabicFont')) return;
  const link = document.createElement('link');
  link.id = 'tekmerArabicFont';
  link.rel = 'stylesheet';
  link.integrity = ARABIC_FONT.integrity;
  link.href = ARABIC_FONT.href;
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
    if (btn.hasAttribute('aria-pressed')) btn.setAttribute('aria-pressed', String(active));
  });
}
