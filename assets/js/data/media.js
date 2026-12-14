export const MEDIA_CATEGORIES = [
  { id: 'all', label: 'Tümü' },
  { id: 'video', label: 'Tanıtım Filmi' },
  { id: 'yerleske', label: 'Yerleşke & Dış Cephe' },
  { id: 'calisma', label: 'Çalışma Alanları' },
  { id: 'erisim', label: 'İç Mekân & Erişilebilirlik' }
];

export const MEDIA_ITEMS = [
  {
    id: 'vid-tanitim-filmi',
    type: 'video',
    category: 'video',
    categoryLabel: '00 / Tanıtım Filmi',
    duration: '01:00 · 1080p HD',
    title: 'DELTA AI TEKMER — Resmî Tanıtım Filmi (01:00)',
    description:
      'KOSGEB onayı, Dörtlü Sarmal modeli, 5 çekirdek teknoloji alanı, 8 dönüşüm sektörü ve Ballıca Kampüsü’nden gerçek mekân görüntülerini bir araya getiren 1080p 60 FPS kurumsal tanıtım filmi.',
    poster: 'assets/video/delta-ai-tekmer-tanitim-poster.jpg',
    src: 'assets/video/delta-ai-tekmer-tanitim.mp4',
    alt: 'DELTA AI TEKMER 1 dakikalık 1080p HD kurumsal tanıtım filmi kapağı'
  },
  {
    id: 'img-bina-tabela',
    type: 'photo',
    category: 'yerleske',
    categoryLabel: '01 / Yerleşke',
    title: 'DELTA AI TEKMER — Bina Dış Cephe ve Ana Giriş',
    description:
      'Samsun Üniversitesi Ballıca Kampüsü’ndeki merkez binasının giriş katında konumlanan DELTA AI Yapay Zekâ ve Dijitalleşme Teknoloji Merkezi’nin ana giriş ve tabela görünümü.',
    poster: 'assets/images/campus/tekmer-exterior-sign.jpg',
    src: 'assets/images/campus/tekmer-exterior-sign.jpg',
    alt: 'Samsun Üniversitesi Ballıca Kampüsü DELTA AI TEKMER bina dış cephesi ve ana giriş tabelası'
  },
  {
    id: 'img-yerleske-genel',
    type: 'photo',
    category: 'yerleske',
    categoryLabel: '01 / Yerleşke',
    title: 'Ballıca Kampüsü Genel Görünümü & Erişilebilir Giriş',
    description:
      'Giriş katında konumlanan DELTA AI TEKMER’in engelsiz rampa ve ana giriş aksının birlikte çözüldüğü fiziksel erişim noktası, otopark imkânı ve bilgi işlem birim altyapısı.',
    poster: 'assets/images/campus/tekmer-exterior-wide.jpg',
    src: 'assets/images/campus/tekmer-exterior-wide.jpg',
    alt: 'DELTA AI TEKMER fiziki yerleşiminin Ballıca Kampüsü içindeki genel görünümü'
  },
  {
    id: 'img-ortak-calisma',
    type: 'photo',
    category: 'calisma',
    categoryLabel: '02 / Çalışma Alanları',
    title: 'Ortak Çalışma Alanı',
    description:
      'Esnek masa düzeni, akustik bölmeler, ergonomik oturma grupları ve günlük TEKMER kullanımına uygun aydınlık ortak çalışma ortamı.',
    poster: 'assets/images/campus/tekmer-coworking.jpg',
    src: 'assets/images/campus/tekmer-coworking.jpg',
    alt: 'DELTA AI TEKMER ortak çalışma alanı esnek masa düzeni ve ergonomik koltuklar'
  },
  {
    id: 'img-ekip-calisma',
    type: 'photo',
    category: 'calisma',
    categoryLabel: '02 / Çalışma Alanları',
    title: 'Ekip / Girişimci Çalışma Alanı',
    description:
      'Ballıca Kampüsü yeşilliğine bakan, proje ekiplerinin ve girişimcilerin odaklanarak ortak üretim yapabileceği çalışma odası.',
    poster: 'assets/images/campus/tekmer-team-office.jpg',
    src: 'assets/images/campus/tekmer-team-office.jpg',
    alt: 'DELTA AI TEKMER ekip ve girişimci çalışma alanı'
  },
  {
    id: 'img-ic-giris',
    type: 'photo',
    category: 'erisim',
    categoryLabel: '03 / İç Mekân',
    title: 'İç Giriş ve Yönlendirme Aksı',
    description:
      'Giriş, koridor ve ortak alanlar arasındaki akışı kolaylaştıran fotoselli cam kapı ve hissedilebilir zemin yönlendirme sistemi.',
    poster: 'assets/images/campus/tekmer-interior-corridor.jpg',
    src: 'assets/images/campus/tekmer-interior-corridor.jpg',
    alt: 'DELTA AI TEKMER iç giriş kapısı, koridor ve hissedilebilir zemin yönlendirme aksı'
  },
  {
    id: 'img-dis-rampa',
    type: 'photo',
    category: 'erisim',
    categoryLabel: '03 / İç Mekân',
    title: 'Dış Giriş / Rampa Bağlantısı',
    description:
      'Engelsiz erişim standartlarına uygun dış rampa, hissedilebilir yürüyüş yolu ve ana giriş saçak bağlantısı.',
    poster: 'assets/images/campus/tekmer-entrance-ramp.jpg',
    src: 'assets/images/campus/tekmer-entrance-ramp.jpg',
    alt: 'DELTA AI TEKMER dış giriş rampası ve hissedilebilir yürüyüş yolu bağlantısı'
  }
];
