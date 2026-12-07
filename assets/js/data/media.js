export const MEDIA_CATEGORIES = [
  { id: 'all', label: 'Tümü' },
  { id: 'duyuru', label: 'Tanıtım & Duyuru' },
  { id: 'kampus', label: 'Kampüs & Çalışma Alanı' },
  { id: 'arge', label: 'Yapay Zekâ & Millî Teknoloji' },
  { id: 'ekosistem', label: 'Dörtlü Sarmal & Ekosistem' }
];

export const MEDIA_ITEMS = [
  {
    id: 'vid-tanitim',
    type: 'video',
    category: 'duyuru',
    categoryLabel: 'Resmî Tanıtım',
    duration: '02:15',
    title: 'DELTA AI TEKMER — KOSGEB Onayı & 19,5 Milyon TL Kuruluş Desteği',
    description:
      'Samsun Üniversitesi öncülüğünde KOSGEB resmî onayı alan DELTA AI Yapay Zekâ ve Dijitalleşme Teknoloji Merkezi’nin vizyonu ve Ballıca Kampüsü hedefleri.',
    poster: 'assets/images/hero/hero-hub.jpg',
    src: 'assets/images/hero/hero-hub.jpg',
    isVideoReady: false,
    alt: 'DELTA AI TEKMER kurumsal tanıtım ve KOSGEB onayı kapak görseli'
  },
  {
    id: 'vid-milli-teknoloji',
    type: 'video',
    category: 'arge',
    categoryLabel: 'Ar-Ge & Üniversite',
    duration: '01:50',
    title: 'Millî Teknoloji Atölyesi & TEKNOFEST’ten Girişime Yolculuk',
    description:
      'Samsun Üniversitesi araştırma projeleri, proje tabanlı eğitim yaklaşımı ve Millî Teknoloji Atölyesi ile bütünleşik Ar-Ge ve prototipleme ekosistemi.',
    poster: 'assets/images/hero/hero-rd-lab.jpg',
    src: 'assets/images/hero/hero-rd-lab.jpg',
    isVideoReady: false,
    alt: 'Samsun Üniversitesi Millî Teknoloji Atölyesi ve TEKNOFEST Ar-Ge görseli'
  },
  {
    id: 'vid-dortlu-sarmal',
    type: 'video',
    category: 'ekosistem',
    categoryLabel: 'Dörtlü Sarmal',
    duration: '02:40',
    title: 'Dörtlü Sarmal İş Birliği & 8 Öncelikli Dönüşüm Sektörü',
    description:
      'Üniversite, özel sektör, STK ve kamu kurumlarının iş birliğiyle savunma, havacılık, sağlık, otomotiv, makine-imalat, tarım, lojistik ve enerjide dijitalleşme.',
    poster: 'assets/images/hero/hero-event.jpg',
    src: 'assets/images/hero/hero-event.jpg',
    isVideoReady: false,
    alt: 'Dörtlü Sarmal iş birliği ve ekosistem buluşmaları kapak görseli'
  },
  {
    id: 'img-ballica',
    type: 'photo',
    category: 'kampus',
    categoryLabel: 'Kampüs & Çalışma Alanı',
    title: 'Samsun Üniversitesi Ballıca Kampüsü Minimal Çalışma Ortamı',
    description: '2026 yılı sonunda faaliyete geçmesi hedeflenen, yalın ve üretken girişim çalışma ortamı vizyonu.',
    poster: 'assets/images/services/about-campus.jpg',
    src: 'assets/images/services/about-campus.jpg',
    alt: 'Samsun Üniversitesi Ballıca Kampüsü DELTA AI TEKMER minimal çalışma ortamı'
  },
  {
    id: 'img-yapay-zeka',
    type: 'photo',
    category: 'arge',
    categoryLabel: 'Yapay Zekâ & Millî Teknoloji',
    title: 'Yapay Zekâ, Büyük Veri ve Prototipleme Odak Alanı',
    description: 'Veri analitiği, yazılım mimarisi ve akademik doğrulama süreçlerinin yürütüldüğü teknoloji geliştirme altyapısı.',
    poster: 'assets/images/hero/hero-rd-lab.jpg',
    src: 'assets/images/hero/hero-rd-lab.jpg',
    alt: 'Yapay zekâ ve büyük veri Ar-Ge çalışma alanı'
  },
  {
    id: 'img-ekosistem',
    type: 'photo',
    category: 'ekosistem',
    categoryLabel: 'Dörtlü Sarmal & Ekosistem',
    title: 'Ön Kuluçkadan Küresel Ölçeklenmeye 5 Yıllık Yol Haritası',
    description: 'İlk 3 yılda 24, 5 yılda 30 girişimi destekleme ve en az 12 girişimi uluslararası pazarlara taşıma hedefi.',
    poster: 'assets/images/hero/hero-hub.jpg',
    src: 'assets/images/hero/hero-hub.jpg',
    alt: 'DELTA AI TEKMER girişim ekosistemi ve ölçeklenme vizyonu'
  }
];
