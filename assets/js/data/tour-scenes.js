export const TOUR_SCENES = [
  {
    id: 'giris-danisma',
    name: 'Karşılama & 5746 Danışma',
    shortName: 'Karşılama',
    category: 'Giriş & Başvuru',
    icon: 'bi-door-open',
    ready: false,
    panorama: 'assets/media/360/giris-danisma-360.jpg',
    fallbackImage: 'assets/images/hero/hero-hub.jpg',
    capacity: 'Ballıca Kampüsü • 2026 Sonu Açılış Hedefi',
    specs: ['KOSGEB Resmî Onaylı', '5746 Danışma', 'Ön Kuluçka Kabulü'],
    floor: { x: 170, y: 212, zone: 'Giriş' },
    description:
      'Samsun Üniversitesi Ballıca Kampüsü’nde konumlanan DELTA AI TEKMER’in karşılama, ön başvuru yönlendirme ve 5746 / KOSGEB mevzuat danışma noktası.',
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
        tooltip: '5746 & KOSGEB Danışma Noktası',
        content: '19,5 Milyon TL KOSGEB onaylı TEKMER yapısı, başvuru adımları ve 5746 teşvik süreçleri hakkında yüz yüze yönlendirme.'
      },
      {
        id: 'm-kabul',
        position: { yaw: '-25deg', pitch: '-2deg' },
        stagePos: { x: 26, y: 44 },
        tooltip: 'Ön Kuluçka & Kuluçka Kabulü',
        content: 'Öğrenci, akademisyen, araştırmacı ve girişimciler için şeffaf başvuru ve değerlendirme koordinasyonu.'
      }
    ]
  },
  {
    id: 'ortak-calisma',
    name: 'Minimal Çalışma Alanı',
    shortName: 'Çalışma Alanı',
    category: 'Yalın Fiziksel Ortam',
    icon: 'bi-laptop',
    ready: false,
    panorama: 'assets/media/360/ortak-calisma-360.jpg',
    fallbackImage: 'assets/images/services/about-campus.jpg',
    capacity: 'Ballıca Kampüsü • Odaklı Çalışma Ortamı',
    specs: ['Yalın Masa Düzeni', 'Yüksek Hızlı Ağ', '5746 Resmî Adres'],
    floor: { x: 170, y: 138, zone: 'Merkez' },
    description:
      'Gösterişten uzak, üretkenliği merkeze alan minimal çalışma masalarıyla teknoloji ekiplerinin Ballıca Kampüsü içinde odaklanarak proje geliştirdiği fiziksel merkez alanı.',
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
        tooltip: 'Yalın & Odaklı Çalışma Ortamı',
        content: 'Ön kuluçka ve kuluçka ekiplerinin akademik çevreyle iç içe, sade ve verimli biçimde çalıştığı paylaşımlı çalışma düzeni.'
      },
      {
        id: 'm-adres',
        position: { yaw: '-20deg', pitch: '-4deg' },
        stagePos: { x: 32, y: 42 },
        tooltip: 'Ballıca Kampüsü 5746 Adresi',
        content: 'Kabul edilen teknoloji girişimleri için 5746 sayılı Kanun kapsamına uyumlu kurumsal yerleşim noktası.'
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
    fallbackImage: 'assets/images/hero/hero-fablab.jpg',
    capacity: 'Yapay Zekâ • Yazılım • Büyük Veri',
    specs: ['Veri Analitiği', 'Dijitalleşme', '8 Hedef Sektör'],
    floor: { x: 270, y: 152, zone: 'İhtisas' },
    description:
      'Yapay zekâ, yazılım, büyük veri, veri analitiği ve dijitalleşme odaklı projelerin 8 öncelikli sektörün gerçek ihtiyaçlarına göre ürünleştirildiği çekirdek ihtisas istasyonu.',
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
        tooltip: 'Yapay Zekâ & Veri Analitiği',
        content: 'Makine öğrenmesi, karar destek sistemleri ve ölçeklenebilir yazılım mimarileri için teknik geliştirme odağı.'
      },
      {
        id: 'm-sekiz-sektor',
        position: { yaw: '28deg', pitch: '-3deg' },
        stagePos: { x: 72, y: 40 },
        tooltip: '8 Dönüşüm Sektörü',
        content: 'Savunma, havacılık, sağlık, otomotiv, makine-imalat, tarım, lojistik ve enerji sektörlerine yönelik dijitalleşme çözümleri.'
      }
    ]
  },
  {
    id: 'milli-teknoloji',
    name: 'Millî Teknoloji & TEKNOFEST Köprüsü',
    shortName: 'Millî Teknoloji',
    category: 'Üniversite Ar-Ge',
    icon: 'bi-tools',
    ready: false,
    panorama: 'assets/media/360/milli-teknoloji-360.jpg',
    fallbackImage: 'assets/images/hero/hero-fablab.jpg',
    capacity: 'Samsun Üniversitesi Araştırma Altyapısı',
    specs: ['Millî Teknoloji Atölyesi', 'TEKNOFEST', 'Proje Tabanlı Eğitim'],
    floor: { x: 105, y: 78, zone: 'Ar-Ge' },
    description:
      'Samsun Üniversitesi araştırma projeleri, proje tabanlı eğitim yaklaşımı, Millî Teknoloji Atölyesi ve TEKNOFEST çalışmalarıyla bütünleşik Ar-Ge ve prototipleme bağlantısı.',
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
        content: 'Üniversitenin Millî Teknoloji Atölyesi ile entegre prototipleme, teknik test ve mühendislik doğrulama desteği.'
      },
      {
        id: 'm-teknofest',
        position: { yaw: '35deg', pitch: '-8deg' },
        stagePos: { x: 68, y: 50 },
        tooltip: 'TEKNOFEST’ten Girişime Geçiş',
        content: 'Öğrenci ve akademisyenlerin yarışma ve araştırma çıktılarının ticarileşebilir teknoloji girişimlerine taşınması.'
      }
    ]
  },
  {
    id: 'mentorluk-egitim',
    name: 'Eğitim, Mentörlük & Kurullar',
    shortName: 'Eğitim',
    category: 'Yetkinlik & Hukuk',
    icon: 'bi-mortarboard',
    ready: false,
    panorama: 'assets/media/360/mentorluk-egitim-360.jpg',
    fallbackImage: 'assets/images/hero/hero-event.jpg',
    capacity: 'KOSGEB Destekli Sürekli Eğitim & Danışmanlık',
    specs: ['Birebir Mentörlük', 'Fikrî Mülkiyet', 'Şirketleşme'],
    floor: { x: 70, y: 184, zone: 'Kuluçka' },
    description:
      'Girişimcilik eğitimleri, birebir akademik ve sektörel mentörlük, şirketleşme rehberliği ile fikrî ve sınai mülkiyet hakları danışmanlığının yürütüldüğü gelişim istasyonu.',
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
        tooltip: 'Akademik & Sektörel Mentörlük',
        content: 'İş modeli doğrulama, ürün geliştirme ve ticarileşme adımlarında uzman akademisyen ve iş dünyası rehberliği.'
      },
      {
        id: 'm-ip',
        position: { yaw: '-28deg', pitch: '-10deg' },
        stagePos: { x: 24, y: 62 },
        tooltip: 'Fikrî & Sınai Mülkiyet Desteği',
        content: 'Patent, faydalı model, yazılım telifi ve marka tescili süreçlerinde koruma ve lisanslama yönlendirmesi.'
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
    fallbackImage: 'assets/images/services/about-campus.jpg',
    capacity: 'Üniversite • Özel Sektör • STK • Kamu',
    specs: ['4 Paydaşlı Model', 'Pilot Uygulama', 'Sektör Ortaklığı'],
    floor: { x: 268, y: 80, zone: 'Sanayi' },
    description:
      'Üniversite, özel sektör, sivil toplum kuruluşları ve kamu kurumlarını aynı ekosistemde buluşturan Dörtlü Sarmal iş birliği ve sanayi doğrulama istasyonu.',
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
        tooltip: 'Dörtlü Sarmal Paydaş Ağı',
        content: 'Samsun Üniversitesi öncülüğünde sanayi kuruluşları, STK’lar ve kamu kurumlarıyla yürütülen ortak inovasyon modeli.'
      },
      {
        id: 'm-pilot',
        position: { yaw: '-24deg', pitch: '-6deg' },
        stagePos: { x: 28, y: 56 },
        tooltip: 'Sanayi Pilot & Saha Doğrulaması',
        content: 'Girişimlerin geliştirdiği yapay zekâ çözümlerinin gerçek üretim ve hizmet ortamlarında test edilmesi.'
      }
    ]
  },
  {
    id: 'finansman-yatirim',
    name: 'KOSGEB & Finansman Erişimi',
    shortName: 'Finansman',
    category: 'Hibe & Yatırımcı',
    icon: 'bi-cash-coin',
    ready: false,
    panorama: 'assets/media/360/finansman-yatirim-360.jpg',
    fallbackImage: 'assets/images/hero/hero-event.jpg',
    capacity: '19,5 Milyon TL KOSGEB Onaylı Merkez',
    specs: ['KOSGEB & TÜBİTAK', 'Yatırımcı Bağlantısı', 'Finansal Hazırlık'],
    floor: { x: 185, y: 54, zone: 'Finansman' },
    description:
      'KOSGEB ve TÜBİTAK Ar-Ge hibelerine erişim, kurumsal fon programları ve erken aşama yatırımcı bağlantılarının koordine edildiği büyüme istasyonu.',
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
        tooltip: '19,5 Milyon TL KOSGEB Destekli Yapı',
        content: '3 yıl boyunca geri ödemesiz kuruluş desteğiyle sürdürülebilir eğitim, danışmanlık ve operasyonel hizmet kapasitesi.'
      },
      {
        id: 'm-yatirimci',
        position: { yaw: '26deg', pitch: '-4deg' },
        stagePos: { x: 74, y: 38 },
        tooltip: 'Yatırımcı & Hibe Eşleşmeleri',
        content: 'Ar-Ge hibeleri, kamu çağrıları ve yatırımcı buluşmalarıyla girişimlerin büyüme sermayesine ulaşması.'
      }
    ]
  },
  {
    id: 'global-olceklenme',
    name: 'Kuluçka Sonrası & Global Açılım',
    shortName: 'Global',
    category: 'Ölçeklenme & İhracat',
    icon: 'bi-globe2',
    ready: false,
    panorama: 'assets/media/360/global-olceklenme-360.jpg',
    fallbackImage: 'assets/images/hero/hero-hub.jpg',
    capacity: '5 Yılda 30 Girişim • En Az 12 Ölçeklenme',
    specs: ['İlk 3 Yılda 24 Girişim', '12+ Ölçeklenme', 'Uluslararası Pazar'],
    floor: { x: 68, y: 112, zone: 'Ölçeklenme' },
    description:
      'İlk 3 yılda 24, 5 yılda 30 teknoloji girişimini destekleyerek en az 12 girişimi ulusal ve uluslararası pazarlara taşıyan kuluçka sonrası ölçeklenme istasyonu.',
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
        tooltip: '24 / 30 Girişim & 12+ Ölçeklenme',
        content: 'Ölçülebilir 5 yıllık büyüme hedefleriyle Samsun’dan doğan sürdürülebilir teknoloji girişimleri.'
      },
      {
        id: 'm-ihracat',
        position: { yaw: '-24deg', pitch: '-6deg' },
        stagePos: { x: 28, y: 58 },
        tooltip: 'Uluslararası Pazarlara Açılım',
        content: 'Kuluçka sonrası dönemde global iş ortaklıkları, yazılım ihracatı ve uluslararası büyüme rehberliği.'
      }
    ]
  }
];
