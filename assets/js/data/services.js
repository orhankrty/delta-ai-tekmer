/**
 * Samsun TEKMER — 9 Hizmet & Fiziksel İmkan Veri Manifesti
 * Hem Ana Sayfa 3D Flip Kartları hem de hizmetlerimiz.html tek kaynaktan beslenir.
 */

export const SERVICES_DATA = [
  {
    id: 'danismanlik',
    title: 'Danışmanlıklar',
    category: 'Uzman Desteği',
    shortDesc: 'Hukuk, 5746 mali müşavirlik, Ar-Ge teşvikleri ve marka danışmanlığı ücretsiz sunulur.',
    paragraphs: [
      'Samsun TEKMER, girişimcilik yolculuğunda karşılaşılan yatırım, finans, hukuk ve Ar-Ge teşvik süreçlerindeki engelleri aşmak amacıyla bünyesindeki girişimcilere bu alanlarda ücretsiz danışmanlık hizmetleri sağlar.',
      '5746 sayılı Kanun mevzuatına hakim mali müşavirlik uzmanlarımız bordro, stopaj ve Ar-Ge indirimi süreçlerinde yanınızda yer alırken; şirketler, sözleşmeler, fikri-sınai mülkiyet ve yatırım turları hukukunda teknoloji hukukçularımız birebir destek verir.',
      'Ulusal ve uluslararası hibe ve Ar-Ge teşvik programlarına (KOSGEB, TÜBİTAK, Horizon Europe vb.) proje yazım ve başvuru süreçlerinde uzman proje danışmanlarımız yol gösterir.'
    ],
    features: [
      '5746 Mali Müşavirlik & Bordro',
      'Şirketler & Yatırım Hukuku',
      'Fikri & Sınai Mülkiyet Desteği',
      'Ulusal/Uluslararası Hibe Proje Yazımı'
    ],
    icon: 'bi-briefcase',
    highlight: 'Ücretsiz Uzman Desteği',
    image: 'assets/images/services/about-campus.jpg',
    imageWidth: 1200,
    imageHeight: 896,
    imageAlt: 'Samsun TEKMER girişimcilere yönelik ücretsiz hukuk, finans ve teşvik danışmanlık alanı'
  },
  {
    id: 'ofisler',
    title: 'Kiralık Ofisler',
    category: 'Çalışma Alanları',
    shortDesc: 'Kapalı ofisler, tek kişilik kübikler ve esnek ortak çalışma alanları ile modern iş ortamı.',
    paragraphs: [
      'Ballıca Kampüsü’nde yer alan Samsun TEKMER’de teknoloji ekiplerinin tüm ölçeklerine uygun olarak tasarlanmış kapalı ofisler, tek kişilik odak kübikleri ve dinamik ortak çalışma alanları bulunur.',
      'Değerlendirme Kurulu onayı alan Ar-Ge girişimleri avantajlı kiralama koşullarıyla kapalı ofis veya kübiklerde yer alabilir; ortak çalışma alanları sayesinde diğer girişimcilerle sürekli etkileşim ve sinerji yakalayabilir.'
    ],
    features: [
      '7/24 Kartlı Güvenli Erişim',
      'Fiber Yüksek Hızlı İnternet',
      'Kapalı Ofis, Kübik & Co-Working',
      '5746 Mevzuatına Uygun Resmi Adres'
    ],
    icon: 'bi-building',
    highlight: '7/24 Güvenli Erişim',
    image: 'assets/images/hero/hero-hub.jpg',
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: 'Samsun TEKMER modern cam bölmeli kiralık ofisler ve ortak çalışma avlusu'
  },
  {
    id: 'fablab',
    title: 'FabLab',
    category: 'Prototipleme Laboratuvarı',
    shortDesc: '3D yazıcı, masaüstü CNC router ve elektronik test altyapısı ile hızlı ön prototipleme.',
    paragraphs: [
      'Donanım, IoT, robotik, medikal cihaz ve endüstriyel tasarım projeleri geliştiren girişimciler için uluslararası standartlarda hazırlanmış FabLab prototipleme laboratuvarı sunuyoruz.',
      '3D yazıcılar, masaüstü CNC router, lehimleme/elektronik test istasyonları ve ölçüm cihazlarıyla müşteri doğrulama aşamasında minimum sürdürülebilir ürün (MVP) üretim maliyetlerinizi ciddi oranda azaltabilirsiniz.'
    ],
    features: [
      'Endüstriyel & Reçine 3D Yazıcılar',
      'Masaüstü CNC Router',
      'Elektronik Test & Osiloskop Tezgahı',
      'Hızlı MVP & Endüstriyel Modelleme'
    ],
    icon: 'bi-cpu',
    highlight: 'Donanım & Prototip',
    image: 'assets/images/hero/hero-fablab.jpg',
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: 'Samsun TEKMER 3D yazıcı, CNC router ve elektronik test cihazlarıyla donatılmış FabLab laboratuvarı'
  },
  {
    id: 'etkinlik',
    title: 'Etkinlik Alanları',
    category: 'Lansman & Konferans',
    shortDesc: 'Lansman, demo day, şirket sunumu ve seminerler için yüksek kapasiteli modern salonlar.',
    paragraphs: [
      'Samsun TEKMER’in akustik ve görsel altyapısı yüksek etkinlik alanları; ürün lansmanları, Demo Day sahneleri, yatırımcı zirveleri, teknik seminerler ve hackathonlar için tasarlanmıştır.',
      '70 ile 150 kişi kapasiteli esnek oturma düzenine sahip modern salonlarımız, hem bünyemizdeki girişimlerin hem de bölgesel teknoloji topluluklarının kullanımına sunulmaktadır.'
    ],
    features: [
      '70 – 150 Kişi Kapasiteli Salonlar',
      'Geniş LED Sahne & Ses Sistemi',
      'Canlı Yayın & Hibrit Altyapı',
      'Lansman, Hackathon & Demo Day Uygunluğu'
    ],
    icon: 'bi-easel',
    highlight: '70 – 150 Kişilik Salonlar',
    image: 'assets/images/hero/hero-event.jpg',
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: 'Samsun TEKMER amfi oturma düzenli modern etkinlik ve lansman salonu'
  },
  {
    id: 'toplantisalonu',
    title: 'Toplantı Salonları',
    category: 'İş Görüşmeleri',
    shortDesc: 'Yatırımcı görüşmeleri ve uluslararası hibrit konferanslar için tam donanımlı odalar.',
    paragraphs: [
      'Farklı ekip büyüklüklerine göre kurgulanmış ses yalıtımlı toplantı odalarımız; müşteri sunumları, yatırımcı görüşmeleri, sprint planlamaları ve çevrim içi uluslararası konferanslar için hazırdır.',
      'Akıllı ekranlar, yüksek kaliteli konferans kameraları ve kolay rezervasyon düzeniyle profesyonel iş görüşmelerinizi kesintisiz yönetebilirsiniz.'
    ],
    features: [
      '4 – 16 Kişilik Modüler Odalar',
      '4K Ekran & Video Konferans Sistemi',
      'Akustik Ses Yalıtımı',
      'Esnek Rezervasyon Kullanımı'
    ],
    icon: 'bi-people',
    highlight: 'Video Konferans Hazır',
    image: 'assets/images/services/about-campus.jpg',
    imageWidth: 1200,
    imageHeight: 896,
    imageAlt: 'Samsun TEKMER cam bölmeli modern toplantı ve görüşme salonları'
  },
  {
    id: 'podcast',
    title: 'Podcast Stüdyosu',
    category: 'Medya & İçerik',
    shortDesc: 'Akustik yalıtımlı, profesyonel yayın ekipmanlı ve esnek rezervasyonlu kayıt stüdyosu.',
    paragraphs: [
      'Girişimlerin marka hikayelerini, kurucu söyleşilerini ve teknik içeriklerini yayın kalitesinde üretebilmeleri için profesyonel Podcast & Medya Stüdyosu altyapısı sunuyoruz.',
      'Yayın sınıfı kondenser mikrofonlar, çok kanallı ses mikseri, akustik duvar panelleri ve kontrollü stüdyo ışıklarıyla ekstra prodüksiyon maliyeti olmadan sesli ve görüntülü içerik kaydedebilirsiniz.'
    ],
    features: [
      'Yayın Kalitesi Mikrofon & Boom Kol',
      'Çok Kanallı Dijital Mikser',
      'Profesyonel Akustik Yalıtım',
      'Video Podcast Çekimine Uygun Işık'
    ],
    icon: 'bi-mic',
    highlight: 'Yayın Kalitesinde Ses',
    image: 'assets/images/services/podcast-studio.jpg',
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: 'Samsun TEKMER akustik panelli ve profesyonel mikrofonlu podcast stüdyosu'
  },
  {
    id: 'teras',
    title: 'Teras & Networking',
    category: 'Açık Hava Sosyal Alanı',
    shortDesc: 'Açık hava lansmanları, girişimci buluşmaları ve nefes almak için ferah kampüs terası.',
    paragraphs: [
      'Ballıca Kampüsü’nün yeşil doğası ve Karadeniz esintisine açılan ferah teras alanımız, yoğun geliştirme temposunda nefes alabileceğiniz ve diğer kurucularla doğal bağlar kurabileceğiniz özel bir mekandır.',
      'Açık hava networking kokteylleri, mentorluk sohbetleri ve yaz dönemi topluluk buluşmaları için ideal kurumsal atmosfer sunar.'
    ],
    features: [
      'Karadeniz & Kampüs Manzarası',
      'Açık Hava Networking & Kokteyl',
      'Konforlu Lounge Oturma Grupları',
      'Dış Mekan Wi-Fi Kapsaması'
    ],
    icon: 'bi-sun',
    highlight: 'Açık Hava Buluşmaları',
    image: 'assets/images/services/terrace-lounge.jpg',
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: 'Samsun TEKMER deniz ve yeşil tepe manzaralı açık hava networking terası'
  },
  {
    id: 'kafeterya',
    title: 'Kafeterya & Lounge',
    category: 'Sosyal Yaşam',
    shortDesc: 'Yatırımcı ve girişimcilerin kahve eşliğinde beyin fırtınası yaptığı sosyal etkileşim alanı.',
    paragraphs: [
      'Samsun TEKMER bünyesindeki kafeterya ve sosyal lounge alanları, geleneksel ofis sınırlarının ötesinde özgür, keyifli ve üretken bir iş yaşamı deneyimi oluşturur.',
      'Hızlı kahve molaları, samimi yatırımcı görüşmeleri ve ekipler arası fikir alışverişleri için gün boyu erişilebilir nitelikli sosyal alan sunar.'
    ],
    features: [
      'Nitelikli Kahve & İkram Alanı',
      'Gayriresmi Toplantı Masaları',
      'Gün Boyu Açık Lounge',
      'Topluluk İçi Doğal Networking'
    ],
    icon: 'bi-cup-hot',
    highlight: 'Sosyal İş Yaşamı',
    image: 'assets/images/services/terrace-lounge.jpg',
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: 'Samsun TEKMER kafeterya ve sosyal lounge alanı'
  },
  {
    id: 'oyunalani',
    title: 'Oyun & Dinlenme Alanı',
    category: 'Ekip Motivasyonu',
    shortDesc: 'Yoğun Ar-Ge ve ürün sprintleri arasında ekipçe dinlenmeye imkan tanıyan sosyal alan.',
    paragraphs: [
      'Yüksek tempolu yazılım ve Ar-Ge sprintleri arasında zihinsel yenilenme ve ekip içi motivasyonun gücüne inanıyoruz.',
      'Oyun konsolu (PlayStation), konforlu dinlenme köşeleri ve sosyal aktivite alanıyla girişim ekiplerinin hem eğlenip hem de toplulukla kaynaşabileceği keyifli bir mola alanı sunuyoruz.'
    ],
    features: [
      'PlayStation & Konsol Alanı',
      'Ekip İçi Turnuva & Sosyalleşme',
      'Konforlu Dinlenme Köşeleri',
      'Yaratıcı Mola Kültürü'
    ],
    icon: 'bi-controller',
    highlight: 'Takım İçi Motivasyon',
    image: 'assets/images/hero/hero-hub.jpg',
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: 'Samsun TEKMER girişim ekipleri için sosyal dinlenme ve oyun alanı'
  }
];
