# Delta AI TEKMER — Video & Altyazı Ekleme Rehberi

Bu klasör tanıtım filmleri, mekan turları ve etkinlik aftermovie videoları için ayrılmıştır.

## Önerilen Video Özellikleri
- **Format:** `.mp4` (H.264 / AAC — tüm tarayıcılarda donanım hızlandırmalı oynatma) veya harici **YouTube / Vimeo** linki.
- **Çözünürlük:** `1920 × 1080` (Full HD), 24–30 fps, web optimizasyonlu (`faststart` / moov atom başta).
- **Erişilebilirlik (WCAG 1.2.2):** Konuşma içeren tanıtım videoları için aynı isimle Türkçe `.vtt` altyazı dosyası eklenmesi önerilir (örn. `tanitim.mp4` + `tanitim.tr.vtt`).

## Siteye Bağlama
`assets/js/data/media.js` içinde ilgili video kaydının `src` alanını güncelleyin:

```javascript
src: 'assets/media/videos/tanitim.mp4', // veya 'https://www.youtube.com/watch?v=...'
isVideoReady: true,
```
