export const TOUR_SCENES = [
  {
    id: 'giris-danisma',
    name: 'Karşılama & Ön Kuluçka',
    shortName: 'Karşılama',
    category: 'Giriş & Yönlendirme',
    icon: 'bi-door-open',
    ready: false,
    panorama: 'assets/media/360/giris-danisma-360.jpg',
    fallbackImage: 'assets/images/campus/tekmer-exterior-sign.jpg',
    thumb: 'assets/images/campus/thumbs/tekmer-exterior-sign.jpg',
    capacity: 'Ballıca Kampüsü • Giriş Katı · 2026 Sonu Açılış Hedefi',
    description:
      'Samsun Üniversitesi Ballıca Kampüsü’ndeki merkez binasının giriş katında konumlanan DELTA AI TEKMER’in karşılama, ön kuluçka yönlendirme ve ekosistem bilgilendirme noktası.',
    stageFocus: { x: 50, y: 95 },
    defaultYaw: '0deg',
    defaultPitch: '-18deg',
    links: [
      { nodeId: 'ortak-calisma', position: { yaw: '34deg', pitch: '-32deg' } },
      { nodeId: 'mentorluk-egitim', position: { yaw: '-12deg', pitch: '-32deg' } }
    ],
    markers: [
      {
        id: 'm-danisma',
        position: { yaw: '11deg', pitch: '-36deg' },
        imagePos: { x: 56, y: 76 },
        stagePos: { x: 56, y: 65 },
        tooltip: 'KOSGEB Resmî Onaylı TEKMER',
        content: 'KOSGEB Teknoloji Merkezi Destek Programı kapsamında TEKMER adı kullanım hakkı ve 3 yıl boyunca 19,5 Milyon TL geri ödemesiz kuruluş desteği.'
      },
      {
        id: 'm-kabul',
        position: { yaw: '-34deg', pitch: '-33deg' },
        imagePos: { x: 31, y: 74 },
        stagePos: { x: 31, y: 61 },
        tooltip: 'Ön Kuluçka & Kuluçka Yönlendirmesi',
        content: 'Merkez binasının giriş katında öğrenciler, akademisyenler, girişimciler, araştırmacılar ve teknoloji geliştiriciler için fikirden girişime başlangıç noktası.'
      }
    ]
  },
  {
    id: 'ortak-calisma',
    name: 'Fiziksel Çalışma Alanı',
    shortName: 'Çalışma Alanı',
    category: 'Ballıca Kampüsü',
    icon: 'bi-laptop',
    ready: false,
    panorama: 'assets/media/360/ortak-calisma-360.jpg',
    fallbackImage: 'assets/images/campus/tekmer-coworking.jpg',
    thumb: 'assets/images/campus/thumbs/tekmer-coworking.jpg',
    capacity: 'Samsun Üniversitesi Ballıca Kampüsü',
    description:
      'Öğrenciler, akademisyenler, girişimciler, araştırmacılar, teknoloji geliştiriciler ve iş dünyası ortakları için ortak buluşma ve üretim alanı.',
    defaultYaw: '15deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'giris-danisma', position: { yaw: '185deg', pitch: '-4deg' } },
      { nodeId: 'yapay-zeka-odagi', position: { yaw: '50deg', pitch: '-4deg' } },
      { nodeId: 'milli-teknoloji', position: { yaw: '-45deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-yalin',
        position: { yaw: '25deg', pitch: '-8deg' },
        stagePos: { x: 64, y: 52 },
        tooltip: 'Ortak Buluşma ve Üretim Alanı',
        content: 'Üniversitenin akademik bilgi birikimiyle Samsun’un sanayi, girişimcilik ve teknoloji potansiyelini bir araya getiren çalışma ortamı.'
      },
      {
        id: 'm-adres',
        position: { yaw: '-20deg', pitch: '-4deg' },
        stagePos: { x: 32, y: 42 },
        tooltip: 'Ballıca Kampüsü Konumu',
        content: '2026 yılı sonunda Samsun Üniversitesi Ballıca Kampüsü’nde faaliyetlerine başlaması hedeflenen teknoloji merkezi.'
      }
    ]
  },
  {
    id: 'yapay-zeka-odagi',
    name: 'Yapay Zekâ & Büyük Veri Odağı',
    shortName: 'Yapay Zekâ',
    category: 'Çekirdek İhtisas',
    icon: 'bi-cpu',
    ready: false,
    panorama: 'assets/media/360/yapay-zeka-odagi-360.jpg',
    fallbackImage: 'assets/images/campus/tekmer-team-office.jpg',
    thumb: 'assets/images/campus/thumbs/tekmer-team-office.jpg',
    capacity: 'Yapay Zekâ • Yazılım • Büyük Veri',
    description:
      'Yapay zekâ, yazılım, büyük veri, veri analitiği ve dijitalleşme teknolojileri alanlarında 8 öncelikli sektörün dönüşümüne yönelik çözümlerin geliştirildiği ihtisas odağı.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'ortak-calisma', position: { yaw: '-150deg', pitch: '-4deg' } },
      { nodeId: 'sanayi-isbirligi', position: { yaw: '40deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-ai-veri',
        position: { yaw: '-15deg', pitch: '-5deg' },
        stagePos: { x: 42, y: 48 },
        tooltip: '5 Çekirdek Teknoloji İhtisası',
        content: 'Yapay zekâ, yazılım, büyük veri, veri analitiği ve dijitalleşme teknolojileri ekseninde proje geliştirme ve inovasyon.'
      },
      {
        id: 'm-sekiz-sektor',
        position: { yaw: '28deg', pitch: '-3deg' },
        stagePos: { x: 72, y: 40 },
        tooltip: '8 Öncelikli Dönüşüm Sektörü',
        content: 'Savunma sanayii, havacılık, sağlık, otomotiv, makine ve imalat, tarım, lojistik ve enerji sektörlerine yönelik çözümler.'
      }
    ]
  },
  {
    id: 'milli-teknoloji',
    name: 'Millî Teknoloji & TEKNOFEST Köprüsü',
    shortName: 'Millî Teknoloji',
    category: 'Üniversite Altyapısı',
    icon: 'bi-tools',
    ready: false,
    panorama: 'assets/media/360/milli-teknoloji-360.jpg',
    fallbackImage: 'assets/images/campus/tekmer-team-office.jpg',
    thumb: 'assets/images/campus/thumbs/tekmer-team-office.jpg',
    capacity: 'Samsun Üniversitesi Teknoloji Altyapısı',
    description:
      'Samsun Üniversitesi’nin araştırma projeleri, proje tabanlı eğitim yaklaşımı, Millî Teknoloji Atölyesi ve TEKNOFEST çalışmalarıyla bütünleşik Ar-Ge ve prototipleme bağlantısı.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'ortak-calisma', position: { yaw: '160deg', pitch: '-4deg' } },
      { nodeId: 'finansman-yatirim', position: { yaw: '65deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-mta',
        position: { yaw: '-30deg', pitch: '-8deg' },
        stagePos: { x: 32, y: 54 },
        tooltip: 'Millî Teknoloji Atölyesi',
        content: 'Samsun Üniversitesi Millî Teknoloji Atölyesi aracılığıyla oluşturulan teknoloji geliştirme kapasitesinin girişimciliğe katkısı.'
      },
      {
        id: 'm-teknofest',
        position: { yaw: '35deg', pitch: '-8deg' },
        stagePos: { x: 68, y: 50 },
        tooltip: 'TEKNOFEST & Araştırma Projeleri',
        content: 'TEKNOFEST çalışmaları, proje tabanlı eğitim ve akademik araştırmaların girişimcilik ve ticarileşmeye taşınması.'
      }
    ]
  },
  {
    id: 'mentorluk-egitim',
    name: 'Eğitim, Mentörlük & Mülkiyet',
    shortName: 'Eğitim',
    category: 'Yetkinlik & Danışmanlık',
    icon: 'bi-mortarboard',
    ready: false,
    panorama: 'assets/media/360/mentorluk-egitim-360.jpg',
    fallbackImage: 'assets/images/campus/tekmer-interior-corridor.jpg',
    thumb: 'assets/images/campus/thumbs/tekmer-interior-corridor.jpg',
    capacity: '19,5 Milyon TL KOSGEB Destekli Hizmetler',
    description:
      'Eğitim, mentörlük, danışmanlık, şirketleşme ile fikrî ve sınai mülkiyet hakları desteklerinin sürdürülebilir biçimde yürütüldüğü gelişim istasyonu.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'giris-danisma', position: { yaw: '175deg', pitch: '-4deg' } },
      { nodeId: 'global-olceklenme', position: { yaw: '55deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-mentor',
        position: { yaw: '0deg', pitch: '-4deg' },
        stagePos: { x: 50, y: 44 },
        tooltip: 'Eğitim, Mentörlük & Danışmanlık',
        content: 'Üç yıllık KOSGEB kuruluş desteği kapsamında eğitim, danışmanlık ve organizasyon hizmetlerinin etkin biçimde yürütülmesi.'
      },
      {
        id: 'm-ip',
        position: { yaw: '-28deg', pitch: '-10deg' },
        stagePos: { x: 24, y: 62 },
        tooltip: 'Şirketleşme & Fikrî Mülkiyet Hakları',
        content: 'Teknoloji tabanlı yeni şirketlerin kurulması ve fikrî ve sınai mülkiyet haklarının korunması desteği.'
      }
    ]
  },
  {
    id: 'sanayi-isbirligi',
    name: 'Dörtlü Sarmal & Sanayi Köprüsü',
    shortName: 'Dörtlü Sarmal',
    category: 'Üniversite–Sanayi',
    icon: 'bi-diagram-3',
    ready: false,
    panorama: 'assets/media/360/sanayi-isbirligi-360.jpg',
    fallbackImage: 'assets/images/campus/tekmer-exterior-wide.jpg',
    thumb: 'assets/images/campus/thumbs/tekmer-exterior-wide.jpg',
    capacity: 'Üniversite • Özel Sektör • STK • Kamu',
    description:
      'Üniversitenin akademik bilgi birikimi, özel sektörün üretim deneyimi ve pazar bilgisi, STK iş birliği ağları ve kamu desteklerini birleştiren Dörtlü Sarmal istasyonu.',
    stageFocus: { x: 50, y: 95 },
    defaultYaw: '0deg',
    defaultPitch: '-18deg',
    links: [
      { nodeId: 'yapay-zeka-odagi', position: { yaw: '-140deg', pitch: '-24deg' } },
      { nodeId: 'finansman-yatirim', position: { yaw: '45deg', pitch: '-24deg' } }
    ],
    markers: [
      {
        id: 'm-sarmal',
        position: { yaw: '9deg', pitch: '-38deg' },
        imagePos: { x: 55, y: 78 },
        stagePos: { x: 55, y: 68 },
        tooltip: 'Dörtlü Sarmal İş Birliği Modeli',
        content: 'Üniversite, özel sektör, sivil toplum kuruluşları ve kamu destek mekanizmalarının bütüncül iş birliği ortamı.'
      },
      {
        id: 'm-pilot',
        position: { yaw: '-34deg', pitch: '-35deg' },
        imagePos: { x: 31, y: 76 },
        stagePos: { x: 31, y: 63 },
        tooltip: 'Sanayi Deneyimi & Pazar Bilgisi',
        content: 'Özel sektör ortaklarının üretim deneyimi ve pazar bilgisinin akademik araştırma altyapısıyla buluşması.'
      }
    ]
  },
  {
    id: 'finansman-yatirim',
    name: 'KOSGEB & Finansmana Erişim',
    shortName: 'Finansman',
    category: 'Destek & Yatırımcı',
    icon: 'bi-cash-coin',
    ready: false,
    panorama: 'assets/media/360/finansman-yatirim-360.jpg',
    fallbackImage: 'assets/images/campus/tekmer-entrance-ramp.jpg',
    thumb: 'assets/images/campus/thumbs/tekmer-entrance-ramp.jpg',
    capacity: '19,5 Milyon TL KOSGEB Onaylı Merkez',
    description:
      'Girişimciler için finansmana erişim, kamu destek mekanizmaları ve yatırımcı bağlantılarının geliştirildiği destek istasyonu.',
    stageFocus: { x: 50, y: 58 },
    defaultYaw: '0deg',
    defaultPitch: '-6deg',
    links: [
      { nodeId: 'milli-teknoloji', position: { yaw: '-130deg', pitch: '-6deg' } },
      { nodeId: 'global-olceklenme', position: { yaw: '35deg', pitch: '-6deg' } }
    ],
    markers: [
      {
        id: 'm-kosgeb',
        position: { yaw: '14deg', pitch: '0deg' },
        imagePos: { x: 58, y: 50 },
        stagePos: { x: 58, y: 48 },
        tooltip: '19,5 Milyon TL KOSGEB Kuruluş Desteği',
        content: '3 yıl boyunca geri ödemesiz kuruluş desteğiyle personel, eğitim, danışmanlık, organizasyon, tanıtım ve operasyonel giderlerin desteklenmesi.'
      },
      {
        id: 'm-yatirimci',
        position: { yaw: '-36deg', pitch: '3deg' },
        imagePos: { x: 30, y: 48 },
        stagePos: { x: 30, y: 45 },
        tooltip: 'Finansmana Erişim & Yatırımcı Bağlantıları',
        content: 'Bütüncül destek modeli kapsamında girişimcilerin finansmana erişim ve yatırımcı bağlantılarıyla güçlendirilmesi.'
      }
    ]
  },
  {
    id: 'global-olceklenme',
    name: 'Kuluçka Sonrası & Uluslararası Açılım',
    shortName: 'Uluslararası',
    category: 'Ölçeklenme Hedefi',
    icon: 'bi-globe2',
    ready: false,
    panorama: 'assets/media/360/global-olceklenme-360.jpg',
    fallbackImage: 'assets/images/campus/tekmer-exterior-sign.jpg',
    thumb: 'assets/images/campus/thumbs/tekmer-exterior-sign.jpg',
    capacity: 'İlk 3 Yılda 24 • 5 Yılda 30 Girişim',
    description:
      'İlk üç yılda 24, beş yıl içinde 30 teknoloji girişimini destekleyerek en az 12 girişimin büyüyerek daha geniş ulusal ve uluslararası pazarlara ulaşmasına katkı sağlayan ölçeklenme odağı.',
    stageFocus: { x: 50, y: 95 },
    defaultYaw: '0deg',
    defaultPitch: '-18deg',
    links: [
      { nodeId: 'mentorluk-egitim', position: { yaw: '-145deg', pitch: '-24deg' } },
      { nodeId: 'giris-danisma', position: { yaw: '150deg', pitch: '-24deg' } }
    ],
    markers: [
      {
        id: 'm-hedef',
        position: { yaw: '11deg', pitch: '-36deg' },
        imagePos: { x: 56, y: 76 },
        stagePos: { x: 56, y: 65 },
        tooltip: '24 / 30 Girişim & En Az 12 Ölçeklenme',
        content: 'İlk üç yılda 24, beş yıl içinde toplam 30 teknoloji girişimi ve en az 12 girişimin daha geniş pazarlara ulaşma hedefi.'
      },
      {
        id: 'm-ihracat',
        position: { yaw: '-34deg', pitch: '-34deg' },
        imagePos: { x: 31, y: 75 },
        stagePos: { x: 31, y: 62 },
        tooltip: 'Samsun’dan Uluslararası Pazarlara',
        content: 'Kuluçka sonrası süreçte yüksek katma değerli ürünlerle ulusal ve uluslararası pazarlara açılma desteği.'
      }
    ]
  }
];
