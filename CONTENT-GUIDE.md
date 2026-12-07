# DELTA AI TEKMER — İçerik, Veri & Tema Güncelleme Kılavuzu (`CONTENT-GUIDE`)

Bu proje **resmî Samsun Üniversitesi & KOSGEB verilerini tek merkezden yönetmek** ve **marka renklerini tek dosyadan değiştirebilmek** için modüler veri & tasarım token mimarisiyle kodlanmıştır.

---

## 1. İletişim, Adres, Telefon ve Paydaş Güncelleme
Tüm sayfalardaki üst bar, alt bilgi, e-posta, sosyal medya ve iş birliği bilgileri tek dosyadan yönetilir:
- **Dosya:** `assets/js/core/site-config.js`
- Değiştirilebilir alanlar: `contact` (adres, telefon, e-posta, koordinat, harita), `socials`, `cooperation`, `metrics`, `ecosystemStrip`.

## 2. Sayfa Veri Manifestleri (`assets/js/data/`)
| Dosya | Hangi İçeriği Yönetir? |
|---|---|
| `assets/js/data/services.js` | Ana sayfa 9'lu 3D flip destek kartları + `hizmetlerimiz.html` tam içerikleri |
| `assets/js/data/boards.js` | Yönetim, Değerlendirme ve Seçici Kurul üyeleri (`photo` boşsa otomatik SVG monogram üretir) |
| `assets/js/data/companies.js` | `firmalar.html` 8 dönüşüm sektörü girişim rehberi ve filtre kategorileri |
| `assets/js/data/programs.js` | `programlarimiz.html` 6 program rotası, SSS ve ana sayfa resmî duyuru akışı |
| `assets/js/data/ecosystem-network.js` | `is-birligi-agi.html` Dörtlü Sarmal paydaş kanalları ve KOSGEB 5 yıllık stratejik hedefleri |
| `assets/js/data/tour-scenes.js` | `sanal-tur.html` 8 istasyonlu Ballıca Kampüsü Ekosistem Kokpiti sahneleri, bağlantıları ve bilgi noktaları |
| `assets/js/data/media.js` | `sanal-tur.html` tanıtım ve görsel medya arşivi kayıtları |

## 3. 360° Çekimler & Videoları Değiştirme
- **360° Panoramalar:** `assets/media/360/README.md`
- **Videolar:** `assets/media/videos/README.md`
- **Fotoğraflar:** `assets/images/hero/` ve `assets/images/services/` altındaki görselleri değiştirerek veya `media.js` / `services.js` içinden yeni yollar vererek güncelleyebilirsiniz.

## 4. Marka Renklerini & Temayı Değiştirme (Tek Dosya)
- **Dosya:** `assets/css/core.css`
- `--tekmer-primary`, `--tekmer-primary-rgb`, `--tekmer-accent`, `--tekmer-accent-rgb` ve `--tekmer-grad-*` değişkenlerini değiştirdiğinizde yerel Bootstrap 5.3.9 bileşenleri dahil tüm 13 sayfa otomatik uyum sağlar.

## 5. Yerel Geliştirme Sunucusu
Modern ES Modules (`type="module"`) ve `importmap` (Photo Sphere Viewer v5) nedeniyle sayfaları yerel HTTP sunucusuyla açın:
- Terminalde proje klasöründe: `python -m http.server 8080` ya da `npx serve`
