/**
 * Samsun TEKMER — Merkezi Şube Yapılandırma Dosyası (Single Source of Truth)
 * --------------------------------------------------------------------------
 * Tüm sentetik (mock) iletişim, adres, sosyal medya ve paydaş bilgileri
 * tek merkezden yönetilir. Gerçek şube bilgileri kesinleştiğinde yalnızca
 * bu dosyayı güncellemek tüm 12 sayfada anında geçerli olur.
 */

export const SITE_CONFIG = {
  brand: {
    name: 'Samsun TEKMER',
    legalName: 'Samsun Tekmer Teknoloji Geliştirme Merkezi A.Ş. (Örnek Unvan)',
    slogan: 'Yeni Dünyada Yerinizi Alın!',
    tagline: 'Girişimci ve Yatırımcıların Buluşma Noktası',
    isMockMode: true,
    year: 2026
  },

  contact: {
    addressTitle: 'Ballıca Kampüsü',
    addressLine1: 'Ballıca Kampüsü, İstiklal Mah.',
    addressLine2: '55420 19 Mayıs / Samsun',
    fullAddress: 'Ballıca Kampüsü, İstiklal Mah., 55420 19 Mayıs / Samsun',
    coordinates: {
      lat: 41.5137,
      lng: 36.1094
    },
    phoneDisplay: '(0 362) 000 00 00',
    phoneHref: 'tel:+903620000000',
    email: 'info@samsuntekmer.com.tr',
    workingHours: 'Pazartesi – Cuma: 08:30 – 18:00',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=36.0940%2C41.5050%2C36.1250%2C41.5220&layer=mapnik&marker=41.5137%2C36.1094'
  },

  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      icon: 'bi-linkedin',
      url: 'https://www.linkedin.com/company/samsuntekmer'
    },
    {
      id: 'instagram',
      label: 'Instagram',
      icon: 'bi-instagram',
      url: 'https://instagram.com/samsuntekmer'
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      icon: 'bi-twitter-x',
      url: 'https://x.com/samsuntekmer'
    },
    {
      id: 'youtube',
      label: 'YouTube',
      icon: 'bi-youtube',
      url: 'https://www.youtube.com/@samsuntekmer'
    },
    {
      id: 'spotify',
      label: 'Spotify Podcast',
      icon: 'bi-spotify',
      url: 'https://open.spotify.com/'
    }
  ],

  /**
   * Kurumsal İşbirlikleri (Mock — gerçek paydaş logolarıyla güncellenebilir)
   */
  cooperation: {
    captionHtml:
      '<strong>KOSGEB</strong> ve <strong>Akademik / Ekosistem Paydaşları</strong> İş Birliği ile',
    partners: [
      {
        name: 'KOSGEB',
        role: 'İŞGEM / TEKMER Programı Destekçisi',
        icon: 'bi-award'
      },
      {
        name: 'Üniversite Paydaşı (Mock)',
        role: 'Akademik & Ar-Ge İş Birliği',
        icon: 'bi-mortarboard'
      },
      {
        name: 'LEAP Yatırım Ağı (Mock)',
        role: 'Akıllı Sermaye & Mentorluk',
        icon: 'bi-graph-up-arrow'
      }
    ]
  },

  /**
   * Ana Sayfa Etki Metrikleri (5746 yasal oranları gerçek, tesis sayıları mock)
   */
  metrics: [
    {
      value: 100,
      prefix: '%',
      suffix: '',
      label: 'Ar-Ge & Tasarım İndirimi',
      sub: '5746 sayılı Kanun vergi matrah avantajı'
    },
    {
      value: 95,
      prefix: '%',
      suffix: "'e kadar",
      label: 'Gelir Vergisi Stopaj Teşviki',
      sub: 'Lisans %80 • YL %90 • Doktora %95'
    },
    {
      value: 50,
      prefix: '%',
      suffix: '',
      label: 'SGK İşveren Primi Desteği',
      sub: 'Ar-Ge ve destek personeli maliyet avantajı'
    },
    {
      value: 3500,
      prefix: '',
      suffix: ' m²',
      label: 'Modern İnovasyon Alanı (Mock)',
      sub: 'Ballıca Kampüsü ofis, FabLab ve etkinlik altyapısı'
    }
  ],

  /**
   * Ana Sayfa Ekosistem Marquee (Mock girişimler ve paydaşlar)
   */
  ecosystemStrip: [
    { name: 'Karadeniz AI Labs', sector: 'Yapay Zeka', icon: 'bi-cpu' },
    { name: 'Samsun MedTech', sector: 'Sağlık Teknolojileri', icon: 'bi-heart-pulse' },
    { name: 'Atakum FinOps', sector: 'FinTech', icon: 'bi-bank' },
    { name: 'AgroSense TR', sector: 'Tarım Teknolojileri', icon: 'bi-flower1' },
    { name: 'AeroBallıca', sector: 'Havacılık & İHA', icon: 'bi-airplane' },
    { name: 'LimanLogic', sector: 'Akıllı Lojistik', icon: 'bi-box-seam' },
    { name: 'BlueWave IoT', sector: 'Donanım & IoT', icon: 'bi-router' },
    { name: 'NovaGame Studio', sector: 'Oyun Teknolojileri', icon: 'bi-controller' },
    { name: 'SecurPort Cyber', sector: 'Siber Güvenlik', icon: 'bi-shield-check' },
    { name: 'LEAP Investment', sector: 'Yatırım Ağı', icon: 'bi-lightning-charge' }
  ]
};
