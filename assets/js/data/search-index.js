import { SERVICES_DATA } from './services.js';
import { PROGRAMS_TRACKS } from './programs.js';
import { COMPANIES_DATA } from './companies.js';
import { TOUR_SCENES } from './tour-scenes.js';

const CORE_PAGES = [
  {
    category: 'pages',
    title: 'Ana Sayfa — Delta AI TEKMER',
    desc: '5746 Ar-Ge teşvikleri, kiralık ofisler, FabLab, 360° tur ve ekosistem vitrini.',
    url: 'index.html',
    icon: 'bi-house-door',
    keywords: 'delta ai home startseite الرئيسية anasayfa tekmer ballica samsun'
  },
  {
    category: 'pages',
    title: 'Biz Kimiz & 5746 Teşvik Rehberi',
    desc: 'Kurumsal hikaye, misyon/vizyon, 5746 vs 4691 karşılaştırma tablosu ve mevzuat.',
    url: 'biz-kimiz.html',
    icon: 'bi-building-check',
    keywords: 'about über uns من نحن 5746 4691 teknopark kosgeb vergi istisna tax steuer ضريبة'
  },
  {
    category: 'pages',
    title: '5746 Teşvik Oranı Simülatörü',
    desc: 'Ar-Ge ekip büyüklüğüne ve eğitim düzeyine göre stopaj ve SGK teşvik hesaplama.',
    url: 'biz-kimiz.html#tesvikler',
    icon: 'bi-calculator',
    keywords: 'simulator calculator rechner محاكي stopaj sgk arge incentive förderung حوافز'
  },
  {
    category: 'pages',
    title: 'Yönetim Kurulu',
    desc: 'Delta AI TEKMER kurumsal yönetişim yapısı ve yönetim kurulu üyeleri.',
    url: 'yonetim-kurulu.html',
    icon: 'bi-person-badge',
    keywords: 'board vorstand مجلس الإدارة yönetim kurulu liderlik'
  },
  {
    category: 'pages',
    title: 'Değerlendirme & Seçici Kurul',
    desc: 'Başvuru değerlendirme kriterleri, akademik ve sektörel hakem kurulları.',
    url: 'degerlendirme-kurulu.html',
    icon: 'bi-people',
    keywords: 'evaluation selection committee bewertung لجنة التقييم seçici kurul jüri'
  },
  {
    category: 'pages',
    title: 'Hizmetlerimiz & Fiziksel İmkânlar (9 Alan)',
    desc: 'Danışmanlık, kiralık ofis, FabLab, etkinlik, toplantı, podcast, teras, kafeterya, oyun alanı.',
    url: 'hizmetlerimiz.html',
    icon: 'bi-grid-3x3-gap',
    keywords: 'services leistungen خدمات office büro مكتب fablab podcast'
  },
  {
    category: 'pages',
    title: 'Programlarımız & SSS',
    desc: 'Ön kuluçka, hızlandırma, 5746 uyum eğitimleri, hackathon ve sık sorulan sorular.',
    url: 'programlarimiz.html',
    icon: 'bi-rocket-takeoff',
    keywords: 'programs programme برامج incubation acceleration faq sss kuluçka hızlandırma'
  },
  {
    category: 'pages',
    title: 'LEAP & Yatırım Ağı — Invest-Up Samsun',
    desc: 'Akıllı sermaye, melek yatırımcılar, VC/CVC fonları ve Demo Day zirvesi.',
    url: 'leap.html',
    icon: 'bi-graph-up-arrow',
    keywords: 'investment investor kapital استثمار leap invest-up fon sermaye'
  },
  {
    category: 'pages',
    title: 'Yerleşik Ekosistem Firmaları',
    desc: 'Yapay zeka, sağlık, havacılık, IoT, FinTech ve oyun girişimleri rehberi.',
    url: 'firmalar.html',
    icon: 'bi-grid-1x2',
    keywords: 'companies startups unternehmen شركات firmalar girişimler'
  },
  {
    category: 'media',
    title: '360° Sanal Ofis Turu & Medya Merkezi',
    desc: '8 mekânlı 360° etkileşimli ofis turu, tanıtım videoları ve fotoğraf galerisi.',
    url: 'sanal-tur.html',
    icon: 'bi-badge-vr',
    keywords: '360 virtual tour rundgang جولة افتراضية video foto galeri media medya'
  },
  {
    category: 'pages',
    title: 'Girişim Başvuru Formu',
    desc: '3 adımlı online girişim, kiralık ofis ve Ar-Ge proje ön başvuru formu.',
    url: 'basvuru.html',
    icon: 'bi-send',
    keywords: 'apply application bewerbung تقديم başvuru ofis kiralama form'
  },
  {
    category: 'pages',
    title: 'İletişim & Ballıca Kampüsü Haritası',
    desc: 'Adres, telefon, çalışma saatleri, ulaşım haritası ve iletişim formu.',
    url: 'iletisim.html',
    icon: 'bi-geo-alt',
    keywords: 'contact kontakt تواصل iletişim adres ballıca kampüsü 19 mayıs samsun harita map'
  },
  {
    category: 'pages',
    title: '6698 Sayılı KVKK & Aydınlatma Metinleri',
    desc: 'Kişisel verilerin korunması politikası, web aydınlatması, CCTV ve Madde 11 hakları.',
    url: 'kvkk.html',
    icon: 'bi-shield-check',
    keywords: 'kvkk privacy datenschutz خصوصية yasal legal cctv kamera aydınlatma'
  }
];

export const QUICK_ACTIONS = [
  {
    title: 'Girişim Başvurusu Yap',
    desc: '3 adımlı online ofis ve 5746 proje ön başvurusu',
    url: 'basvuru.html',
    icon: 'bi-send-check-fill'
  },
  {
    title: '360° Stüdyo Kokpiti',
    desc: '8 kampüs mekânını mimari sahne ve 360° modda gez',
    url: 'sanal-tur.html',
    icon: 'bi-compass-fill'
  },
  {
    title: '5746 Teşvik Simülatörü',
    desc: 'Ar-Ge personeli stopaj ve SGK avantajını hesapla',
    url: 'biz-kimiz.html#tesvikler',
    icon: 'bi-calculator-fill'
  },
  {
    title: 'İletişim & Ballıca Haritası',
    desc: 'Konum, ulaşım seçenekleri ve ziyaret randevusu',
    url: 'iletisim.html',
    icon: 'bi-geo-alt-fill'
  }
];

export function buildSearchIndex() {
  const services = SERVICES_DATA.map((s) => ({
    category: 'services',
    title: s.title,
    desc: s.shortDesc,
    url: `hizmetlerimiz.html#${s.id}`,
    icon: s.icon,
    keywords: `${s.category || ''} ${s.highlight || ''} ${(s.features || []).join(' ')} hizmet service`
  }));

  const programs = PROGRAMS_TRACKS.map((p) => ({
    category: 'programs',
    title: p.title,
    desc: p.description,
    url: `programlarimiz.html#${p.id}`,
    icon: p.icon,
    keywords: `${p.badge || ''} ${p.duration || ''} ${(p.outcomes || []).join(' ')} program`
  }));

  const companies = COMPANIES_DATA.map((c) => ({
    category: 'companies',
    title: c.name,
    desc: `${c.sectorLabel} — ${c.summary}`,
    url: `firmalar.html?firma=${c.id}`,
    icon: c.icon,
    keywords: `${c.sectorLabel} ${c.stage || ''} firma startup`
  }));

  const rooms = TOUR_SCENES.map((r) => ({
    category: 'media',
    title: `360° Tur: ${r.name}`,
    desc: `${r.capacity} — ${r.description}`,
    url: `sanal-tur.html?oda=${r.id}`,
    icon: r.icon || 'bi-badge-vr',
    keywords: `${r.category} 360 sanal tur panorama oda room`
  }));

  return [...CORE_PAGES, ...services, ...programs, ...companies, ...rooms];
}
