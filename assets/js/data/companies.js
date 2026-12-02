/**
 * Samsun TEKMER — Ekosistem Firmaları Veri Manifesti (Sentetik / Mock)
 * Gerçek yerleşik firmalar eklendiğinde logo yolu ('assets/images/logos/...') eklenebilir.
 */

export const COMPANY_SECTORS = [
  { id: 'all', label: 'Tümü' },
  { id: 'ai-software', label: 'Yazılım & Yapay Zeka' },
  { id: 'medtech', label: 'Sağlık & MedTech' },
  { id: 'hardware-iot', label: 'Donanım, İHA & IoT' },
  { id: 'fintech', label: 'FinTech & SaaS' },
  { id: 'agritech', label: 'Tarım & Lojistik' },
  { id: 'gaming-cyber', label: 'Oyun & Siber Güvenlik' }
];

export const COMPANIES_DATA = [
  {
    id: 'karadeniz-ai',
    name: 'Karadeniz AI Labs',
    sector: 'ai-software',
    sectorLabel: 'Yazılım & Yapay Zeka',
    icon: 'bi-cpu',
    stage: 'Kuluçka (Mock)',
    summary: 'Endüstriyel üretim hatları için gerçek zamanlı görüntü işleme ve kestirimci bakım yapay zeka modelleri geliştirir.',
    website: 'https://example.com'
  },
  {
    id: 'samsun-medtech',
    name: 'Samsun MedTech',
    sector: 'medtech',
    sectorLabel: 'Sağlık & MedTech',
    icon: 'bi-heart-pulse',
    stage: 'Ar-Ge Firması (Mock)',
    summary: 'Cerrahi aletler ve akıllı tanı destek sistemleri üzerine 5746 destekli tıbbi cihaz Ar-Ge projeleri yürütür.',
    website: 'https://example.com'
  },
  {
    id: 'aeroballica',
    name: 'AeroBallıca Otonom',
    sector: 'hardware-iot',
    sectorLabel: 'Donanım, İHA & IoT',
    icon: 'bi-airplane',
    stage: 'FabLab Üyesi (Mock)',
    summary: 'Otonom insansız hava araçları için hafif kompozit gövde ve yerli uçuş kontrol kartları tasarlar.',
    website: 'https://example.com'
  },
  {
    id: 'atakum-finops',
    name: 'Atakum FinOps',
    sector: 'fintech',
    sectorLabel: 'FinTech & SaaS',
    icon: 'bi-bank',
    stage: 'Büyüme Aşaması (Mock)',
    summary: 'KOBİ ve ihracatçı firmalar için yapay zeka destekli nakit akışı tahmini ve çoklu banka entegrasyon platformu.',
    website: 'https://example.com'
  },
  {
    id: 'agrosense-tr',
    name: 'AgroSense TR',
    sector: 'agritech',
    sectorLabel: 'Tarım & Lojistik',
    icon: 'bi-flower1',
    stage: 'Kuluçka (Mock)',
    summary: 'Bafra ve Çarşamba ovalarına özel toprak nem sensörleri ve uydu verisiyle hassas sulama otomasyonu sunar.',
    website: 'https://example.com'
  },
  {
    id: 'securport',
    name: 'SecurPort Cyber',
    sector: 'gaming-cyber',
    sectorLabel: 'Oyun & Siber Güvenlik',
    icon: 'bi-shield-check',
    stage: 'Ar-Ge Firması (Mock)',
    summary: 'Kritik altyapılar ve liman lojistik ağları için sıfır güven (Zero-Trust) siber güvenlik izleme çözümleri.',
    website: 'https://example.com'
  },
  {
    id: 'bluewave-iot',
    name: 'BlueWave IoT',
    sector: 'hardware-iot',
    sectorLabel: 'Donanım, İHA & IoT',
    icon: 'bi-router',
    stage: 'FabLab Üyesi (Mock)',
    summary: 'Denizcilik ve enerji tesisleri için düşük güç tüketimli LoRaWAN telemetri sensör düğümleri üretir.',
    website: 'https://example.com'
  },
  {
    id: 'limanlogic',
    name: 'LimanLogic',
    sector: 'agritech',
    sectorLabel: 'Tarım & Lojistik',
    icon: 'bi-box-seam',
    stage: 'Büyüme Aşaması (Mock)',
    summary: 'Karadeniz denizyolu ve karayolu taşımacılığı için akıllı konteyner optimizasyonu ve rota planlama yazılımı.',
    website: 'https://example.com'
  },
  {
    id: 'novagame',
    name: 'NovaGame Studio',
    sector: 'gaming-cyber',
    sectorLabel: 'Oyun & Siber Güvenlik',
    icon: 'bi-controller',
    stage: 'Kuluçka (Mock)',
    summary: 'Global mobil ve PC pazarlarına yönelik çok oyunculu strateji oyunları ve 3D varlık motorları geliştirir.',
    website: 'https://example.com'
  },
  {
    id: 'bulut-ik',
    name: 'Kuzey SaaS Ops',
    sector: 'fintech',
    sectorLabel: 'FinTech & SaaS',
    icon: 'bi-cloud-check',
    stage: 'Büyüme Aşaması (Mock)',
    summary: 'Ar-Ge merkezleri ve TEKMER firmaları için 5746 proje zaman çizelgesi ve teşvik raporlama bulut platformu.',
    website: 'https://example.com'
  },
  {
    id: 'biovision',
    name: 'BioVision Sağlık',
    sector: 'medtech',
    sectorLabel: 'Sağlık & MedTech',
    icon: 'bi-eyedropper',
    stage: 'Ön Kuluçka (Mock)',
    summary: 'Radyoloji ve patoloji görüntüleri için hızlı anomali tespiti yapan derin öğrenme tabanlı klinik yazılım.',
    website: 'https://example.com'
  },
  {
    id: 'datanorth',
    name: 'DataNorth Analytics',
    sector: 'ai-software',
    sectorLabel: 'Yazılım & Yapay Zeka',
    icon: 'bi-bar-chart-line',
    stage: 'Ar-Ge Firması (Mock)',
    summary: 'E-ticaret ve perakende markaları için talep tahmini, dinamik fiyatlama ve müşteri analitiği motoru.',
    website: 'https://example.com'
  }
];
