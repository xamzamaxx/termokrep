export type WallBaseFilter = 'all' | 'concrete_brick' | 'aerated' | 'balcony';
export type PinType = 'plastic' | 'metal_thermal';

export interface PackOption {
  size: number;
  priceSom: number;
  skuSuffix: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  shortTitle: string;
  categoryLabel: string;
  wallBases: Array<'concrete_brick' | 'aerated' | 'balcony'>;
  pinType: PinType;
  pinTypeLabel: string;
  lengthMm: number;
  diameterMm: number;
  discDiameterMm: number;
  anchorDepthMm: number;
  insulationMinMm: number;
  insulationMaxMm: number;
  pullOutLoadKn: string;
  thermalBridgeWmk: string;
  material: string;
  image: string;
  stockStatus: string;
  highlightNote?: string;
  description: string;
  packs: PackOption[];
}

export const CONTACT_INFO = {
  phoneDisplay: '+996 553 084 883',
  phoneHref: 'tel:+996553084883',
  address: 'г. Бишкек, Первомайский район, ул. Кунгой, дом 7',
  city: 'г. Бишкек',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_facade_insulation_1796137022046.jpg',
  heroNailgun: '/src/assets/images/hero_nailgun_mounting_1796139376034.jpg',
  heroFastMounting: '/src/assets/images/hero_fast_mounting_1796137907462.jpg',
  heroPrivateHouse: '/src/assets/images/hero_private_house_facade_1796137904452.jpg',
  heroQualityCloseup: '/src/assets/images/hero_quality_closeup_1796137906889.jpg',
  plastic: '/src/assets/images/product_umbrella_plastic_1796137022295.jpg',
  metalThermal: '/src/assets/images/product_umbrella_metal_thermal_1796137023437.jpg',
  aerated: '/src/assets/images/product_umbrella_aerated_1796137024101.jpg',
  balcony: '/src/assets/images/product_umbrella_balcony_1796137024331.jpg',
  guide: '/src/assets/images/guide_wall_mounting_1796137025137.jpg',
} as const;

export const PRODUCTS: Product[] = [
  {
    id: 'tk-p-90',
    sku: 'TK-P-10090',
    name: 'Зонт фасадный 10×90 мм с пластиковым стержнем',
    shortTitle: 'Дюбель-зонт 10×90 мм (Пластик)',
    categoryLabel: 'Балконы · ЭППС и пенопласт 30–50 мм',
    wallBases: ['concrete_brick', 'balcony'],
    pinType: 'plastic',
    pinTypeLabel: 'Ударопрочный полиамидный гвоздь',
    lengthMm: 90,
    diameterMm: 10,
    discDiameterMm: 60,
    anchorDepthMm: 45,
    insulationMinMm: 30,
    insulationMaxMm: 50,
    pullOutLoadKn: '0,65 кН (бетон B25)',
    thermalBridgeWmk: '0,000 Вт/К (нет мостика холода)',
    material: 'Первичный блок-сополимер полипропилена',
    image: IMAGES.balcony,
    stockStatus: 'В наличии',
    highlightNote: 'Выбор для балконов',
    description:
      'Компактный тарельчатый дюбель для быстрого утепления лоджий, балконов и откосов квартир плитами ЭППС или пенопласта 30–50 мм. Пристреливается из специального монтажного пистолета за 1 секунду без сверления и не создаёт мостиков холода.',
    packs: [
      { size: 50, priceSom: 450, skuSuffix: '50' },
      { size: 100, priceSom: 820, skuSuffix: '100' },
      { size: 250, priceSom: 1900, skuSuffix: '250' },
    ],
  },
  {
    id: 'tk-p-110',
    sku: 'TK-P-10110',
    name: 'Зонт фасадный 10×110 мм с пластиковым стержнем',
    shortTitle: 'Дюбель-зонт 10×110 мм (Пластик)',
    categoryLabel: 'Бетон и кирпич · Утеплитель 50–60 мм',
    wallBases: ['concrete_brick', 'balcony'],
    pinType: 'plastic',
    pinTypeLabel: 'Стеклонаполненный полиамид',
    lengthMm: 110,
    diameterMm: 10,
    discDiameterMm: 60,
    anchorDepthMm: 50,
    insulationMinMm: 50,
    insulationMaxMm: 65,
    pullOutLoadKn: '0,75 кН (бетон / кирпич)',
    thermalBridgeWmk: '0,000 Вт/К',
    material: 'Ударопрочный ПНД + нейлоновый стержень',
    image: IMAGES.plastic,
    stockStatus: 'В наличии',
    description:
      'Надёжный крепёж из первичного полимера для плит пенополистирола 50 мм по бетонным панелям и кирпичу. Широкая перфорированная тарелка 60 мм жёстко прижимает лист и отлично держит штукатурный клей.',
    packs: [
      { size: 50, priceSom: 520, skuSuffix: '50' },
      { size: 100, priceSom: 950, skuSuffix: '100' },
      { size: 250, priceSom: 2200, skuSuffix: '250' },
    ],
  },
  {
    id: 'tk-p-140',
    sku: 'TK-P-10140',
    name: 'Зонт фасадный 10×140 мм с пластиковым стержнем',
    shortTitle: 'Дюбель-зонт 10×140 мм (Пластик)',
    categoryLabel: 'Бетон и кирпич · Утеплитель 80–90 мм',
    wallBases: ['concrete_brick', 'balcony'],
    pinType: 'plastic',
    pinTypeLabel: 'Стеклонаполненный полиамид',
    lengthMm: 140,
    diameterMm: 10,
    discDiameterMm: 60,
    anchorDepthMm: 50,
    insulationMinMm: 75,
    insulationMaxMm: 90,
    pullOutLoadKn: '0,80 кН (бетон B25)',
    thermalBridgeWmk: '0,000 Вт/К',
    material: 'Морозостойкий полипропилен (до −40 °C)',
    image: IMAGES.plastic,
    stockStatus: 'В наличии',
    description:
      'Оптимальная длина под утепление стен частных домов и квартир плитами 80 мм. Ударопрочный полиамидный гвоздь выдерживает выстрел из монтажного пистолета за 1 секунду даже при минусовой температуре.',
    packs: [
      { size: 50, priceSom: 600, skuSuffix: '50' },
      { size: 100, priceSom: 1100, skuSuffix: '100' },
      { size: 250, priceSom: 2550, skuSuffix: '250' },
    ],
  },
  {
    id: 'tk-m-160',
    sku: 'TK-M-10160',
    name: 'Зонт фасадный 10×160 мм со стальным стержнем и термоголовкой',
    shortTitle: 'Дюбель-зонт 10×160 мм (Термоголовка)',
    categoryLabel: 'Бетон, кирпич, минвата · Утеплитель 100 мм',
    wallBases: ['concrete_brick', 'balcony'],
    pinType: 'metal_thermal',
    pinTypeLabel: 'Оцинкованный гвоздь + полиамидная термоголовка',
    lengthMm: 160,
    diameterMm: 10,
    discDiameterMm: 60,
    anchorDepthMm: 50,
    insulationMinMm: 95,
    insulationMaxMm: 110,
    pullOutLoadKn: '1,35 кН (бетон) / 1,10 кН (кирпич)',
    thermalBridgeWmk: '0,001 Вт/К (терморазрыв)',
    material: 'ПНД + оцинкованная сталь (Zn 12 мкм)',
    image: IMAGES.metalThermal,
    stockStatus: 'В наличии',
    highlightNote: 'Хит для фасадов 100 мм',
    description:
      'Усиленный анкер под специальный монтажный пистолет для фиксации фасадной минваты 100 мм за 1 секунду без предварительного сверления. Закалённый оцинкованный стержень не гнётся при выстреле, а термоголовка исключает промерзание.',
    packs: [
      { size: 50, priceSom: 820, skuSuffix: '50' },
      { size: 100, priceSom: 1520, skuSuffix: '100' },
      { size: 250, priceSom: 3600, skuSuffix: '250' },
    ],
  },
  {
    id: 'tk-m-180',
    sku: 'TK-M-10180',
    name: 'Зонт фасадный 10×180 мм усиленный с термоголовкой',
    shortTitle: 'Дюбель-зонт 10×180 мм (Термоголовка)',
    categoryLabel: 'Газобетон и кирпич · Утеплитель 100–120 мм',
    wallBases: ['concrete_brick', 'aerated'],
    pinType: 'metal_thermal',
    pinTypeLabel: 'Оцинкованный гвоздь + удлинённая зона распора',
    lengthMm: 180,
    diameterMm: 10,
    discDiameterMm: 60,
    anchorDepthMm: 75,
    insulationMinMm: 100,
    insulationMaxMm: 125,
    pullOutLoadKn: '1,25 кН (кирпич) / 0,85 кН (газобетон D500)',
    thermalBridgeWmk: '0,001 Вт/К (терморазрыв)',
    material: 'Высокопрочный полиамид + стальной стержень',
    image: IMAGES.aerated,
    stockStatus: 'В наличии',
    description:
      'Универсальный зонт с распорной зоной 75 мм: надёжно держится в пустотелом кирпиче и газоблоке при утеплении 100 мм, а на бетоне позволяет монтировать плиты 120 мм.',
    packs: [
      { size: 50, priceSom: 940, skuSuffix: '50' },
      { size: 100, priceSom: 1740, skuSuffix: '100' },
      { size: 250, priceSom: 4100, skuSuffix: '250' },
    ],
  },
  {
    id: 'tk-a-200',
    sku: 'TK-A-10200',
    name: 'Зонт фасадный 10×200 мм для газобетона с термоголовкой',
    shortTitle: 'Дюбель-зонт 10×200 мм (Газобетон)',
    categoryLabel: 'Газобетон и пеноблок · Утеплитель 100–140 мм',
    wallBases: ['aerated', 'concrete_brick'],
    pinType: 'metal_thermal',
    pinTypeLabel: 'Стальной гвоздь + 3-лепестковый распор',
    lengthMm: 200,
    diameterMm: 10,
    discDiameterMm: 60,
    anchorDepthMm: 90,
    insulationMinMm: 100,
    insulationMaxMm: 145,
    pullOutLoadKn: '0,95 кН (газобетон D400–D500)',
    thermalBridgeWmk: '0,001 Вт/К (терморазрыв)',
    material: 'Полиамид PA6 + оцинкованный гвоздь',
    image: IMAGES.aerated,
    stockStatus: 'В наличии',
    highlightNote: 'Спецпрофиль для газоблока',
    description:
      'Специализированный зонт с глубоким 3-лепестковым анкером 90 мм для ячеистых блоков D400–D500. Не проворачивается, не крошит газоблок и быстро монтируется в один проход.',
    packs: [
      { size: 50, priceSom: 1080, skuSuffix: '50' },
      { size: 100, priceSom: 2020, skuSuffix: '100' },
      { size: 250, priceSom: 4800, skuSuffix: '250' },
    ],
  },
  {
    id: 'tk-m-220',
    sku: 'TK-M-10220',
    name: 'Зонт фасадный 10×220 мм с термоголовкой',
    shortTitle: 'Дюбель-зонт 10×220 мм (Термоголовка)',
    categoryLabel: 'Утепление 150 мм · Бетон, кирпич, газоблок',
    wallBases: ['concrete_brick', 'aerated'],
    pinType: 'metal_thermal',
    pinTypeLabel: 'Оцинкованный стержень + термоколпачок',
    lengthMm: 220,
    diameterMm: 10,
    discDiameterMm: 60,
    anchorDepthMm: 65,
    insulationMinMm: 145,
    insulationMaxMm: 160,
    pullOutLoadKn: '1,30 кН (бетон) / 0,90 кН (газобетон)',
    thermalBridgeWmk: '0,001 Вт/К (терморазрыв)',
    material: 'Ударопрочный полиамид + стальной гвоздь',
    image: IMAGES.metalThermal,
    stockStatus: 'В наличии',
    description:
      'Удлинённый фасадный крепёж под энергоэффективное утепление домов минватой 150 мм. Усиленная тарелка Ø 60 мм не прогибается при затягивании плотной каменной ваты.',
    packs: [
      { size: 50, priceSom: 1220, skuSuffix: '50' },
      { size: 100, priceSom: 2280, skuSuffix: '100' },
      { size: 250, priceSom: 5400, skuSuffix: '250' },
    ],
  },
  {
    id: 'tk-a-260',
    sku: 'TK-A-10260',
    name: 'Зонт фасадный 10×260 мм для толстого утепления 200 мм',
    shortTitle: 'Дюбель-зонт 10×260 мм (Север / 200 мм)',
    categoryLabel: 'Утепление 180–200 мм · Пассивные дома',
    wallBases: ['concrete_brick', 'aerated'],
    pinType: 'metal_thermal',
    pinTypeLabel: 'Стальной стержень Ø 5 мм + термоголовка',
    lengthMm: 260,
    diameterMm: 10,
    discDiameterMm: 60,
    anchorDepthMm: 70,
    insulationMinMm: 175,
    insulationMaxMm: 205,
    pullOutLoadKn: '1,20 кН (бетон) / 0,92 кН (газобетон)',
    thermalBridgeWmk: '0,001 Вт/К (терморазрыв)',
    material: 'Стеклонаполненный полиамид + сталь Zn',
    image: IMAGES.aerated,
    stockStatus: 'В наличии на складе',
    description:
      'Мощный удлинённый анкер для горных районов и энергоэффективных домов со слоем теплоизоляции 180–200 мм или выравниванием неровных стен.',
    packs: [
      { size: 50, priceSom: 1480, skuSuffix: '50' },
      { size: 100, priceSom: 2780, skuSuffix: '100' },
      { size: 250, priceSom: 6600, skuSuffix: '250' },
    ],
  },
];
