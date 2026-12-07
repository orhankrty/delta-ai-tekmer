export const COMPANY_SECTORS = [
  { id: 'all', label: 'Tümü' },
  { id: 'core-tech', label: 'Çekirdek İhtisas (5)' },
  { id: 'industry-defense', label: 'Savunma, Havacılık & Sanayi (4)' },
  { id: 'life-infra', label: 'Sağlık, Tarım, Lojistik & Enerji (4)' }
];

export const COMPANIES_DATA = [
  {
    id: 'yapay-zeka',
    name: 'Yapay Zekâ',
    sector: 'core-tech',
    sectorLabel: 'Çekirdek İhtisas',
    icon: 'bi-cpu',
    stage: 'İhtisas Alanı • 01',
    summary: 'DELTA AI TEKMER’in ana ihtisas ekseninde yer alan yapay zekâ teknolojilerinde proje geliştirme, Ar-Ge, prototipleme ve ticarileşme faaliyetleri desteklenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'yazilim',
    name: 'Yazılım',
    sector: 'core-tech',
    sectorLabel: 'Çekirdek İhtisas',
    icon: 'bi-code-slash',
    stage: 'İhtisas Alanı • 02',
    summary: 'Yeni nesil yazılım teknolojileri alanında bölgesel kapasiteyi güçlendiren, yüksek katma değerli ürün ve hizmetlere dönüşen teknoloji girişimleri desteklenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinden-bolgeye-deger-katacak-yeni-adim-delta-ai-yapay-zeka-ve-dijitallesme-teknoloji-merkezi-kuruluyor/'
  },
  {
    id: 'buyuk-veri',
    name: 'Büyük Veri',
    sector: 'core-tech',
    sectorLabel: 'Çekirdek İhtisas',
    icon: 'bi-database',
    stage: 'İhtisas Alanı • 03',
    summary: 'Büyük veri ve veri teknolojileri alanında yenilikçi fikirlerin projeye, projelerin girişime ve ticarileşebilir çözümlere dönüşümü desteklenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'veri-analitigi',
    name: 'Veri Analitiği',
    sector: 'core-tech',
    sectorLabel: 'Çekirdek İhtisas',
    icon: 'bi-bar-chart-line',
    stage: 'İhtisas Alanı • 04',
    summary: 'Veri analitiği odaklı Ar-Ge ve inovasyon projelerinin farklı sektörlerin dijital dönüşüm ihtiyaçlarına yanıt verecek biçimde ürünleştirilmesi hedeflenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'dijitallesme-teknolojileri',
    name: 'Dijitalleşme Teknolojileri',
    sector: 'core-tech',
    sectorLabel: 'Çekirdek İhtisas',
    icon: 'bi-cloud-check',
    stage: 'İhtisas Alanı • 05',
    summary: 'Üniversite, özel sektör, sivil toplum ve kamu iş birliğiyle bölgesel ve ulusal ölçekte dijitalleşme teknolojileri geliştiren girişimler desteklenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'savunma-sanayii',
    name: 'Savunma Sanayii',
    sector: 'industry-defense',
    sectorLabel: 'Dönüşüm Sektörü',
    icon: 'bi-shield-check',
    stage: 'Öncelikli Sektör • 01',
    summary: 'Savunma sanayiinin dijital dönüşüm ihtiyaçlarına yönelik yapay zekâ, yazılım, büyük veri ve veri analitiği tabanlı yenilikçi çözümler geliştiren girişimler desteklenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'havacilik',
    name: 'Havacılık',
    sector: 'industry-defense',
    sectorLabel: 'Dönüşüm Sektörü',
    icon: 'bi-airplane',
    stage: 'Öncelikli Sektör • 02',
    summary: 'Havacılık sektörünün dijital dönüşüm ihtiyaçlarına yönelik yeni nesil teknoloji, Ar-Ge ve yazılım çözümleri üreten girişimler öncelikli kapsamda yer alır.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'otomotiv',
    name: 'Otomotiv',
    sector: 'industry-defense',
    sectorLabel: 'Dönüşüm Sektörü',
    icon: 'bi-ev-front',
    stage: 'Öncelikli Sektör • 03',
    summary: 'Otomotiv sektörünün dijitalleşme ve veri odaklı dönüşüm ihtiyaçlarına yönelik yenilikçi teknoloji girişimleri üniversite–sanayi iş birliğiyle desteklenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'makine-ve-imalat',
    name: 'Makine ve İmalat',
    sector: 'industry-defense',
    sectorLabel: 'Dönüşüm Sektörü',
    icon: 'bi-gear-wide-connected',
    stage: 'Öncelikli Sektör • 04',
    summary: 'Makine ve imalat sektöründe üretim verimliliğini ve yüksek katma değerli ürün geliştirmeyi destekleyen dijitalleşme ve yapay zekâ girişimleri kapsama alınır.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'saglik',
    name: 'Sağlık',
    sector: 'life-infra',
    sectorLabel: 'Dönüşüm Sektörü',
    icon: 'bi-heart-pulse',
    stage: 'Öncelikli Sektör • 05',
    summary: 'Sağlık sektörünün dijital dönüşüm ihtiyaçlarına yönelik yapay zekâ, veri analitiği ve yazılım çözümleri geliştiren girişimler bütüncül destekten yararlanır.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'tarim',
    name: 'Tarım',
    sector: 'life-infra',
    sectorLabel: 'Dönüşüm Sektörü',
    icon: 'bi-flower1',
    stage: 'Öncelikli Sektör • 06',
    summary: 'Tarım sektörünün dijital dönüşümüne katkı sunan veri teknolojileri, yapay zekâ ve yazılım tabanlı yenilikçi girişimler desteklenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'lojistik',
    name: 'Lojistik',
    sector: 'life-infra',
    sectorLabel: 'Dönüşüm Sektörü',
    icon: 'bi-box-seam',
    stage: 'Öncelikli Sektör • 07',
    summary: 'Lojistik sektörünün dijitalleşme ve analitik dönüşüm ihtiyaçlarına yönelik çözümler geliştiren teknoloji tabanlı girişimler desteklenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  },
  {
    id: 'enerji',
    name: 'Enerji',
    sector: 'life-infra',
    sectorLabel: 'Dönüşüm Sektörü',
    icon: 'bi-lightning-charge',
    stage: 'Öncelikli Sektör • 08',
    summary: 'Enerji sektörünün dijital dönüşüm ihtiyaçlarına yönelik yapay zekâ, büyük veri ve yazılım tabanlı yenilikçi teknoloji girişimleri desteklenir.',
    website: 'https://samsun.edu.tr/samsun-universitesinin-delta-ai-tekmer-projesine-kosgebden-resmi-onay-ve-195-milyon-tl-destek/'
  }
];
