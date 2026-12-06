# Delta AI TEKMER — 360° Panoramik Ofis Çekimi Ekleme Rehberi

Bu klasör, `sanal-tur.html` sayfasındaki **Photo Sphere Viewer v5** sanal ofis turu için ayrılmıştır.

## 1. Önerilen Çekim & Dışa Aktarma Özellikleri
- **Kamera / Format:** Insta360, Ricoh Theta, GoPro MAX veya DSLR panoramik birleştirme — **2:1 Equirectangular** projeksiyon.
- **Çözünürlük:** Masaüstü + mobil performans dengesi için `4096 × 2048` px (standart) veya `6144 × 3072` px (yüksek detay).
- **Dosya Formatı & Boyutu:** `.jpg` (%82–85 kalite) veya `.webp` — dosya başına **1.5 – 3.5 MB** aralığı önerilir.
- **Tripod Yüksekliği:** Göz hizası (~145–155 cm), kapı/geçiş akslarını net görecek merkez noktalar.

## 2. Hazır Dosya İsimleri (8 Oda Slotu)
Çekimlerinizi aşağıdaki isimlerle bu klasöre (`assets/media/360/`) kaydedin:
1. `lobi-360.jpg`
2. `ortak-calisma-360.jpg`
3. `kiralik-ofisler-360.jpg`
4. `fablab-360.jpg`
5. `etkinlik-salonu-360.jpg`
6. `toplanti-salonu-360.jpg`
7. `podcast-studyosu-360.jpg`
8. `kafeterya-teras-360.jpg`

## 3. Gerçek Çekimi Aktifleştirme (Tek Satır)
`assets/js/data/tour-scenes.js` dosyasını açın ve fotoğrafını yüklediğiniz odanın kaydında:

```javascript
ready: true, // false -> true yapmanız yeterlidir
```

İsterseniz odalar arası geçiş oklarının (`links`) ve bilgi noktalarının (`markers`) `yaw` / `pitch` açılarını gerçek mekan yönüne göre ince ayarlayabilirsiniz.
