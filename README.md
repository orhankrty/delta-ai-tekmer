# Delta AI TEKMER — Kurumsal Web Platformu

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)](#teknoloji-yığını)
[![CSS3](https://img.shields.io/badge/CSS3-Container_Queries_%26_Motion-1572B6?style=flat-square&logo=css3&logoColor=white)](#teknoloji-yığını)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#teknoloji-yığını)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9_Local_(LTR%2FRTL)-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](#teknoloji-yığını)
[![i18n](https://img.shields.io/badge/Diller-TR_%7C_EN_%7C_DE_%7C_AR_(RTL)-00A0E0?style=flat-square)](#çoklu-dil--arapça-rtl)
[![WCAG](https://img.shields.io/badge/Erişilebilirlik-WCAG_2.2_AA-15803D?style=flat-square)](#erişilebilirlik--responsive-mimari)

**Delta AI Teknoloji Geliştirme Merkezi (Delta AI TEKMER)** için kurumsal ciddiyet ile modern, akıcı ve etkileşimli arayüz mimarisini bir araya getiren **13 sayfalık, build aracı gerektirmeyen (zero-build)** statik web platformu.

> **"Yeni Dünyada Yerinizi Alın"** — KOSGEB İŞGEM/TEKMER programı ve 5746 sayılı Kanun Ar-Ge teşvikleriyle girişimcileri, akademisyenleri ve yatırımcıları Ballıca Kampüsü'nde buluşturan dijital vitrin.

---

## Öne Çıkan Özellikler

### Kurumsal & Soft-Kinetik Arayüz
- **Tek Kaynak Sayfa İskeleti (`shell.js`):** 13 sayfanın tamamında ortak üst bilgi çubuğu, buzlu cam efektli ve `180°` dönen chevron ikonlu modern açılır menüler (`Kurumsal`, `İmkânlar` Mega-Menü, `Ekosistem`, `Dil Seçici`), masaüstü **hover-intent** koordinatörü, mobil offcanvas çekmecesi, alt bilgi ve KVKK modalları tek modülden yönetilir.
- **Markalı Orbital Preloader & Akıcı Hareket Motoru:** İlk ziyarette `0% → 100%` ilerlemeli orbital açılış ekranı, görünüm alanı dışındaki animasyonları uyutan `IntersectionObserver` kapısı, `WeakMap` önbellekli tek birleşik imleç koordinatörü ve `html[data-motion="on"|"off"]` tek durum geçişi.
- **5746 Sayılı Kanun Teşvik Simülatörü:** Personel sayısı ve eğitim düzeyine (Lisans `%80`, Yüksek Lisans `%90`, Doktora `%95`) göre gelir vergisi stopajı, `%50` SGK işveren desteği ve `%100` Ar-Ge indirimi avantajlarını canlı hesaplar.
- **Piksel-Simetrik İletişim & Başvuru Deneyimi:** Türkiye saatine (`Europe/Istanbul`) göre canlı **Şu An Açık / Mesai Dışı** göstergesi, tek tıkla kopyalama + toast bildirimi, hızlı konu çipleri (`?konu=ziyaret` URL ön-seçim destekli), etkileşim sonrası `:user-invalid` doğrulama ve IMask telefon maskelemesi.

### Etkileşimli 360° Sanal Ofis Turu (`sanal-tur.html`)
- **Fotogerçekçi 360° Küresel Sahne:** Photo Sphere Viewer v5 + Three.js ile 8 bağlantılı kampüs alanı (Lobi, Ortak Çalışma, Kiralık Ofisler, FabLab, Etkinlik Salonu, Toplantı Salonları, Podcast Stüdyosu, Teras & Kafeterya).
- **Canlı FOV Radarlı İnteraktif SVG Kat Planı:** Kameranın anlık bakış açısıyla (`yaw`) gerçek zamanlı dönen cyan görüş konisi, ziyaret edilen mekân takibi (`X / 8 Keşfedildi`) ve kat planından tek tıkla oda geçişi.
- **Yüzen Cam Kontroller & Derin Bağlantı:** Canlı pusula derecesi, **Oto-Dönüş**, 8 odayı sırayla gezen **Rehberli Tur**, doğrudan oda paylaşım linki (`?oda=fablab`), dokunmatik film şeridi ve kategori adetli kurumsal Medya Galerisi (GLightbox).

### Site İçi Hızlı Arama (`Ctrl+K` / `/`)
- Doğal `<dialog>` top-layer animasyonu (`@starting-style` + `transition-behavior: allow-discrete`), dil bazlı ön-normalize önbellek, alaka puanlama, XSS-güvenli `<mark>` eşleşme vurgusu, canlı kategori sayaçları, popüler ve son aramalar (`localStorage`).

### Çoklu Dil & Arapça RTL
- **4 Tam Dil Desteği:** Türkçe (`TR`), İngilizce (`EN`), Almanca (`DE`) ve Arapça (`AR`).
- **1.367 Anahtarlı Tam Sözlük Eşitliği:** Dinamik sayaç, form, arama, pusula ve 360° tur anons kurallarıyla tüm 13 sayfada **0 çeviri sızıntısı**.
- **Sıfır Flaşlı Yerel RTL Geçişi:** `<head>` içinde çalışan senkron `boot.js` betiği, Arapça seçiliyse ilk boyamadan önce yerel `bootstrap.rtl.min.css` paketini ve `dir="rtl"` + `Cairo` tipografisini devreye alır.

### Erişilebilirlik & Responsive Mimari
- **WCAG 2.2 AA & Canlı Erişilebilirlik Paneli:** Hareketi Azalt (`data-motion="off"`), Yüksek Kontrast (`WCAG AAA`), 3 kademeli metin ölçeği (`A` / `A+` / `A++`), atlama bağlantısı (`skip-link`) ve `aria-live` anons bölgesi.
- **Çoklu Cihaz Uyumluluğu (`320px → 1920px+`):** Bileşen bazlı `@container` sorguları, `dvh` yükseklikler, `viewport-fit=cover` + `env(safe-area-inset-*)`, `@media (pointer: coarse)` altında `44×44px` dokunmatik hedefler ve RTL-duyarlı kenar-solmalı yatay kaydırma şeritleri.
- **Arındırılmış Kod Disiplini:** Tüm proje HTML, özel CSS ve özel JS dosyalarında **0 yorum satırı**, **0 inline `style="..."`** ve **0 çalıştırılabilir inline `<script>`** (yalnızca bildirimsel SEO JSON-LD ve `importmap` blokları korunur).

---

## Sayfa Haritası (13 Sayfa)

| Sayfa | Kapsam & Öne Çıkan Bileşenler |
|---|---|
| `index.html` | Hero slider (Swiper v14), tsParticles arka plan, 9'lu 3D flip hizmet kartları, 5746 teşvik simülatörü, ekosistem akış bandı, bülten |
| `biz-kimiz.html` | Kurumsal hikâye, misyon/vizyon, 5746 & KOSGEB mevzuat rehberi ve etkileşimli teşvik simülatörü |
| `yonetim-kurulu.html` | Yönetim Kurulu profil kartları (otomatik SVG monogram destekli) |
| `degerlendirme-kurulu.html` | Akademik ve sektörel Değerlendirme & Seçici Kurul yapısı |
| `hizmetlerimiz.html` | Sabit kenar-solmalı kategori şeridi, 9 fiziksel hizmet alanı ve GLightbox görsel inceleme |
| `programlarimiz.html` | Ön kuluçka, hızlandırma, mentorluk programları, duyuru akışı ve `FAQPage` JSON-LD |
| `leap.html` | LEAP & Invest-Up Samsun yatırımcı ağı, fon/yatırımcı profilleri ve etkinlik sayaçları |
| `firmalar.html` | Canlı sektör filtreli ve anlık aramalı yerleşik girişim rehberi |
| `sanal-tur.html` | 8 mekanlı 360° sanal ofis turu, canlı FOV radarlı SVG kat planı, rehberli oto-tur ve medya galerisi |
| `basvuru.html` | 3 adımlı ilerleme takipli girişim ön başvuru formu, IMask telefon maskesi, KVKK ve Aydınlatma modalları |
| `iletisim.html` | Piksel-simetrik iletişim kartları, canlı kampüs mesai durumu, hızlı konu çipleri, harita ve ulaşım rehberi |
| `kvkk.html` | 6698 sayılı KVKK aydınlatma metinleri, masaüstü ScrollSpy & mobil yatay atlama içindekiler çubuğu |
| `404.html` | Markalı orbital 404 yönlendirme sayfası, site içi arama tetikleyicisi ve hızlı erişim kartları |

---

## Teknoloji Yığını

| Katman | Teknoloji / Sürüm | Kullanım |
|---|---|---|
| **Çekirdek** | HTML5, CSS3, Vanilla JS (ES Modules) | Build adımı olmadan doğrudan tarayıcıda çalışır |
| **CSS Çatısı** | **Bootstrap v5.3.9 (Yerel)** | `assets/css/bootstrap-5.3.9-dist/` (LTR + RTL CSS & JS bundle, 0 CDN) |
| **360° Sanal Tur** | Photo Sphere Viewer `v5.15.1` + Three.js `0.185.1` | `sanal-tur.html` üzerinde `importmap` ile yüklenir |
| **Medya & Görsel** | Swiper `v14`, GLightbox, tsParticles `v4` | Hero vitrin, fotoğraf/video kutusu ve parçacık ağı |
| **Form & İkon** | IMask `v7.6.1`, Bootstrap Icons `v1.13.2` | Telefon maskeleme ve vektör ikon seti |
| **Tipografi** | Google Fonts — `Poppins` & `Cairo` | Latin dilleri için Poppins, Arapça RTL için dinamik Cairo |

---

## Klasör Mimarisi

```text
delta-ai-tekmer/
├── index.html, biz-kimiz.html, yonetim-kurulu.html,
│   degerlendirme-kurulu.html, hizmetlerimiz.html,
│   programlarimiz.html, leap.html, firmalar.html,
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
    │   ├── core/             # site-config.js, utils.js
    │   ├── data/             # boards, companies, leap, media, programs, search-index, services, tour-scenes
    │   ├── i18n/             # en.js, de.js, ar.js (1.367 anahtar tam eşitlik)
    │   ├── modules/          # shell, preloader, i18n, site-search, virtual-tour, gallery, forms,
    │   │                     # kinetic, motion, ambient-canvas, a11y-toolbar, boards, directory,
    │   │                     # flip-cards, hero, incentives, particles
    │   └── pages/            # home.js, corporate.js, services.js, programs.js, leap.js
    ├── images/               # brand/ (SVG logolar, favicon, orbital), hero/, services/
    └── media/                # 360/README.md ve videos/README.md (gerçek çekim rehberleri)
```

---

## Hızlı Kurulum ve Yerel Çalıştırma

> [!IMPORTANT]
> Proje modern **ES Modülleri** (`<script type="module">`) ve `importmap` kullandığından, `index.html` dosyasına dosya yöneticisinden doğrudan çift tıklamak (`file://`) tarayıcı CORS politikası nedeniyle modülleri engeller. Lütfen aşağıdaki yöntemlerden biriyle yerel HTTP sunucusu üzerinden açın.

### Seçenek 1 — Python 3 (Ek kurulum gerektirmez)
```bash
git clone https://github.com/orhankrty/delta-ai-tekmer.git
cd delta-ai-tekmer
python -m http.server 8080
```
Tarayıcıda **`http://localhost:8080`** adresini açın.

### Seçenek 2 — Node.js (`serve`)
```bash
npx serve .
```

### Seçenek 3 — VS Code Live Server
Projeyi VS Code ile açın, **Live Server** eklentisiyle `index.html` üzerinde sağ tıklayıp **"Open with Live Server"** seçeneğini kullanın.

---

## Klavye Kısayolları

| Kısayol | İşlev |
|---|---|
| `Ctrl + K` / `Cmd + K` veya `/` | Site içi hızlı arama penceresini açar / kapatır |
| `↑` / `↓` ve `Enter` | Arama sonuçları arasında gezinir ve seçili sayfayı açar |
| `[` ve `]` (`sanal-tur.html`) | 360° sanal turda önceki / sonraki mekâna geçer |
| `Boşluk` (`sanal-tur.html`) | 360° panoramik oto-dönüşü başlatır / durdurur |
| `F` (`sanal-tur.html`) | 360° görüntüleyiciyi tam ekran moduna alır |
| `Esc` | Açık arama, modal, açılır menü veya preloader'ı kapatır |

---

## İçerik, Tema ve Medya Özelleştirme

Tüm iletişim bilgileri, veri dizileri, renk tokenları ve gerçek 360° çekim / video entegrasyon adımları merkezi olarak belgelenmiştir:
- Genel içerik & tema rehberi: [CONTENT-GUIDE.md](CONTENT-GUIDE.md)
- Kurumsal iletişim & sosyal medya ayarları: `assets/js/core/site-config.js`
- Gerçek 360° çekim ekleme: [assets/media/360/README.md](assets/media/360/README.md)
- Tanıtım videosu ekleme: [assets/media/videos/README.md](assets/media/videos/README.md)

---

## Kalite ve Doğrulama Özeti

- **Responsive Kapsam:** 13 sayfa × 5 ekran boyutu (`360px`, `390px`, `768px`, `1024px`, `1440px`) canlı tarayıcı testinde **0 yatay taşma**.
- **Çoklu Dil Bütünlüğü:** 13 sayfa × 4 dil (`TR`, `EN`, `DE`, `AR` RTL) taramasında **0 JavaScript hatası**, **0 HTTP 404** ve **0 çeviri sızıntısı**.
- **Kod Hijyeni:** Tüm JS dosyaları `node --check` doğrulamasından geçer; tüm proje HTML/CSS/JS dosyalarında **0 yorum satırı**, **0 inline CSS** ve **0 çalıştırılabilir inline JS** bulunur.
