/**
 * Samsun TEKMER — Kurumsal Kurullar Veri Manifesti (Sentetik / Mock)
 * --------------------------------------------------------------------------
 * Gerçek yönetim, değerlendirme ve seçici kurul üyeleri netleştiğinde
 * bu dosyadaki nesneleri güncelleyip "photo" alanına gerçek portre yolunu
 * (örn. 'assets/images/team/ad-soyad.jpg') eklemeniz yeterlidir.
 * "photo" boş bırakıldığında otomatik kurumsal monogram SVG portresi üretilir.
 */

export const MANAGEMENT_BOARD = [
  {
    id: 'yk-1',
    name: 'Ahmet K. Yılmaz',
    initials: 'AY',
    role: 'Yönetim Kurulu Başkanı',
    organization: 'Samsun TEKMER Kurucu Ortaklık (Mock)',
    bio: 'Bölgesel sanayi ve teknoloji yatırımları alanında 20+ yıllık liderlik deneyimiyle özel teşebbüs TEKMER vizyonuna liderlik etmektedir.',
    focus: 'Strateji & Yatırım',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'yk-2',
    name: 'Dr. Selin Demirtaş',
    initials: 'SD',
    role: 'Yönetim Kurulu Başkan Yrd.',
    organization: 'Karadeniz Girişim Grubu (Mock)',
    bio: 'Üniversite-sanayi iş birliği, ticarileşme ve Ar-Ge ekosistemleri üzerine ulusal ve uluslararası programlar yürütmektedir.',
    focus: 'Ekosistem & İş Birliği',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'yk-3',
    name: 'Murat Öztürk',
    initials: 'MÖ',
    role: 'CEO / Genel Müdür',
    organization: 'Samsun TEKMER',
    bio: 'Samsun TEKMER’in günlük operasyonlarını, hızlandırma programlarını, kuluçka süreçlerini ve yatırımcı ilişkilerini yönetmektedir.',
    focus: 'Operasyon & Büyüme',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'yk-4',
    name: 'Prof. Dr. Hakan Kaya',
    initials: 'HK',
    role: 'Yönetim Kurulu Üyesi',
    organization: 'Akademik Paydaş Temsilcisi (Mock)',
    bio: 'Yapay zeka, havacılık ve ileri imalat teknolojileri alanında akademik araştırma ve teknoloji transferi süreçlerine rehberlik etmektedir.',
    focus: 'Ar-Ge & Teknoloji Transferi',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  }
];

export const EVALUATION_BOARD = [
  {
    id: 'dk-1',
    name: 'Ahmet K. Yılmaz',
    initials: 'AY',
    role: 'Değerlendirme Kurulu Başkanı',
    organization: 'Samsun TEKMER Yönetim Kurulu',
    bio: 'TEKMER kabul süreçlerinde proje sürdürülebilirliği ve ölçeklenebilirlik değerlendirmelerine başkanlık etmektedir.',
    focus: 'İş Modeli & Ölçekleme',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'dk-2',
    name: 'Murat Öztürk',
    initials: 'MÖ',
    role: 'CEO / Kurul Üyesi',
    organization: 'Samsun TEKMER',
    bio: 'Girişimlerin kuluçka olgunluk düzeyi, ofis/FabLab kaynak ihtiyacı ve 5746 proje uyumluluğunu koordine etmektedir.',
    focus: '5746 Uyumluluk',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'dk-3',
    name: 'M. Emre Aksoy',
    initials: 'EA',
    role: 'KOSGEB Temsilcisi (Mock)',
    organization: 'KOSGEB Samsun Müdürlüğü',
    bio: 'KOSGEB İŞGEM/TEKMER mevzuatı ve girişimci destek programları kapsamında kamu gözetimi ve uygunluk değerlendirmesi sağlar.',
    focus: 'KOSGEB Mevzuatı',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'dk-4',
    name: 'Doç. Dr. Zeynep Aydın',
    initials: 'ZA',
    role: 'Akademik Kurul Üyesi (Mock)',
    organization: 'Teknoloji Transfer Ofisi',
    bio: 'Başvuran projelerin bilimsel özgünlük, Ar-Ge niteliği ve fikri mülkiyet potansiyelini incelemektedir.',
    focus: 'Ar-Ge & Fikri Mülkiyet',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'dk-5',
    name: 'Kemal Arslan',
    initials: 'KA',
    role: 'Sektör Temsilcisi (Mock)',
    organization: 'Samsun Sanayi & Teknoloji Ağı',
    bio: 'Bölge sanayisinin dijital dönüşüm ihtiyaçlarıyla uyumlu B2B teknoloji girişimlerine pazar değerlendirmesi sunar.',
    focus: 'Sanayi & B2B Pazar',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  }
];

export const SELECTION_COMMITTEE = [
  {
    id: 'sk-1',
    name: 'Deniz Çelik',
    initials: 'DÇ',
    role: 'Yatırımcı & Jüri Üyesi',
    organization: 'LEAP Yatırım Ağı (Mock)',
    bio: 'Erken aşama SaaS, yapay zeka ve B2B teknoloji girişimlerine akıllı sermaye ve uluslararası büyüme mentorluğu sağlamaktadır.',
    focus: 'Erken Aşama Yatırım',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'sk-2',
    name: 'Av. Burcu Şahin',
    initials: 'BŞ',
    role: 'Teknoloji Hukuku Uzmanı',
    organization: 'Girişim Hukuk Danışmanlığı (Mock)',
    bio: 'Şirketler hukuku, hissedarlık sözleşmeleri, yatırım turları ve KVKK uyumluluğu alanlarında jüri ve danışman olarak görev alır.',
    focus: 'Yatırım & Fikri Mülkiyet Hukuku',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'sk-3',
    name: 'Caner Yıldız',
    initials: 'CY',
    role: 'Melek Yatırımcı & Girişimci',
    organization: 'Karadeniz Melek Yatırım Ağı (Mock)',
    bio: 'Başarılı teknoloji çıkış deneyimiyle erken aşama kuruculara ürün-pazar uyumu ve büyüme stratejileri konusunda rehberlik eder.',
    focus: 'Ürün-Pazar Uyumu',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'sk-4',
    name: 'Dr. Elif Karahan',
    initials: 'EK',
    role: 'Derin Teknoloji Mentoru',
    organization: 'İnovasyon & Kuluçka Ağı (Mock)',
    bio: 'Sağlık teknolojileri, biyomedikal ve donanım projelerinin prototipten sertifikasyona geçiş süreçlerini değerlendirir.',
    focus: 'DeepTech & MedTech',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'sk-5',
    name: 'Onur Koç',
    initials: 'OK',
    role: 'Finans & 5746 Danışmanı',
    organization: 'Ar-Ge Mali Danışmanlık (Mock)',
    bio: 'Ar-Ge harcama planlaması, 5746 vergi muafiyetleri ve finansal projeksiyonların tutarlılığını değerlendirir.',
    focus: 'Finansal Projeksiyon',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  },
  {
    id: 'sk-6',
    name: 'Tuğba Erdem',
    initials: 'TE',
    role: 'Venture Builder & Jüri',
    organization: 'Global Büyüme Fonu (Mock)',
    bio: 'Türkiye çıkışlı teknoloji girişimlerinin Avrupa ve MENA pazarlarına açılma stratejilerinde seçici kurul üyesidir.',
    focus: 'Global Pazara Giriş',
    photo: '',
    linkedin: 'https://www.linkedin.com/'
  }
];
