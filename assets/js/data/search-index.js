import { SERVICES_DATA } from './services.js';
import { PROGRAMS_TRACKS } from './programs.js';
import { COMPANIES_DATA } from './companies.js';
import { TOUR_SCENES } from './tour-scenes.js';

const CORE_PAGES = [
  {
    category: 'pages',
    title: 'Ana Sayfa — DELTA AI TEKMER',
    desc: '19,5 Milyon TL KOSGEB onayı, Dörtlü Sarmal, 9 bütüncül destek alanı ve 360° ekosistem kokpiti.',
    url: 'index.html',
    icon: 'bi-house-door',
    keywords: 'delta ai home startseite الرئيسية anasayfa tekmer ballica samsun kosgeb 19.5'
  },
  {
    category: 'pages',
    title: 'Biz Kimiz, Dörtlü Sarmal & KOSGEB Desteği',
    desc: 'Samsun Üniversitesi öncülüğü, 19,5 Milyon TL KOSGEB onayı, Dörtlü Sarmal, 8 sektör ve Rektör Prof. Dr. Mahmut Aydın’ın birebir açıklamaları.',
    url: 'biz-kimiz.html',
    icon: 'bi-building-check',
    keywords: 'about über uns من نحن kosgeb 19.5 dörtlü sarmal mahmut aydın rektör samsun üniversitesi'
  },
  {
    category: 'pages',
    title: 'Ekosistem Destek Rehberi & 5 Yıllık Hedefler',
    desc: 'Hedef profilinize ve kuluçka evrenize göre DELTA AI TEKMER destek başlıklarını inceleyin.',
    url: 'biz-kimiz.html#destek-rehberi',
    icon: 'bi-compass',
    keywords: 'rehber guide destek ön kuluçka kuluçka kosgeb 24 30 12 girişim hedef'
  },
  {
    category: 'pages',
    title: 'Yönetim Kurulu — 10 Üyeli Dörtlü Sarmal',
    desc: 'Prof. Dr. Mahmut Aydın başkanlığında Samsun Üniversitesi, Samsun Yurt Savunma, Kefeli Ambalaj, Qualive Teknoloji, SAMSİAD, SAMÜ Vakfı, KOSGEB ve TEKMER Genel Müdürlüğü.',
    url: 'yonetim-kurulu.html',
    icon: 'bi-people-fill',
    keywords: 'board vorstand مجلس الإدارة yönetim kurulu mahmut aydın ertuğrul çam zafer cömert kazım kefeli kefeli ambalaj samsun yurt savunma qualive samsiad vakıf kosgeb genel müdür'
  },
  {
    category: 'pages',
    title: 'Kabul Kapsamı & Hedef Kitle',
    desc: '6 hedef kitle grubu, 5 çekirdek ihtisas alanı ve fikirden ticarileşmeye 4 dönüşüm aşaması.',
    url: 'degerlendirme-kurulu.html',
    icon: 'bi-people',
    keywords: 'öğrenci akademisyen girişimci araştırmacı teknoloji geliştirici iş dünyası kapsam hedef kitle'
  },
  {
    category: 'pages',
    title: 'Desteklerimiz & Ekosistem Yetkinlikleri (9 Alan)',
    desc: 'Ön kuluçka, fiziksel çalışma alanı, yapay zekâ ve büyük veri, Ar-Ge, eğitim-mentörlük, şirketleşme, fikrî mülkiyet ve global açılım.',
    url: 'hizmetlerimiz.html',
    icon: 'bi-grid-3x3-gap',
    keywords: 'services leistungen خدمات destekler milli teknoloji teknofest fikrî mülkiyet şirketleşme'
  },
  {
    category: 'pages',
    title: 'Program & Süreçler + SSS',
    desc: 'Ön kuluçka, kuluçka, Yapay Zekâ İhtisası, Millî Teknoloji Atölyesi & TEKNOFEST, eğitim-mentörlük ve sık sorulan sorular.',
    url: 'programlarimiz.html',
    icon: 'bi-rocket-takeoff',
    keywords: 'programs programme برامج incubation faq sss kuluçka teknofest mentörlük'
  },
  {
    category: 'pages',
    title: 'Dörtlü Sarmal & İş Birliği Ağı',
    desc: 'Finansmana erişim, 19,5 Milyon TL KOSGEB hedefleri (24/30/12+), özel sektör, STK ve uluslararası açılım.',
    url: 'is-birligi-agi.html',
    icon: 'bi-diagram-3',
    keywords: 'dörtlü sarmal quadruple helix finansman kosgeb yatırımcı ölçeklenme uluslararası'
  },
  {
    category: 'pages',
    title: 'İhtisas Alanları & 8 Dönüşüm Sektörü',
    desc: '5 çekirdek ihtisas alanı ile savunma, havacılık, sağlık, otomotiv, makine ve imalat, tarım, lojistik ve enerji sektörleri.',
    url: 'firmalar.html',
    icon: 'bi-grid-1x2',
    keywords: 'sectors sektoren قطاعات ihtisas yapay zeka yazılım büyük veri savunma havacılık sağlık tarım enerji'
  },
  {
    category: 'media',
    title: 'Ballıca Kampüsü Ekosistem Kokpiti & 360° Tur',
    desc: '8 ekosistem istasyonlu etkileşimli kokpit, etkileşimli bilgi noktaları, 360° küre görünümü ve görsel arşiv.',
    url: 'sanal-tur.html',
    icon: 'bi-badge-hd',
    keywords: '360 hd virtual tour rundgang جولة افتراضية kokpit istasyon galeri media medya'
  },
  {
    category: 'media',
    title: 'DELTA AI TEKMER Resmî Tanıtım Filmi (01:00)',
    desc: '1080p 60 FPS kurumsal tanıtım filmi: 19,5 Milyon TL KOSGEB onayı, Dörtlü Sarmal, 8 sektör ve Ballıca Kampüsü mekânları.',
    url: 'index.html#tanitim-filmi',
    icon: 'bi-play-circle-fill',
    keywords: 'video film tanıtım promo 1080p hd 60fps ballıca kampüsü remotion'
  },
  {
    category: 'pages',
    title: 'Ön Bilgi & Başvuru Formu',
    desc: '3 adımlı ön kuluçka, kuluçka ve proje ön bilgi formu.',
    url: 'basvuru.html',
    icon: 'bi-send',
    keywords: 'apply application bewerbung تقديم başvuru kuluçka form'
  },
  {
    category: 'pages',
    title: 'İletişim & Ballıca Kampüsü Haritası',
    desc: 'Samsun Üniversitesi Ballıca Kampüsü konumu, resmî samsun.edu.tr duyuruları ve iletişim formu.',
    url: 'iletisim.html',
    icon: 'bi-geo-alt',
    keywords: 'contact kontakt تواصل iletişim konum ballıca kampüsü samsun harita map samsun.edu.tr'
  },
  {
    category: 'pages',
    title: '6698 Sayılı KVKK & Gizlilik Bilgilendirmesi',
    desc: 'Kişisel verilerin korunması ilkeleri, çerez şeffaflığı ve Madde 11 hakları.',
    url: 'kvkk.html',
    icon: 'bi-shield-check',
    keywords: 'kvkk privacy datenschutz خصوصية yasal legal gizlilik bilgilendirme'
  }
];

export const QUICK_ACTIONS = [
  {
    title: 'Ön Bilgi & Başvuru Formu',
    desc: '3 adımlı ön kuluçka ve kuluçka bilgi formu',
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
    title: 'Ekosistem Destek Rehberi',
    desc: 'Profilinize ve evrenize göre resmî destek kapsamı',
    url: 'biz-kimiz.html#destek-rehberi',
    icon: 'bi-award-fill'
  },
  {
    title: 'Dörtlü Sarmal & İş Birliği Ağı',
    desc: '19,5 Milyon TL KOSGEB hedefleri ve 6 paydaş kanalı',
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
    keywords: `${c.sectorLabel} ${c.stage || ''} sektör ihtisas odak`
  }));

  const rooms = TOUR_SCENES.map((r) => ({
    category: 'media',
    title: `360° Tur: ${r.name}`,
    desc: `${r.capacity} — ${r.description}`,
    url: `sanal-tur.html?oda=${r.id}`,
    icon: r.icon || 'bi-badge-hd',
    keywords: `${r.category} 360 sanal tur panorama istasyon station`
  }));

  return [...CORE_PAGES, ...services, ...programs, ...companies, ...rooms];
}
