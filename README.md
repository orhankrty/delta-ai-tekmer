# DELTA AI TEKMER — Kurumsal Web Platformu

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)](#teknoloji-yığını)
[![CSS3](https://img.shields.io/badge/CSS3-Container_Queries_%26_Motion-1572B6?style=flat-square&logo=css3&logoColor=white)](#teknoloji-yığını)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#teknoloji-yığını)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9_Local_(LTR%2FRTL)-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](#teknoloji-yığını)
[![i18n](https://img.shields.io/badge/Diller-TR_%7C_EN_%7C_DE_%7C_AR_(RTL)-00A0E0?style=flat-square)](#çoklu-dil--arapça-rtl)
[![WCAG](https://img.shields.io/badge/Erişilebilirlik-WCAG_2.2_AA-15803D?style=flat-square)](#erişilebilirlik--responsive-mimari)

**DELTA AI Yapay Zekâ ve Dijitalleşme Teknoloji Merkezi (TEKMER)** için Samsun Üniversitesi’nin iki resmî duyurusundaki doğrulanmış verilere dayanan **13 sayfalık, build aracı gerektirmeyen (zero-build)** statik web platformu.

> **"Fikirden Girişime, Projeden Ticarileşmeye"** — Samsun Üniversitesi öncülüğünde, özel sektör ve sivil toplum kuruluşlarının iş birliğiyle KOSGEB tarafından onaylanan ve üç yıl boyunca 19,5 Milyon TL geri ödemesiz kuruluş desteğinden yararlanacak yapay zekâ ve dijitalleşme teknoloji merkezi.

---

## Öne Çıkan Özellikler

### Kurumsal & Soft-Kinetik Arayüz
- **Tek Kaynak Sayfa İskeleti (`shell.js`):** 13 sayfanın tamamında ortak üst bilgi çubuğu, buzlu cam efektli açılır menüler (`Kurumsal`, `Destekler` Mega-Menü, `Ekosistem`, `Dil Seçici`), masaüstü **hover-intent** koordinatörü, mobil offcanvas çekmecesi, alt bilgi ve KVKK modalları tek modülden yönetilir.
- **3 Fazlı Preloader & Birleşik VSync Hareket Motoru:** `frame-bus.js` tek VSync veri yolu, görünüm alanı dışındaki animasyonları uyutan `IntersectionObserver` kapısı, `Synaptic Neural Canvas v4` ve `html[data-motion="on"|"off"]` tek durum geçişi.
- **%100 Resmî `samsun.edu.tr` Verileri & Birebir Rektör Açıklamaları:** KOSGEB 19,5 Milyon TL kuruluş desteği, ilk 3 yılda 24 / 5 yılda 30 girişim ve en az 12 girişimin ölçeklenme hedefi, 5 çekirdek ihtisas alanı, 8 öncelikli dönüşüm sektörü, Rektör Prof. Dr. Mahmut Aydın’ın birebir açıklamaları ve etkileşimli Ekosistem Destek Rehberi.
- **Piksel-Simetrik İletişim & Ön Başvuru Deneyimi:** Ballıca Kampüsü konum haritası, doğrulanmış `samsun.edu.tr` duyuru bağlantıları, hızlı konu çipleri, otomatik taslak kayıtlı 3 adımlı ön bilgi formu ve IMask telefon maskelemesi.

### Ballıca Kampüsü Ekosistem Kokpiti & 360° Tur (`sanal-tur.html`)
- **Tek Ekrana Sığan Yatay Ekosistem Kokpiti:** Photo Sphere Viewer v5 + Three.js ile 8 bağlantılı ekosistem istasyonu (Karşılama & Ön Kuluçka, Fiziksel Çalışma Alanı, Yapay Zekâ & Büyük Veri Odağı, Millî Teknoloji & TEKNOFEST Köprüsü, Eğitim/Mentörlük/Mülkiyet, Dörtlü Sarmal & Sanayi Köprüsü, KOSGEB & Finansmana Erişim, Kuluçka Sonrası & Uluslararası Açılım).
- **Canlı FOV Radarlı İnteraktif SVG Harita:** Kameranın anlık bakış açısıyla (`yaw`) dönen görüş konisi, keşfedilen istasyon takibi (`X / 8 Keşfedildi`) ve haritadan tek tıkla geçiş.
- **Yüzen Cam Kontroller & Derin Bağlantı:** Canlı pusula derecesi, **Geniş Sinema Modu (`C`)**, 2.5D Sahne / 360° Küre geçişi (`M`), **Rehberli Tur**, doğrudan istasyon paylaşım linki (`?oda=milli-teknoloji`) ve kategori filtreli Görsel Arşiv (GLightbox).

### Site İçi Komut Merkezi (`Ctrl+K` / `/`)
- Ultra-soft ferah `<dialog>` top-layer animasyonu (`924px` iki sütunlu canlı önizleme), dil bazlı ön-normalize önbellek, alaka puanlama, XSS-güvenli `<mark>` eşleşme vurgusu, canlı kategori sayaçları, popüler ve son aramalar (`localStorage`).

### Çoklu Dil & Arapça RTL
- **4 Tam Dil Desteği:** Türkçe (`TR`), İngilizce (`EN`), Almanca (`DE`) ve Arapça (`AR`).
- **Tam Sözlük Eşitliği:** Dinamik sayaç (ondalıklı `19,5 M ₺` dahil), form, arama, pusula ve 360° tur anons kurallarıyla tüm 13 sayfada **0 çeviri sızıntısı**.
- **Sıfır Flaşlı Yerel RTL Geçişi:** `<head>` içinde çalışan senkron `boot.js` betiği, Arapça seçiliyse ilk boyamadan önce yerel `bootstrap.rtl.min.css` paketini ve `dir="rtl"` + `Cairo` tipografisini devreye alır.

### Erişilebilirlik & Responsive Mimari
- **WCAG 2.2 AA & Canlı Erişilebilirlik Paneli:** Hareketi Azalt (`data-motion="off"`), Yüksek Kontrast (`WCAG AAA`), 3 kademeli metin ölçeği (`A` / `A+` / `A++`), atlama bağlantısı (`skip-link`) ve `aria-live` anons bölgesi.
- **Çoklu Cihaz Uyumluluğu (`320px → 1920px+`):** Bileşen bazlı `@container` sorguları, `dvh` yükseklikler, `viewport-fit=cover` + `env(safe-area-inset-*)`, `@media (pointer: coarse)` altında `44×44px` dokunmatik hedefler ve RTL-duyarlı kenar-solmalı yatay kaydırma şeritleri.
- **Arındırılmış Kod Disiplini:** Tüm proje HTML, özel CSS, özel JS, SVG ve `robots.txt` dosyalarında **0 yorum satırı**, **0 inline `style="..."`** ve **0 çalıştırılabilir inline `<script>`** (yalnızca bildirimsel SEO JSON-LD ve `importmap` blokları korunur).

---

## Sayfa Haritası (13 Sayfa)

| Sayfa | Kapsam & Öne Çıkan Bileşenler |
|---|---|
| `index.html` | Hero slider (Swiper v14), sinir ağı canvas arka planı, 9'lu 3D flip destek kartları, Ekosistem Destek Rehberi, 4'lü Bento, çift marquee, resmî duyurular |
| `biz-kimiz.html` | Samsun Üniversitesi & KOSGEB kurumsal kimliği, Dörtlü Sarmal modeli, 8 dönüşüm sektörü, Rektör Prof. Dr. Mahmut Aydın’ın birebir açıklamaları ve 19,5 Milyon TL destek kapsamı |
| `yonetim-kurulu.html` | Dörtlü Sarmal yönetişim temsil yapısı (Samsun Üniversitesi / Prof. Dr. Mahmut Aydın, Özel Sektör, STK, KOSGEB) |
| `degerlendirme-kurulu.html` | 6 hedef kitle grubu, çekirdek ihtisas/destek süreçleri ve fikirden ticarileşmeye 4 dönüşüm aşaması |
| `hizmetlerimiz.html` | Sabit kenar-solmalı kategori şeridi, hedef bulucu, 9 bütüncül destek alanı ve GLightbox görsel inceleme |
| `programlarimiz.html` | Ön kuluçka, kuluçka, Yapay Zekâ İhtisası, Millî Teknoloji & TEKNOFEST, eğitim-mentörlük, kuluçka sonrası açılım ve `FAQPage` JSON-LD |
| `is-birligi-agi.html` | Dörtlü Sarmal & İş Birliği Ağı, büyüme aşaması rehberi, KOSGEB 5 yıllık hedefleri ve 6 paydaş kanalı |
| `firmalar.html` | 5 çekirdek ihtisas alanı ve 8 öncelikli dönüşüm sektörü (13 gerçek odak kartı, oransal çubuk ve anlık arama) |
| `sanal-tur.html` | 8 istasyonlu Ballıca Kampüsü Ekosistem Kokpiti, canlı FOV radarlı SVG harita, Geniş Sinema Modu, 360° küre ve görsel arşiv |
| `basvuru.html` | 3 adımlı ilerleme ve taslak takipli ön bilgi formu, IMask telefon maskesi, KVKK ve Aydınlatma modalları |
| `iletisim.html` | Ballıca Kampüsü konumu, resmî `samsun.edu.tr` duyuru kartları, hızlı konu çipleri, harita ve iletişim formu |
| `kvkk.html` | 6698 sayılı KVKK bilgilendirme metni, canlı okuma ilerlemesi, madde arama ve yazdırma desteği |
| `404.html` | Markalı 404 yönlendirme sayfası, satır içi akıllı arama ve hızlı erişim kartları |

---

## Teknoloji Yığını

| Katman | Teknoloji / Sürüm | Kullanım |
|---|---|---|
| **Çekirdek** | HTML5, CSS3, Vanilla JS (ES Modules) | Build adımı olmadan doğrudan tarayıcıda çalışır |
| **CSS Çatısı** | **Bootstrap v5.3.9 (Yerel)** | `assets/vendor/bootstrap/` (LTR + RTL CSS & JS bundle) |
| **360° Ekosistem Turu** | Photo Sphere Viewer `v5.15.1` + Three.js `0.185.1` | `sanal-tur.html` üzerinde `importmap` ile yüklenir |
| **Medya & Görsel** | Swiper `v14.5.0`, GLightbox `v3.3.1` | Hero vitrin ve görsel inceleme kutusu |
| **Form & İkon** | IMask `v7.6.1`, Bootstrap Icons `v1.13.2` | Telefon maskeleme ve vektör ikon seti |
| **Tipografi** | `Poppins` & `Cairo` (Yerel, `assets/vendor/fonts/`) | Latin dilleri için Poppins, Arapça RTL için dinamik Cairo |

---

## Güvenlik

- **Yerel kütüphaneler:** Tüm kütüphane ve fontlar sabit sürümle `assets/vendor/` altındadır. Dışarıya yalnızca `iletisim.html` üzerindeki OpenStreetMap haritası bağlanır.
- **Bütünlük (SRI):** Kütüphane dosyaları SHA-384 özetiyle doğrulanır. `assets/vendor/` içindeki bir CSS veya JS dosyası değişirse HTML'deki, `importmap` içindeki, `boot.js` ve `i18n.js` dosyalarındaki özeti de yenilenmelidir. `sanal-tur.html` içindeki `importmap` değişirse aynı sayfanın CSP satırındaki özet de yenilenmelidir.
- **İçerik politikası (CSP):** Her sayfanın `<head>` bölümündedir. Yeni bir dış kaynak veya form gönderim adresi eklenirse buraya da yazılmalıdır.
- **Başvuru taslağı:** Tarayıcıda AES-256-GCM ile şifreli saklanır (`assets/js/core/draft-vault.js`).

**Yayına alırken** sunucuda HTTPS (TLS 1.3) açılmalı ve şu başlıklar eklenmelidir:

```
Strict-Transport-Security: max-age=31536000
Content-Security-Policy: frame-ancestors 'none'
X-Content-Type-Options: nosniff
```

---

## Hızlı Kurulum ve Yerel Çalıştırma

> [!IMPORTANT]
> Proje modern **ES Modülleri** (`<script type="module">`) ve `importmap` kullandığından, `index.html` dosyasına doğrudan çift tıklamak (`file://`) tarayıcı CORS politikası nedeniyle modülleri engeller. Lütfen yerel bir HTTP sunucusu üzerinden açın.

```bash
python -m http.server 8080
```
Tarayıcıda **`http://localhost:8080`** adresini açın.
