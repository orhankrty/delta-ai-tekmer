export const MEDIA_CATEGORIES = [
  { id: 'all', label: 'Tümü' },
  { id: 'video', label: 'Tanıtım Videoları' },
  { id: 'ofisler', label: 'Ofis & Çalışma Alanları' },
  { id: 'fablab', label: 'FabLab & Stüdyo' },
  { id: 'etkinlik', label: 'Etkinlik & Teras' }
];

export const MEDIA_ITEMS = [
  {
    id: 'vid-tanitim',
    type: 'video',
    category: 'video',
    categoryLabel: 'Tanıtım Filmi',
    duration: '02:15',
    title: 'Delta AI TEKMER Tanıtım Filmi — Ballıca Kampüsü',
    description:
      'Ballıca Kampüsü girişimcilik ekosistemi, 5746 sayılı Kanun teşvikleri ve modern çalışma alanlarını tanıtan kurumsal kampüs filmi.',
    poster: 'assets/images/hero/hero-hub.jpg',
    src: 'assets/images/hero/hero-hub.jpg',
    isVideoReady: false,
    alt: 'Delta AI TEKMER tanıtım filmi kapak görseli'
  },
  {
    id: 'vid-fablab',
    type: 'video',
    category: 'video',
    categoryLabel: 'Mekân Tanıtımı',
    duration: '01:40',
    title: 'FabLab & Donanım Girişimciliği Turu',
    description:
      '3D yazıcılar, masaüstü CNC router ve elektronik ölçüm tezgahlarıyla donanım girişimlerinin prototipleme yolculuğu.',
    poster: 'assets/images/hero/hero-fablab.jpg',
    src: 'assets/images/hero/hero-fablab.jpg',
    isVideoReady: false,
    alt: 'Delta AI TEKMER FabLab tanıtım videosu kapağı'
  },
  {
    id: 'vid-investup',
    type: 'video',
    category: 'video',
    categoryLabel: 'Etkinlik Özeti',
    duration: '03:05',
    title: 'Yatırımcı & Girişimci Buluşmaları — Aftermovie',
    description:
      'Demo Day sahne sunumları, hackathonlar ve Invest-Up Samsun yatırımcı buluşmalarından öne çıkan kurumsal kareler.',
    poster: 'assets/images/hero/hero-event.jpg',
    src: 'assets/images/hero/hero-event.jpg',
    isVideoReady: false,
    alt: 'Delta AI TEKMER etkinlik salonu aftermovie kapağı'
  },
  {
    id: 'img-atrium',
    type: 'photo',
    category: 'ofisler',
    categoryLabel: 'Ofis & Çalışma Alanları',
    title: 'Ana Avlu & Kiralık Ofis Katları',
    description: 'Doğal ışık alan çok katlı çalışma avlusu ve cam bölmeli modern teknoloji ofisleri.',
    poster: 'assets/images/hero/hero-hub.jpg',
    src: 'assets/images/hero/hero-hub.jpg',
    alt: 'Delta AI TEKMER ana avlu ve çok katlı girişim ofisleri'
  },
  {
    id: 'img-coworking',
    type: 'photo',
    category: 'ofisler',
    categoryLabel: 'Ofis & Çalışma Alanları',
    title: 'Ortak Çalışma & Danışmanlık Lounge',
    description: 'Ballıca Kampüsü yeşilliğine bakan ferah ortak çalışma masaları ve toplantı odaları.',
    poster: 'assets/images/services/about-campus.jpg',
    src: 'assets/images/services/about-campus.jpg',
    alt: 'Delta AI TEKMER ortak çalışma alanı ve cam toplantı odaları'
  },
  {
    id: 'img-fablab',
    type: 'photo',
    category: 'fablab',
    categoryLabel: 'FabLab & Stüdyo',
    title: 'FabLab Prototipleme Laboratuvarı',
    description: '3D yazıcılar, masaüstü CNC router ve hassas elektronik ölçüm tezgahlarıyla donanım üretim üssü.',
    poster: 'assets/images/hero/hero-fablab.jpg',
    src: 'assets/images/hero/hero-fablab.jpg',
    alt: 'Delta AI TEKMER FabLab donanım laboratuvarı'
  },
  {
    id: 'img-podcast',
    type: 'photo',
    category: 'fablab',
    categoryLabel: 'FabLab & Stüdyo',
    title: 'Podcast & Medya Kayıt Stüdyosu',
    description: 'Akustik ahşap ve lacivert panelli, profesyonel kondenser mikrofonlu yayın stüdyosu.',
    poster: 'assets/images/services/podcast-studio.jpg',
    src: 'assets/images/services/podcast-studio.jpg',
    alt: 'Delta AI TEKMER profesyonel podcast kayıt stüdyosu'
  },
  {
    id: 'img-auditorium',
    type: 'photo',
    category: 'etkinlik',
    categoryLabel: 'Etkinlik & Teras',
    title: 'Demo Day & Konferans Salonu',
    description: '70–150 kişilik amfi oturma düzeni ve geniş sahne ekranıyla lansman ve paneller.',
    poster: 'assets/images/hero/hero-event.jpg',
    src: 'assets/images/hero/hero-event.jpg',
    alt: 'Delta AI TEKMER konferans ve Demo Day salonu'
  },
  {
    id: 'img-terrace',
    type: 'photo',
    category: 'etkinlik',
    categoryLabel: 'Etkinlik & Teras',
    title: 'Karadeniz Manzaralı Teras & Kafeterya',
    description: 'Açık hava networking buluşmaları, kahve molaları ve girişimci sohbetleri için kampüs terası.',
    poster: 'assets/images/services/terrace-lounge.jpg',
    src: 'assets/images/services/terrace-lounge.jpg',
    alt: 'Delta AI TEKMER deniz manzaralı açık hava networking terası'
  }
];
