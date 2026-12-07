import { buildSearchIndex, QUICK_ACTIONS } from '../data/search-index.js';
import { escapeHtml, normalizeText } from '../core/utils.js';
import { translateText, getCurrentLang } from './i18n.js';

const RECENT_KEY = 'tekmer_recent_searches';
const MAX_RECENTS = 4;
const CAT_ORDER = ['all', 'pages', 'services', 'companies', 'programs', 'media'];

const UI_STRINGS = {
  tr: {
    heading: 'DELTA AI TEKMER Komut Merkezi',
    placeholder: 'Sayfa, destek, sektör, KOSGEB 19,5M veya 360° istasyon ara...',
    close: 'Aramayı kapat',
    clear: 'Aramayı temizle',
    all: 'Tümü',
    pages: 'Sayfalar',
    services: 'Destekler',
    companies: 'Sektörler',
    media: '360° & Medya',
    programs: 'Programlar',
    quickActionsLabel: 'Hızlı Kısayollar',
    popularLabel: 'Popüler Aramalar',
    recentLabel: 'Son Aramalar',
    clearRecent: 'Temizle',
    popular: ['KOSGEB 19,5M', 'Dörtlü Sarmal', 'Yapay Zekâ', 'Millî Teknoloji', 'Ballıca Kampüsü', '360° Tur'],
    empty: 'Aramanızla eşleşen içerik bulunamadı. Farklı bir anahtar kelime deneyin.',
    previewOpen: 'İçeriğe Git',
    previewLabel: 'Canlı Önizleme',
    previewHint: 'Enter ile hemen aç',
    suggestedLabel: 'Önerilen İçerikler',
    hintTab: 'Kategori',
    hintNav: 'Gezin',
    hintOpen: 'Aç',
    hintEsc: 'Kapat',
    routeMap: {
      'index.html': 'Ana Sayfa',
      'biz-kimiz.html': 'Kurumsal › Biz Kimiz',
      'yonetim-kurulu.html': 'Kurumsal › Yönetişim Yapısı',
      'degerlendirme-kurulu.html': 'Kurumsal › Kabul Kapsamı',
      'programlarimiz.html': 'Ekosistem › Program & Süreçler',
      'hizmetlerimiz.html': 'Destekler › 9 Destek Alanı',
      'firmalar.html': 'Ekosistem › İhtisas & Sektörler',
      'is-birligi-agi.html': 'Ekosistem › Dörtlü Sarmal Ağı',
      'sanal-tur.html': 'Destekler › 360° Kokpit',
      'basvuru.html': 'Başvuru › Ön Bilgi Formu',
      'iletisim.html': 'İletişim › Ballıca Kampüsü',
      'kvkk.html': 'Kurumsal › KVKK'
    },
    resultsCount: (n) => `${n} sonuç listeleniyor`
  },
  en: {
    heading: 'DELTA AI TEKMER Command Center',
    placeholder: 'Search pages, support pillars, sectors, KOSGEB 19.5M or 360° stations...',
    close: 'Close search',
    clear: 'Clear search',
    all: 'All',
    pages: 'Pages',
    services: 'Support',
    companies: 'Sectors',
    media: '360° & Media',
    programs: 'Programs',
    quickActionsLabel: 'Quick Actions',
    popularLabel: 'Popular Searches',
    recentLabel: 'Recent Searches',
    clearRecent: 'Clear',
    popular: ['KOSGEB 19.5M', 'Quadruple Helix', 'AI & Big Data', 'TEKNOFEST', 'Ballıca Campus', '360° Tour'],
    empty: 'No matching content found. Try a different keyword.',
    previewOpen: 'Open Page',
    previewLabel: 'Live Preview',
    previewHint: 'Press Enter to open',
    suggestedLabel: 'Recommended',
    hintTab: 'Category',
    hintNav: 'Navigate',
    hintOpen: 'Open',
    hintEsc: 'Close',
    routeMap: {
      'index.html': 'Home',
      'biz-kimiz.html': 'Corporate › About & Rector',
      'yonetim-kurulu.html': 'Corporate › Governance Structure',
      'degerlendirme-kurulu.html': 'Corporate › Scope & Target Groups',
      'programlarimiz.html': 'Ecosystem › Programs & Processes',
      'hizmetlerimiz.html': 'Support › 9 Support Pillars',
      'firmalar.html': 'Ecosystem › Focus & 8 Sectors',
      'is-birligi-agi.html': 'Ecosystem › Quadruple Helix Network',
      'sanal-tur.html': 'Support › 360° Cockpit',
      'basvuru.html': 'Apply › Pre-Information Form',
      'iletisim.html': 'Contact › Ballıca Campus',
      'kvkk.html': 'Corporate › Privacy & KVKK'
    },
    resultsCount: (n) => `${n} results shown`
  },
  de: {
    heading: 'DELTA AI TEKMER Schnellsuche',
    placeholder: 'Seiten, Förderung, Sektoren, KOSGEB 19,5M oder 360°-Stationen suchen...',
    close: 'Suche schließen',
    clear: 'Suche leeren',
    all: 'Alle',
    pages: 'Seiten',
    services: 'Förderung',
    companies: 'Sektoren',
    media: '360° & Medien',
    programs: 'Programme',
    quickActionsLabel: 'Direktzugriff',
    popularLabel: 'Beliebte Suchen',
    recentLabel: 'Letzte Suchen',
    clearRecent: 'Leeren',
    popular: ['KOSGEB 19,5M', 'Quadruple Helix', 'KI & Big Data', 'TEKNOFEST', 'Ballıca-Campus', '360°-Tour'],
    empty: 'Keine passenden Inhalte gefunden. Versuchen Sie ein anderes Stichwort.',
    previewOpen: 'Öffnen',
    previewLabel: 'Live-Vorschau',
    previewHint: 'Mit Enter öffnen',
    suggestedLabel: 'Empfohlen',
    hintTab: 'Kategorie',
    hintNav: 'Navigieren',
    hintOpen: 'Öffnen',
    hintEsc: 'Schließen',
    routeMap: {
      'index.html': 'Startseite',
      'biz-kimiz.html': 'Unternehmen › Über uns',
      'yonetim-kurulu.html': 'Unternehmen › Governance-Struktur',
      'degerlendirme-kurulu.html': 'Unternehmen › Zielgruppen & Fokus',
      'programlarimiz.html': 'Ökosystem › Programme & Prozesse',
      'hizmetlerimiz.html': 'Förderung › 9 Förderbereiche',
      'firmalar.html': 'Ökosystem › Fokus & 8 Sektoren',
      'is-birligi-agi.html': 'Ökosystem › Quadruple-Helix-Netzwerk',
      'sanal-tur.html': 'Förderung › 360°-Cockpit',
      'basvuru.html': 'Bewerbung › Voranfrage-Formular',
      'iletisim.html': 'Kontakt › Ballıca-Campus',
      'kvkk.html': 'Unternehmen › Datenschutz'
    },
    resultsCount: (n) => `${n} Ergebnisse angezeigt`
  },
  ar: {
    heading: 'مركز البحث السريع — DELTA AI TEKMER',
    placeholder: 'ابحث عن الصفحات، مجالات الدعم، القطاعات، KOSGEB أو محطات 360°...',
    close: 'إغلاق البحث',
    clear: 'مسح البحث',
    all: 'الكل',
    pages: 'الصفحات',
    services: 'الدعم',
    companies: 'القطاعات',
    media: 'جولة 360° والوسائط',
    programs: 'البرامج',
    quickActionsLabel: 'اختصارات سريعة',
    popularLabel: 'عمليات البحث الشائعة',
    recentLabel: 'عمليات البحث الأخيرة',
    clearRecent: 'مسح',
    popular: ['KOSGEB 19,5M', 'الحلزون الرباعي', 'الذكاء الاصطناعي', 'TEKNOFEST', 'حرم باليجا', '360°'],
    empty: 'لم يتم العثور على نتائج مطابقة. جرّب كلمة مفتاحية أخرى.',
    previewOpen: 'الانتقال للصفحة',
    previewLabel: 'معاينة فورية',
    previewHint: 'اضغط Enter للفتح',
    suggestedLabel: 'مقترحات سريعة',
    hintTab: 'التصنيف',
    hintNav: 'تنقّل',
    hintOpen: 'فتح',
    hintEsc: 'إغلاق',
    routeMap: {
      'index.html': 'الرئيسية',
      'biz-kimiz.html': 'المؤسسة › من نحن',
      'yonetim-kurulu.html': 'المؤسسة › هيكل الحوكمة',
      'degerlendirme-kurulu.html': 'المؤسسة › الفئات المستهدفة',
      'programlarimiz.html': 'المنظومة › البرامج والمسارات',
      'hizmetlerimiz.html': 'الدعم › 9 مجالات دعم',
      'firmalar.html': 'المنظومة › التخصص والقطاعات الثمانية',
      'is-birligi-agi.html': 'المنظومة › شبكة الحلزون الرباعي',
      'sanal-tur.html': 'الدعم › قمرة 360°',
      'basvuru.html': 'التقديم › نموذج المعلومات الأولية',
      'iletisim.html': 'التواصل › حرم باليجا',
      'kvkk.html': 'المؤسسة › الخصوصية'
    },
    resultsCount: (n) => `عرض ${n} نتيجة`
  }
};

let rawIndex = null;
const cachedIndexByLang = new Map();
let dialogEl = null;
let activeCategory = 'all';
let activeIdx = 0;
let currentVisibleItems = [];
let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

const supportsTopLayerExit = () => Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());

async function closeTopLayer(dlg) {
  if (!dlg?.open) return;
  if (!supportsTopLayerExit()) {
    dlg.setAttribute('data-closing', '');
    const anims = dlg.getAnimations({ subtree: true });
    if (anims.length) {
      await Promise.race([Promise.allSettled(anims.map((a) => a.finished)), new Promise((r) => setTimeout(r, 320))]);
    }
    if (!dlg.hasAttribute('data-closing')) return;
    dlg.removeAttribute('data-closing');
  }
  dlg.close();
}

export function initSiteSearch() {
  if (document.getElementById('siteSearchDialog')) return;
  rawIndex = buildSearchIndex();
  dialogEl = createSearchDialog();
  document.body.appendChild(dialogEl);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-open-search]')) return;
    e.preventDefault();
    const drawer = document.getElementById('mobileNavDrawer');
    if (drawer?.classList.contains('show')) window.bootstrap?.Offcanvas?.getInstance(drawer)?.hide();
    openSearchDialog();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialogEl.open) closeTopLayer(dialogEl);
      else openSearchDialog();
      return;
    }
    const ae = document.activeElement;
    const editable = ae && (['INPUT', 'TEXTAREA', 'SELECT'].includes(ae.tagName) || ae.isContentEditable);
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !dialogEl.open && !editable) {
      const inlineFocusTarget = document.querySelector('[data-slash-focus]');
      if (inlineFocusTarget) {
        e.preventDefault();
        inlineFocusTarget.focus();
        inlineFocusTarget.select?.();
        return;
      }
      e.preventDefault();
      openSearchDialog();
    }
  });

  dialogEl.addEventListener('cancel', (e) => {
    if (!supportsTopLayerExit()) {
      e.preventDefault();
      closeTopLayer(dialogEl);
    }
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialogEl.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialogEl.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialogEl.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) closeTopLayer(dialogEl);
    });
  }

  window.addEventListener('tekmer:langchange', () => {
    cachedIndexByLang.delete(getCurrentLang());
    refreshDialogChrome();
    if (dialogEl.open) renderResults();
  });

  initInlineSmartSearches();
}

function getIndexedItems(lang) {
  if (cachedIndexByLang.has(lang)) return cachedIndexByLang.get(lang);
  const built = (rawIndex || []).map((item) => {
    const localTitle = lang === 'tr' ? item.title : translateText(item.title, lang);
    const localDesc = lang === 'tr' ? item.desc : translateText(item.desc, lang);
    return {
      ...item,
      localTitle,
      localDesc,
      normTitle: normalizeText(`${localTitle} ${item.title}`),
      normDesc: normalizeText(`${localDesc} ${item.desc}`),
      normKeys: normalizeText(item.keywords)
    };
  });
  cachedIndexByLang.set(lang, built);
  return built;
}

function createSearchDialog() {
  const dlg = document.createElement('dialog');
  dlg.id = 'siteSearchDialog';
  dlg.className = 'tekmer-search-dialog';
  dlg.setAttribute('closedby', 'any');
  dlg.setAttribute('aria-labelledby', 'siteSearchTitle');
  dlg.innerHTML = `
    <div class="tekmer-search__head">
      <div class="tekmer-search__input-wrap">
        <i class="bi bi-search tekmer-search__icon" aria-hidden="true"></i>
        <h1 id="siteSearchTitle" class="visually-hidden">Delta AI TEKMER Komut Merkezi</h1>
        <input type="search" id="siteSearchInput" class="tekmer-search__input" autocomplete="off" spellcheck="false" autofocus aria-label="Site içi arama">
        <button type="button" class="tekmer-search__clear" id="siteSearchClear" aria-label="Aramayı temizle" hidden><i class="bi bi-x-circle-fill" aria-hidden="true"></i></button>
        <button type="button" class="tekmer-search__close" id="siteSearchClose" aria-label="Aramayı kapat"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
      </div>
      <div class="tekmer-search__cats" id="siteSearchCats" role="group" aria-label="Arama kategorileri"></div>
    </div>
    <div class="tekmer-search__split">
      <div class="tekmer-search__body">
        <div id="siteSearchQuick" class="tekmer-search__quick"></div>
        <div id="siteSearchMeta" class="tekmer-search__meta" aria-live="polite"></div>
        <ul id="siteSearchList" class="tekmer-search__list" role="listbox" aria-label="Arama sonuçları"></ul>
      </div>
      <aside id="siteSearchPreview" class="tekmer-search__preview" aria-label="Seçili sonuç önizlemesi"></aside>
    </div>
    <div class="tekmer-search__foot">
      <span class="tekmer-search__brand" data-no-i18n>
        <img src="assets/images/brand/delta-ai-tekmer-mark.svg" alt="" width="16" height="15" aria-hidden="true">
        <span>DELTA AI TEKMER</span>
      </span>
      <span><kbd>Tab</kbd> <em data-sh="hintTab">Kategori</em></span>
      <span class="ms-auto"><kbd>↑</kbd> <kbd>↓</kbd> <em data-sh="hintNav">Gezin</em></span>
      <span><kbd>Enter</kbd> <em data-sh="hintOpen">Aç</em></span>
      <span><kbd>Esc</kbd> <em data-sh="hintEsc">Kapat</em></span>
    </div>`;

  const input = dlg.querySelector('#siteSearchInput');
  const clearBtn = dlg.querySelector('#siteSearchClear');

  dlg.querySelector('#siteSearchClose').addEventListener('click', () => closeTopLayer(dlg));
  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.hidden = true;
    activeIdx = 0;
    renderResults();
    input.focus();
  });

  input.addEventListener('input', () => {
    clearBtn.hidden = !input.value.length;
    activeIdx = 0;
    renderResults();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const idx = CAT_ORDER.indexOf(activeCategory);
      const step = e.shiftKey ? -1 : 1;
      activeCategory = CAT_ORDER[(idx + step + CAT_ORDER.length) % CAT_ORDER.length];
      activeIdx = 0;
      renderResults();
      return;
    }
    const links = Array.from(dlg.querySelectorAll('.tekmer-search__item a'));
    if (!links.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = (activeIdx + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      syncActiveRow(dlg);
      links[activeIdx]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && links[activeIdx]) {
      e.preventDefault();
      links[activeIdx].click();
    }
  });

  dlg.querySelector('#siteSearchCats').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-search-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.searchCat;
    activeIdx = 0;
    renderResults();
    input.focus();
  });

  dlg.querySelector('#siteSearchQuick').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-quick-query]');
    if (chip) {
      input.value = chip.dataset.quickQuery;
      clearBtn.hidden = false;
      activeIdx = 0;
      renderResults();
      input.focus();
    } else if (e.target.closest('[data-clear-recents]')) {
      localStorage.removeItem(RECENT_KEY);
      renderQuickPanel();
    }
  });

  dlg.querySelector('#siteSearchList').addEventListener('pointerover', (e) => {
    const li = e.target.closest('.tekmer-search__item');
    if (!li) return;
    const idx = Number(li.dataset.resultIdx);
    if (!Number.isNaN(idx) && idx !== activeIdx) {
      activeIdx = idx;
      syncActiveRow(dlg);
    }
  });

  dlg.addEventListener('close', () => {
    dlg.removeAttribute('data-closing');
    dlg.returnValue = '';
  });
  return dlg;
}

function syncActiveRow(dlg) {
  dlg.querySelectorAll('.tekmer-search__item').forEach((li, i) => {
    li.classList.toggle('is-active', i === activeIdx);
    li.setAttribute('aria-selected', String(i === activeIdx));
  });
  renderPreviewPane(currentVisibleItems[activeIdx] || null);
}

function openSearchDialog() {
  if (!dialogEl) return;
  dialogEl.removeAttribute('data-closing');
  refreshDialogChrome();
  renderResults();
  dialogEl.showModal();
  const input = dialogEl.querySelector('#siteSearchInput');
  const clearBtn = dialogEl.querySelector('#siteSearchClear');
  if (input) {
    if (clearBtn) clearBtn.hidden = !input.value.length;
    input.focus();
    input.select();
  }
}

const getUi = () => UI_STRINGS[getCurrentLang()] || UI_STRINGS.tr;

function getRecents() {
  try {
    const p = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(p) ? p.slice(0, MAX_RECENTS) : [];
  } catch {
    return [];
  }
}

function saveRecent(term) {
  const clean = term.trim();
  if (clean.length < 2) return;
  const next = [clean, ...getRecents().filter((r) => r.toLowerCase() !== clean.toLowerCase())].slice(0, MAX_RECENTS);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    return;
  }
}

function refreshDialogChrome() {
  if (!dialogEl) return;
  const ui = getUi();
  const input = dialogEl.querySelector('#siteSearchInput');
  dialogEl.querySelector('#siteSearchTitle').textContent = ui.heading;
  input.placeholder = ui.placeholder;
  input.setAttribute('aria-label', ui.heading);
  dialogEl.querySelector('#siteSearchClear').setAttribute('aria-label', ui.clear);
  dialogEl.querySelector('#siteSearchClose').setAttribute('aria-label', ui.close);
  ['hintTab', 'hintNav', 'hintOpen', 'hintEsc'].forEach((k) => {
    const el = dialogEl.querySelector(`[data-sh="${k}"]`);
    if (el) el.textContent = ui[k];
  });
}

function renderQuickPanel() {
  const quickEl = dialogEl?.querySelector('#siteSearchQuick');
  if (!quickEl) return;
  if ((dialogEl.querySelector('#siteSearchInput')?.value || '').trim()) {
    quickEl.hidden = true;
    quickEl.innerHTML = '';
    return;
  }
  const ui = getUi();
  const lang = getCurrentLang();
  const recents = getRecents();

  const actionsHtml = `<div class="tekmer-search__quick-group"><div class="tekmer-search__quick-head"><span><i class="bi bi-lightning-charge-fill me-1 text-info" aria-hidden="true"></i>${ui.quickActionsLabel}</span></div><div class="tekmer-search__actions-grid">${QUICK_ACTIONS.map((a) => {
    const t = lang === 'tr' ? a.title : translateText(a.title, lang);
    const d = lang === 'tr' ? a.desc : translateText(a.desc, lang);
    return `<a href="${a.url}" class="tekmer-search__action-card"><span class="tekmer-search__action-icon" aria-hidden="true"><i class="bi ${a.icon}"></i></span><span class="tekmer-search__action-body"><span class="tekmer-search__action-title">${escapeHtml(t)}</span><span class="tekmer-search__action-desc">${escapeHtml(d)}</span></span></a>`;
  }).join('')}</div></div>`;

  const recentHtml = recents.length
    ? `<div class="tekmer-search__quick-group"><div class="tekmer-search__quick-head"><span><i class="bi bi-clock-history me-1" aria-hidden="true"></i>${ui.recentLabel}</span><button type="button" class="tekmer-search__quick-clear" data-clear-recents>${ui.clearRecent}</button></div><div class="tekmer-search__quick-chips">${recents.map((t) => `<button type="button" class="tekmer-search__quick-chip tekmer-search__quick-chip--recent" data-quick-query="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('')}</div></div>`
    : '';

  const popularHtml = `<div class="tekmer-search__quick-group"><div class="tekmer-search__quick-head"><span><i class="bi bi-stars me-1 text-info" aria-hidden="true"></i>${ui.popularLabel}</span></div><div class="tekmer-search__quick-chips">${ui.popular.map((t) => `<button type="button" class="tekmer-search__quick-chip" data-quick-query="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('')}</div></div>`;

  quickEl.hidden = false;
  quickEl.innerHTML = actionsHtml + recentHtml + popularHtml;
}

function scoreItem(item, tokens) {
  if (!tokens.length) return 1;
  let total = 0;
  for (const tok of tokens) {
    let s = 0;
    if (item.normTitle.startsWith(tok)) s += 100;
    else if (item.normTitle.includes(tok)) s += 60;
    if (item.normKeys.includes(tok)) s += 35;
    if (item.normDesc.includes(tok)) s += 20;
    if (!s) return 0;
    total += s;
  }
  return total;
}

function highlightMatches(text, rawQuery) {
  const safe = escapeHtml(text);
  const terms = rawQuery.trim().split(/\s+/).filter((t) => t.length >= 2).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!terms.length) return safe;
  try {
    return safe.replace(new RegExp(`(${terms.join('|')})`, 'gi'), '<mark class="tekmer-search__mark">$1</mark>');
  } catch {
    return safe;
  }
}

function formatHumanRoute(url, ui, catLabel) {
  const base = (url || '').split('?')[0].split('#')[0];
  const mapped = ui.routeMap?.[base];
  if (mapped) return mapped;
  return catLabel || ui.pages;
}

function renderPreviewPane(item) {
  const pane = dialogEl?.querySelector('#siteSearchPreview');
  if (!pane) return;
  const ui = getUi();
  if (!item) {
    pane.innerHTML = `<div class="tekmer-search__preview-empty"><i class="bi bi-compass fs-2 text-info opacity-50 mb-2" aria-hidden="true"></i><div class="small text-secondary">${ui.empty}</div></div>`;
    return;
  }
  const catLabels = { pages: ui.pages, services: ui.services, companies: ui.companies, programs: ui.programs, media: ui.media };
  const catLabel = catLabels[item.category] || '';
  const humanRoute = formatHumanRoute(item.url, ui, catLabel);
  pane.innerHTML = `
    <div class="tekmer-search__preview-flow">
      <div class="tekmer-search__preview-top">
        <span class="tekmer-search__preview-kicker">${ui.previewLabel}</span>
        <span class="tekmer-search__preview-cat">${catLabel}</span>
      </div>
      <div class="tekmer-search__preview-icon" aria-hidden="true"><i class="bi ${item.icon}"></i></div>
      <h2 class="tekmer-search__preview-title">${escapeHtml(item.localTitle)}</h2>
      <p class="tekmer-search__preview-desc">${escapeHtml(item.localDesc)}</p>
      <div class="tekmer-search__preview-route"><i class="bi bi-signpost-2" aria-hidden="true"></i><span>${escapeHtml(humanRoute)}</span></div>
      <div class="tekmer-search__preview-actions">
        <a href="${item.url}" class="tekmer-search__preview-cta">
          <span>${ui.previewOpen}</span>
          <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </a>
        <span class="tekmer-search__preview-hint">${ui.previewHint}</span>
      </div>
    </div>`;

  pane.querySelector('.tekmer-search__preview-cta')?.addEventListener('click', () => {
    const rawQ = (dialogEl.querySelector('#siteSearchInput')?.value || '').trim();
    if (rawQ) saveRecent(rawQ);
    closeTopLayer(dialogEl);
  });
}

function renderResults() {
  if (!dialogEl || !rawIndex) return;
  const ui = getUi();
  const rawQ = (dialogEl.querySelector('#siteSearchInput')?.value || '').trim();
  const tokens = rawQ ? normalizeText(rawQ).split(/\s+/).filter(Boolean) : [];
  renderQuickPanel();

  const counts = { all: 0, pages: 0, services: 0, companies: 0, programs: 0, media: 0 };
  const matched = [];
  for (const item of getIndexedItems(getCurrentLang())) {
    const score = scoreItem(item, tokens);
    if (score > 0) {
      counts.all += 1;
      if (counts[item.category] !== undefined) counts[item.category] += 1;
      matched.push({ item, score });
    }
  }

  const cats = [
    ['all', ui.all],
    ['pages', ui.pages],
    ['services', ui.services],
    ['companies', ui.companies],
    ['programs', ui.programs],
    ['media', ui.media]
  ];
  dialogEl.querySelector('#siteSearchCats').innerHTML = cats
    .map(([id, label]) => `<button type="button" class="tekmer-search__cat-btn" data-search-cat="${id}" aria-pressed="${id === activeCategory}"><span>${label}</span><span class="tekmer-search__cat-count" data-no-i18n>${counts[id]}</span></button>`)
    .join('');

  const visible = matched
    .filter(({ item }) => activeCategory === 'all' || item.category === activeCategory)
    .sort((a, b) => b.score - a.score)
    .slice(0, rawQ ? 18 : 5)
    .map(({ item }) => item);

  currentVisibleItems = visible;
  if (activeIdx >= visible.length) activeIdx = 0;
  dialogEl.querySelector('#siteSearchMeta').textContent = rawQ ? ui.resultsCount(visible.length) : ui.suggestedLabel;

  const listEl = dialogEl.querySelector('#siteSearchList');
  if (!visible.length) {
    listEl.innerHTML = `<li class="tekmer-search__empty"><i class="bi bi-search mb-2 d-block fs-4 opacity-50" aria-hidden="true"></i>${ui.empty}</li>`;
    renderPreviewPane(null);
    return;
  }

  const catLabels = { pages: ui.pages, services: ui.services, companies: ui.companies, programs: ui.programs, media: ui.media };
  listEl.innerHTML = visible
    .map(
      (item, idx) =>
        `<li class="tekmer-search__item ${idx === activeIdx ? 'is-active' : ''}" data-result-idx="${idx}" role="option" aria-selected="${idx === activeIdx}"><a href="${item.url}"><span class="tekmer-search__item-icon" aria-hidden="true"><i class="bi ${item.icon}"></i></span><span class="tekmer-search__item-text"><span class="tekmer-search__item-title">${highlightMatches(item.localTitle, rawQ)}</span><span class="tekmer-search__item-desc">${highlightMatches(item.localDesc, rawQ)}</span></span><span class="tekmer-search__item-cat">${catLabels[item.category] || ''}</span></a></li>`
    )
    .join('');

  listEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (rawQ) saveRecent(rawQ);
      closeTopLayer(dialogEl);
    });
  });

  renderPreviewPane(visible[activeIdx] || null);
}

function initInlineSmartSearches() {
  document.querySelectorAll('[data-inline-smart-search]').forEach((root) => {
    if (root.dataset.inlineBound) return;
    root.dataset.inlineBound = '1';
    const input = root.querySelector('input[type="search"]');
    const clearBtn = root.querySelector('[data-inline-clear]');
    const dropdown = root.querySelector('[data-inline-results]');
    if (!input || !dropdown) return;

    let idx = 0;
    const render = () => {
      const q = input.value.trim();
      if (clearBtn) clearBtn.hidden = !q.length;
      if (!q) {
        dropdown.hidden = true;
        dropdown.innerHTML = '';
        return;
      }
      const tokens = normalizeText(q).split(/\s+/).filter(Boolean);
      const hits = getIndexedItems(getCurrentLang())
        .map((item) => ({ item, score: scoreItem(item, tokens) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 6)
        .map((x) => x.item);

      if (!hits.length) {
        dropdown.innerHTML = `<div class="tekmer-inline-search__empty">${getUi().empty}</div>`;
        dropdown.hidden = false;
        return;
      }
      idx = 0;
      dropdown.innerHTML = hits
        .map(
          (it, i) =>
            `<a href="${it.url}" class="tekmer-inline-search__item ${i === 0 ? 'is-active' : ''}"><span class="tekmer-inline-search__icon" aria-hidden="true"><i class="bi ${it.icon}"></i></span><span class="tekmer-inline-search__txt"><strong>${highlightMatches(it.localTitle, q)}</strong><span>${highlightMatches(it.localDesc, q)}</span></span><i class="bi bi-arrow-right-short ms-auto" aria-hidden="true"></i></a>`
        )
        .join('');
      dropdown.hidden = false;
    };

    input.addEventListener('input', render);
    input.addEventListener('keydown', (e) => {
      const links = Array.from(dropdown.querySelectorAll('a'));
      if (!links.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
        links.forEach((a, i) => a.classList.toggle('is-active', i === idx));
      } else if (e.key === 'Enter' && links[idx]) {
        e.preventDefault();
        links[idx].click();
      } else if (e.key === 'Escape') {
        dropdown.hidden = true;
      }
    });

    clearBtn?.addEventListener('click', () => {
      input.value = '';
      render();
      input.focus();
    });

    root.querySelectorAll('[data-inline-chip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        input.value = chip.dataset.inlineChip || chip.textContent.trim();
        render();
        input.focus();
      });
    });

    document.addEventListener('click', (e) => {
      if (!root.contains(e.target)) dropdown.hidden = true;
    });
  });
}
