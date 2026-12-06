export const TOUR_SCENES = [
  {
    id: 'lobi',
    name: 'Lobi & Karşılama',
    shortName: 'Lobi',
    category: 'Giriş & Danışma',
    icon: 'bi-door-open',
    ready: false,
    panorama: 'assets/media/360/lobi-360.jpg',
    fallbackImage: 'assets/images/hero/hero-hub.jpg',
    capacity: 'Giriş Kat • Ballıca Kampüsü',
    specs: ['7/24 Kartlı Geçiş', '5746 Danışma Masası', 'Ziyaretçi Lounge'],
    floor: { x: 170, y: 212, zone: 'Giriş' },
    description:
      'Delta AI TEKMER ana giriş karşılama noktası, kartlı geçiş alanı, ziyaretçi bekleme lounge bölümü ve 5746 / KOSGEB danışma masası.',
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
        stagePos: { x: 56, y: 54 },
        tooltip: 'Girişimci Danışma Masası',
        content: 'Başvuru süreci, 5746 teşvikleri ve ofis kiralama hakkında yüz yüze yönlendirme.'
      },
      {
        id: 'm-gecis',
        position: { yaw: '-25deg', pitch: '-2deg' },
        stagePos: { x: 26, y: 44 },
        tooltip: '7/24 Kartlı Güvenli Erişim',
        content: 'Yerleşik girişim ekipleri için kesintisiz erişim ve güvenlik kamerası altyapısı.'
      }
    ]
  },
  {
    id: 'ortak-calisma',
    name: 'Ortak Çalışma Alanı',
    shortName: 'Ortak Alan',
    category: 'Co-Working',
    icon: 'bi-laptop',
    ready: false,
    panorama: 'assets/media/360/ortak-calisma-360.jpg',
    fallbackImage: 'assets/images/services/about-campus.jpg',
    capacity: '40+ Esnek Masa & Kübik',
    specs: ['1 Gbps Simetrik Fiber', 'Akustik Kübikler', 'Esnek Masa'],
    floor: { x: 170, y: 138, zone: 'Merkez' },
    description:
      'Girişimcilerin ve yapay zeka geliştiricilerinin etkileşim içinde çalıştığı yüksek hızlı fiber internetli ortak çalışma ve tek kişilik odak kübikleri.',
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
        stagePos: { x: 64, y: 52 },
        tooltip: 'Tek Kişilik Odak Kübikleri',
        content: 'Sessiz çalışma ve çevrim içi görüşmeler için akustik destekli bireysel çalışma birimleri.'
      },
      {
        id: 'm-fiber',
        position: { yaw: '-20deg', pitch: '-4deg' },
        stagePos: { x: 32, y: 42 },
        tooltip: '1 Gbps Simetrik Fiber Altyapı',
        content: 'Yüksek veri aktarımlı bulut, yapay zeka model eğitimi ve video toplantılar için kesintisiz ağ.'
      }
    ]
  },
  {
    id: 'kiralik-ofisler',
    name: 'Kiralık Kapalı Ofisler',
    shortName: 'Ofisler',
    category: 'Ar-Ge Ofisleri',
    icon: 'bi-building',
    ready: false,
    panorama: 'assets/media/360/kiralik-ofisler-360.jpg',
    fallbackImage: 'assets/images/hero/hero-hub.jpg',
    capacity: '2 – 20 Kişilik Modüler Ofisler',
    specs: ['5746 Şirket Tescili', 'Cam Bölmeli Mimari', 'İklimlendirme'],
    floor: { x: 270, y: 152, zone: 'Doğu' },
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
        stagePos: { x: 42, y: 48 },
        tooltip: '5746 Resmi Şirket / Şube Adresi',
        content: 'TEKMER kira sözleşmesi sonrası şirket veya şube tescili ile tüm 5746 teşvikleri aktifleşir.'
      },
      {
        id: 'm-cam-mimari',
        position: { yaw: '28deg', pitch: '-3deg' },
        stagePos: { x: 72, y: 40 },
        tooltip: 'Modüler Cam Bölme & Gün Işığı',
        content: 'Ekibiniz büyüdükçe ölçeklenebilen ses yalıtımlı modern Ar-Ge çalışma birimleri.'
      }
    ]
  },
  {
    id: 'fablab',
    name: 'FabLab Laboratuvarı',
    shortName: 'FabLab',
    category: 'Prototipleme',
    icon: 'bi-cpu',
    ready: false,
    panorama: 'assets/media/360/fablab-360.jpg',
    fallbackImage: 'assets/images/hero/hero-fablab.jpg',
    capacity: '3D Yazıcı • CNC • Elektronik',
    specs: ['3D Yazıcı Parkı', 'CNC Router', 'IoT Test Tezgahı'],
    floor: { x: 105, y: 78, zone: 'Ar-Ge Lab' },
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
        stagePos: { x: 32, y: 54 },
        tooltip: '3D Yazıcı & CNC İstasyonu',
        content: 'Donanım girişimlerinin düşük maliyetle ilk MVP gövde ve parçalarını üretebildiği alan.'
      },
      {
        id: 'm-elektronik',
        position: { yaw: '35deg', pitch: '-8deg' },
        stagePos: { x: 68, y: 50 },
        tooltip: 'Elektronik & IoT Test Tezgahı',
        content: 'Osiloskop, güç kaynağı ve hassas lehimleme ekipmanlarıyla donanım doğrulama istasyonu.'
      }
    ]
  },
  {
    id: 'etkinlik-salonu',
    name: 'Etkinlik & Demo Day Salonu',
    shortName: 'Etkinlik',
    category: 'Konferans',
    icon: 'bi-easel',
    ready: false,
    panorama: 'assets/media/360/etkinlik-salonu-360.jpg',
    fallbackImage: 'assets/images/hero/hero-event.jpg',
    capacity: '70 – 150 Kişilik Amfi Salon',
    specs: ['Geniş LED Sahne', 'Canlı Yayın Sistemi', 'Amfi Akustik'],
    floor: { x: 70, y: 184, zone: 'Batı' },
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
        stagePos: { x: 50, y: 44 },
        tooltip: 'LED Sahne & Canlı Yayın Altyapısı',
        content: 'Hibrit etkinlikler ve yatırımcı sunumları için yüksek çözünürlüklü ekran ve akustik sistem.'
      },
      {
        id: 'm-amfi',
        position: { yaw: '-28deg', pitch: '-10deg' },
        stagePos: { x: 24, y: 62 },
        tooltip: 'Esnek Amfi Oturma Düzeni',
        content: '70 ile 150 katılımcıya kadar konferans, atölye ve Demo Day kurgularına uyumlu salon.'
      }
    ]
  },
  {
    id: 'toplanti-salonu',
    name: 'Toplantı Salonları',
    shortName: 'Toplantı',
    category: 'Görüşme Odaları',
    icon: 'bi-people',
    ready: false,
    panorama: 'assets/media/360/toplanti-salonu-360.jpg',
    fallbackImage: 'assets/images/services/about-campus.jpg',
    capacity: '4 – 16 Kişilik Akıllı Odalar',
    specs: ['4K Video Konferans', 'Akustik Yalıtım', 'Dijital Rezervasyon'],
    floor: { x: 268, y: 80, zone: 'Kuzeydoğu' },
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
        stagePos: { x: 54, y: 46 },
        tooltip: '4K Video Konferans Donanımı',
        content: 'Küresel müşteri ve yatırımcılarla yüksek kaliteli çevrim içi toplantı altyapısı.'
      }
    ]
  },
  {
    id: 'podcast-studyosu',
    name: 'Podcast & Medya Stüdyosu',
    shortName: 'Podcast',
    category: 'İçerik Üretimi',
    icon: 'bi-mic',
    ready: false,
    panorama: 'assets/media/360/podcast-studyosu-360.jpg',
    fallbackImage: 'assets/images/services/podcast-studio.jpg',
    capacity: 'Akustik Stüdyo • Yayın Kalitesi',
    specs: ['Kondenser Mikrofon', 'Dijital Ses Mikseri', 'Yayın Işığı'],
    floor: { x: 185, y: 54, zone: 'Medya' },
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
        stagePos: { x: 48, y: 52 },
        tooltip: 'Yayın Sınıfı Ses & Işık Kurulumu',
        content: 'Girişimci söyleşileri, ürün tanıtımları ve video podcast çekimleri için hazır stüdyo.'
      },
      {
        id: 'm-akustik',
        position: { yaw: '26deg', pitch: '-4deg' },
        stagePos: { x: 74, y: 38 },
        tooltip: 'Profesyonel Akustik Yalıtım',
        content: 'Yankı önleyici duvar panelleriyle temiz, stüdyo standardında kayıt ortamı.'
      }
    ]
  },
  {
    id: 'kafeterya-teras',
    name: 'Teras, Kafeterya & Sosyal Alan',
    shortName: 'Teras',
    category: 'Networking & Dinlenme',
    icon: 'bi-sun',
    ready: false,
    panorama: 'assets/media/360/kafeterya-teras-360.jpg',
    fallbackImage: 'assets/images/services/terrace-lounge.jpg',
    capacity: 'Açık Hava Terası + Lounge + Oyun',
    specs: ['Karadeniz Manzarası', 'Nitelikli Kafeterya', 'Oyun & Dinlenme'],
    floor: { x: 68, y: 112, zone: 'Kuzeybatı' },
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
        stagePos: { x: 60, y: 46 },
        tooltip: 'Açık Hava Networking Terası',
        content: 'Yatırımcı-girişimci sohbetleri ve açık hava topluluk etkinlikleri için ferah sosyal mekan.'
      },
      {
        id: 'm-lounge',
        position: { yaw: '-24deg', pitch: '-6deg' },
        stagePos: { x: 28, y: 58 },
        tooltip: 'Kafeterya & Dinlenme Köşesi',
        content: 'Yoğun sprintler arasında kahve molası, oyun alanı ve doğal ekip etkileşimi.'
      }
    ]
  }
];
