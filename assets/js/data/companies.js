export const COMPANY_SECTORS = [
  { id: 'all', label: 'Tümü' },
  { id: 'ai-data', label: 'Yapay Zekâ & Büyük Veri' },
  { id: 'defense-aero', label: 'Savunma & Havacılık' },
  { id: 'medtech', label: 'Sağlık Teknolojileri' },
  { id: 'auto-mfg', label: 'Otomotiv & İmalat' },
  { id: 'agri-logistics', label: 'Tarım & Lojistik' },
  { id: 'energy', label: 'Enerji & Dijitalleşme' }
];

export const COMPANIES_DATA = [
  {
    id: 'karadeniz-ai',
    name: 'Karadeniz AI Labs',
    sector: 'ai-data',
    sectorLabel: 'Yapay Zekâ & Büyük Veri',
    icon: 'bi-cpu',
    stage: 'Kuluçka',
    summary: 'Endüstriyel üretim hatları için gerçek zamanlı görüntü işleme ve kestirimci bakım yapay zekâ modelleri geliştirir.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'datanorth',
    name: 'DataNorth Analytics',
    sector: 'ai-data',
    sectorLabel: 'Yapay Zekâ & Büyük Veri',
    icon: 'bi-bar-chart-line',
    stage: 'Ar-Ge Firması',
    summary: 'Kurumsal işletmeler için büyük veri analitiği, talep tahmini ve karar destek yazılım platformları geliştirir.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'aeroballica',
    name: 'AeroBallıca Otonom',
    sector: 'defense-aero',
    sectorLabel: 'Savunma & Havacılık',
    icon: 'bi-airplane',
    stage: 'Millî Teknoloji',
    summary: 'Otonom insansız hava araçları için görev planlama algoritmaları ve yerli uçuş kontrol yazılımları tasarlar.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'securport',
    name: 'SecurPort Savunma',
    sector: 'defense-aero',
    sectorLabel: 'Savunma & Havacılık',
    icon: 'bi-shield-check',
    stage: 'Ar-Ge Firması',
    summary: 'Kritik savunma ve liman altyapıları için yapay zekâ tabanlı tehdit algılama ve siber güvenlik çözümleri üretir.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'samsun-medtech',
    name: 'Samsun MedTech',
    sector: 'medtech',
    sectorLabel: 'Sağlık Teknolojileri',
    icon: 'bi-heart-pulse',
    stage: 'Ar-Ge Firması',
    summary: 'Akıllı klinik tanı destek sistemleri ve medikal veri analitiği üzerine 5746 destekli Ar-Ge projeleri yürütür.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'biovision',
    name: 'BioVision Sağlık',
    sector: 'medtech',
    sectorLabel: 'Sağlık Teknolojileri',
    icon: 'bi-eyedropper',
    stage: 'Ön Kuluçka',
    summary: 'Radyoloji ve patoloji görüntüleri için hızlı anomali tespiti yapan derin öğrenme tabanlı klinik yazılım geliştirir.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'makine-twin',
    name: 'Kuzey Dijital İkiz',
    sector: 'auto-mfg',
    sectorLabel: 'Otomotiv & İmalat',
    icon: 'bi-gear-wide-connected',
    stage: 'Kuluçka',
    summary: 'Makine ve imalat hatlarında kalite kontrol ve süreç optimizasyonu sağlayan dijital ikiz yazılımları üretir.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'otomotiv-sense',
    name: 'Vortex Mobilite AI',
    sector: 'auto-mfg',
    sectorLabel: 'Otomotiv & İmalat',
    icon: 'bi-ev-front',
    stage: 'Büyüme Aşaması',
    summary: 'Otomotiv tedarik zinciri ve elektrikli araç batarya sağlığı izleme için gömülü yapay zekâ çözümleri geliştirir.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'agrosense-tr',
    name: 'AgroSense TR',
    sector: 'agri-logistics',
    sectorLabel: 'Tarım & Lojistik',
    icon: 'bi-flower1',
    stage: 'Kuluçka',
    summary: 'Bafra ve Çarşamba ovalarına özel sensör ve uydu verisi analitiğiyle hassas tarım ve sulama optimizasyonu sunar.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'limanlogic',
    name: 'LimanLogic',
    sector: 'agri-logistics',
    sectorLabel: 'Tarım & Lojistik',
    icon: 'bi-box-seam',
    stage: 'Büyüme Aşaması',
    summary: 'Karadeniz denizyolu ve karayolu taşımacılığı için akıllı konteyner optimizasyonu ve rota planlama yazılımı üretir.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'enerjigrid-ai',
    name: 'Karadeniz Enerji AI',
    sector: 'energy',
    sectorLabel: 'Enerji & Dijitalleşme',
    icon: 'bi-lightning-charge',
    stage: 'Ar-Ge Firması',
    summary: 'Yenilenebilir enerji santralleri için üretim tahmini ve akıllı şebeke yük dengeleme yapay zekâ motoru geliştirir.',
    website: 'https://samsun.edu.tr'
  },
  {
    id: 'kuzey-bulut',
    name: 'Kuzey Dijital Ops',
    sector: 'energy',
    sectorLabel: 'Enerji & Dijitalleşme',
    icon: 'bi-cloud-check',
    stage: 'Ön Kuluçka',
    summary: 'Sanayi tesislerinde enerji verimliliği takibi ve karbon ayak izi raporlaması yapan dijitalleşme platformu sunar.',
    website: 'https://samsun.edu.tr'
  }
];
