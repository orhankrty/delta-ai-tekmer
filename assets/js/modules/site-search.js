/**
 * Samsun TEKMER — Modern Native <dialog> Site İçi Arama Paleti (Ctrl+K / 🔍)
 * --------------------------------------------------------------------------
 * - Modern Web Guidance uyumlu <dialog closedby="any"> + Safari dış tıklama yedeği
 * - 12 sayfa + hizmetler + programlar + firmalar + 360° odalar tek indeks
 * - Türkçe/Almanca/Arapça karakter duyarlı normalizasyon + klavye ↑/↓/Enter
 * - 4 dilde (TR / EN / DE / AR) tam çeviri entegrasyonu
 */

import { buildSearchIndex } from '../data/search-index.js';
import { translateText, getCurrentLang } from './i18n.js';

const UI_STRINGS = {
  tr: {
    heading: 'Site İçi Hızlı Arama',
    placeholder: 'Sayfa, hizmet, firma, 5746 teşvik veya 360° mekan ara...',
    close: 'Aramayı kapat',
    all: 'Tümü',
    pages: 'Sayfalar',
    services: 'Hizmetler',
    companies: 'Firmalar',
    media: '360° & Medya',
    programs: 'Programlar',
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
    all: 'All',
    pages: 'Pages',
    services: 'Services',
    companies: 'Companies',
    media: '360° & Media',
    programs: 'Programs',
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
    all: 'Alle',
    pages: 'Seiten',
    services: 'Leistungen',
    companies: 'Unternehmen',
    media: '360° & Medien',
    programs: 'Programme',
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
    all: 'الكل',
    pages: 'الصفحات',
    services: 'الخدمات',
    companies: 'الشركات',
    media: 'جولة 360° والوسائط',
    programs: 'البرامج',
    empty: 'لم يتم العثور على نتائج مطابقة. جرّب كلمة مفتاحية أخرى.',
    hintNav: 'تنقّل',
    hintOpen: 'فتح',
    hintEsc: 'إغلاق',
    resultsCount: (n) => `عرض ${n} نتيجة`
  }
};

let searchIndex = null;
let dialogEl = null;
let activeCategory = 'all';
let activeIdx = 0;

export function initSiteSearch() {
  if (document.getElementById('siteSearchDialog')) return;

  searchIndex = buildSearchIndex();
  dialogEl = createSearchDialog();
  document.body.appendChild(dialogEl);

  // Navbar ve Mobil Offcanvas arama tetikleyicileri
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-search]')) {
      e.preventDefault();
      // Mobil offcanvas açıksa önce kapat
      const drawer = document.getElementById('mobileNavDrawer');
      if (drawer && drawer.classList.contains('show') && window.bootstrap?.Offcanvas) {
        window.bootstrap.Offcanvas.getInstance(drawer)?.hide();
      }
      openSearchDialog();
    }
  });

  // Ctrl+K / Cmd+K global klavye kısayolu
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialogEl.open) {
        dialogEl.close();
      } else {
        openSearchDialog();
      }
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
      if (pressedOutside && isOutside(e)) dialogEl.close();
    });
  }

  // Dil değişiminde arama arayüzünü anında güncelle
  window.addEventListener('tekmer:langchange', () => {
    refreshDialogChrome();
    if (dialogEl.open) renderResults();
  });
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
        <button type="button" class="tekmer-search__close" id="siteSearchClose" aria-label="Aramayı kapat">
          <i class="bi bi-x-lg" aria-hidden="true"></i>
        </button>
      </div>
      <div class="tekmer-search__cats" id="siteSearchCats" role="group" aria-label="Arama kategorileri"></div>
    </div>
    <div class="tekmer-search__body">
      <div id="siteSearchMeta" class="tekmer-search__meta" aria-live="polite"></div>
      <ul id="siteSearchList" class="tekmer-search__list" role="listbox" aria-label="Arama sonuçları"></ul>
    </div>
    <div class="tekmer-search__foot">
      <span><kbd>↑</kbd> <kbd>↓</kbd> <em data-sh="hintNav">Gezin</em></span>
      <span><kbd>Enter</kbd> <em data-sh="hintOpen">Aç</em></span>
      <span><kbd>Esc</kbd> <em data-sh="hintEsc">Kapat</em></span>
    </div>
  `;

  const input = dlg.querySelector('#siteSearchInput');
  const closeBtn = dlg.querySelector('#siteSearchClose');
  const catsEl = dlg.querySelector('#siteSearchCats');

  closeBtn.addEventListener('click', () => dlg.close());

  input.addEventListener('input', () => {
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
    renderCategoryChips();
    renderResults();
    input.focus();
  });

  dlg.addEventListener('close', () => {
    dlg.returnValue = '';
  });

  return dlg;
}

function openSearchDialog() {
  if (!dialogEl) return;
  refreshDialogChrome();
  renderResults();
  dialogEl.showModal();
  const input = dialogEl.querySelector('#siteSearchInput');
  if (input) {
    input.focus();
    input.select();
  }
}

function getUi() {
  return UI_STRINGS[getCurrentLang()] || UI_STRINGS.tr;
}

function refreshDialogChrome() {
  if (!dialogEl) return;
  const ui = getUi();
  const title = dialogEl.querySelector('#siteSearchTitle');
  const input = dialogEl.querySelector('#siteSearchInput');
  const closeBtn = dialogEl.querySelector('#siteSearchClose');
  if (title) title.textContent = ui.heading;
  if (input) {
    input.placeholder = ui.placeholder;
    input.setAttribute('aria-label', ui.heading);
  }
  if (closeBtn) closeBtn.setAttribute('aria-label', ui.close);

  ['hintNav', 'hintOpen', 'hintEsc'].forEach((k) => {
    const el = dialogEl.querySelector(`[data-sh="${k}"]`);
    if (el) el.textContent = ui[k];
  });

  renderCategoryChips();
}

function renderCategoryChips() {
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
        ${c.label}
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

function renderResults() {
  if (!dialogEl || !searchIndex) return;
  const ui = getUi();
  const lang = getCurrentLang();
  const input = dialogEl.querySelector('#siteSearchInput');
  const listEl = dialogEl.querySelector('#siteSearchList');
  const metaEl = dialogEl.querySelector('#siteSearchMeta');
  const rawQ = (input?.value || '').trim();
  const q = normalize(rawQ);

  const items = searchIndex
    .map((item) => {
      const localTitle = lang === 'tr' ? item.title : translateText(item.title, lang);
      const localDesc = lang === 'tr' ? item.desc : translateText(item.desc, lang);
      return { ...item, localTitle, localDesc };
    })
    .filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      const hay = normalize(`${item.title} ${item.desc} ${item.localTitle} ${item.localDesc} ${item.keywords}`);
      return q.split(/\s+/).every((tok) => hay.includes(tok));
    })
    .slice(0, rawQ ? 18 : 10);

  if (metaEl) metaEl.textContent = ui.resultsCount(items.length);

  if (!items.length) {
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

  listEl.innerHTML = items
    .map(
      (item, idx) => `
      <li class="tekmer-search__item ${idx === activeIdx ? 'is-active' : ''}" role="option" aria-selected="${idx === activeIdx}">
        <a href="${item.url}">
          <span class="tekmer-search__item-icon" aria-hidden="true"><i class="bi ${item.icon}"></i></span>
          <span class="tekmer-search__item-text">
            <span class="tekmer-search__item-title">${escapeHtml(item.localTitle)}</span>
            <span class="tekmer-search__item-desc">${escapeHtml(item.localDesc)}</span>
          </span>
          <span class="tekmer-search__item-cat">${catLabels[item.category] || ''}</span>
        </a>
      </li>
    `
    )
    .join('');

  listEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      dialogEl.close();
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
    .replace(/>/g, '&gt;');
}
