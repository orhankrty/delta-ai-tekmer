/**
 * Samsun TEKMER — Ultra-Soft, Ön-İndeksli Native <dialog> Site İçi Arama (Ctrl+K / /)
 * --------------------------------------------------------------------------
 * - Modern Web Guidance uyumlu <dialog closedby="any"> + @starting-style top-layer
 *   geçişleri + Firefox/Safari çıkış yedeği (closeTopLayer) + dış tıklama yedeği
 * - Dil bazlı ön-normalize önbellek (cachedIndexByLang) ile <2ms anlık arama
 * - Akıllı alaka puanlama, XSS-güvenli <mark> eşleşme vurgusu, kategori adetleri,
 *   popüler hızlı aramalar ve son aramalar geçmişi (localStorage)
 * - 4 dilde (TR / EN / DE / AR) tam yerelleştirilmiş arayüz ve sonuçlar
 */

import { buildSearchIndex } from '../data/search-index.js';
import { translateText, getCurrentLang } from './i18n.js';

const RECENT_KEY = 'tekmer_recent_searches';
const MAX_RECENTS = 4;

const UI_STRINGS = {
  tr: {
    heading: 'Site İçi Hızlı Arama',
    placeholder: 'Sayfa, hizmet, firma, 5746 teşvik veya 360° mekan ara...',
    close: 'Aramayı kapat',
    clear: 'Aramayı temizle',
    all: 'Tümü',
    pages: 'Sayfalar',
    services: 'Hizmetler',
    companies: 'Firmalar',
    media: '360° & Medya',
    programs: 'Programlar',
    popularLabel: 'Popüler Aramalar',
    recentLabel: 'Son Aramalar',
    clearRecent: 'Temizle',
    popular: ['5746 Teşvik', 'FabLab', 'Kiralık Ofis', '360° Tur', 'LEAP Yatırım', 'Ballıca'],
    empty: 'Aramanızla eşleşen içerik bulunamadı. Farklı bir anahtar kelime deneyin.',
    hintNav: 'Gezin',
    hintOpen: 'Aç',
    hintEsc: 'Kapat',
    resultsCount: (n) => `${n} sonuç listeleniyor`
  },
  en: {
    heading: 'Quick Site Search',
    placeholder: 'Search pages, services, companies, Law 5746 or 360° rooms...',
    close: 'Close search',
    clear: 'Clear search',
    all: 'All',
    pages: 'Pages',
    services: 'Services',
    companies: 'Companies',
    media: '360° & Media',
    programs: 'Programs',
    popularLabel: 'Popular Searches',
    recentLabel: 'Recent Searches',
    clearRecent: 'Clear',
    popular: ['Law 5746', 'FabLab', 'Office', '360° Tour', 'LEAP', 'Ballıca'],
    empty: 'No matching content found. Try a different keyword.',
    hintNav: 'Navigate',
    hintOpen: 'Open',
    hintEsc: 'Close',
    resultsCount: (n) => `${n} results shown`
  },
  de: {
    heading: 'Schnellsuche auf der Website',
    placeholder: 'Seiten, Services, Firmen, Gesetz 5746 oder 360°-Räume suchen...',
    close: 'Suche schließen',
    clear: 'Suche leeren',
    all: 'Alle',
    pages: 'Seiten',
    services: 'Leistungen',
    companies: 'Unternehmen',
    media: '360° & Medien',
    programs: 'Programme',
    popularLabel: 'Beliebte Suchen',
    recentLabel: 'Letzte Suchen',
    clearRecent: 'Leeren',
    popular: ['Gesetz 5746', 'FabLab', 'Mietbüros', '360°-Tour', 'LEAP', 'Ballıca'],
    empty: 'Keine passenden Inhalte gefunden. Versuchen Sie ein anderes Stichwort.',
    hintNav: 'Navigieren',
    hintOpen: 'Öffnen',
    hintEsc: 'Schließen',
    resultsCount: (n) => `${n} Ergebnisse angezeigt`
  },
  ar: {
    heading: 'البحث السريع في الموقع',
    placeholder: 'ابحث عن الصفحات، الخدمات، الشركات، قانون 5746 أو جولة 360°...',
    close: 'إغلاق البحث',
    clear: 'مسح البحث',
    all: 'الكل',
    pages: 'الصفحات',
    services: 'الخدمات',
    companies: 'الشركات',
    media: 'جولة 360° والوسائط',
    programs: 'البرامج',
    popularLabel: 'عمليات البحث الشائعة',
    recentLabel: 'عمليات البحث الأخيرة',
    clearRecent: 'مسح',
    popular: ['5746', 'FabLab', 'مكاتب', '360°', 'LEAP', 'Ballıca'],
    empty: 'لم يتم العثور على نتائج مطابقة. جرّب كلمة مفتاحية أخرى.',
    hintNav: 'تنقّل',
    hintOpen: 'فتح',
    hintEsc: 'إغلاق',
    resultsCount: (n) => `عرض ${n} نتيجة`
  }
};

let rawIndex = null;
const cachedIndexByLang = new Map();
let dialogEl = null;
let activeCategory = 'all';
let activeIdx = 0;
let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
}

async function closeTopLayer(dlg) {
  if (!dlg || !dlg.open) return;
  if (!supportsTopLayerExit()) {
    dlg.setAttribute('data-closing', '');
    const anims = dlg.getAnimations({ subtree: true });
    if (anims.length > 0) {
      await Promise.race([
        Promise.allSettled(anims.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 320))
      ]);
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

  // Navbar ve Mobil Offcanvas arama tetikleyicileri
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-search]')) {
      e.preventDefault();
      const drawer = document.getElementById('mobileNavDrawer');
      if (drawer && drawer.classList.contains('show') && window.bootstrap?.Offcanvas) {
        window.bootstrap.Offcanvas.getInstance(drawer)?.hide();
      }
      openSearchDialog();
    }
  });

  // Ctrl+K / Cmd+K veya form dışındayken tek tuş '/' kısayolu
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialogEl.open) closeTopLayer(dialogEl);
      else openSearchDialog();
      return;
    }

    if (
      e.key === '/' &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !dialogEl.open &&
      !isEditableElement(document.activeElement)
    ) {
      e.preventDefault();
      openSearchDialog();
    }
  });

  // Esc ve closedby iptallerini yumuşak çıkıştan geçir (Firefox/Safari uyumu)
  dialogEl.addEventListener('cancel', (e) => {
    if (!supportsTopLayerExit()) {
      e.preventDefault();
      closeTopLayer(dialogEl);
    }
  });

  // Safari için closedby="any" dış tıklama yedeği (Modern Web Guidance)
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

  // Dil değişiminde önbelleği temizlemeden ilgili dil paketini tazele
  window.addEventListener('tekmer:langchange', () => {
    cachedIndexByLang.delete(getCurrentLang());
    refreshDialogChrome();
    if (dialogEl.open) renderResults();
  });
}

function isEditableElement(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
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
      normTitle: normalize(`${localTitle} ${item.title}`),
      normDesc: normalize(`${localDesc} ${item.desc}`),
      normKeys: normalize(item.keywords)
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
        <h2 id="siteSearchTitle" class="visually-hidden">Site İçi Hızlı Arama</h2>
        <input
          type="search"
          id="siteSearchInput"
          class="tekmer-search__input"
          autocomplete="off"
          spellcheck="false"
          autofocus
          aria-label="Site içi arama"
        >
        <button type="button" class="tekmer-search__clear" id="siteSearchClear" aria-label="Aramayı temizle" hidden>
          <i class="bi bi-x-circle-fill" aria-hidden="true"></i>
        </button>
        <button type="button" class="tekmer-search__close" id="siteSearchClose" aria-label="Aramayı kapat">
          <i class="bi bi-x-lg" aria-hidden="true"></i>
        </button>
      </div>
      <div class="tekmer-search__cats" id="siteSearchCats" role="group" aria-label="Arama kategorileri"></div>
    </div>
    <div class="tekmer-search__body">
      <div id="siteSearchQuick" class="tekmer-search__quick"></div>
      <div id="siteSearchMeta" class="tekmer-search__meta" aria-live="polite"></div>
      <ul id="siteSearchList" class="tekmer-search__list" role="listbox" aria-label="Arama sonuçları"></ul>
    </div>
    <div class="tekmer-search__foot">
      <span><kbd>/</kbd> <em data-sh="heading">Hızlı Arama</em></span>
      <span class="ms-auto"><kbd>↑</kbd> <kbd>↓</kbd> <em data-sh="hintNav">Gezin</em></span>
      <span><kbd>Enter</kbd> <em data-sh="hintOpen">Aç</em></span>
      <span><kbd>Esc</kbd> <em data-sh="hintEsc">Kapat</em></span>
    </div>
  `;

  const input = dlg.querySelector('#siteSearchInput');
  const clearBtn = dlg.querySelector('#siteSearchClear');
  const closeBtn = dlg.querySelector('#siteSearchClose');
  const catsEl = dlg.querySelector('#siteSearchCats');
  const quickEl = dlg.querySelector('#siteSearchQuick');

  closeBtn.addEventListener('click', () => closeTopLayer(dlg));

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
    const links = Array.from(dlg.querySelectorAll('.tekmer-search__item a'));
    if (!links.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % links.length;
      highlightActive(links);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + links.length) % links.length;
      highlightActive(links);
    } else if (e.key === 'Enter' && links[activeIdx]) {
      e.preventDefault();
      links[activeIdx].click();
    }
  });

  catsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-search-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.searchCat;
    activeIdx = 0;
    renderResults();
    input.focus();
  });

  quickEl.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-quick-query]');
    if (chip) {
      input.value = chip.dataset.quickQuery;
      clearBtn.hidden = false;
      activeIdx = 0;
      renderResults();
      input.focus();
      return;
    }
    if (e.target.closest('[data-clear-recents]')) {
      localStorage.removeItem(RECENT_KEY);
      renderQuickPanel();
    }
  });

  dlg.addEventListener('close', () => {
    dlg.removeAttribute('data-closing');
    dlg.returnValue = '';
  });

  return dlg;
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

function getUi() {
  return UI_STRINGS[getCurrentLang()] || UI_STRINGS.tr;
}

function getRecents() {
  try {
    const parsed = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.slice(0, MAX_RECENTS) : [];
  } catch {
    return [];
  }
}

function saveRecent(term) {
  const clean = term.trim();
  if (clean.length < 2) return;
  const next = [clean, ...getRecents().filter((r) => r.toLowerCase() !== clean.toLowerCase())].slice(
    0,
    MAX_RECENTS
  );
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // storage opsiyonel
  }
}

function refreshDialogChrome() {
  if (!dialogEl) return;
  const ui = getUi();
  const title = dialogEl.querySelector('#siteSearchTitle');
  const input = dialogEl.querySelector('#siteSearchInput');
  const clearBtn = dialogEl.querySelector('#siteSearchClear');
  const closeBtn = dialogEl.querySelector('#siteSearchClose');
  if (title) title.textContent = ui.heading;
  if (input) {
    input.placeholder = ui.placeholder;
    input.setAttribute('aria-label', ui.heading);
  }
  if (clearBtn) clearBtn.setAttribute('aria-label', ui.clear);
  if (closeBtn) closeBtn.setAttribute('aria-label', ui.close);

  ['heading', 'hintNav', 'hintOpen', 'hintEsc'].forEach((k) => {
    const el = dialogEl.querySelector(`[data-sh="${k}"]`);
    if (el) el.textContent = ui[k];
  });
}

function renderQuickPanel() {
  const quickEl = dialogEl?.querySelector('#siteSearchQuick');
  const input = dialogEl?.querySelector('#siteSearchInput');
  if (!quickEl) return;

  if ((input?.value || '').trim()) {
    quickEl.hidden = true;
    quickEl.innerHTML = '';
    return;
  }

  const ui = getUi();
  const recents = getRecents();
  const recentHtml = recents.length
    ? `
      <div class="tekmer-search__quick-group">
        <div class="tekmer-search__quick-head">
          <span><i class="bi bi-clock-history me-1" aria-hidden="true"></i>${ui.recentLabel}</span>
          <button type="button" class="tekmer-search__quick-clear" data-clear-recents>${ui.clearRecent}</button>
        </div>
        <div class="tekmer-search__quick-chips">
          ${recents
            .map(
              (term) =>
                `<button type="button" class="tekmer-search__quick-chip tekmer-search__quick-chip--recent" data-quick-query="${escapeHtml(term)}">${escapeHtml(term)}</button>`
            )
            .join('')}
        </div>
      </div>
    `
    : '';

  const popularHtml = `
    <div class="tekmer-search__quick-group">
      <div class="tekmer-search__quick-head">
        <span><i class="bi bi-stars me-1 text-info" aria-hidden="true"></i>${ui.popularLabel}</span>
      </div>
      <div class="tekmer-search__quick-chips">
        ${ui.popular
          .map(
            (term) =>
              `<button type="button" class="tekmer-search__quick-chip" data-quick-query="${escapeHtml(term)}">${escapeHtml(term)}</button>`
          )
          .join('')}
      </div>
    </div>
  `;

  quickEl.hidden = false;
  quickEl.innerHTML = recentHtml + popularHtml;
}

function renderCategoryChips(counts) {
  const catsEl = dialogEl?.querySelector('#siteSearchCats');
  if (!catsEl) return;
  const ui = getUi();
  const cats = [
    { id: 'all', label: ui.all },
    { id: 'pages', label: ui.pages },
    { id: 'services', label: ui.services },
    { id: 'companies', label: ui.companies },
    { id: 'programs', label: ui.programs },
    { id: 'media', label: ui.media }
  ];

  catsEl.innerHTML = cats
    .map(
      (c) => `
      <button type="button" class="tekmer-search__cat-btn" data-search-cat="${c.id}" aria-pressed="${c.id === activeCategory}">
        <span>${c.label}</span>
        <span class="tekmer-search__cat-count">${counts[c.id] ?? 0}</span>
      </button>
    `
    )
    .join('');
}

function normalize(str) {
  return (str || '')
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i');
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
    if (s === 0) return 0; // Tüm kelimeler eşleşmeli
    total += s;
  }
  return total;
}

function highlightMatches(text, rawQuery) {
  const safe = escapeHtml(text);
  const terms = rawQuery
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!terms.length) return safe;
  try {
    const re = new RegExp(`(${terms.join('|')})`, 'gi');
    return safe.replace(re, '<mark class="tekmer-search__mark">$1</mark>');
  } catch {
    return safe;
  }
}

function renderResults() {
  if (!dialogEl || !rawIndex) return;
  const ui = getUi();
  const lang = getCurrentLang();
  const input = dialogEl.querySelector('#siteSearchInput');
  const listEl = dialogEl.querySelector('#siteSearchList');
  const metaEl = dialogEl.querySelector('#siteSearchMeta');
  const rawQ = (input?.value || '').trim();
  const tokens = rawQ ? normalize(rawQ).split(/\s+/).filter(Boolean) : [];

  renderQuickPanel();

  const indexed = getIndexedItems(lang);
  const matchedAll = [];
  const counts = { all: 0, pages: 0, services: 0, companies: 0, programs: 0, media: 0 };

  for (const item of indexed) {
    const score = scoreItem(item, tokens);
    if (score > 0) {
      counts.all += 1;
      if (counts[item.category] !== undefined) counts[item.category] += 1;
      matchedAll.push({ item, score });
    }
  }

  renderCategoryChips(counts);

  const visible = matchedAll
    .filter(({ item }) => activeCategory === 'all' || item.category === activeCategory)
    .sort((a, b) => b.score - a.score)
    .slice(0, rawQ ? 18 : 8)
    .map(({ item }) => item);

  if (activeIdx >= visible.length) activeIdx = 0;
  if (metaEl) metaEl.textContent = ui.resultsCount(visible.length);

  if (!visible.length) {
    listEl.innerHTML = `<li class="tekmer-search__empty"><i class="bi bi-search mb-2 d-block fs-4 opacity-50" aria-hidden="true"></i>${ui.empty}</li>`;
    return;
  }

  const catLabels = {
    pages: ui.pages,
    services: ui.services,
    companies: ui.companies,
    programs: ui.programs,
    media: ui.media
  };

  listEl.innerHTML = visible
    .map(
      (item, idx) => `
      <li class="tekmer-search__item ${idx === activeIdx ? 'is-active' : ''}" role="option" aria-selected="${idx === activeIdx}">
        <a href="${item.url}">
          <span class="tekmer-search__item-icon" aria-hidden="true"><i class="bi ${item.icon}"></i></span>
          <span class="tekmer-search__item-text">
            <span class="tekmer-search__item-title">${highlightMatches(item.localTitle, rawQ)}</span>
            <span class="tekmer-search__item-desc">${highlightMatches(item.localDesc, rawQ)}</span>
          </span>
          <span class="tekmer-search__item-cat">${catLabels[item.category] || ''}</span>
        </a>
      </li>
    `
    )
    .join('');

  listEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (rawQ) saveRecent(rawQ);
      closeTopLayer(dialogEl);
    });
  });
}

function highlightActive(links) {
  dialogEl.querySelectorAll('.tekmer-search__item').forEach((li, i) => {
    const active = i === activeIdx;
    li.classList.toggle('is-active', active);
    li.setAttribute('aria-selected', String(active));
  });
  links[activeIdx]?.scrollIntoView({ block: 'nearest' });
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
