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
    capacity: 'Ballıca Kampüsü • 2026 Sonu Açılış Hedefi',
    specs: ['KOSGEB Resmî Onaylı', '19,5 Milyon TL Destek', 'Ön Kuluçka & Kuluçka'],
    floor: { x: 170, y: 212, zone: 'Giriş' },
    description:
      'Samsun Üniversitesi Ballıca Kampüsü’nde konumlanan DELTA AI TEKMER’in karşılama, ön kuluçka yönlendirme ve ekosistem bilgilendirme noktası.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'ortak-calisma', position: { yaw: '35deg', pitch: '-4deg' } },
      { nodeId: 'mentorluk-egitim', position: { yaw: '-55deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-danisma',
        position: { yaw: '10deg', pitch: '-6deg' },
        stagePos: { x: 56, y: 54 },
        tooltip: 'KOSGEB Resmî Onaylı TEKMER',
        content: 'KOSGEB Teknoloji Merkezi Destek Programı kapsamında TEKMER adı kullanım hakkı ve 3 yıl boyunca 19,5 Milyon TL geri ödemesiz kuruluş desteği.'
      },
      {
        id: 'm-kabul',
        position: { yaw: '-25deg', pitch: '-2deg' },
        stagePos: { x: 26, y: 44 },
        tooltip: 'Ön Kuluçka & Kuluçka Yönlendirmesi',
        content: 'Öğrenciler, akademisyenler, girişimciler, araştırmacılar ve teknoloji geliştiriciler için fikirden girişime başlangıç noktası.'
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
    capacity: 'Samsun Üniversitesi Ballıca Kampüsü',
    specs: ['Ortak Üretim Alanı', 'Bütüncül Destek', '2026 Sonu Açılış'],
    floor: { x: 170, y: 138, zone: 'Merkez' },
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
    capacity: 'Yapay Zekâ • Yazılım • Büyük Veri',
    specs: ['Veri Analitiği', 'Dijitalleşme', '8 Dönüşüm Sektörü'],
    floor: { x: 270, y: 152, zone: 'İhtisas' },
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
    capacity: 'Samsun Üniversitesi Teknoloji Altyapısı',
    specs: ['Millî Teknoloji Atölyesi', 'TEKNOFEST', 'Proje Tabanlı Eğitim'],
    floor: { x: 105, y: 78, zone: 'Ar-Ge' },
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
    capacity: '19,5 Milyon TL KOSGEB Destekli Hizmetler',
    specs: ['Eğitim & Mentörlük', 'Şirketleşme', 'Fikrî & Sınai Mülkiyet'],
    floor: { x: 70, y: 184, zone: 'Kuluçka' },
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
    capacity: 'Üniversite • Özel Sektör • STK • Kamu',
    specs: ['Dörtlü Sarmal', 'Üniversite–Sanayi', 'STK İş Birliği Ağları'],
    floor: { x: 268, y: 80, zone: 'Sanayi' },
    description:
      'Üniversitenin akademik bilgi birikimi, özel sektörün üretim deneyimi ve pazar bilgisi, STK iş birliği ağları ve kamu desteklerini birleştiren Dörtlü Sarmal istasyonu.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'yapay-zeka-odagi', position: { yaw: '-140deg', pitch: '-4deg' } },
      { nodeId: 'finansman-yatirim', position: { yaw: '45deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-sarmal',
        position: { yaw: '10deg', pitch: '-5deg' },
        stagePos: { x: 54, y: 46 },
        tooltip: 'Dörtlü Sarmal İş Birliği Modeli',
        content: 'Üniversite, özel sektör, sivil toplum kuruluşları ve kamu destek mekanizmalarının bütüncül iş birliği ortamı.'
      },
      {
        id: 'm-pilot',
        position: { yaw: '-24deg', pitch: '-6deg' },
        stagePos: { x: 28, y: 56 },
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
    capacity: '19,5 Milyon TL KOSGEB Onaylı Merkez',
    specs: ['KOSGEB Desteği', 'Finansmana Erişim', 'Yatırımcı Bağlantıları'],
    floor: { x: 185, y: 54, zone: 'Finansman' },
    description:
      'Girişimciler için finansmana erişim, kamu destek mekanizmaları ve yatırımcı bağlantılarının geliştirildiği destek istasyonu.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'milli-teknoloji', position: { yaw: '-130deg', pitch: '-4deg' } },
      { nodeId: 'global-olceklenme', position: { yaw: '35deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-kosgeb',
        position: { yaw: '0deg', pitch: '-10deg' },
        stagePos: { x: 48, y: 52 },
        tooltip: '19,5 Milyon TL KOSGEB Kuruluş Desteği',
        content: '3 yıl boyunca geri ödemesiz kuruluş desteğiyle personel, eğitim, danışmanlık, organizasyon, tanıtım ve operasyonel giderlerin desteklenmesi.'
      },
      {
        id: 'm-yatirimci',
        position: { yaw: '26deg', pitch: '-4deg' },
        stagePos: { x: 74, y: 38 },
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
    capacity: 'İlk 3 Yılda 24 • 5 Yılda 30 Girişim',
    specs: ['24 / 30 Girişim', 'En Az 12 Ölçeklenme', 'Uluslararası Pazarlar'],
    floor: { x: 68, y: 112, zone: 'Ölçeklenme' },
    description:
      'İlk üç yılda 24, beş yıl içinde 30 teknoloji girişimini destekleyerek en az 12 girişimin büyüyerek daha geniş ulusal ve uluslararası pazarlara ulaşmasına katkı sağlayan ölçeklenme odağı.',
    defaultYaw: '0deg',
    defaultPitch: '0deg',
    links: [
      { nodeId: 'mentorluk-egitim', position: { yaw: '-145deg', pitch: '-4deg' } },
      { nodeId: 'giris-danisma', position: { yaw: '150deg', pitch: '-4deg' } }
    ],
    markers: [
      {
        id: 'm-hedef',
        position: { yaw: '20deg', pitch: '-4deg' },
        stagePos: { x: 60, y: 46 },
        tooltip: '24 / 30 Girişim & En Az 12 Ölçeklenme',
        content: 'İlk üç yılda 24, beş yıl içinde toplam 30 teknoloji girişimi ve en az 12 girişimin daha geniş pazarlara ulaşma hedefi.'
      },
      {
        id: 'm-ihracat',
        position: { yaw: '-24deg', pitch: '-6deg' },
        stagePos: { x: 28, y: 58 },
        tooltip: 'Samsun’dan Uluslararası Pazarlara',
        content: 'Kuluçka sonrası süreçte yüksek katma değerli ürünlerle ulusal ve uluslararası pazarlara açılma desteği.'
      }
    ]
  }
];
