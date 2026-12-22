# DELTA AI TEKMER — İçerik, Veri & Tema Güncelleme Kılavuzu (`CONTENT-GUIDE`)

Bu proje **resmî Samsun Üniversitesi & KOSGEB verilerini tek merkezden yönetmek** ve **marka renklerini tek dosyadan değiştirebilmek** için modüler veri & tasarım token mimarisiyle kodlanmıştır.

---

## 1. Resmî Kaynak, Konum ve Metrik Güncelleme
Tüm sayfalardaki üst bar, alt bilgi, konum, resmî bağlantılar, iş birliği rozetleri ve 4 temel metrik (`19,5 M ₺`, `24`, `30`, `12+`) tek dosyadan yönetilir:
- **Dosya:** `assets/js/core/site-config.js`
- Değiştirilebilir alanlar: `brand`, `officialSources`, `contact`, `socials`, `cooperation`, `metrics`, `ecosystemStrip`.

## 2. Sayfa Veri Manifestleri (`assets/js/data/`)
| Dosya | Hangi İçeriği Yönetir? |
|---|---|
| `assets/js/data/services.js` | Ana sayfa 9'lu 3D flip destek kartları + `hizmetlerimiz.html` tam içerikleri |
| `assets/js/data/boards.js` | `yonetim-kurulu.html` Dörtlü Sarmal yönetişim temsili + `degerlendirme-kurulu.html` 6 hedef kitle ve 6 ihtisas/destek süreci |
| `assets/js/data/companies.js` | `firmalar.html` 5 çekirdek ihtisas alanı ve 8 öncelikli dönüşüm sektörü dizini (13 kart) |
| `assets/js/data/programs.js` | `programlarimiz.html` 6 süreç başlığı, SSS ve ana sayfa resmî `samsun.edu.tr` duyuruları |
| `assets/js/data/ecosystem-network.js` | `is-birligi-agi.html` Dörtlü Sarmal paydaş kanalları ve KOSGEB 5 yıllık hedefleri |
| `assets/js/data/tour-scenes.js` | `sanal-tur.html` 8 istasyonlu Ballıca Kampüsü Ekosistem Kokpiti sahneleri, bağlantıları ve bilgi noktaları |
| `assets/js/data/media.js` | `sanal-tur.html` görsel arşiv kayıtları |

## 3. 360° Çekimler & Görselleri Değiştirme
- **360° Panoramalar:** `assets/media/360/README.md`
- **Video:** `assets/video/` (kaynağı `video-studio/`)
- **Fotoğraflar:** `assets/images/campus/` (küçük boyutları `thumbs/`) ve `assets/images/board/` altındaki görselleri değiştirerek güncelleyebilirsiniz.

## 4. Marka Renklerini & Temayı Değiştirme (Tek Dosya)
- **Dosya:** `assets/css/core.css`
- `--tekmer-primary`, `--tekmer-primary-rgb`, `--tekmer-accent`, `--tekmer-accent-rgb` ve `--tekmer-grad-*` değişkenlerini değiştirdiğinizde yerel Bootstrap 5.3.9 bileşenleri dahil tüm 13 sayfa otomatik uyum sağlar.

## 5. Yerel Geliştirme Sunucusu
Modern ES Modules (`type="module"`) ve `importmap` (Photo Sphere Viewer v5) nedeniyle sayfaları yerel HTTP sunucusuyla açın:
- Terminalde proje klasöründe: `python -m http.server 8080` ya da `npx serve`
