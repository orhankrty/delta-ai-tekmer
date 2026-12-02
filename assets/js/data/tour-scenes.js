/**
 * Samsun TEKMER — 360° Sanal Ofis Turu Sahne Manifesti (Drop-In Hazır)
 * --------------------------------------------------------------------------
 * Gerçek 360° equirectangular (2:1 oranlı, örn. 4096x2048 veya 6144x3072)
 * çekimlerinizi 'assets/media/360/' klasörüne kopyalayıp ilgili sahnede
 * `ready: true` yapmanız yeterlidir.
 *
 * `ready: false` olan sahneler için virtual-tour.js otomatik olarak
 * etkileşimli 360° mimari stüdyo demo panoraması üretir.
 */

export const TOUR_SCENES = [
  {
    id: 'lobi',
    name: 'Lobi & Karşılama',
    category: 'Giriş & Danışma',
    ready: false,
    panorama: 'assets/media/360/lobi-360.jpg',
    fallbackImage: 'assets/images/hero/hero-hub.jpg',
    capacity: 'Giriş Kat • Ballıca Kampüsü',
    description:
      'Samsun TEKMER ana giriş karşılama noktası, kartlı geçiş alanı, ziyaretçi bekleme lounge bölümü ve 5746 / KOSGEB danışma masası.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'ortak-calisma', position: { yaw: '35deg', pitch: '-4deg' } },
      { nodeId: 'etkinlik-salonu', position: { yaw: '-55deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-danisma',
        position: { yaw: '10deg', pitch: '-6deg' },
        tooltip: 'Girişimci Danışma Masası',
        content: 'Başvuru süreci, 5746 teşvikleri ve ofis kiralama hakkında yüz yüze yönlendirme.'
      },
      {
        id: 'm-gecis',
        position: { yaw: '-25deg', pitch: '-2deg' },
        tooltip: '7/24 Kartlı Güvenli Erişim',
        content: 'Yerleşik girişim ekipleri için kesintisiz erişim ve güvenlik kamerası altyapısı.'
      }
    ]
  },
  {
    id: 'ortak-calisma',
    name: 'Ortak Çalışma Alanı',
    category: 'Co-Working',
    ready: false,
    panorama: 'assets/media/360/ortak-calisma-360.jpg',
    fallbackImage: 'assets/images/services/about-campus.jpg',
    capacity: '40+ Esnek Masa & Kübik',
    description:
      'Girişimcilerin ve yazılımcıların etkileşim içinde çalıştığı yüksek hızlı fiber internetli ortak çalışma ve tek kişilik odak kübikleri.',
    defaultYaw: '15deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'lobi', position: { yaw: '185deg', pitch: '-4deg' } },
      { nodeId: 'kiralik-ofisler', position: { yaw: '50deg', pitch: '-4deg' } },
      { nodeId: 'fablab', position: { yaw: '-45deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-kubikler',
        position: { yaw: '25deg', pitch: '-8deg' },
        tooltip: 'Tek Kişilik Odak Kübikleri',
        content: 'Sessiz çalışma ve çevrim içi görüşmeler için akustik destekli bireysel çalışma birimleri.'
      }
    ]
  },
  {
    id: 'kiralik-ofisler',
    name: 'Kiralık Kapalı Ofisler',
    category: 'Ar-Ge Ofisleri',
    ready: false,
    panorama: 'assets/media/360/kiralik-ofisler-360.jpg',
    fallbackImage: 'assets/images/hero/hero-hub.jpg',
    capacity: '2 – 20 Kişilik Modüler Ofisler',
    description:
      'Değerlendirme Kurulu onayı alan teknoloji firmalarına özel cam bölmeli, aydınlık ve ergonomik kapalı Ar-Ge ofis katı.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'ortak-calisma', position: { yaw: '-150deg', pitch: '-4deg' } },
      { nodeId: 'toplanti-salonu', position: { yaw: '40deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-ofis-tescil',
        position: { yaw: '-15deg', pitch: '-5deg' },
        tooltip: '5746 Resmi Şirket / Şube Adresi',
        content: 'TEKMER kira sözleşmesi sonrası şirket veya şube tescili ile tüm 5746 teşvikleri aktifleşir.'
      }
    ]
  },
  {
    id: 'fablab',
    name: 'FabLab Laboratuvarı',
    category: 'Prototipleme',
    ready: false,
    panorama: 'assets/media/360/fablab-360.jpg',
    fallbackImage: 'assets/images/hero/hero-fablab.jpg',
    capacity: '3D Yazıcı • CNC • Elektronik',
    description:
      '3D yazıcılar, masaüstü CNC router, lehimleme istasyonları ve elektronik ölçüm ekipmanlarıyla donatılmış ön prototipleme laboratuvarı.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'ortak-calisma', position: { yaw: '160deg', pitch: '-4deg' } },
      { nodeId: 'podcast-studyosu', position: { yaw: '65deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-3dprinter',
        position: { yaw: '-30deg', pitch: '-8deg' },
        tooltip: '3D Yazıcı & CNC İstasyonu',
        content: 'Donanım girişimlerinin düşük maliyetle ilk MVP gövde ve parçalarını üretebildiği alan.'
      },
      {
        id: 'm-elektronik',
        position: { yaw: '35deg', pitch: '-8deg' },
        tooltip: 'Elektronik & IoT Test Tezgahı',
        content: 'Osiloskop, güç kaynağı ve hassas lehimleme ekipmanlarıyla donanım doğrulama istasyonu.'
      }
    ]
  },
  {
    id: 'etkinlik-salonu',
    name: 'Etkinlik & Demo Day Salonu',
    category: 'Konferans',
    ready: false,
    panorama: 'assets/media/360/etkinlik-salonu-360.jpg',
    fallbackImage: 'assets/images/hero/hero-event.jpg',
    capacity: '70 – 150 Kişilik Amfi Salon',
    description:
      'Lansman, Demo Day, yatırımcı panelleri, hackathonlar ve teknik seminerler için geniş LED sahneli modern etkinlik salonu.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'lobi', position: { yaw: '175deg', pitch: '-4deg' } },
      { nodeId: 'kafeterya-teras', position: { yaw: '55deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-sahne',
        position: { yaw: '0deg', pitch: '-4deg' },
        tooltip: 'LED Sahne & Canlı Yayın Altyapısı',
        content: 'Hibrit etkinlikler ve yatırımcı sunumları için yüksek çözünürlüklü ekran ve akustik sistem.'
      }
    ]
  },
  {
    id: 'toplanti-salonu',
    name: 'Toplantı Salonları',
    category: 'Görüşme Odaları',
    ready: false,
    panorama: 'assets/media/360/toplanti-salonu-360.jpg',
    fallbackImage: 'assets/images/services/about-campus.jpg',
    capacity: '4 – 16 Kişilik Akıllı Odalar',
    description:
      'Yatırımcı görüşmeleri, uluslararası sanal konferanslar ve ekip sprint planlamaları için akustik yalıtımlı toplantı odaları.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'kiralik-ofisler', position: { yaw: '-140deg', pitch: '-4deg' } },
      { nodeId: 'podcast-studyosu', position: { yaw: '45deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-konferans',
        position: { yaw: '10deg', pitch: '-5deg' },
        tooltip: '4K Video Konferans Donanımı',
        content: 'Küresel müşteri ve yatırımcılarla yüksek kaliteli çevrim içi toplantı altyapısı.'
      }
    ]
  },
  {
    id: 'podcast-studyosu',
    name: 'Podcast & Medya Stüdyosu',
    category: 'İçerik Üretimi',
    ready: false,
    panorama: 'assets/media/360/podcast-studyosu-360.jpg',
    fallbackImage: 'assets/images/services/podcast-studio.jpg',
    capacity: 'Akustik Stüdyo • Yayın Kalitesi',
    description:
      'Kondenser yayın mikrofonları, dijital ses mikseri ve akustik duvar panelleriyle donatılmış rezervasyonlu podcast kayıt stüdyosu.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'fablab', position: { yaw: '-130deg', pitch: '-4deg' } },
      { nodeId: 'kafeterya-teras', position: { yaw: '35deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-mikrofon',
        position: { yaw: '0deg', pitch: '-10deg' },
        tooltip: 'Yayın Sınıfı Ses & Işık Kurulumu',
        content: 'Girişimci söyleşileri, ürün tanıtımları ve video podcast çekimleri için hazır stüdyo.'
      }
    ]
  },
  {
    id: 'kafeterya-teras',
    name: 'Teras, Kafeterya & Sosyal Alan',
    category: 'Networking & Dinlenme',
    ready: false,
    panorama: 'assets/media/360/kafeterya-teras-360.jpg',
    fallbackImage: 'assets/images/services/terrace-lounge.jpg',
    capacity: 'Açık Hava Terası + Lounge + Oyun',
    description:
      'Karadeniz esintisine açılan teras, nitelikli kafeterya, lounge sohbet alanları ve ekip içi mola için PlayStation oyun köşesi.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'etkinlik-salonu', position: { yaw: '-145deg', pitch: '-4deg' } },
      { nodeId: 'lobi', position: { yaw: '150deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-teras',
        position: { yaw: '20deg', pitch: '-4deg' },
        tooltip: 'Açık Hava Networking Terası',
        content: 'Yatırımcı-girişimci sohbetleri ve açık hava topluluk etkinlikleri için ferah sosyal mekan.'
      }
    ]
  }
];
