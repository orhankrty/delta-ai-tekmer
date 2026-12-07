import { SERVICES_DATA } from './services.js';
import { PROGRAMS_TRACKS } from './programs.js';
import { COMPANIES_DATA } from './companies.js';
import { TOUR_SCENES } from './tour-scenes.js';

const CORE_PAGES = [
  {
    category: 'pages',
    title: 'Ana Sayfa — DELTA AI TEKMER',
    desc: '19,5 Milyon TL KOSGEB onayı, Dörtlü Sarmal, 5746 teşvikleri, 9 bütüncül destek ve 360° ekosistem kokpiti.',
    url: 'index.html',
    icon: 'bi-house-door',
    keywords: 'delta ai home startseite الرئيسية anasayfa tekmer ballica samsun kosgeb 19.5'
  },
  {
    category: 'pages',
    title: 'Biz Kimiz, Dörtlü Sarmal & 5746 Rehberi',
    desc: 'Samsun Üniversitesi öncülüğü, 19,5M TL KOSGEB onayı, Dörtlü Sarmal, 8 sektör, Rektör mesajı ve 5746 mevzuatı.',
    url: 'biz-kimiz.html',
    icon: 'bi-building-check',
    keywords: 'about über uns من نحن 5746 4691 teknopark kosgeb vergi istisna dörtlü sarmal mahmut aydın rektör'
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
    desc: 'DELTA AI TEKMER Dörtlü Sarmal yönetişim yapısı ve yönetim kurulu üyeleri.',
    url: 'yonetim-kurulu.html',
    icon: 'bi-person-badge',
    keywords: 'board vorstand مجلس الإدارة yönetim kurulu liderlik'
  },
  {
    category: 'pages',
    title: 'Değerlendirme & Seçici Kurul',
    desc: 'Başvuru değerlendirme kriterleri, Samsun Üniversitesi, KOSGEB ve sektörel hakem kurulları.',
    url: 'degerlendirme-kurulu.html',
    icon: 'bi-people',
    keywords: 'evaluation selection committee bewertung لجنة التقييم seçici kurul jüri'
  },
  {
    category: 'pages',
    title: 'Desteklerimiz & Ekosistem Yetkinlikleri (9 Alan)',
    desc: 'Ön kuluçka, minimal çalışma alanı, yapay zekâ ve büyük veri, Millî Teknoloji Ar-Ge, 5746, fikrî mülkiyet ve global açılım.',
    url: 'hizmetlerimiz.html',
    icon: 'bi-grid-3x3-gap',
    keywords: 'services leistungen خدمات destekler milli teknoloji teknofest patent 5746'
  },
  {
    category: 'pages',
    title: 'Programlarımız & SSS',
    desc: 'Ön kuluçka, kuluçka, Yapay Zekâ Lab, Millî Teknoloji köprüsü, eğitim-mentörlük ve sık sorulan sorular.',
    url: 'programlarimiz.html',
    icon: 'bi-rocket-takeoff',
    keywords: 'programs programme برامج incubation faq sss kuluçka teknofest mentörlük'
  },
  {
    category: 'pages',
    title: 'Dörtlü Sarmal & İş Birliği Ağı',
    desc: 'Finansmana erişim, 19,5M TL KOSGEB hedefleri (24/30/12+), sanayi ortaklıkları ve uluslararası ölçeklenme.',
    url: 'is-birligi-agi.html',
    icon: 'bi-diagram-3',
    keywords: 'dörtlü sarmal quadruple helix finansman hibe tübitak kosgeb yatırımcı ölçeklenme global'
  },
  {
    category: 'pages',
    title: 'Ekosistem Girişimleri & 8 Dönüşüm Sektörü',
    desc: 'Savunma, havacılık, sağlık, otomotiv, imalat, tarım, lojistik ve enerji sektörlerindeki yapay zekâ girişimleri.',
    url: 'firmalar.html',
    icon: 'bi-grid-1x2',
    keywords: 'companies startups unternehmen شركات firmalar girişimler savunma havacılık sağlık tarım enerji'
  },
  {
    category: 'media',
    title: 'Ballıca Kampüsü Ekosistem Kokpiti & 360° Tur',
    desc: '8 ekosistem istasyonlu etkileşimli kokpit, canlı radar haritası, 360° küre görünümü ve medya arşivi.',
    url: 'sanal-tur.html',
    icon: 'bi-badge-vr',
    keywords: '360 virtual tour rundgang جولة افتراضية kokpit istasyon galeri media medya'
  },
  {
    category: 'pages',
    title: 'Girişim Başvuru Formu',
    desc: '3 adımlı online ön kuluçka, kuluçka ve 5746 Ar-Ge proje ön başvuru formu.',
    url: 'basvuru.html',
    icon: 'bi-send',
    keywords: 'apply application bewerbung تقديم başvuru kuluçka form'
  },
  {
    category: 'pages',
    title: 'İletişim & Ballıca Kampüsü Haritası',
    desc: 'Samsun Üniversitesi Ballıca Kampüsü adresi, telefon, ulaşım haritası ve iletişim formu.',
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
    desc: '3 adımlı online kuluçka ve 5746 proje ön başvurusu',
    url: 'basvuru.html',
    icon: 'bi-send-check-fill'
  },
  {
    title: '360° Ekosistem Kokpiti',
    desc: '8 Ballıca Kampüsü istasyonunu etkileşimli modda keşfet',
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
    title: 'Dörtlü Sarmal & İş Birliği Ağı',
    desc: '19,5M TL KOSGEB hedefleri, hibe ve ölçeklenme kanalları',
    url: 'is-birligi-agi.html',
    icon: 'bi-diagram-3-fill'
  }
];

export function buildSearchIndex() {
  const services = SERVICES_DATA.map((s) => ({
    category: 'services',
    title: s.title,
    desc: s.shortDesc,
    url: `hizmetlerimiz.html#${s.id}`,
    icon: s.icon,
    keywords: `${s.category || ''} ${s.highlight || ''} ${(s.features || []).join(' ')} destek hizmet service`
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
    keywords: `${c.sectorLabel} ${c.stage || ''} girişim firma startup`
  }));

  const rooms = TOUR_SCENES.map((r) => ({
    category: 'media',
    title: `360° Tur: ${r.name}`,
    desc: `${r.capacity} — ${r.description}`,
    url: `sanal-tur.html?oda=${r.id}`,
    icon: r.icon || 'bi-badge-vr',
    keywords: `${r.category} 360 sanal tur panorama istasyon station`
  }));

  return [...CORE_PAGES, ...services, ...programs, ...companies, ...rooms];
}
