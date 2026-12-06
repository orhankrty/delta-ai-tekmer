# Delta AI TEKMER — İçerik, Veri & Tema Güncelleme Kılavuzu (`CONTENT-GUIDE`)

Bu proje **sentetik (mock) verilerden gerçek şube verilerine minimum çabayla geçmek** ve **marka renklerini tek dosyadan değiştirebilmek** için merkezi veri & tasarım token mimarisiyle kodlanmıştır.

---

## 1. Şube İletişim, Adres, Telefon ve Paydaş Güncelleme
Tüm sayfalardaki üst bar, alt bilgi, e-posta, sosyal medya ve iş birliği bilgileri tek dosyadan yönetilir:
- **Dosya:** `assets/js/core/site-config.js`
- Değiştirilebilir alanlar: `contact` (adres, telefon, e-posta, koordinat, harita), `socials`, `cooperation`, `metrics`, `ecosystemStrip`.

## 2. Sayfa Veri Manifestleri (`assets/js/data/`)
| Dosya | Hangi İçeriği Yönetir? |
|---|---|
| `assets/js/data/services.js` | Ana sayfa 9'lu 3D flip kartlar + `hizmetlerimiz.html` tam içerikleri |
| `assets/js/data/boards.js` | Yönetim, Değerlendirme ve Seçici Kurul üyeleri (`photo` boşsa otomatik SVG monogram üretir) |
| `assets/js/data/companies.js` | `firmalar.html` firma rehberi ve sektör kategorileri |
| `assets/js/data/programs.js` | `programlarimiz.html` 5 program rotası, SSS ve ana sayfa duyuru akışı |
| `assets/js/data/leap.js` | `leap.html` yatırımcı profilleri ve Invest-Up zirve sayaçları |
| `assets/js/data/tour-scenes.js` | `sanal-tur.html` 8 mekanlı 360° sanal tur sahneleri, bağlantıları ve hotspot'ları |
| `assets/js/data/media.js` | `sanal-tur.html` video ve fotoğraf galerisi kayıtları |

## 3. 360° Çekimler & Videoları Değiştirme
- **360° Panoramalar:** `assets/media/360/README.md`
- **Videolar:** `assets/media/videos/README.md`
- **Fotoğraflar:** Mevcut yer tutucu `.jpg` dosyalarını (`assets/images/hero/` ve `assets/images/services/`) aynı dosya isimleriyle değiştirerek veya `media.js` / `services.js` içinden yeni yollar vererek güncelleyebilirsiniz.

## 4. Marka Renklerini & Temayı Değiştirme (Tek Dosya)
- **Dosya:** `assets/css/core.css`
- `--tekmer-primary`, `--tekmer-primary-rgb`, `--tekmer-accent`, `--tekmer-accent-rgb` ve `--tekmer-grad-*` değişkenlerini değiştirdiğinizde yerel Bootstrap 5.3.9 bileşenleri dahil tüm 13 sayfa otomatik uyum sağlar.
- Yüksek kontrast modu `[data-contrast="high"]` ve gelecekteki karanlık tema `[data-bs-theme="dark"]` blokları aynı dosyada hazırdır.

## 5. Yerel Geliştirme Sunucusu
Modern ES Modules (`type="module"`) ve `importmap` (Photo Sphere Viewer v5) nedeniyle sayfaları yerel HTTP sunucusuyla açın:
- VS Code **Live Server** eklentisi **veya**
- Terminalde proje klasöründe: `python -m http.server 8080` ya da `npx serve`
