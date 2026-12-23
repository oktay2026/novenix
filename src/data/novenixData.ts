export const MEDIA_ASSETS = {
  heroLab: '/src/assets/images/hero_novenix_lab_1798058857840.jpg',
  pcbMacro: '/src/assets/images/capability_pcb_macro_1798058859126.jpg',
  novxLockers: '/src/assets/images/product_novxlockers_1798058858912.jpg',
  solderprof: '/src/assets/images/product_solderprof_sp1000_1798058856424.jpg',
  defenseGpu: '/src/assets/images/product_defense_gpu_1798058858992.jpg',
} as const;

export const COMPANY_INFO = {
  brand: 'Novenix',
  legalName: 'Novenix Teknoloji Sanayi ve Ticaret A.Ş.',
  city: 'Ataşehir, İstanbul',
  address: 'Ferhatpaşa Mahallesi, 16. Sokak No: 82, Daire: 2, Ataşehir / İstanbul, Türkiye',
  phoneDisplay: '+90 (533) 949 23 90',
  phoneHref: 'tel:+905339492390',
  whatsappHref: 'https://wa.me/905339492390',
  email: 'info@novenix.tech',
  emailHref: 'mailto:info@novenix.tech',
  website: 'https://novenix.tech',
  hours: 'Pazartesi – Cuma · 09:00 – 18:00',
};

export interface HeroPillar {
  label: string;
  detail: string;
}

export const HERO_PILLARS: HeroPillar[] = [
  {
    label: 'Donanım Ar-Ge',
    detail: 'Şematik, çok katmanlı PCB ve DFM',
  },
  {
    label: 'Gömülü Sistemler',
    detail: 'Firmware, IoT ve saha haberleşmesi',
  },
  {
    label: 'Mekanik ve Analiz',
    detail: '3D CAD, FEA yapısal ve CFD termal',
  },
  {
    label: 'Ürün Aileleri',
    detail: 'NovXLockers ve Solderprof otomasyon',
  },
];

export interface SpecRow {
  label: string;
  value: string;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  meta: string;
  fullDesc: string;
  deliverables: string[];
  specs: SpecRow[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  inquiryTopic: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'elektronik-arge',
    index: '01.',
    title: 'Elektronik Ar-Ge ve PCB Tasarımı',
    shortDesc:
      'Konseptten seri üretime hazır kartlara; şematik mimari, çok katmanlı PCB yerleşimi, EMC/EMI uyumluluk ve DFM doğrulama süreçleri.',
    meta: 'Donanım · Çok Katmanlı PCB',
    fullDesc:
      'Zorlu endüstriyel, savunma ve akıllı şehir uygulamaları için yüksek güvenilirlikli elektronik kartlar tasarlıyoruz. Güç dağıtımı, sinyal bütünlüğü, termal yönetim ve üretilebilirlik kuralları tasarımın ilk gününden itibaren hesaplanır.',
    deliverables: [
      'Sistem blok diyagramı ve bileşen tedarik risk analizi',
      'Şematik tasarım ve çok katmanlı yüksek hızlı PCB çizimi',
      'DFM / DFT üretim dosyaları (Gerber, BOM, Pick & Place)',
      'Laboratuvar prototip doğrulama ve saha dayanım testleri',
    ],
    specs: [
      {label: 'Kart Mimarisi', value: '2 – 16 Katman Rigid / Flex'},
      {label: 'Güç ve Arayüz', value: 'CAN, RS-485, Ethernet, RF, USB'},
      {label: 'Doğrulama', value: 'Sinyal bütünlüğü ve termal ölçüm'},
      {label: 'Teslimat', value: 'Üretime hazır teknik paket'},
    ],
    featured: true,
    image: MEDIA_ASSETS.pcbMacro,
    imageAlt: 'Çok katmanlı özel tasarım elektronik devre kartı makro görünümü',
    inquiryTopic: 'Elektronik Ar-Ge ve PCB Tasarımı',
  },
  {
    id: 'gomulu-sistemler',
    index: '02.',
    title: 'Gömülü Yazılım ve Firmware',
    shortDesc:
      'Gerçek zamanlı işletim sistemleri, düşük güç tüketimli mikrodenetleyici sürücüleri ve güvenli uzaktan güncelleme (OTA) altyapıları.',
    meta: 'Firmware · RTOS · Güvenlik',
    fullDesc:
      'Donanım kaynaklarını verimli kullanan, kesintisiz çalışma gereksinimlerine uygun gömülü yazılımlar geliştiriyoruz. Sensör füzyonu, kilit/motor kontrol algoritmaları ve şifreli haberleşme protokolleri tek bir mimaride birleştirilir.',
    deliverables: [
      'Bare-metal ve FreeRTOS tabanlı sürücü geliştirme',
      'Bootloader ve güvenli uzaktan yazılım güncelleme (OTA)',
      'BLE, QR kod, NFC, GSM/LTE ve endüstriyel haberleşme yığınları',
      'Otomasyonlu regresyon ve donanım-döngüde (HIL) doğrulama',
    ],
    specs: [
      {label: 'Platformlar', value: 'ARM Cortex-M, ESP32, Linux SoC'},
      {label: 'Protokoller', value: 'MQTT, Modbus, CANopen, BLE 5'},
      {label: 'Diller', value: 'C, C++, Embedded Rust / Python'},
    ],
    inquiryTopic: 'Gömülü Sistemler ve Yazılım',
  },
  {
    id: 'mekanik-analiz',
    index: '03.',
    title: '3D Mekanik Tasarım ve Analiz',
    shortDesc:
      'SAC metal gövde, CNC işleme muhafaza ve enjeksiyon kalıp parçaları için CAD modelleme ile yapısal (FEA) ve termal (CFD) simülasyonlar.',
    meta: 'CAD/CAM · FEA · CFD',
    fullDesc:
      'Elektronik sistemlerin sahada korunması ve kolay montajı için endüstriyel muhafaza tasarımı yapıyoruz. Titreşim, darbe, sızdırmazlık ve soğutma performansını prototip öncesi simülasyonlarla doğruluyoruz.',
    deliverables: [
      '3D mekanik montaj modelleri ve teknik imalat resimleri',
      'FEA yapısal mukavemet, titreşim ve düşme analizleri',
      'CFD akışkanlar dinamiği ve pasif/aktif termal simülasyon',
      'Prototip sac büküm, CNC ve 3D baskı doğrulama desteği',
    ],
    specs: [
      {label: 'İmalat Disiplini', value: 'CNC Alüminyum, Sac Metal, Kalıp'},
      {label: 'Koruma Hedefi', value: 'IP54 – IP67 saha koşulları'},
      {label: 'Analiz Kapsamı', value: 'Yapısal FEA ve Termal CFD'},
    ],
    inquiryTopic: '3D Mekanik Tasarım ve Analiz',
  },
  {
    id: 'bulut-iot',
    index: '04.',
    title: 'Bulut, Mobil ve IoT Entegrasyonu',
    shortDesc:
      'AWS ve Azure üzerinde ölçeklenebilir cihaz yönetimi, gerçek zamanlı telemetri panelleri ve donanımla doğrudan konuşan iOS/Android uygulamaları.',
    meta: 'AWS · Azure · Mobil ve Masaüstü',
    fullDesc:
      'Saha donanımlarını tek merkezden izlemek, yetkilendirmek ve veri toplamak için uçtan uca yazılım ekosistemleri kuruyoruz. API katmanlarından operatör masaüstü araçlarına kadar tüm kullanıcı arayüzleri tek elden geliştirilir.',
    deliverables: [
      'AWS ve Azure tabanlı çok kiracılı IoT arka uç mimarisi',
      'Bluetooth ve QR entegrasyonlu iOS / Android saha uygulamaları',
      'Üretim ve servis ekipleri için masaüstü test/konfigürasyon yazılımları',
      'Kurumsal ERP ve kargo/lojistik sistemleriyle REST API bağlantıları',
    ],
    specs: [
      {label: 'Bulut Altyapısı', value: 'AWS IoT Core, Azure IoT Hub'},
      {label: 'İstemci Katmanı', value: 'iOS, Android, Web ve Masaüstü'},
      {label: 'Veri Güvenliği', value: 'TLS şifreleme ve rol tabanlı erişim'},
    ],
    inquiryTopic: 'Bulut, Mobil ve IoT Entegrasyonu',
  },
  {
    id: 'prototipleme-test',
    index: '05.',
    title: 'Elektromekanik Prototipleme ve Üretime Geçiş',
    shortDesc:
      'İlk çalışan örneğin montajından pilot seri doğrulamaya, özel test fikstürlerinden fabrika hattı otomasyonuna kadar saha odaklı entegrasyon.',
    meta: 'Prototip · Test Fikstürü · Pilot Üretim',
    fullDesc:
      'Laboratuvar doğrulamasından çıkan tasarımların hatasız ve tekrarlanabilir biçimde üretilebilmesi için elektromekanik montaj, fonksiyonel test düzenekleri ve seri üretim dokümantasyonu hazırlıyoruz.',
    deliverables: [
      'Tam çalışan elektromekanik alfa ve beta prototipler',
      'Kablo demeti (harness) tasarımı ve montaj talimatları',
      'Seri üretim için otomatik kart test fikstürü (FCT) kurulumu',
      'Yerli ve uluslararası tedarik zinciri entegrasyonu',
    ],
    specs: [
      {label: 'Kapsam', value: 'Prototipten pilot seri doğrulamaya'},
      {label: 'Kalite Adımları', value: 'Fonksiyonel test ve yanma (burn-in)'},
      {label: 'Üretim Uyumu', value: 'SMT / THT montaj hat entegrasyonu'},
    ],
    inquiryTopic: 'Elektromekanik Prototipleme ve Üretime Geçiş',
  },
];

export type ProductCategory = 'all' | 'lockers' | 'automation' | 'defense';

export interface ProductItem {
  id: string;
  brand: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  highlights: string[];
  specs: SpecRow[];
  inquiryTopic: string;
}

export const PRODUCT_FILTERS: {id: ProductCategory; label: string}[] = [
  {id: 'all', label: 'Tüm Çözümler'},
  {id: 'lockers', label: 'Akıllı Dolap'},
  {id: 'automation', label: 'Üretim Otomasyonu'},
  {id: 'defense', label: 'Savunma ve Havacılık'},
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'novxlockers',
    brand: 'NovXLockers',
    name: 'Akıllı Kargo ve Güvenli Depolama Sistemleri',
    category: 'lockers',
    categoryLabel: 'Akıllı Dolap Sistemleri',
    summary:
      'Özel kilit kontrol kartları, Bluetooth/QR/SIM haberleşme ve bulut tabanlı yönetim yazılımıyla uçtan uca modüler dolap ekosistemi.',
    description:
      'Lojistik operatörleri, konut projeleri, bankacılık, spor tesisleri ve yüksek güvenlikli savunma depolaması (mühimmat kabinleri) için geliştirilmiş modüler akıllı dolap platformu. Donanımdan mobil uygulamaya kadar tüm bileşenler Novenix mühendisliğiyle üretilir.',
    image: MEDIA_ASSETS.novxLockers,
    imageAlt: 'Modern cam ve beton lobide modüler NovXLockers akıllı kargo dolap sistemi',
    highlights: [
      'Özel tasarım çoklu kilit kontrol kartı ve sensör takibi',
      'QR kod, Bluetooth Low Energy ve hücresel SIM/LTE bağlantısı',
      'Bulut üzerinden uzaktan izleme, loglama ve API entegrasyonu',
      'Apartman kargo, emanet ve yüksek güvenlikli kabin modülleri',
    ],
    specs: [
      {label: 'Haberleşme', value: 'Ethernet, Wi-Fi, 4G/LTE, BLE'},
      {label: 'Erişim Doğrulama', value: 'QR Kod, PIN, RFID / NFC, Mobil'},
      {label: 'Mimari', value: 'Modüler ana ve ek kabin yapısı'},
      {label: 'Yönetim Katmanı', value: 'Bulut tabanlı IoT paneli ve API'},
    ],
    inquiryTopic: 'NovXLockers Akıllı Dolap Sistemleri',
  },
  {
    id: 'solderprof-sp1000',
    brand: 'Solderprof',
    name: 'SP1000 Selektif Lehimleme ve Otomasyon',
    category: 'automation',
    categoryLabel: 'Üretim Otomasyonu',
    summary:
      'THT bileşen montajı için hassas X-Y-Z servo hareket kontrollü, azot gazı (N2) destekli ve drop-jet flux püskürtmeli robotik lehimleme hattı.',
    description:
      'Elektronik üretim tesisleri için geliştirilen Solderprof SP1000; tekrarlanabilir yüksek lehim kalitesi, programlanabilir sıcaklık profilleri ve inline PCB konveyör uyumluluğuyla manuel lehimleme darboğazlarını ortadan kaldırır.',
    image: MEDIA_ASSETS.solderprof,
    imageAlt: 'Solderprof SP1000 otomatik selektif lehimleme makinesi çalışma kabini',
    // Zoom into the upper inspection window and digital temperature display, keeping lower cabinet panel out of frame.
    imageClassName: 'object-[55%_16%] scale-[1.48] origin-[56%_18%]',
    highlights: [
      'Hassas X-Y-Z eksen servo hareket ve tekrarlanabilir konumlama',
      'Oksidasyonu azaltan azot gazı (N2) ısıtma ve lehimleme başlığı',
      'Seçici noktasal drop-jet flux (akı) püskürtme sistemi',
      'Inline PCB konveyör ve akıllı fabrika izlenebilirlik desteği',
    ],
    specs: [
      {label: 'Hareket Sistemi', value: '3 Eksen Hassas X-Y-Z Servo'},
      {label: 'Lehimleme Tipi', value: 'N2 Destekli Selektif THT'},
      {label: 'Flux Uygulama', value: 'Drop-Jet Hassas Püskürtme'},
      {label: 'Hat Uyumu', value: 'Modüler PCB Konveyör Entegrasyonu'},
    ],
    inquiryTopic: 'Solderprof SP1000 Otomasyon Sistemleri',
  },
  {
    id: 'defense-gpu',
    brand: 'Novenix Savunma',
    name: 'Yer Güç Ünitesi (GPU) ve Veri Günlükleyici',
    category: 'defense',
    categoryLabel: 'Savunma ve Havacılık',
    summary:
      'Havacılık ve savunma platformları için CNC işlenmiş alüminyum gövdeli, dairesel MIL tipi konnektörlü güç ve telemetri kayıt donanımları.',
    description:
      'Zorlu sıcaklık, titreşim ve elektromanyetik çevre koşullarında kesintisiz görev yapmak üzere tasarlanan güç dağıtım üniteleri ve yüksek hızlı veri günlükleyici (data logger) sistemleri. Özel test senaryolarına göre uyarlanabilir donanım ve yazılım arayüzleriyle sunulur.',
    image: MEDIA_ASSETS.defenseGpu,
    imageAlt: 'CNC işlenmiş koyu alüminyum gövdeli havacılık veri günlükleyici ve güç ünitesi',
    highlights: [
      'Zorlu çevre koşullarına uygun CNC işlenmiş alüminyum muhafaza',
      'Yüksek dayanımlı dairesel konnektör mimarisi ve kablo demeti uyumu',
      'Kesintisiz saha telemetri, güç ve olay günlüğü kaydı',
      'Masaüstü analiz yazılımı ve hızlı veri aktarım arayüzleri',
    ],
    specs: [
      {label: 'Gövde Yapısı', value: 'CNC Eloksallı Alüminyum Soğutuculu'},
      {label: 'Bağlantı Tipi', value: 'Dairesel Endüstriyel / Askeri Konnektör'},
      {label: 'Uygulama Alanı', value: 'Havacılık GPU ve Telemetri Kaydı'},
      {label: 'Doğrulama', value: 'Termal ve yapısal FEA / saha testi'},
    ],
    inquiryTopic: 'Savunma ve Havacılık Sistemleri (GPU / Data Logger)',
  },
];

export interface SectorItem {
  id: string;
  name: string;
  headline: string;
  summary: string;
  capabilities: string[];
  exampleScope: string;
}

export const SECTORS: SectorItem[] = [
  {
    id: 'savunma',
    name: 'Savunma ve Havacılık',
    headline: 'Yüksek güvenilirlikli güç, kayıt ve güvenli depolama donanımları.',
    summary:
      'Zorlu saha koşullarına dayanıklı Yer Güç Üniteleri (GPU), veri günlükleyiciler ve erişim kontrollü mühimmat kabinleri için uçtan uca elektronik ve mekanik Ar-Ge.',
    capabilities: [
      'Dayanıklı alüminyum gövde ve termal/titreşim analizleri',
      'Özel arayüzlü test ve telemetri kayıt donanımları',
      'Yetkilendirmeli akıllı mühimmat ve teçhizat dolapları',
    ],
    exampleScope: 'GPU Kontrol Kartı · Telemetri Data Logger · Güvenli Kabinler',
  },
  {
    id: 'akilli-sehir',
    name: 'Akıllı Şehirler ve Lojistik',
    headline: 'Bağlı saha cihazları ve kesintisiz teslimat otomasyonu.',
    summary:
      'Konutlar, kampüsler, lojistik merkezleri ve kamu alanları için bulut entegrasyonlu akıllı teslimat dolapları ve IoT kontrol düğümleri geliştiriyoruz.',
    capabilities: [
      'QR, Bluetooth ve uzaktan PIN destekli dolap ağları',
      'Gerçek zamanlı doluluk ve arıza takibi yazılımı',
      'Kargo ve ERP yazılımlarıyla doğrudan API entegrasyonu',
    ],
    exampleScope: 'NovXLockers Ekosistemi · Bulut IoT Yönetim Platformu',
  },
  {
    id: 'otomotiv',
    name: 'Otomotiv ve Mobilite',
    headline: 'Araç içi kontrol modülleri ve veri toplama çözümleri.',
    summary:
      'CAN/LIN haberleşme protokolleri, güç yönetimi kartları ve prototip test araçları için hızlı doğrulama ve gömülü yazılım geliştirme desteği sunuyoruz.',
    capabilities: [
      'Çok kanallı CAN veri günlükleme ve telemetri',
      'Güç elektroniği ve sensör arayüz kart tasarımı',
      'EMC/EMI odaklı PCB yerleşimi ve doğrulama',
    ],
    exampleScope: 'Kontrol Ünitesi Prototipleme · Saha Test Donanımları',
  },
  {
    id: 'biyomedikal',
    name: 'Biyomedikal Cihazlar',
    headline: 'Hassas ölçüm elektroniği ve kompakt elektromekanik tasarım.',
    summary:
      'Laboratuvar ve medikal cihaz projelerinde düşük gürültülü analog ön uç tasarımları, ergonomik muhafaza mühendisliği ve yazılım entegrasyonu sağlıyoruz.',
    capabilities: [
      'Düşük gürültülü hassas sensör okuma devreleri',
      'Güvenlik odaklı gömülü kontrol ve kullanıcı arayüzü',
      '3D prototip ve doğrulama test düzenekleri',
    ],
    exampleScope: 'Özel Sensör Kartları · Cihaz Otomasyon ve Arayüz',
  },
  {
    id: 'uretim',
    name: 'Elektronik Üretim',
    headline: 'THT ve SMT hatlarına yönelik akıllı fabrika makineleri.',
    summary:
      'Solderprof ürün ailesiyle elektronik üreticilerinin seçici lehimleme, konveyör taşıma ve süreç izlenebilirliği ihtiyaçlarına yerli otomasyon çözümleri üretiyoruz.',
    capabilities: [
      'Çok eksenli servo kontrol ve hareket yazılımları',
      'Termal süreç yönetimi ve azot gazı entegrasyonu',
      'Fabrika içi hat verimliliği ve servis desteği',
    ],
    exampleScope: 'Solderprof SP1000 · PCB Konveyör ve Otomasyon Hatları',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  output: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Gereksinim ve Mimari',
    description:
      'Teknik hedefler, çevre koşulları, maliyet sınırları ve regülasyon beklentileri netleştirilerek sistem blok mimarisi oluşturulur.',
    output: 'Teknik şartname ve yol haritası',
  },
  {
    number: '02.',
    title: 'Tasarım ve Simülasyon',
    description:
      'Şematik ve PCB çizimi, gömülü yazılım mimarisi, 3D mekanik modelleme ve FEA/CFD analizleri eşzamanlı yürütülür.',
    output: 'Doğrulanmış tasarım dosyaları',
  },
  {
    number: '03.',
    title: 'Prototip ve Test',
    description:
      'Çalışan elektromekanik prototip üretilir; elektriksel, termal, mekanik ve yazılım entegrasyon testleri laboratuvarda tamamlanır.',
    output: 'Doğrulanmış çalışan prototip',
  },
  {
    number: '04.',
    title: 'DFM ve Üretime Geçiş',
    description:
      'Üretilebilirlik iyileştirmeleri, test fikstürleri, BOM ve montaj dokümanları hazırlanarak seri üretim süreci başlatılır.',
    output: 'Seri üretime hazır paket',
  },
];
