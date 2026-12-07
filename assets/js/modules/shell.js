const MEGA_SERVICES = [
  ['hizmetlerimiz.html#on-kulucka', 'bi-rocket-takeoff', 'Ön Kuluçka & Kuluçka'],
  ['hizmetlerimiz.html#calisma-alani', 'bi-laptop', 'Fiziksel Çalışma Alanı'],
  ['hizmetlerimiz.html#yapay-zeka-veri', 'bi-cpu', 'Yapay Zekâ & Büyük Veri'],
  ['hizmetlerimiz.html#arge-prototipleme', 'bi-tools', 'Ar-Ge & Prototipleme'],
  ['hizmetlerimiz.html#egitim-mentorluk', 'bi-mortarboard', 'Eğitim & Mentörlük'],
  ['hizmetlerimiz.html#sirketlesme', 'bi-building-add', 'Şirketleşme Desteği'],
  ['hizmetlerimiz.html#fikri-mulkiyet', 'bi-patch-check', 'Fikrî & Sınai Mülkiyet'],
  ['hizmetlerimiz.html#finansman-yatirim', 'bi-globe2', 'Finansman & Global Açılım']
];

const CORP_ITEMS = [
  ['biz-kimiz.html', 'bi-building-check', 'Biz Kimiz & Rektör Mesajı', 'Samsun Üniversitesi, KOSGEB & Dörtlü Sarmal'],
  ['yonetim-kurulu.html', 'bi-people-fill', 'Yönetim Kurulu', '10 üyeli Dörtlü Sarmal yönetim kurulu'],
  ['degerlendirme-kurulu.html', 'bi-person-check', 'Kabul Kapsamı & Hedef Kitle', 'İhtisas alanları ve ticarileşme süreci'],
  ['kvkk.html', 'bi-shield-check', 'KVKK & Bilgilendirme', '6698 sayılı Kanun kapsamında bilgilendirme']
];

const ECO_ITEMS = [
  ['programlarimiz.html', 'bi-rocket-takeoff', 'Program & Süreçler', 'Ön kuluçka, kuluçka ve kuluçka sonrası'],
  ['is-birligi-agi.html', 'bi-diagram-3', 'Dörtlü Sarmal & İş Birliği Ağı', 'Üniversite, özel sektör, STK ve kamu'],
  ['firmalar.html', 'bi-grid-1x2', 'İhtisas & Dönüşüm Sektörleri', '5 çekirdek alan ve 8 öncelikli sektör']
];

const LANGS = [
  ['tr', 'Türkçe', 'TR'],
  ['en', 'English', 'EN'],
  ['de', 'Deutsch', 'DE'],
  ['ar', 'العربية', 'AR']
];

const ddRows = (rows) =>
  rows
    .map(
      ([href, icon, title, desc]) =>
        `<li><a class="dropdown-item" href="${href}"><span class="dd-item__icon" aria-hidden="true"><i class="bi ${icon}"></i></span><span class="dd-item__content"><span class="dd-item__title">${title}</span><span class="dd-item__desc">${desc}</span></span><i class="bi bi-arrow-right-short dd-item__arrow" aria-hidden="true"></i></a></li>`
    )
    .join('');

export function mountSiteShell() {
  const headerMount = document.getElementById('siteHeaderMount');
  const footerMount = document.getElementById('siteFooterMount');
  const file = window.location.pathname.split('/').pop() || 'index.html';
  const isKvkkPage = file === 'kvkk.html';

  if (headerMount && !headerMount.dataset.mounted) {
    headerMount.dataset.mounted = '1';
    headerMount.innerHTML = `
      <a href="#main-content" class="skip-link">Ana içeriğe geç</a>
      <div id="a11yLiveRegion" class="visually-hidden" aria-live="polite" aria-atomic="true"></div>
      <div class="scroll-progress" aria-hidden="true"><div class="scroll-progress__bar"></div></div>
      <div class="tekmer-topbar py-2">
        <div class="container d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div class="d-flex align-items-center gap-3">
            <ul class="topbar-social" data-site-socials aria-label="Resmî bağlantılar"></ul>
            <span class="d-none d-md-inline-flex align-items-center gap-1 opacity-75">
              <i class="bi bi-geo-alt-fill text-info" aria-hidden="true"></i>
              <span>Samsun Üniversitesi Ballıca Kampüsü, Samsun</span>
            </span>
          </div>
          <div class="d-flex align-items-center gap-2 gap-md-3 ms-auto">
            <a href="https://samsun.edu.tr" target="_blank" rel="noopener noreferrer" class="d-none d-sm-inline-flex align-items-center gap-1 fw-medium">
              <i class="bi bi-mortarboard-fill text-info" aria-hidden="true"></i>
              <span data-no-i18n>samsun.edu.tr</span>
            </a>
            <div class="dropdown">
              <button type="button" class="a11y-trigger dropdown-toggle" data-bs-toggle="dropdown" data-bs-display="static" data-bs-auto-close="outside" aria-expanded="false" aria-label="Erişilebilirlik ayarlarını aç">
                <i class="bi bi-universal-access-circle" aria-hidden="true"></i>
                <span class="d-none d-sm-inline">Erişilebilirlik</span>
              </button>
              <div class="dropdown-menu dropdown-menu-end a11y-menu" role="region" aria-label="Erişilebilirlik Kontrol Paneli">
                <div class="a11y-menu__title">Görünüm &amp; Hareket Tercihleri</div>
                <div class="form-check form-switch mb-2">
                  <input class="form-check-input" type="checkbox" role="switch" id="a11yReducedMotion">
                  <label class="form-check-label small fw-medium" for="a11yReducedMotion">Hareketi Azalt (Animasyonları Durdur)</label>
                </div>
                <div class="form-check form-switch mb-3">
                  <input class="form-check-input" type="checkbox" role="switch" id="a11yHighContrast">
                  <label class="form-check-label small fw-medium" for="a11yHighContrast">Yüksek Kontrast (WCAG AAA)</label>
                </div>
                <div class="mb-3">
                  <div class="small fw-semibold mb-1">Yazı Boyutu</div>
                  <div class="btn-group w-100 a11y-scale-group" role="group" aria-label="Yazı boyutu seçimi">
                    <button type="button" class="btn btn-primary" data-a11y-scale="md" aria-pressed="true">A</button>
                    <button type="button" class="btn btn-outline-secondary" data-a11y-scale="lg" aria-pressed="false">A+</button>
                    <button type="button" class="btn btn-outline-secondary" data-a11y-scale="xl" aria-pressed="false">A++</button>
                  </div>
                </div>
                <button type="button" id="a11yReset" class="btn btn-sm btn-link text-decoration-none p-0 small">
                  <i class="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i>Varsayılana Sıfırla
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <header class="tekmer-header">
        <nav class="navbar navbar-expand-xl tekmer-navbar" aria-label="Ana Navigasyon">
          <div class="container">
            <a class="navbar-brand" href="index.html" aria-label="Delta AI TEKMER Ana Sayfa">
              <img src="assets/images/brand/delta-ai-tekmer-logo-dark.svg" alt="DELTA AI Yapay Zekâ ve Dijitalleşme Teknoloji Merkezi (TEKMER)" width="291" height="54">
            </a>
            <div class="d-flex align-items-center gap-2 d-xl-none">
              <button type="button" class="nav-search-btn px-2" data-open-search aria-label="Site içi arama"><i class="bi bi-search" aria-hidden="true"></i></button>
              <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileNavDrawer" aria-controls="mobileNavDrawer" aria-label="Mobil menüyü aç">
                <i class="bi bi-list fs-4" aria-hidden="true"></i>
              </button>
            </div>
            <div class="collapse navbar-collapse" id="desktopNavbar">
              <ul class="navbar-nav mx-auto align-items-xl-center gap-xl-2">
                <li class="nav-item"><a class="nav-link" href="index.html">Ana Sayfa</a></li>
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false">Kurumsal</a>
                  <ul class="dropdown-menu tekmer-dd-panel">
                    <li class="dd-menu__eyebrow" role="presentation">Kurumsal Yapı</li>
                    ${ddRows(CORP_ITEMS)}
                    <li class="dd-menu__footer-wrap" role="presentation">
                      <a class="dd-menu__footer" href="biz-kimiz.html#destek-rehberi">
                        <span class="d-inline-flex align-items-center gap-2"><i class="bi bi-compass text-info" aria-hidden="true"></i><span>Ekosistem Destek Rehberini İncele</span></span>
                        <i class="bi bi-arrow-right-short dd-menu__footer-arrow" aria-hidden="true"></i>
                      </a>
                    </li>
                  </ul>
                </li>
                <li class="nav-item dropdown dropdown-mega-host">
                  <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false">Destekler</a>
                  <div class="dropdown-menu tekmer-mega-menu">
                    <div class="mega-menu-grid">
                      <div class="mega-menu-col--services">
                        <div>
                          <div class="mega-menu__eyebrow">Bütüncül Destek &amp; Yetkinlikler</div>
                          <div class="mega-services-list">
                            ${MEGA_SERVICES.map(([h, i, t]) => `<a class="dropdown-item" href="${h}"><span class="dd-item__icon" aria-hidden="true"><i class="bi ${i}"></i></span><span class="mega-service-label">${t}</span><i class="bi bi-arrow-right-short dd-item__arrow" aria-hidden="true"></i></a>`).join('')}
                          </div>
                        </div>
                        <a href="hizmetlerimiz.html" class="dd-menu__footer mt-3">
                          <span class="d-inline-flex align-items-center gap-2"><i class="bi bi-grid-3x3-gap text-info" aria-hidden="true"></i><span>Tüm 9 Destek Alanını İncele</span></span>
                          <i class="bi bi-arrow-right-short dd-menu__footer-arrow" aria-hidden="true"></i>
                        </a>
                      </div>
                      <a href="sanal-tur.html" class="mega-featured-card">
                        <img src="assets/images/campus/tekmer-exterior-sign.jpg" alt="" class="mega-featured-card__img" width="1440" height="900" loading="lazy" fetchpriority="low">
                        <div class="mega-featured-card__body">
                          <span class="mega-featured-card__pill"><i class="bi bi-badge-hd" aria-hidden="true"></i><span>360° Tur</span></span>
                          <div class="mega-featured-card__title">Ballıca Kampüsü</div>
                          <div class="mega-featured-card__desc">8 istasyonu 2.5D ve 360° modda keşfedin.</div>
                          <span class="mega-featured-card__cta"><span>Turu Aç</span><i class="bi bi-arrow-right" aria-hidden="true"></i></span>
                        </div>
                      </a>
                    </div>
                  </div>
                </li>
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false">Ekosistem</a>
                  <ul class="dropdown-menu tekmer-dd-panel">
                    <li class="dd-menu__eyebrow" role="presentation">Dörtlü Sarmal &amp; Girişim Ağı</li>
                    ${ddRows(ECO_ITEMS)}
                    <li class="dd-menu__footer-wrap" role="presentation">
                      <a class="dd-menu__footer" href="basvuru.html">
                        <span class="d-inline-flex align-items-center gap-2"><i class="bi bi-send-check text-info" aria-hidden="true"></i><span>Ön Bilgi &amp; Başvuru Formu</span></span>
                        <i class="bi bi-arrow-right-short dd-menu__footer-arrow" aria-hidden="true"></i>
                      </a>
                    </li>
                  </ul>
                </li>
                <li class="nav-item"><a class="nav-link" href="iletisim.html">İletişim</a></li>
              </ul>
              <div class="nav-actions-group">
                <button type="button" class="nav-search-btn" data-open-search aria-label="Site içi arama" title="Site içi arama (Ctrl+K)">
                  <i class="bi bi-search" aria-hidden="true"></i>
                  <span class="d-none d-xxl-inline">Ara</span>
                  <kbd class="d-none d-xl-inline">Ctrl K</kbd>
                </button>
                <div class="dropdown" data-no-i18n>
                  <button type="button" class="nav-lang-btn dropdown-toggle" data-bs-toggle="dropdown" data-bs-display="static" aria-expanded="false" aria-label="Dil Seçimi">
                    <i class="bi bi-globe2 text-info" aria-hidden="true"></i>
                    <span data-current-lang-code>TR</span>
                  </button>
                  <ul class="dropdown-menu dropdown-menu-end tekmer-lang-menu">
                    ${LANGS.map(([c, l, u], i) => `<li><button type="button" class="dropdown-item${i === 0 ? ' active' : ''}" data-set-lang="${c}"><span>${l}</span><span class="lang-item-end"><span class="lang-code-pill">${u}</span><i class="bi bi-check2 lang-item-check" aria-hidden="true"></i></span></button></li>`).join('')}
                  </ul>
                </div>
                <a href="basvuru.html" class="btn-tekmer-accent"><span>Ön Başvuru</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>
              </div>
            </div>
          </div>
        </nav>
      </header>
      <div class="offcanvas offcanvas-end tekmer-offcanvas" tabindex="-1" id="mobileNavDrawer" aria-labelledby="mobileNavDrawerLabel">
        <div class="offcanvas-header">
          <img id="mobileNavDrawerLabel" src="assets/images/brand/delta-ai-tekmer-logo-dark.svg" alt="Delta AI TEKMER" width="215" height="40">
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Menüyü kapat"></button>
        </div>
        <div class="offcanvas-body d-flex flex-column justify-content-between">
          <nav aria-label="Mobil Navigasyon">
            <ul class="navbar-nav gap-1">
              <li class="nav-item"><a class="nav-link" href="index.html">Ana Sayfa</a></li>
              <li class="nav-item">
                <button type="button" class="nav-link w-100 text-start d-flex justify-content-between align-items-center border-0 bg-transparent" data-bs-toggle="collapse" data-bs-target="#mobKurumsal" aria-expanded="false"><span>Kurumsal</span><i class="bi bi-chevron-down mob-chevron" aria-hidden="true"></i></button>
                <div class="collapse" id="mobKurumsal"><div class="offcanvas-sublinks"><a href="biz-kimiz.html">Biz Kimiz &amp; Rektör Mesajı</a><a href="yonetim-kurulu.html">Yönetim Kurulu</a><a href="degerlendirme-kurulu.html">Kabul Kapsamı &amp; Hedef Kitle</a><a href="kvkk.html">KVKK &amp; Bilgilendirme</a></div></div>
              </li>
              <li class="nav-item">
                <button type="button" class="nav-link w-100 text-start d-flex justify-content-between align-items-center border-0 bg-transparent" data-bs-toggle="collapse" data-bs-target="#mobImkanlar" aria-expanded="false"><span>Destekler &amp; 360°</span><i class="bi bi-chevron-down mob-chevron" aria-hidden="true"></i></button>
                <div class="collapse" id="mobImkanlar"><div class="offcanvas-sublinks"><a href="hizmetlerimiz.html">Tüm Desteklerimiz (9 Alan)</a><a href="sanal-tur.html">Ekosistem Turu &amp; Medya</a></div></div>
              </li>
              <li class="nav-item">
                <button type="button" class="nav-link w-100 text-start d-flex justify-content-between align-items-center border-0 bg-transparent" data-bs-toggle="collapse" data-bs-target="#mobEkosistem" aria-expanded="false"><span>Ekosistem</span><i class="bi bi-chevron-down mob-chevron" aria-hidden="true"></i></button>
                <div class="collapse" id="mobEkosistem"><div class="offcanvas-sublinks"><a href="programlarimiz.html">Program &amp; Süreçler</a><a href="is-birligi-agi.html">Dörtlü Sarmal &amp; İş Birliği Ağı</a><a href="firmalar.html">İhtisas &amp; Dönüşüm Sektörleri</a></div></div>
              </li>
              <li class="nav-item"><a class="nav-link" href="iletisim.html">İletişim</a></li>
            </ul>
          </nav>
          <div class="pt-3 border-top mt-3 d-grid gap-2">
            <button type="button" class="nav-search-btn w-100 justify-content-center" data-open-search><i class="bi bi-search" aria-hidden="true"></i><span>Site İçi Arama</span></button>
            <div class="btn-group w-100" role="group" aria-label="Dil Seçimi" data-no-i18n>
              ${LANGS.map(([c, , u], i) => `<button type="button" class="btn btn-sm btn-outline-primary fw-semibold${i === 0 ? ' active' : ''}" data-set-lang="${c}" aria-pressed="${i === 0}">${u}</button>`).join('')}
            </div>
            <a href="basvuru.html" class="btn-tekmer-accent w-100"><span>Ön Başvuru Formu</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>
            <a href="sanal-tur.html" class="btn-tekmer-outline w-100"><i class="bi bi-badge-hd" aria-hidden="true"></i><span>360° Ekosistem Turu</span></a>
          </div>
        </div>
      </div>`;
  }

  if (footerMount && !footerMount.dataset.mounted) {
    footerMount.dataset.mounted = '1';
    const kvkkLink = isKvkkPage
      ? '<a href="#main-content">KVKK &amp; Bilgilendirme</a>'
      : '<a href="kvkk.html" data-bs-toggle="modal" data-bs-target="#kvkkModal">KVKK &amp; Bilgilendirme</a>';

    footerMount.innerHTML = `
      <footer class="tekmer-footer">
        <div class="tekmer-footer__top">
          <div class="container">
            <div class="row g-4 g-lg-5">
              <div class="col-lg-4">
                <a href="index.html" class="tekmer-footer__brand-link" aria-label="Delta AI TEKMER Ana Sayfa">
                  <img src="assets/images/brand/delta-ai-tekmer-logo-light.svg" alt="DELTA AI Yapay Zekâ ve Dijitalleşme Teknoloji Merkezi (TEKMER)" class="tekmer-footer__logo" width="323" height="60" loading="lazy">
                </a>
                <p class="small mb-3">Samsun Üniversitesi öncülüğünde, özel sektör ve sivil toplum kuruluşlarının iş birliğiyle KOSGEB tarafından onaylanan ve 3 yıl boyunca 19,5 Milyon TL kuruluş desteğinden yararlanacak yapay zekâ ve dijitalleşme teknoloji merkezi.</p>
                <div class="d-grid gap-2 small">
                  <div class="d-flex align-items-start gap-2"><i class="bi bi-geo-alt-fill text-info mt-1" aria-hidden="true"></i><span data-site-address>Samsun Üniversitesi Ballıca Kampüsü, Samsun</span></div>
                  <div class="d-flex align-items-center gap-2"><i class="bi bi-calendar-check-fill text-info" aria-hidden="true"></i><span data-site-launch>2026 yılı sonunda faaliyete geçmesi hedefleniyor</span></div>
                  <div class="d-flex align-items-center gap-2"><i class="bi bi-globe2 text-info" aria-hidden="true"></i><a href="https://samsun.edu.tr" target="_blank" rel="noopener noreferrer" class="text-white text-decoration-none" data-no-i18n>samsun.edu.tr</a></div>
                </div>
                <ul class="footer-social" data-site-socials aria-label="Resmî bağlantılar"></ul>
              </div>
              <div class="col-6 col-md-4 col-lg-2">
                <h2 class="tekmer-footer__heading">Kurumsal</h2>
                <ul class="footer-links">
                  <li><a href="biz-kimiz.html">Biz Kimiz</a></li>
                  <li><a href="biz-kimiz.html#dortlu-sarmal">Dörtlü Sarmal Modeli</a></li>
                  <li><a href="yonetim-kurulu.html">Yönetim Kurulu</a></li>
                  <li><a href="degerlendirme-kurulu.html">Kabul Kapsamı</a></li>
                  <li><a href="iletisim.html">İletişim</a></li>
                </ul>
              </div>
              <div class="col-6 col-md-4 col-lg-3">
                <h2 class="tekmer-footer__heading">Desteklerimiz</h2>
                <ul class="footer-links">
                  ${MEGA_SERVICES.map(([h, , t]) => `<li><a href="${h}">${t}</a></li>`).join('')}
                </ul>
              </div>
              <div class="col-md-4 col-lg-3">
                <h2 class="tekmer-footer__heading">Ekosistem &amp; Yasal</h2>
                <ul class="footer-links">
                  <li><a href="firmalar.html">İhtisas &amp; Dönüşüm Sektörleri</a></li>
                  <li><a href="programlarimiz.html">Program &amp; Süreçler</a></li>
                  <li><a href="is-birligi-agi.html">Dörtlü Sarmal &amp; İş Birliği Ağı</a></li>
                  <li><a href="sanal-tur.html">Ekosistem Turu &amp; Medya</a></li>
                  <li><a href="basvuru.html">Ön Bilgi &amp; Başvuru Formu</a></li>
                  <li>${kvkkLink}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="tekmer-cooperation">
          <div class="container d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div class="d-flex flex-wrap align-items-center gap-3">
              <div class="cooperation-badge">
                <i class="bi bi-mortarboard-fill text-primary fs-5" aria-hidden="true"></i>
                <div><div class="fw-bold small text-primary lh-1">Samsun Üniversitesi</div><div class="text-secondary fs-xs">Öncü Kurum • Ballıca Kampüsü</div></div>
              </div>
              <div class="cooperation-badge">
                <i class="bi bi-award-fill text-info fs-5" aria-hidden="true"></i>
                <div><div class="fw-bold small text-primary lh-1">KOSGEB</div><div class="text-secondary fs-xs">19,5 Milyon TL Onaylı TEKMER</div></div>
              </div>
              <div class="cooperation-badge">
                <i class="bi bi-diagram-3-fill text-primary fs-5" aria-hidden="true"></i>
                <div><div class="fw-bold small text-primary lh-1">Dörtlü Sarmal</div><div class="text-secondary fs-xs">Üniversite • Özel Sektör • STK • Kamu</div></div>
              </div>
            </div>
            <div class="small fw-medium" data-cooperation-caption><strong>Samsun Üniversitesi</strong> Öncülüğünde • <strong>KOSGEB</strong> Resmî Onaylı • <strong>Dörtlü Sarmal</strong> İş Birliği</div>
          </div>
        </div>
        <div class="tekmer-footer__bottom">
          <div class="container d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>© <span data-site-year>2026</span> Delta AI TEKMER. Tüm hakları saklıdır.</span>
            <span class="footer-credit">
              <span class="footer-credit__mark" aria-hidden="true"><svg viewBox="0 0 72 68" width="15" height="14" fill="none"><path d="M34.3 2.9 C35.1 1.5 36.9 1.5 37.7 2.9 L42.5 13.8 L20.7 53.5 H38.0 L32.2 64 H3.6 C1.8 64 0.8 62.1 1.7 60.5 Z" fill="#ffffff"/><path d="M45.7 19.6 L68.3 60.5 C69.2 62.1 68.2 64 66.4 64 H37.4 L43.2 53.5 H51.3 L38.2 29.6 Z" fill="#46ccff"/><polygon points="36,36.5 42.6,48.5 29.4,48.5" fill="#7ce4ff"/></svg></span>
              <span class="footer-credit__role">Tasarım &amp; Geliştirme</span>
              <span class="footer-credit__sep" aria-hidden="true">·</span>
              <span class="footer-credit__author" data-no-i18n>Hüseyin Orhan Kırtay</span>
            </span>
          </div>
        </div>
      </footer>
      <div class="modal fade" id="kvkkModal" tabindex="-1" aria-labelledby="kvkkModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-scrollable modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h2 class="modal-title h5 fw-bold" id="kvkkModalLabel">DELTA AI TEKMER — 6698 Sayılı KVKK Bilgilendirme (Özet)</h2>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Pencereyi kapat"></button>
            </div>
            <div class="modal-body small text-secondary">
              <p><strong>DELTA AI Yapay Zekâ ve Dijitalleşme Teknoloji Merkezi (TEKMER)</strong>, Samsun Üniversitesi öncülüğünde KOSGEB Teknoloji Merkezi Destek Programı kapsamında onaylanmış olup 2026 yılı sonunda Ballıca Kampüsü’nde faaliyete geçmesi hedeflenmektedir.</p>
              <p class="mb-0">Merkezin resmî kurumsal duyuruları ve iletişim kanalları <a href="https://samsun.edu.tr" target="_blank" rel="noopener noreferrer" class="fw-semibold">samsun.edu.tr</a> üzerinden paylaşılmaktadır. Ayrıntılı bilgilendirme için tam metni inceleyebilirsiniz.</p>
            </div>
            <div class="modal-footer">
              <a href="kvkk.html" class="btn btn-outline-primary btn-sm rounded-pill px-3">Tam Metne Git</a>
              <button type="button" class="btn btn-primary btn-sm rounded-pill px-4" data-bs-dismiss="modal">Anladım</button>
            </div>
          </div>
        </div>
      </div>
      <button type="button" id="backToTop" class="back-to-top" aria-label="Sayfanın başına dön"><svg class="back-to-top__ring" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><circle class="back-to-top__track" cx="24" cy="24" r="21.5" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2"/><circle class="back-to-top__arc" cx="24" cy="24" r="21.5" fill="none" stroke="#6cd6ff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="135.09" stroke-dashoffset="135.09"/></svg><i class="bi bi-arrow-up fs-5" aria-hidden="true"></i></button>`;
  }
}
