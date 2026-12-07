# DELTA AI TEKMER — 360° Panoramik İstasyon Çekimi Ekleme Rehberi

Bu klasör, `sanal-tur.html` sayfasındaki **Photo Sphere Viewer v5** Ballıca Kampüsü Ekosistem Kokpiti için ayrılmıştır.

## 1. Önerilen Çekim & Dışa Aktarma Özellikleri
- **Kamera / Format:** Insta360, Ricoh Theta, GoPro MAX veya DSLR panoramik birleştirme — **2:1 Equirectangular** projeksiyon.
- **Çözünürlük:** Masaüstü + mobil performans dengesi için `4096 × 2048` px (standart) veya `6144 × 3072` px (yüksek detay).
- **Dosya Formatı & Boyutu:** `.jpg` (%82–85 kalite) veya `.webp` — dosya başına **1.5 – 3.5 MB** aralığı önerilir.
- **Tripod Yüksekliği:** Göz hizası (~145–155 cm), geçiş akslarını net görecek merkez noktalar.

## 2. Hazır Dosya İsimleri (8 İstasyon Slotu)
Çekimlerinizi aşağıdaki isimlerle bu klasöre (`assets/media/360/`) kaydedin:
1. `giris-danisma-360.jpg`
2. `ortak-calisma-360.jpg`
3. `yapay-zeka-odagi-360.jpg`
4. `milli-teknoloji-360.jpg`
5. `mentorluk-egitim-360.jpg`
6. `sanayi-isbirligi-360.jpg`
7. `finansman-yatirim-360.jpg`
8. `global-olceklenme-360.jpg`

## 3. Gerçek Çekimi Aktifleştirme (Tek Satır)
`assets/js/data/tour-scenes.js` dosyasını açın ve fotoğrafını yüklediğiniz istasyon kaydında `ready: true` olarak güncelleyin.
