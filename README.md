# DELTA AI TEKMER — Kurumsal Web Platformu

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)](#teknoloji-yığını)
[![CSS3](https://img.shields.io/badge/CSS3-Container_Queries_%26_Motion-1572B6?style=flat-square&logo=css3&logoColor=white)](#teknoloji-yığını)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#teknoloji-yığını)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9_Local_(LTR%2FRTL)-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](#teknoloji-yığını)
[![i18n](https://img.shields.io/badge/Diller-TR_%7C_EN_%7C_DE_%7C_AR_(RTL)-00A0E0?style=flat-square)](#çoklu-dil--arapça-rtl)
[![WCAG](https://img.shields.io/badge/Erişilebilirlik-WCAG_2.2_AA-15803D?style=flat-square)](#erişilebilirlik--responsive-mimari)

**DELTA AI Yapay Zekâ ve Dijitalleşme Teknoloji Merkezi (TEKMER)** için kurumsal ciddiyet ile modern, akıcı ve etkileşimli arayüz mimarisini bir araya getiren **13 sayfalık, build aracı gerektirmeyen (zero-build)** statik web platformu.

> **"Fikirden Girişime, Projeden Ticarileşmeye"** — Samsun Üniversitesi öncülüğünde, KOSGEB resmî onayı ve 19,5 Milyon TL kuruluş desteğiyle Ballıca Kampüsü’nde kurulan yapay zekâ ve dijitalleşme teknoloji merkezi.

---

## Öne Çıkan Özellikler

### Kurumsal & Soft-Kinetik Arayüz
- **Tek Kaynak Sayfa İskeleti (`shell.js`):** 13 sayfanın tamamında ortak üst bilgi çubuğu, buzlu cam efektli ve `180°` dönen chevron ikonlu modern açılır menüler (`Kurumsal`, `Destekler` Mega-Menü, `Ekosistem`, `Dil Seçici`), masaüstü **hover-intent** koordinatörü, mobil offcanvas çekmecesi, alt bilgi ve KVKK modalları tek modülden yönetilir.
- **3 Fazlı Preloader & Birleşik VSync Hareket Motoru:** `frame-bus.js` tek VSync veri yolu, görünüm alanı dışındaki animasyonları uyutan `IntersectionObserver` kapısı, `Synaptic Neural Canvas v4`, `tsParticles` ve `html[data-motion="on"|"off"]` tek durum geçişi.
- **Dörtlü Sarmal, 5746 Simülatörü & Resmî Veriler:** KOSGEB 19,5 Milyon TL kuruluş desteği, ilk 3 yılda 24 / 5 yılda 30 girişim ve 12+ ölçeklenme hedefi, 8 öncelikli dönüşüm sektörü, Rektör Prof. Dr. Mahmut Aydın’ın resmî değerlendirmesi ve canlı 5746 teşvik simülatörü.
- **Piksel-Simetrik İletişim & Başvuru Deneyimi:** Türkiye saatine (`Europe/Istanbul`) göre canlı **Şu An Açık / Mesai Dışı** göstergesi, tek tıkla kopyalama + toast bildirimi, hızlı konu çipleri (`?konu=ziyaret`), otomatik taslak kayıtlı 3 adımlı başvuru formu ve IMask telefon maskelemesi.

### Ballıca Kampüsü Ekosistem Kokpiti & 360° Tur (`sanal-tur.html`)
- **Tek Ekrana Sığan Yatay Ekosistem Kokpiti:** Photo Sphere Viewer v5 + Three.js ile 8 bağlantılı ekosistem istasyonu (Karşılama & 5746 Danışma, Minimal Çalışma Alanı, Yapay Zekâ & Büyük Veri, Millî Teknoloji & TEKNOFEST, Eğitim & Mentörlük, Dörtlü Sarmal & Sanayi, KOSGEB & Finansman Erişimi, Kuluçka Sonrası & Global Açılım).
- **Canlı FOV Radarlı İnteraktif SVG Harita:** Kameranın anlık bakış açısıyla (`yaw`) dönen görüş konisi, keşfedilen istasyon takibi (`X / 8 Keşfedildi`) ve haritadan tek tıkla geçiş.
- **Yüzen Cam Kontroller & Derin Bağlantı:** Canlı pusula derecesi, **Geniş Sinema Modu (`C`)**, 2.5D Sahne / 360° Küre geçişi (`M`), **Rehberli Tur**, doğrudan istasyon paylaşım linki (`?oda=milli-teknoloji`) ve kategori filtreli Medya Arşivi (GLightbox).

### Site İçi Komut Merkezi (`Ctrl+K` / `/`)
- Ultra-soft ferah `<dialog>` top-layer animasyonu (`924px` iki sütunlu canlı önizleme), dil bazlı ön-normalize önbellek, alaka puanlama, XSS-güvenli `<mark>` eşleşme vurgusu, canlı kategori sayaçları, popüler ve son aramalar (`localStorage`).

### Çoklu Dil & Arapça RTL
- **4 Tam Dil Desteği:** Türkçe (`TR`), İngilizce (`EN`), Almanca (`DE`) ve Arapça (`AR`).
- **Tam Sözlük Eşitliği:** Dinamik sayaç (ondalıklı `19,5 M ₺` dahil), form, arama, pusula ve 360° tur anons kurallarıyla tüm 13 sayfada **0 çeviri sızıntısı**.
- **Sıfır Flaşlı Yerel RTL Geçişi:** `<head>` içinde çalışan senkron `boot.js` betiği, Arapça seçiliyse ilk boyamadan önce yerel `bootstrap.rtl.min.css` paketini ve `dir="rtl"` + `Cairo` tipografisini devreye alır.

### Erişilebilirlik & Responsive Mimari
- **WCAG 2.2 AA & Canlı Erişilebilirlik Paneli:** Hareketi Azalt (`data-motion="off"`), Yüksek Kontrast (`WCAG AAA`), 3 kademeli metin ölçeği (`A` / `A+` / `A++`), atlama bağlantısı (`skip-link`) ve `aria-live` anons bölgesi.
- **Çoklu Cihaz Uyumluluğu (`320px → 1920px+`):** Bileşen bazlı `@container` sorguları, `dvh` yükseklikler, `viewport-fit=cover` + `env(safe-area-inset-*)`, `@media (pointer: coarse)` altında `44×44px` dokunmatik hedefler ve RTL-duyarlı kenar-solmalı yatay kaydırma şeritleri.
- **Arındırılmış Kod Disiplini:** Tüm proje HTML, özel CSS ve özel JS dosyalarında **0 yorum satırı**, **0 inline `style="..."`** ve **0 çalıştırılabilir inline `<script>`** (yalnızca bildirimsel SEO JSON-LD ve `importmap` blokları korunur).

---

## Sayfa Haritası (13 Sayfa)

| Sayfa | Kapsam & Öne Çıkan Bileşenler |
|---|---|
| `index.html` | Hero slider (Swiper v14), tsParticles arka plan, çoklu sayfaya yönlenen 9'lu 3D flip destek kartları, 5746 simülatörü, 4'lü Bento, çift marquee, bülten |
| `biz-kimiz.html` | Resmî Samsun Üniversitesi & KOSGEB hikâyesi, Dörtlü Sarmal modeli, 8 dönüşüm sektörü, Rektör Prof. Dr. Mahmut Aydın mesajı ve 5746 mevzuat rehberi |
| `yonetim-kurulu.html` | Dörtlü Sarmal odaklı Yönetim Kurulu profil kartları (otomatik SVG monogram destekli) |
| `degerlendirme-kurulu.html` | Akademik, KOSGEB ve sektörel Değerlendirme & Seçici Kurul yapısı ve interaktif puanlama ağırlıkları |
| `hizmetlerimiz.html` | Sabit kenar-solmalı kategori şeridi, hedef bulucu, 9 bütüncül destek alanı ve GLightbox görsel inceleme |
| `programlarimiz.html` | Ön kuluçka, kuluçka, Yapay Zekâ Lab, Millî Teknoloji & TEKNOFEST, eğitim-mentörlük, global ölçeklenme ve `FAQPage` JSON-LD |
| `is-birligi-agi.html` | Dörtlü Sarmal, Finansmana Erişim & Ölçeklenme Ağı, büyüme aşaması rehberi, KOSGEB 5 yıllık hedefleri ve 6 paydaş kanalı |
| `firmalar.html` | Canlı sektör paylaşım çubuklu ve anlık aramalı 8 dönüşüm sektörü girişim rehberi |
| `sanal-tur.html` | 8 istasyonlu Ballıca Kampüsü Ekosistem Kokpiti, canlı FOV radarlı SVG harita, Geniş Sinema Modu, 360° küre ve medya arşivi |
| `basvuru.html` | 3 adımlı ilerleme ve taslak takipli girişim ön başvuru formu, IMask telefon maskesi, KVKK ve Aydınlatma modalları |
| `iletisim.html` | Piksel-simetrik iletişim kartları, canlı kampüs mesai durumu, hızlı konu çipleri, harita ve ulaşım rehberi |
| `kvkk.html` | 6698 sayılı KVKK aydınlatma metinleri, canlı okuma ilerlemesi, madde arama ve yazdırma desteği |
| `404.html` | Markalı 404 yönlendirme sayfası, satır içi akıllı arama ve hızlı erişim kartları |

---

## Teknoloji Yığını

| Katman | Teknoloji / Sürüm | Kullanım |
|---|---|---|
| **Çekirdek** | HTML5, CSS3, Vanilla JS (ES Modules) | Build adımı olmadan doğrudan tarayıcıda çalışır |
| **CSS Çatısı** | **Bootstrap v5.3.9 (Yerel)** | `assets/css/bootstrap-5.3.9-dist/` (LTR + RTL CSS & JS bundle, 0 CDN) |
| **360° Ekosistem Turu** | Photo Sphere Viewer `v5.15.1` + Three.js `0.185.1` | `sanal-tur.html` üzerinde `importmap` ile yüklenir |
| **Medya & Görsel** | Swiper `v14`, GLightbox, tsParticles `v4` | Hero vitrin, fotoğraf/video kutusu ve parçacık ağı |
| **Form & İkon** | IMask `v7.6.1`, Bootstrap Icons `v1.13.2` | Telefon maskeleme ve vektör ikon seti |
| **Tipografi** | Google Fonts — `Poppins` & `Cairo` | Latin dilleri için Poppins, Arapça RTL için dinamik Cairo |

---

## Klasör Mimarisi

```text
delta-ai-tekmer/
├── index.html, biz-kimiz.html, yonetim-kurulu.html,
│   degerlendirme-kurulu.html, hizmetlerimiz.html,
│   programlarimiz.html, is-birligi-agi.html, firmalar.html,
│   sanal-tur.html, basvuru.html, iletisim.html,
│   kvkk.html, 404.html
├── robots.txt, sitemap.xml, site.webmanifest
├── README.md, CONTENT-GUIDE.md
└── assets/
    ├── css/
    │   ├── bootstrap-5.3.9-dist/
    │   │   ├── css/ (bootstrap.min.css, bootstrap.rtl.min.css)
    │   │   └── js/  (bootstrap.bundle.min.js)
    │   ├── core.css          # Tokenlar, temel stiller, preloader, RTL, touch & hscroll
    │   ├── layout.css        # Topbar, buzlu cam açılır menüler, arama, footer, toast
    │   ├── components.css    # Kartlar, 3D flip, 5746 simülatörü, rozet ve butonlar
    │   ├── motion.css        # Tek durumlu (data-motion) animasyon ve kinetik efektler
    │   └── pages/            # corporate.css, forms.css, home.css, services.css, tour-media.css
    ├── js/
    │   ├── boot.js           # İlk boyama öncesi senkron tema, hareket, dil & RTL önyükleyici
    │   ├── main.js           # Uygulama giriş noktası, hover-intent, kopyala, bülten
    │   ├── core/             # site-config.js, frame-bus.js, utils.js
    │   ├── data/             # boards, companies, ecosystem-network, media, programs, search-index, services, tour-scenes
    │   ├── i18n/             # en.js, de.js, ar.js (tam anahtar eşitliği)
    │   ├── modules/          # shell, preloader, i18n, site-search, virtual-tour, gallery, forms,
    │   │                     # kinetic, motion, ambient-canvas, a11y-toolbar, boards, directory,
    │   │                     # flip-cards, hero, incentives, particles
    │   └── pages/            # home.js, corporate.js, services.js, programs.js, ecosystem-network.js
    ├── images/               # brand/ (SVG logolar, favicon, orbital), hero/, services/
    └── media/                # 360/README.md ve videos/README.md (gerçek çekim rehberleri)
```

---

## Hızlı Kurulum ve Yerel Çalıştırma

> [!IMPORTANT]
> Proje modern **ES Modülleri** (`<script type="module">`) ve `importmap` kullandığından, `index.html` dosyasına dosya yöneticisinden doğrudan çift tıklamak (`file://`) tarayıcı CORS politikası nedeniyle modülleri engeller. Lütfen yerel bir HTTP sunucusu üzerinden açın.

```bash
python -m http.server 8080
```
Tarayıcıda **`http://localhost:8080`** adresini açın.

---

## Klavye Kısayolları

| Kısayol | İşlev |
|---|---|
| `Ctrl + K` / `Cmd + K` veya `/` | Site içi Komut Merkezini açar / kapatır |
| `↑` / `↓`, `Tab` ve `Enter` | Arama sonuçları ve kategoriler arasında gezinir |
| `[` ve `]` (`sanal-tur.html`) | Ekosistem kokpitinde önceki / sonraki istasyona geçer |
| `C` / `M` (`sanal-tur.html`) | Geniş sinema modu ve 2.5D Sahne / 360° Küre geçişi |
| `Boşluk` / `F` (`sanal-tur.html`) | Rehberli tur ve tam ekran görünüm |
| `Esc` | Açık arama, modal, açılır menü veya preloader'ı kapatır |
