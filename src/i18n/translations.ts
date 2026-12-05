import type { Product } from '../data/products';
import type { Locale } from './types';

export interface ProductTranslation {
  name: string;
  shortTitle: string;
  categoryLabel: string;
  pinTypeLabel: string;
  pullOutLoadKn: string;
  thermalBridgeWmk: string;
  material: string;
  stockStatus: string;
  highlightNote?: string;
  description: string;
}

export interface TranslationDictionary {
  metaTitle: string;
  brandName: string;
  address: string;
  addressShort: string;
  currencyUnit: string;
  unitMm: string;
  unitPcs: string;
  unitPack: string;
  unitSqm: string;
  languageSwitcher: {
    ariaLabel: string;
    names: Record<Locale, string>;
  };
  header: {
    navAriaLabel: string;
    mobileNavAriaLabel: string;
    catalog: string;
    calculator: string;
    wallGuide: string;
    delivery: string;
    cart: string;
    openCartAria: (packsCount: number) => string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    ctaCatalog: string;
    ctaCalculator: string;
    prevSlideAria: string;
    nextSlideAria: string;
    slidesTablistAria: string;
    slideAria: (index: number, title: string) => string;
    slides: Array<{
      alt: string;
      title: string;
      caption: string;
    }>;
    benchmarks: Array<{
      label: string;
      value: string;
      note: string;
    }>;
  };
  catalog: {
    heading: string;
    subtitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    wallFilterAria: string;
    pinFilterAria: string;
    wallTabs: {
      all: string;
      concrete_brick: string;
      aerated: string;
      balcony: string;
    };
    pinTabs: {
      all: string;
      plastic: string;
      metal_thermal: string;
    };
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    openSpecsAria: (title: string) => string;
    moreAboutAria: (title: string) => string;
    addToCartAria: (title: string) => string;
    anchorLabel: string;
    insulationLabel: string;
    perPackNote: (packSize: number, starterPrice: string) => string;
    details: string;
    addToCart: string;
    added: string;
  };
  productModal: {
    skuPrefix: string;
    closeAria: string;
    mountingSchemeTitle: string;
    mountingSchemeAria: (insulationMaxMm: number, anchorDepthMm: number) => string;
    svgWall: string;
    svgLayer: (minMm: number, maxMm: number) => string;
    svgLength: (lengthMm: number) => string;
    choosePack: string;
    specs: {
      diameterLength: string;
      discDiameter: string;
      anchorDepth: string;
      anchorDepthFrom: (mm: number) => string;
      insulationThickness: string;
      pullOutLoad: string;
      thermalBridge: string;
      sleeveMaterial: string;
      pinType: string;
    };
    packsLabel: string;
    decreaseQtyAria: string;
    increaseQtyAria: string;
    addToCartButton: (formattedTotal: string) => string;
  };
  calculator: {
    heading: string;
    subtitle: string;
    areaLabel: string;
    wallLabel: string;
    wallOptions: {
      concrete_solid: string;
      hollow_brick: string;
      aerated_concrete: string;
    };
    thicknessLabel: string;
    thicknessGroupAria: string;
    insulationTypeLabel: string;
    insulationOptions: {
      eps_foam: string;
      mineral_wool: string;
    };
    zoneLabel: string;
    zoneOptions: {
      private_house: string;
      apartment_balcony: string;
    };
    resultKicker: string;
    dowelSizeLabel: string;
    consumptionRateLabel: string;
    quantityWithReserveLabel: string;
    packsToOrderLabel: string;
    estimatedCostLabel: string;
    addCalculationButton: string;
    wallNotes: {
      aerated_concrete: string;
      hollow_brick: string;
      concrete_solid: string;
    };
    pinNotes: {
      metal_thermal: string;
      plastic: string;
    };
    engineeringNoteTemplate: (
      thicknessMm: number,
      glueGapMm: number,
      anchorDepthMm: number,
      wallNote: string,
      pinNote: string
    ) => string;
  };
  wallGuide: {
    imageAlt: string;
    heading: string;
    description: string;
    wallTypes: Array<{
      index: string;
      title: string;
      depth: string;
      summary: string;
    }>;
    deliveryHeading: string;
    deliveryTerms: Array<{
      title: string;
      text: string;
    }>;
  };
  locationMap: {
    heading: string;
    description: string;
    addressLabel: string;
    phoneLabel: string;
    openRouteLink: string;
    iframeTitle: string;
    fallbackHint: string;
    fallbackButton: string;
  };
  cart: {
    drawerAria: string;
    orderConfirmedTitle: (orderNumber: string) => string;
    cartTitle: (packsCount: number) => string;
    closeAria: string;
    confirmedBadge: string;
    confirmedCallNote: (customerPhone: string, companyPhone: string) => string;
    recipientLabel: string;
    addressLabel: string;
    paymentMethodLabel: string;
    totalWithDeliveryLabel: string;
    returnToCatalog: string;
    emptyTitle: string;
    emptySubtitle: string;
    goToCatalog: string;
    freeShippingActive: string;
    freeShippingRemaining: (remaining: string) => string;
    itemsListAria: string;
    removeItemAria: (title: string) => string;
    packLineSummary: (packSize: number, price: string) => string;
    decreaseItemAria: (title: string) => string;
    increaseItemAria: (title: string) => string;
    totalFastenersLabel: string;
    subtotalLabel: string;
    bulkDiscountLabel: string;
    pickupLabel: string;
    deliveryLabel: string;
    freeLabel: string;
    grandTotalLabel: string;
    checkoutHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    paymentSelectLabel: string;
    paymentLabels: {
      cod: string;
      pickup: string;
      card: string;
      invoice: string;
    };
    paymentSelectOptions: {
      cod: string;
      pickup: string;
      card: string;
      invoice: string;
    };
    deliveryAddressLabel: string;
    deliveryAddressPlaceholder: string;
    submitButton: (formattedTotal: string) => string;
    orderNumberPrefix: string;
    validation: {
      name: string;
      phone: string;
      address: string;
    };
  };
  bot: {
    dialogAria: string;
    headerTitle: string;
    closeAria: string;
    clearChatAria: string;
    openAria: string;
    launcherLabel: string;
    thinkingLabel: string;
    retryButton: string;
    errorGeneric: string;
    errorKey: string;
    errorQuota: string;
    packInfo: (packSize: number, price: string) => string;
    addToCartButton: (packs: number) => string;
    specsButton: string;
    inputLabel: string;
    inputPlaceholder: string;
    sendAria: string;
    welcomeText: string;
    defaultQuickReplies: string[];
  };
  footer: {
    catalog: string;
    calculator: string;
    wallGuide: string;
    delivery: string;
    copyright: string;
  };
}

const PHONE_DISPLAY = '+996 553 084 883';

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  ru: {
    metaTitle: 'ТеплоДом — Зонты для утепления домов и квартир',
    brandName: 'ТеплоДом',
    address: 'г. Бишкек, Первомайский район, ул. Кунгой, дом 7',
    addressShort: 'ул. Кунгой, 7',
    currencyUnit: 'сом',
    unitMm: 'мм',
    unitPcs: 'шт.',
    unitPack: 'уп.',
    unitSqm: 'м²',
    languageSwitcher: {
      ariaLabel: 'Выбор языка сайта',
      names: { ru: 'Русский', ky: 'Кыргызча', en: 'English' },
    },
    header: {
      navAriaLabel: 'Основная навигация',
      mobileNavAriaLabel: 'Мобильная навигация',
      catalog: 'Каталог',
      calculator: 'Калькулятор',
      wallGuide: 'Подбор',
      delivery: 'Доставка',
      cart: 'Корзина',
      openCartAria: (n) => `Открыть корзину, упаковок: ${n}`,
      openMenuAria: 'Открыть меню',
      closeMenuAria: 'Закрыть меню',
    },
    hero: {
      kicker: 'Специальный монтажный пистолет · 1 секунда · Цены в сомах',
      headline: 'Зонты для утепления домов и квартир — выстрел за 1 секунду',
      subtitle:
        'Наши тарельчатые зонты пристреливаются из специального монтажного пистолета всего за 1 секунду — без сверления перфоратором и лишних затрат. Высокое качество первичного полиамида, надёжная фиксация и честные цены со склада в Бишкеке.',
      ctaCatalog: 'Выбрать зонты и цены',
      ctaCalculator: 'Рассчитать расход',
      prevSlideAria: 'Предыдущее фото',
      nextSlideAria: 'Следующее фото',
      slidesTablistAria: 'Слайды галереи',
      slideAria: (idx, title) => `Слайд ${idx + 1}: ${title}`,
      slides: [
        {
          alt: 'Пристрелка фасадного зонта из специального монтажного пистолета за 1 секунду',
          title: 'Выстрел из монтажного пистолета за 1 секунду',
          caption: 'Прямой монтаж без перфоратора и пыли — до 10 раз быстрее обычного дюбеля',
        },
        {
          alt: 'Фасадные тарельчатые дюбели-зонты с оцинкованным гвоздём и линейкой контроля длины',
          title: 'Контроль качества и точная длина',
          caption: 'Первичный морозостойкий полиамид до −40 °C и усиленная тарелка Ø 60 мм',
        },
        {
          alt: 'Утепление фасада частного дома минеральной ватой с креплением зонтами',
          title: 'Для частных домов и коттеджей',
          caption: 'Надёжная ветрозащита фасадов под любой слой утеплителя от 30 до 200 мм',
        },
        {
          alt: 'Монтаж фасадной теплоизоляции на многоэтажном жилом доме с помощью зонтов',
          title: 'Для квартир, балконов и новостроек',
          caption: 'Отсутствие мостиков холода и прямые цены со склада в Бишкеке от 450 сом',
        },
      ],
      benchmarks: [
        {
          label: 'Скорость монтажа',
          value: '1 секунда',
          note: 'прямой выстрел из монтажного пистолета',
        },
        {
          label: 'Качество и мороз',
          value: 'до −40 °C · 1,35 кН',
          note: 'первичный полиамид, сталь с термоголовкой',
        },
        {
          label: 'Выгодная цена',
          value: 'от 450 сом',
          note: 'прямые цены со склада, скидка 5% от 10 уп.',
        },
        {
          label: 'Склад в Бишкеке',
          value: 'ул. Кунгой, 7',
          note: `тел. ${PHONE_DISPLAY} · доставка от 15 000 сом 0 сом`,
        },
      ],
    },
    catalog: {
      heading: 'Каталог фасадных зонтов',
      subtitle:
        'Подберите тарельчатые дюбели по материалу стены, типу гвоздя и толщине утеплителя. Фасовка от 50 до 250 штук.',
      searchLabel: 'Поиск по длине или артикулу',
      searchPlaceholder: 'Поиск: 10×160, газобетон...',
      wallFilterAria: 'Фильтр по основанию стены',
      pinFilterAria: 'Фильтр по типу стержня',
      wallTabs: {
        all: 'Все основания',
        concrete_brick: 'Бетон и кирпич',
        aerated: 'Газобетон',
        balcony: 'Квартира и балкон',
      },
      pinTabs: {
        all: 'Любой стержень',
        plastic: 'Пластиковый',
        metal_thermal: 'Сталь + термоголовка',
      },
      emptyTitle: 'По выбранным параметрам модели не найдены',
      emptySubtitle:
        'Попробуйте сбросить фильтр или воспользуйтесь калькулятором подбора ниже.',
      resetFilters: 'Сбросить фильтры',
      openSpecsAria: (title) => `Открыть характеристики ${title}`,
      moreAboutAria: (title) => `Подробнее о ${title}`,
      addToCartAria: (title) => `Добавить ${title} в корзину`,
      anchorLabel: 'Анкеровка',
      insulationLabel: 'Утеплитель',
      perPackNote: (packSize, starterPrice) => `за ${packSize} шт. (от ${starterPrice})`,
      details: 'Детали',
      addToCart: 'В корзину',
      added: 'Добавлено',
    },
    productModal: {
      skuPrefix: 'Артикул',
      closeAria: 'Закрыть карточку товара',
      mountingSchemeTitle: 'Схема монтажа в стене',
      mountingSchemeAria: (insMax, anchor) =>
        `Схема: утеплитель ${insMax} мм и анкеровка ${anchor} мм`,
      svgWall: 'Стена',
      svgLayer: (minMm, maxMm) => `Слой ${minMm}–${maxMm} мм`,
      svgLength: (lengthMm) => `Длина L = ${lengthMm} мм`,
      choosePack: 'Выберите фасовку',
      specs: {
        diameterLength: 'Диаметр × Длина',
        discDiameter: 'Диаметр шляпки',
        anchorDepth: 'Глубина анкеровки',
        anchorDepthFrom: (mm) => `от ${mm} мм`,
        insulationThickness: 'Толщина утеплителя',
        pullOutLoad: 'Нагрузка на вырыв',
        thermalBridge: 'Теплопроводность узла',
        sleeveMaterial: 'Материал гильзы',
        pinType: 'Стержень',
      },
      packsLabel: 'Упаковок:',
      decreaseQtyAria: 'Уменьшить количество упаковок',
      increaseQtyAria: 'Увеличить количество упаковок',
      addToCartButton: (total) => `Добавить в корзину — ${total}`,
    },
    calculator: {
      heading: 'Калькулятор длины и расхода зонтов',
      subtitle:
        'Укажите параметры стены и утеплителя — система рассчитает точную длину дюбеля с учётом клеевого зазора, глубины анкеровки и 5% запаса.',
      areaLabel: 'Площадь утепления (м²)',
      wallLabel: 'Материал стены',
      wallOptions: {
        concrete_solid: 'Бетон / полнотелый кирпич',
        hollow_brick: 'Пустотелый кирпич / керамика',
        aerated_concrete: 'Газобетон / пеноблок',
      },
      thicknessLabel: 'Толщина утеплителя (мм)',
      thicknessGroupAria: 'Толщина утеплителя в миллиметрах',
      insulationTypeLabel: 'Тип теплоизоляции',
      insulationOptions: {
        eps_foam: 'Пенопласт / ЭППС',
        mineral_wool: 'Минвата',
      },
      zoneLabel: 'Объект утепления',
      zoneOptions: {
        private_house: 'Частный дом',
        apartment_balcony: 'Квартира / балкон',
      },
      resultKicker: 'Рекомендуемый комплект крепежа',
      dowelSizeLabel: 'Размер дюбеля',
      consumptionRateLabel: 'Норма расхода',
      quantityWithReserveLabel: 'Количество (с запасом 5%)',
      packsToOrderLabel: 'Упаковок к заказу',
      estimatedCostLabel: 'Стоимость комплекта',
      addCalculationButton: 'Добавить расчёт в корзину',
      wallNotes: {
        aerated_concrete: 'для газобетона требуется глубокая анкеровка от 85 мм',
        hollow_brick: 'для пустотелого кирпича заложен распор 65 мм',
        concrete_solid: 'для бетона и полнотелого кирпича достаточно анкеровки 50 мм',
      },
      pinNotes: {
        metal_thermal:
          'Оцинкованный стержень с термоголовкой пристреливается монтажным пистолетом за 1 секунду без мостика холода.',
        plastic:
          'Полиамидный стержень исключает промерзание и монтируется пистолетом за 1 секунду без сверления.',
      },
      engineeringNoteTemplate: (t, g, a, w, p) =>
        `Расчёт: ${t} мм утеплителя + ${g} мм клей + ${a} мм в стену (${w}). ${p}`,
    },
    wallGuide: {
      imageAlt:
        'Монтаж тарельчатого дюбеля-зонта из специального монтажного пистолета за 1 секунду',
      heading: 'Монтаж из пистолета за 1 секунду — без сверления',
      description:
        'Наши фасадные зонты рассчитаны на пристрелку из специального монтажного пистолета: установка одной точки занимает ровно 1 секунду вместо 1–2 минут сверления перфоратором. Бригада успевает утеплить фасад в разы быстрее при высоком качестве и усилии вырыва до 1,35 кН.',
      wallTypes: [
        {
          index: '01',
          title: 'Бетон и полнотелый кирпич',
          depth: 'Анкеровка 45–50 мм · Выстрел 1 сек.',
          summary:
            'Зонты пристреливаются из специального монтажного пистолета напрямую через утеплитель за 1 секунду — без бурения перфоратором. Для пенопласта до 90 мм берите полиамидный гвоздь, для минваты — стальной стержень с термоголовкой.',
        },
        {
          index: '02',
          title: 'Газобетон и пеноблок',
          depth: 'Анкеровка 75–90 мм · Прочность 0,95 кН',
          summary:
            'Для ячеистых блоков D400–D500 подходят удлинённые зонты с 3-лепестковым распором. При утеплителе 100 мм используйте дюбель 10×200 мм — анкер плотно фиксируется и держит высокую ветровую нагрузку.',
        },
        {
          index: '03',
          title: 'Квартиры, балконы и лоджии',
          depth: 'Анкеровка 45–50 мм · 6–7 шт./м²',
          summary:
            'Для утепления балконов и откосов плитами ЭППС 30–50 мм оптимальны компактные зонты 10×90 или 10×110 мм — крепятся монтажным пистолетом за секунду без пыли в квартире и не образуют конденсат.',
        },
      ],
      deliveryHeading: 'Доставка, самовывоз в Бишкеке и контакты',
      deliveryTerms: [
        {
          title: 'Склад и самовывоз в Бишкеке',
          text: `г. Бишкек, Первомайский район, ул. Кунгой, дом 7. Забрать заказ можно в день обращения без ожидания. Консультация по телефону: ${PHONE_DISPLAY}.`,
        },
        {
          title: 'Доставка в день заказа',
          text: 'Доставка по Бишкеку — 350 сом, в регионы КР отправляем маршрутным транспортом или ТК. При заказе от 15 000 сом — доставка по городу бесплатно.',
        },
        {
          title: 'Оплата и оптовые скидки',
          text: 'Оплата наличными при получении, переводом на карту/QR или по счёту для строительных компаний. От 10 упаковок сразу действует скидка 5%.',
        },
      ],
    },
    locationMap: {
      heading: 'Склад и самовывоз на карте',
      description:
        'Приезжайте за фасадными зонтами прямо на склад в Бишкеке — отгрузка в день заказа без очередей.',
      addressLabel: 'Адрес',
      phoneLabel: 'Телефон склада',
      openRouteLink: 'Открыть маршрут в Google Картах',
      iframeTitle: 'Карта проезда: ТеплоДом — г. Бишкек, Первомайский район, ул. Кунгой, дом 7',
      fallbackHint:
        'Для отображения встроенной карты укажите ключ Google Maps API в настройках проекта.',
      fallbackButton: 'Открыть адрес в Google Картах',
    },
    cart: {
      drawerAria: 'Корзина и оформление заказа',
      orderConfirmedTitle: (orderNumber) => `Заказ ${orderNumber} оформлен`,
      cartTitle: (packsCount) => `Корзина (${packsCount} уп.)`,
      closeAria: 'Закрыть корзину',
      confirmedBadge: 'Заявка принята в обработку',
      confirmedCallNote: (customerPhone, companyPhone) =>
        `Менеджер свяжется по номеру ${customerPhone}. По срочным вопросам звоните: ${companyPhone}.`,
      recipientLabel: 'Получатель',
      addressLabel: 'Адрес',
      paymentMethodLabel: 'Оплата / способ',
      totalWithDeliveryLabel: 'Итого с доставкой',
      returnToCatalog: 'Вернуться в каталог',
      emptyTitle: 'Корзина пока пуста',
      emptySubtitle:
        'Выберите подходящие дюбели-зонты в каталоге или рассчитайте нужное количество в калькуляторе.',
      goToCatalog: 'Перейти в каталог',
      freeShippingActive: 'Бесплатная доставка по Бишкеку активирована',
      freeShippingRemaining: (remaining) => `До бесплатной доставки по Бишкеку: ${remaining}`,
      itemsListAria: 'Товары в корзине',
      removeItemAria: (title) => `Удалить ${title}`,
      packLineSummary: (packSize, price) => `Упаковка ${packSize} шт. · ${price} / уп.`,
      decreaseItemAria: (title) => `Уменьшить количество ${title}`,
      increaseItemAria: (title) => `Увеличить количество ${title}`,
      totalFastenersLabel: 'Всего крепежа',
      subtotalLabel: 'Сумма',
      bulkDiscountLabel: 'Оптовая скидка 5% (от 10 уп.)',
      pickupLabel: 'Самовывоз (ул. Кунгой, 7)',
      deliveryLabel: 'Доставка',
      freeLabel: 'Бесплатно',
      grandTotalLabel: 'Итого к оплате',
      checkoutHeading: 'Данные для оформления заказа',
      nameLabel: 'Имя или организация',
      namePlaceholder: 'Азамат Исаков',
      phoneLabel: 'Телефон',
      paymentSelectLabel: 'Получение и оплата',
      paymentLabels: {
        cod: 'При получении курьеру (наличные / QR)',
        pickup: 'Самовывоз: г. Бишкек, Первомайский район, ул. Кунгой, дом 7',
        card: 'Переводом / картой после подтверждения',
        invoice: 'Счёт для стройкомпаний и юрлиц',
      },
      paymentSelectOptions: {
        cod: 'Доставка · При получении (наличные / QR)',
        pickup: 'Самовывоз: г. Бишкек, Первомайский р-н, ул. Кунгой, 7',
        card: 'Переводом / картой после подтверждения',
        invoice: 'Счёт для стройкомпаний и юрлиц',
      },
      deliveryAddressLabel: 'Район и адрес доставки',
      deliveryAddressPlaceholder: 'г. Бишкек, Первомайский район, ул. Кунгой, д. 7',
      submitButton: (total) => `Оформить заказ на ${total}`,
      orderNumberPrefix: 'ТД',
      validation: {
        name: 'Укажите имя или название организации',
        phone: 'Введите корректный номер телефона (например, +996 553 084 883)',
        address: 'Укажите район и адрес доставки в Бишкеке или регионе',
      },
    },
    bot: {
      dialogAria: 'ИИ чат-бот по выбору зонтов',
      headerTitle: 'ИИ-консультант ТеплоДом',
      closeAria: 'Закрыть ИИ чат-бот',
      clearChatAria: 'Начать новый диалог',
      openAria: 'Открыть ИИ чат-бот по выбору зонтов',
      launcherLabel: 'ИИ чат-бот',
      thinkingLabel: 'ИИ подбирает ответ…',
      retryButton: 'Повторить',
      errorGeneric: 'Не удалось получить ответ ИИ. Попробуйте ещё раз или позвоните +996 553 084 883.',
      errorKey: 'Сервис ИИ не настроен: проверьте ключ GEMINI_API_KEY в настройках секретов.',
      errorQuota: 'Превышен лимит запросов ИИ. Попробуйте немного позже.',
      packInfo: (packSize, price) => `Фасовка ${packSize} шт. · ${price} / уп.`,
      addToCartButton: (packs) => `В корзину (${packs} уп.)`,
      specsButton: 'Характеристики',
      inputLabel: 'Вопрос ИИ-консультанту по подбору зонтов',
      inputPlaceholder: 'Спросите ИИ: газобетон 100 мм, 80 м²…',
      sendAria: 'Отправить сообщение',
      welcomeText:
        'Здравствуйте! Я ИИ-консультант ТеплоДом. Помогу подобрать фасадные зонты под ваши стены, рассчитать нужное количество и цену в сомах, а также расскажу о монтаже пистолетом за 1 секунду. Что вы планируете утеплять?',
      defaultQuickReplies: [
        'Газобетон 100 мм минвата',
        'Бетон или кирпич 50 мм',
        'Утепление балкона в квартире',
        'Монтаж пистолетом за 1 сек',
        'Цены и адрес в Бишкеке',
      ],
    },
    footer: {
      catalog: 'Каталог',
      calculator: 'Калькулятор',
      wallGuide: 'Подбор по стене',
      delivery: 'Доставка и оплата',
      copyright: '© 2026 ТеплоДом',
    },
  },

  ky: {
    metaTitle: 'ТеплоДом — Үйлөрдү жана батирлерди жылуулоо үчүн дюбель-зонттор',
    brandName: 'ТеплоДом',
    address: 'Бишкек ш., Биринчи май району, Күңгөй көч., 7-үй',
    addressShort: 'Күңгөй көч., 7',
    currencyUnit: 'сом',
    unitMm: 'мм',
    unitPcs: 'даана',
    unitPack: 'таң.',
    unitSqm: 'м²',
    languageSwitcher: {
      ariaLabel: 'Сайттын тилин тандоо',
      names: { ru: 'Русский', ky: 'Кыргызча', en: 'English' },
    },
    header: {
      navAriaLabel: 'Негизги навигация',
      mobileNavAriaLabel: 'Мобилдик навигация',
      catalog: 'Каталог',
      calculator: 'Калькулятор',
      wallGuide: 'Тандоо',
      delivery: 'Жеткирүү',
      cart: 'Себет',
      openCartAria: (n) => `Себетти ачуу, таңгактар: ${n}`,
      openMenuAria: 'Менюну ачуу',
      closeMenuAria: 'Менюну жабуу',
    },
    hero: {
      kicker: 'Атайын монтаждоо тапанчасы · 1 секунд · Сом менен баалар',
      headline: 'Үйлөрдү жана батирлерди жылуулоо үчүн зонттор — 1 секундда орнотуу',
      subtitle:
        'Биздин тарелкалуу дюбель-зонттор атайын монтаждоо тапанчасынан болгону 1 секундда атылып орнотулат — перфоратор менен тешпестен жана ашыкча чыгымсыз. Жогорку сапаттагы полиамид, бекем кармоо жана Бишкектеги кампадан түз баалар.',
      ctaCatalog: 'Зонтторду жана бааларды көрүү',
      ctaCalculator: 'Чыгымды эсептөө',
      prevSlideAria: 'Мурунку сүрөт',
      nextSlideAria: 'Кийинки сүрөт',
      slidesTablistAria: 'Галерея слайддары',
      slideAria: (idx, title) => `Слайд ${idx + 1}: ${title}`,
      slides: [
        {
          alt: 'Атайын монтаждоо тапанчасынан фасад зонтун 1 секундда орнотуу',
          title: 'Монтаждоо тапанчасынан 1 секундда атылат',
          caption: 'Перфораторсуз жана чаңсыз түз орнотуу — кадимки дюбелге караганда 10 эсе тез',
        },
        {
          alt: 'Цинктелген мыгы бар фасад дюбель-зонттору жана узундукту көзөмөлдөө',
          title: 'Сапатты көзөмөлдөө жана так узундук',
          caption: '−40 °C чейин суукка чыдамдуу полиамид жана Ø 60 мм бекем тарелка',
        },
        {
          alt: 'Жеке үйдүн фасадын минералдык пахта жана зонттор менен жылуулоо',
          title: 'Жеке үйлөр жана коттедждер үчүн',
          caption: '30 ммден 200 ммге чейинки жылуулагыч үчүн шамалга туруктуу бекемдөө',
        },
        {
          alt: 'Көп кабаттуу турак үйдө фасад жылуулагычын зонттор менен бекитүү',
          title: 'Батирлер, балкондор жана жаңы курулуштар үчүн',
          caption: 'Суук өткөрүүчү көпүрөлөрсүз жана Бишкектеги кампадан 450 сомдон башталган баалар',
        },
      ],
      benchmarks: [
        {
          label: 'Орнотуу ылдамдыгы',
          value: '1 секунд',
          note: 'монтаждоо тапанчасынан түз атуу',
        },
        {
          label: 'Сапат жана суукка чыдам',
          value: '−40 °C чейин · 1,35 кН',
          note: 'биринчилик полиамид, термобаштуу болот',
        },
        {
          label: 'Пайдалуу баа',
          value: '450 сомдон',
          note: 'кампадан түз баалар, 10 таңгактан 5% арзандатуу',
        },
        {
          label: 'Бишкектеги кампа',
          value: 'Күңгөй көч., 7',
          note: `тел. ${PHONE_DISPLAY} · 15 000 сомдон жеткирүү бекер`,
        },
      ],
    },
    catalog: {
      heading: 'Фасад зонтторунун каталогу',
      subtitle:
        'Дубалдын материалы, мыктын түрү жана жылуулагычтын калыңдыгы боюнча тарелкалуу дюбелдерди тандаңыз. Таңгакта 50дөн 250 даанага чейин.',
      searchLabel: 'Узундук же артикул боюнча издөө',
      searchPlaceholder: 'Издөө: 10×160, газобетон...',
      wallFilterAria: 'Дубалдын материалы боюнча чыпка',
      pinFilterAria: 'Мыктын түрү боюнча чыпка',
      wallTabs: {
        all: 'Бардык дубалдар',
        concrete_brick: 'Бетон жана кыш',
        aerated: 'Газобетон',
        balcony: 'Батир жана балкон',
      },
      pinTabs: {
        all: 'Бардык мыктар',
        plastic: 'Пластик',
        metal_thermal: 'Болот + термобаш',
      },
      emptyTitle: 'Тандалган параметрлер боюнча товар табылган жок',
      emptySubtitle:
        'Чыпканы тазалап көрүңүз же төмөнкү тандоо калькуляторун колдонуңуз.',
      resetFilters: 'Чыпкаларды тазалоо',
      openSpecsAria: (title) => `${title} мүнөздөмөлөрүн ачуу`,
      moreAboutAria: (title) => `${title} тууралуу кененирээк`,
      addToCartAria: (title) => `${title} себетке кошуу`,
      anchorLabel: 'Бекитүү тереңдиги',
      insulationLabel: 'Жылуулагыч',
      perPackNote: (packSize, starterPrice) =>
        `${packSize} даана үчүн (${starterPrice} баштап)`,
      details: 'Кененирээк',
      addToCart: 'Себетке',
      added: 'Кошулду',
    },
    productModal: {
      skuPrefix: 'Артикул',
      closeAria: 'Товар картасын жабуу',
      mountingSchemeTitle: 'Дубалга орнотуу схемасы',
      mountingSchemeAria: (insMax, anchor) =>
        `Схема: жылуулагыч ${insMax} мм жана дубалга кирүүсү ${anchor} мм`,
      svgWall: 'Дубал',
      svgLayer: (minMm, maxMm) => `Катмар ${minMm}–${maxMm} мм`,
      svgLength: (lengthMm) => `Узундук L = ${lengthMm} мм`,
      choosePack: 'Таңгакты тандаңыз',
      specs: {
        diameterLength: 'Диаметр × Узундук',
        discDiameter: 'Тарелканын диаметри',
        anchorDepth: 'Бекитүү тереңдиги',
        anchorDepthFrom: (mm) => `${mm} ммден`,
        insulationThickness: 'Жылуулагыч калыңдыгы',
        pullOutLoad: 'Сууруп алуу жүгү',
        thermalBridge: 'Жылуулук өткөрүмдүүлүгү',
        sleeveMaterial: 'Гильза материалы',
        pinType: 'Мык (стержень)',
      },
      packsLabel: 'Таңгак саны:',
      decreaseQtyAria: 'Таңгак санын азайтуу',
      increaseQtyAria: 'Таңгак санын көбөйтүү',
      addToCartButton: (total) => `Себетке кошуу — ${total}`,
    },
    calculator: {
      heading: 'Зонттордун узундугун жана санын эсептөө калькулятору',
      subtitle:
        'Дубалдын жана жылуулагычтын параметрлерин көрсөтүңүз — система желим катмарын, бекитүү тереңдигин жана 5% корун эске алып так узундукту эсептейт.',
      areaLabel: 'Жылуулоо аянты (м²)',
      wallLabel: 'Дубалдын материалы',
      wallOptions: {
        concrete_solid: 'Бетон / толук кыш',
        hollow_brick: 'Көңдөй кыш / керамика',
        aerated_concrete: 'Газобетон / пеноблок',
      },
      thicknessLabel: 'Жылуулагычтын калыңдыгы (мм)',
      thicknessGroupAria: 'Жылуулагычтын калыңдыгы миллиметр менен',
      insulationTypeLabel: 'Жылуулагычтын түрү',
      insulationOptions: {
        eps_foam: 'Пенопласт / ЭППС',
        mineral_wool: 'Минвата',
      },
      zoneLabel: 'Жылуулоо объектиси',
      zoneOptions: {
        private_house: 'Жеке үй',
        apartment_balcony: 'Батир / балкон',
      },
      resultKicker: 'Сунушталган бекиткич комплекти',
      dowelSizeLabel: 'Дюбелдин өлчөмү',
      consumptionRateLabel: 'Чыгым нормасы',
      quantityWithReserveLabel: 'Саны (5% кору менен)',
      packsToOrderLabel: 'Буюртмага таңгактар',
      estimatedCostLabel: 'Комплекттин баасы',
      addCalculationButton: 'Эсептөөнү себетке кошуу',
      wallNotes: {
        aerated_concrete: 'газобетон үчүн 85 ммден терең бекитүү талап кылынат',
        hollow_brick: 'көңдөй кыш үчүн 65 мм ачылуу зонасы эсептелди',
        concrete_solid: 'бетон жана толук кыш үчүн 50 мм бекитүү жетиштүү',
      },
      pinNotes: {
        metal_thermal:
          'Термобаштуу цинктелген мык монтаждоо тапанчасынан 1 секундда атылып, суук көпүрөсүн жаратпайт.',
        plastic:
          'Полиамид мыгы тоңууну болтурбайт жана тешпестен тапанча менен 1 секундда орнотулат.',
      },
      engineeringNoteTemplate: (t, g, a, w, p) =>
        `Эсептөө: ${t} мм жылуулагыч + ${g} мм желим + ${a} мм дубалга (${w}). ${p}`,
    },
    wallGuide: {
      imageAlt:
        'Тарелкалуу дюбель-зонтту атайын монтаждоо тапанчасынан 1 секундда орнотуу',
      heading: 'Тапанчадан 1 секундда орнотуу — тешүүсүз',
      description:
        'Биздин фасад зонттору атайын монтаждоо тапанчасынан атууга ылайыкташкан: бир чекитти орнотуу перфоратор менен 1–2 мүнөт тешүүнүн ордуна так 1 секунд алат. Бригада фасадды бир нече эсе тез жана 1,35 кН чейинки бекемдик менен бүтүрөт.',
      wallTypes: [
        {
          index: '01',
          title: 'Бетон жана толук кыш',
          depth: 'Бекитүү 45–50 мм · Атуу 1 сек.',
          summary:
            'Зонттор атайын монтаждоо тапанчасынан жылуулагыч аркылуу түз 1 секундда атылат — перфораторсуз. 90 мм чейинки пенопласт үчүн полиамид мыгын, минвата үчүн термобаштуу болот мыгын тандаңыз.',
        },
        {
          index: '02',
          title: 'Газобетон жана пеноблок',
          depth: 'Бекитүү 75–90 мм · Бекемдик 0,95 кН',
          summary:
            'D400–D500 көбүк блоктор үчүн 3 канаттуу узартылган зонттор ылайыктуу. 100 мм жылуулагычта 10×200 мм дюбелин колдонуңуз — анкер бекем кармап, катуу шамалга туруштук берет.',
        },
        {
          index: '03',
          title: 'Батирлер, балкондор жана лоджиялар',
          depth: 'Бекитүү 45–50 мм · 6–7 даана/м²',
          summary:
            'Балкондорду 30–50 мм ЭППС плиталары менен жылуулоодо 10×90 же 10×110 мм чакан зонттор эң ылайыктуу — батирде чаң чыгарбастан тапанча менен 1 секундда орнотулат.',
        },
      ],
      deliveryHeading: 'Жеткирүү, Бишкекте өзү алып кетүү жана байланыштар',
      deliveryTerms: [
        {
          title: 'Бишкектеги кампа жана өзү алып кетүү',
          text: `Бишкек ш., Биринчи май району, Күңгөй көч., 7-үй. Буюртманы ошол эле күнү күтпөстөн алып кетсеңиз болот. Телефон аркылуу кеңеш: ${PHONE_DISPLAY}.`,
        },
        {
          title: 'Буюртма күнүндө жеткирүү',
          text: 'Бишкек боюнча жеткирүү — 350 сом, КР аймактарына маршруттук унаа же ТК аркылуу жөнөтөбүз. 15 000 сомдон жогору буюртмада шаар ичинде жеткирүү бекер.',
        },
        {
          title: 'Төлөм жана дүң арзандатуулар',
          text: 'Накталай, карта/QR которуу же курулуш компаниялары үчүн эсеп-фактура аркылуу төлөм. 10 таңгактан баштап дароо 5% арзандатуу берилет.',
        },
      ],
    },
    locationMap: {
      heading: 'Кампа жана өзү алып кетүү картада',
      description:
        'Фасад зонтторун алуу үчүн Бишкектеги кампабызга түз келиңиз — буюртма күнүндө кезексиз берилет.',
      addressLabel: 'Дарек',
      phoneLabel: 'Кампанын телефону',
      openRouteLink: 'Google Картадан маршрутту ачуу',
      iframeTitle: 'Жол картасы: ТеплоДом — Бишкек ш., Биринчи май району, Күңгөй көч., 7-үй',
      fallbackHint:
        'Орнотулган картаны көрсөтүү үчүн долбоордун жөндөөлөрүндө Google Maps API ачкычын көрсөтүңүз.',
      fallbackButton: 'Даректи Google Картадан ачуу',
    },
    cart: {
      drawerAria: 'Себет жана буюртма берүү',
      orderConfirmedTitle: (orderNumber) => `${orderNumber} буюртмасы кабыл алынды`,
      cartTitle: (packsCount) => `Себет (${packsCount} таң.)`,
      closeAria: 'Себетти жабуу',
      confirmedBadge: 'Өтүнмө иштетүүгө кабыл алынды',
      confirmedCallNote: (customerPhone, companyPhone) =>
        `Менеджер ${customerPhone} номерине байланышат. Шашылыш суроолор боюнча чалыңыз: ${companyPhone}.`,
      recipientLabel: 'Алуучу',
      addressLabel: 'Дарек',
      paymentMethodLabel: 'Төлөм / ыкмасы',
      totalWithDeliveryLabel: 'Жеткирүү менен жалпы',
      returnToCatalog: 'Каталогго кайтуу',
      emptyTitle: 'Себет азырынча бош',
      emptySubtitle:
        'Каталогдон ылайыктуу дюбель-зонтторду тандаңыз же калькулятордо керектүү санды эсептеңиз.',
      goToCatalog: 'Каталогго өтүү',
      freeShippingActive: 'Бишкек боюнча бекер жеткирүү активдештирилди',
      freeShippingRemaining: (remaining) => `Бишкек боюнча бекер жеткирүүгө чейин: ${remaining}`,
      itemsListAria: 'Себеттеги товарлар',
      removeItemAria: (title) => `${title} өчүрүү`,
      packLineSummary: (packSize, price) => `Таңгак ${packSize} даана · ${price} / таң.`,
      decreaseItemAria: (title) => `${title} санын азайтуу`,
      increaseItemAria: (title) => `${title} санын көбөйтүү`,
      totalFastenersLabel: 'Жалпы бекиткич',
      subtotalLabel: 'Суммасы',
      bulkDiscountLabel: 'Дүң арзандатуу 5% (10 таңгактан)',
      pickupLabel: 'Өзү алып кетүү (Күңгөй көч., 7)',
      deliveryLabel: 'Жеткирүү',
      freeLabel: 'Бекер',
      grandTotalLabel: 'Төлөөгө жалпы',
      checkoutHeading: 'Буюртма берүү үчүн маалыматтар',
      nameLabel: 'Аты-жөнүңүз же уюм',
      namePlaceholder: 'Азамат Исаков',
      phoneLabel: 'Телефон',
      paymentSelectLabel: 'Алуу жана төлөө',
      paymentLabels: {
        cod: 'Курьерге алганда төлөө (накталай / QR)',
        pickup: 'Өзү алып кетүү: Бишкек ш., Биринчи май району, Күңгөй көч., 7-үй',
        card: 'Тастыктоодон кийин карта / которуу аркылуу',
        invoice: 'Курулуш компаниялары үчүн эсеп-фактура',
      },
      paymentSelectOptions: {
        cod: 'Жеткирүү · Алганда төлөө (накталай / QR)',
        pickup: 'Өзү алып кетүү: Бишкек ш., Биринчи май р-ну, Күңгөй көч., 7',
        card: 'Тастыктоодон кийин карта / которуу аркылуу',
        invoice: 'Курулуш компаниялары үчүн эсеп-фактура',
      },
      deliveryAddressLabel: 'Район жана жеткирүү дареги',
      deliveryAddressPlaceholder: 'Бишкек ш., Биринчи май району, Күңгөй көч., 7-үй',
      submitButton: (total) => `${total} буюртма берүү`,
      orderNumberPrefix: 'ТД',
      validation: {
        name: 'Атыңызды же уюмдун аталышын жазыңыз',
        phone: 'Туура телефон номерин киргизиңиз (мисалы, +996 553 084 883)',
        address: 'Бишкектеги же аймактагы жеткирүү дарегин көрсөтүңүз',
      },
    },
    bot: {
      dialogAria: 'Зонт тандоо боюнча ЖИ чат-бот',
      headerTitle: 'ТеплоДом ЖИ-кеңешчиси',
      closeAria: 'ЖИ чат-ботту жабуу',
      clearChatAria: 'Жаңы баарлашуу баштоо',
      openAria: 'Зонт тандоо боюнча ЖИ чат-ботту ачуу',
      launcherLabel: 'ЖИ чат-бот',
      thinkingLabel: 'ЖИ жооп даярдап жатат…',
      retryButton: 'Кайра аракет кылуу',
      errorGeneric: 'ЖИ жооп бере алган жок. Кайра аракет кылыңыз же +996 553 084 883 номерине чалыңыз.',
      errorKey: 'ЖИ сервиси жөндөлгөн эмес: GEMINI_API_KEY ачкычын текшериңиз.',
      errorQuota: 'ЖИ сурамдарынын чеги ашып кетти. Бир аздан кийин кайра аракет кылыңыз.',
      packInfo: (packSize, price) => `Таңгак ${packSize} даана · ${price} / таң.`,
      addToCartButton: (packs) => `Себетке (${packs} таң.)`,
      specsButton: 'Мүнөздөмөлөрү',
      inputLabel: 'ЖИ-кеңешчиге суроо',
      inputPlaceholder: 'ЖИден сураңыз: газобетон 100 мм, 80 м²…',
      sendAria: 'Билдирүү жөнөтүү',
      welcomeText:
        'Саламатсызбы! Мен ТеплоДом ЖИ-кеңешчисимин. Дубалыңызга ылайык фасад зонтторун тандоого, сом менен баасын эсептөөгө жана 1 секундда тапанча менен орнотуу тууралуу айтып берүүгө жардам берем. Эмнени жылуулоону пландап жатасыз?',
      defaultQuickReplies: [
        'Газобетон 100 мм минвата',
        'Бетон же кыш 50 мм',
        'Батирде балкон жылуулоо',
        'Тапанча менен 1 секундда орнотуу',
        'Баалар жана Бишкектеги дарек',
      ],
    },
    footer: {
      catalog: 'Каталог',
      calculator: 'Калькулятор',
      wallGuide: 'Дубал боюнча тандоо',
      delivery: 'Жеткирүү жана төлөм',
      copyright: '© 2026 ТеплоДом',
    },
  },

  en: {
    metaTitle: 'ТеплоДом — Thermal Insulation Umbrella Dowels for Houses & Apartments',
    brandName: 'ТеплоДом',
    address: '7 Kungoi St, Pervomaysky District, Bishkek',
    addressShort: '7 Kungoi St',
    currencyUnit: 'som',
    unitMm: 'mm',
    unitPcs: 'pcs',
    unitPack: 'pk',
    unitSqm: 'm²',
    languageSwitcher: {
      ariaLabel: 'Select website language',
      names: { ru: 'Русский', ky: 'Кыргызча', en: 'English' },
    },
    header: {
      navAriaLabel: 'Main navigation',
      mobileNavAriaLabel: 'Mobile navigation',
      catalog: 'Catalog',
      calculator: 'Calculator',
      wallGuide: 'Wall Guide',
      delivery: 'Delivery',
      cart: 'Cart',
      openCartAria: (n) => `Open cart, packs: ${n}`,
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
    },
    hero: {
      kicker: 'Dedicated Mounting Nail Gun · 1 Second · Prices in Som',
      headline: 'Insulation Umbrella Dowels for Houses & Apartments — 1-Second Shot',
      subtitle:
        'Our disc insulation dowels are fired from a dedicated mounting nail gun in just 1 second — no rotary hammer drilling and zero wasted labor. Virgin frost-resistant polyamide, high pull-out strength, and direct warehouse prices in Bishkek.',
      ctaCatalog: 'Browse Dowels & Prices',
      ctaCalculator: 'Calculate Quantity',
      prevSlideAria: 'Previous photo',
      nextSlideAria: 'Next photo',
      slidesTablistAria: 'Gallery slides',
      slideAria: (idx, title) => `Slide ${idx + 1}: ${title}`,
      slides: [
        {
          alt: 'Direct fastening of a facade insulation umbrella dowel with a mounting nail gun in 1 second',
          title: '1-Second Direct Nail Gun Installation',
          caption: 'Direct fastening with no hammer drill or dust — up to 10× faster than conventional dowels',
        },
        {
          alt: 'Facade disc insulation dowels with galvanized pin and length inspection ruler',
          title: 'Strict Quality Control & Exact Length',
          caption: 'Virgin frost-resistant polyamide down to −40 °C and reinforced Ø 60 mm disc',
        },
        {
          alt: 'Private house facade insulated with mineral wool and umbrella dowels',
          title: 'For Private Houses & Cottages',
          caption: 'Reliable wind-load retention for any insulation thickness from 30 to 200 mm',
        },
        {
          alt: 'Multi-story residential facade insulation fastened with umbrella dowels',
          title: 'For Apartments, Balconies & New Builds',
          caption: 'Zero thermal bridging and direct Bishkek warehouse pricing from 450 som',
        },
      ],
      benchmarks: [
        {
          label: 'Installation Speed',
          value: '1 second',
          note: 'direct shot from a mounting nail gun',
        },
        {
          label: 'Quality & Frost Rating',
          value: 'to −40 °C · 1.35 kN',
          note: 'virgin polyamide, steel pin with thermal cap',
        },
        {
          label: 'Direct Price',
          value: 'from 450 som',
          note: 'warehouse pricing, 5% off from 10 packs',
        },
        {
          label: 'Bishkek Warehouse',
          value: '7 Kungoi St',
          note: `tel. ${PHONE_DISPLAY} · free delivery over 15,000 som`,
        },
      ],
    },
    catalog: {
      heading: 'Facade Umbrella Dowel Catalog',
      subtitle:
        'Choose disc insulation fasteners by wall substrate, pin type, and insulation thickness. Available in packs of 50 to 250 pieces.',
      searchLabel: 'Search by length or SKU',
      searchPlaceholder: 'Search: 10×160, aerated...',
      wallFilterAria: 'Filter by wall substrate',
      pinFilterAria: 'Filter by pin type',
      wallTabs: {
        all: 'All Walls',
        concrete_brick: 'Concrete & Brick',
        aerated: 'Aerated Concrete',
        balcony: 'Apartment & Balcony',
      },
      pinTabs: {
        all: 'Any Pin',
        plastic: 'Plastic Pin',
        metal_thermal: 'Steel + Thermal Cap',
      },
      emptyTitle: 'No models match your selected filters',
      emptySubtitle:
        'Try resetting your filters or use the fastener calculator below.',
      resetFilters: 'Reset Filters',
      openSpecsAria: (title) => `Open specifications for ${title}`,
      moreAboutAria: (title) => `Details about ${title}`,
      addToCartAria: (title) => `Add ${title} to cart`,
      anchorLabel: 'Embedment',
      insulationLabel: 'Insulation',
      perPackNote: (packSize, starterPrice) =>
        `for ${packSize} pcs (from ${starterPrice})`,
      details: 'Details',
      addToCart: 'Add',
      added: 'Added',
    },
    productModal: {
      skuPrefix: 'SKU',
      closeAria: 'Close product details',
      mountingSchemeTitle: 'Wall Mounting Cross-Section',
      mountingSchemeAria: (insMax, anchor) =>
        `Diagram: ${insMax} mm insulation layer and ${anchor} mm wall embedment`,
      svgWall: 'Wall',
      svgLayer: (minMm, maxMm) => `Layer ${minMm}–${maxMm} mm`,
      svgLength: (lengthMm) => `Length L = ${lengthMm} mm`,
      choosePack: 'Select Pack Size',
      specs: {
        diameterLength: 'Diameter × Length',
        discDiameter: 'Disc Diameter',
        anchorDepth: 'Anchor Embedment',
        anchorDepthFrom: (mm) => `from ${mm} mm`,
        insulationThickness: 'Insulation Thickness',
        pullOutLoad: 'Pull-Out Load',
        thermalBridge: 'Point Thermal Transmittance',
        sleeveMaterial: 'Sleeve Material',
        pinType: 'Pin / Core',
      },
      packsLabel: 'Packs:',
      decreaseQtyAria: 'Decrease pack quantity',
      increaseQtyAria: 'Increase pack quantity',
      addToCartButton: (total) => `Add to Cart — ${total}`,
    },
    calculator: {
      heading: 'Dowel Length & Quantity Calculator',
      subtitle:
        'Enter your wall and insulation specs — the calculator computes exact dowel length including adhesive gap, embedment depth, and a 5% reserve.',
      areaLabel: 'Insulation Area (m²)',
      wallLabel: 'Wall Substrate',
      wallOptions: {
        concrete_solid: 'Concrete / Solid Brick',
        hollow_brick: 'Hollow Brick / Ceramic Block',
        aerated_concrete: 'Aerated Concrete / Foam Block',
      },
      thicknessLabel: 'Insulation Thickness (mm)',
      thicknessGroupAria: 'Insulation thickness in millimeters',
      insulationTypeLabel: 'Insulation Material',
      insulationOptions: {
        eps_foam: 'EPS Foam / XPS',
        mineral_wool: 'Mineral Wool',
      },
      zoneLabel: 'Project Type',
      zoneOptions: {
        private_house: 'Private House',
        apartment_balcony: 'Apartment / Balcony',
      },
      resultKicker: 'Recommended Fastener Kit',
      dowelSizeLabel: 'Dowel Size',
      consumptionRateLabel: 'Coverage Rate',
      quantityWithReserveLabel: 'Quantity (+5% Reserve)',
      packsToOrderLabel: 'Packs to Order',
      estimatedCostLabel: 'Estimated Kit Cost',
      addCalculationButton: 'Add Kit to Cart',
      wallNotes: {
        aerated_concrete: 'aerated concrete requires deep embedment from 85 mm',
        hollow_brick: 'hollow brick requires a 65 mm expansion zone',
        concrete_solid: 'concrete and solid brick require 50 mm embedment',
      },
      pinNotes: {
        metal_thermal:
          'Galvanized steel pin with thermal cap fires from a mounting gun in 1 second with zero thermal bridge.',
        plastic:
          'Polyamide pin eliminates cold spots and installs in 1 second with a mounting gun and no drilling.',
      },
      engineeringNoteTemplate: (t, g, a, w, p) =>
        `Formula: ${t} mm insulation + ${g} mm adhesive + ${a} mm embedment (${w}). ${p}`,
    },
    wallGuide: {
      imageAlt:
        'Installing a facade disc umbrella dowel in 1 second with a dedicated mounting nail gun',
      heading: '1-Second Nail Gun Installation — Zero Drilling',
      description:
        'Our facade umbrella dowels are engineered for direct fastening with a specialized mounting nail gun: each point takes exactly 1 second instead of 1–2 minutes of hammer drilling. Crews finish facades dramatically faster while keeping pull-out loads up to 1.35 kN.',
      wallTypes: [
        {
          index: '01',
          title: 'Concrete & Solid Brick',
          depth: 'Embedment 45–50 mm · 1-Sec Shot',
          summary:
            'Dowels fire directly through insulation from a mounting nail gun in 1 second with no pre-drilling. Use polyamide pins for EPS up to 90 mm, and galvanized steel with thermal caps for mineral wool.',
        },
        {
          index: '02',
          title: 'Aerated Concrete & Foam Block',
          depth: 'Embedment 75–90 mm · Load 0.95 kN',
          summary:
            'Cellular blocks D400–D500 require extended 3-wing expansion dowels. For 100 mm insulation, choose 10×200 mm — the deep anchor locks securely against strong facade wind loads.',
        },
        {
          index: '03',
          title: 'Apartments, Balconies & Loggias',
          depth: 'Embedment 45–50 mm · 6–7 pcs/m²',
          summary:
            'For 30–50 mm XPS boards on balconies and window reveals, compact 10×90 or 10×110 mm dowels install in 1 second with zero indoor drilling dust and prevent condensation.',
        },
      ],
      deliveryHeading: 'Delivery, Bishkek Warehouse Pickup & Contacts',
      deliveryTerms: [
        {
          title: 'Bishkek Warehouse & Pickup',
          text: `7 Kungoi St, Pervomaysky District, Bishkek. Same-day pickup with no waiting. Phone consultation: ${PHONE_DISPLAY}.`,
        },
        {
          title: 'Same-Day Delivery',
          text: 'Delivery across Bishkek is 350 som; regional orders across Kyrgyzstan ship via local carriers. Orders over 15,000 som qualify for free city delivery.',
        },
        {
          title: 'Payment & Bulk Discounts',
          text: 'Pay cash on delivery, bank card/QR transfer, or business invoice for contractors. Orders of 10+ packs automatically receive a 5% wholesale discount.',
        },
      ],
    },
    locationMap: {
      heading: 'Warehouse & Pickup Location',
      description:
        'Pick up facade umbrella dowels directly from our Bishkek warehouse — same-day dispatch with no queues.',
      addressLabel: 'Address',
      phoneLabel: 'Warehouse Phone',
      openRouteLink: 'Get Directions in Google Maps',
      iframeTitle: 'Location Map: ТеплоДом — 7 Kungoi St, Pervomaysky District, Bishkek',
      fallbackHint:
        'Configure your Google Maps API key in project settings to display the interactive map.',
      fallbackButton: 'Open Address in Google Maps',
    },
    cart: {
      drawerAria: 'Shopping cart and checkout',
      orderConfirmedTitle: (orderNumber) => `Order ${orderNumber} Confirmed`,
      cartTitle: (packsCount) => `Cart (${packsCount} pk)`,
      closeAria: 'Close cart',
      confirmedBadge: 'Order received and queued',
      confirmedCallNote: (customerPhone, companyPhone) =>
        `Our manager will call ${customerPhone}. For urgent inquiries, call ${companyPhone}.`,
      recipientLabel: 'Recipient',
      addressLabel: 'Address',
      paymentMethodLabel: 'Payment / Delivery',
      totalWithDeliveryLabel: 'Total with Delivery',
      returnToCatalog: 'Back to Catalog',
      emptyTitle: 'Your cart is empty',
      emptySubtitle:
        'Select umbrella dowels from the catalog or calculate your exact kit in the calculator.',
      goToCatalog: 'Browse Catalog',
      freeShippingActive: 'Free Bishkek delivery unlocked',
      freeShippingRemaining: (remaining) => `Add ${remaining} more for free Bishkek delivery`,
      itemsListAria: 'Items in cart',
      removeItemAria: (title) => `Remove ${title}`,
      packLineSummary: (packSize, price) => `Pack of ${packSize} pcs · ${price} / pk`,
      decreaseItemAria: (title) => `Decrease quantity of ${title}`,
      increaseItemAria: (title) => `Increase quantity of ${title}`,
      totalFastenersLabel: 'Total Fasteners',
      subtotalLabel: 'Subtotal',
      bulkDiscountLabel: '5% Wholesale Discount (10+ packs)',
      pickupLabel: 'Warehouse Pickup (7 Kungoi St)',
      deliveryLabel: 'Delivery',
      freeLabel: 'Free',
      grandTotalLabel: 'Total Due',
      checkoutHeading: 'Order Details',
      nameLabel: 'Name or Company',
      namePlaceholder: 'Azamat Isakov',
      phoneLabel: 'Phone Number',
      paymentSelectLabel: 'Delivery & Payment',
      paymentLabels: {
        cod: 'Cash or QR on delivery',
        pickup: 'Pickup: 7 Kungoi St, Pervomaysky District, Bishkek',
        card: 'Card / bank transfer after confirmation',
        invoice: 'Invoice for contractors & companies',
      },
      paymentSelectOptions: {
        cod: 'Delivery · Pay on receipt (Cash / QR)',
        pickup: 'Pickup: 7 Kungoi St, Pervomaysky District, Bishkek',
        card: 'Card / bank transfer after confirmation',
        invoice: 'Invoice for contractors & companies',
      },
      deliveryAddressLabel: 'District & Delivery Address',
      deliveryAddressPlaceholder: '7 Kungoi St, Pervomaysky District, Bishkek',
      submitButton: (total) => `Place Order — ${total}`,
      orderNumberPrefix: 'TD',
      validation: {
        name: 'Enter your name or company name',
        phone: 'Enter a valid phone number (e.g. +996 553 084 883)',
        address: 'Enter your delivery district and street address',
      },
    },
    bot: {
      dialogAria: 'AI dowel selection chatbot',
      headerTitle: 'ТеплоДом AI Consultant',
      closeAria: 'Close AI chatbot',
      clearChatAria: 'Start new conversation',
      openAria: 'Open AI dowel selection chatbot',
      launcherLabel: 'AI Chatbot',
      thinkingLabel: 'AI is preparing an answer…',
      retryButton: 'Retry',
      errorGeneric: 'Could not reach the AI assistant. Please try again or call +996 553 084 883.',
      errorKey: 'AI service is not configured: check GEMINI_API_KEY in Settings > Secrets.',
      errorQuota: 'AI request quota reached. Please try again shortly.',
      packInfo: (packSize, price) => `Pack ${packSize} pcs · ${price} / pk`,
      addToCartButton: (packs) => `Add (${packs} pk)`,
      specsButton: 'Specs',
      inputLabel: 'Ask the AI dowel consultant',
      inputPlaceholder: 'Ask AI: aerated concrete 100mm, 80 m²…',
      sendAria: 'Send message',
      welcomeText:
        'Hello! I am the ТеплоДом AI Consultant. Ask me anything about selecting facade umbrella dowels, calculating quantities and prices in som, or our 1-second nail gun installation. What are you insulating?',
      defaultQuickReplies: [
        'Aerated concrete 100mm wool',
        'Concrete or brick 50mm',
        'Apartment balcony insulation',
        '1-second nail gun speed',
        'Prices & Bishkek address',
      ],
    },
    footer: {
      catalog: 'Catalog',
      calculator: 'Calculator',
      wallGuide: 'Wall Guide',
      delivery: 'Delivery & Payment',
      copyright: '© 2026 ТеплоДом',
    },
  },
};

const PRODUCT_TRANSLATIONS: Record<'ky' | 'en', Record<string, ProductTranslation>> = {
  ky: {
    'tk-p-90': {
      name: 'Пластик мыгы бар 10×90 мм фасад зонту',
      shortTitle: 'Дюбель-зонт 10×90 мм (Пластик)',
      categoryLabel: 'Балкондор · ЭППС жана пенопласт 30–50 мм',
      pinTypeLabel: 'Соккуга чыдамдуу полиамид мыгы',
      pullOutLoadKn: '0,65 кН (бетон B25)',
      thermalBridgeWmk: '0,000 Вт/К (суук көпүрөсү жок)',
      material: 'Биринчилик полипропилен сополимери',
      stockStatus: 'Кампада бар',
      highlightNote: 'Балкондор үчүн тандоо',
      description:
        'Батирлердин лоджияларын жана балкондорун 30–50 мм ЭППС же пенопласт менен тез жылуулоо үчүн чакан тарелкалуу дюбель. Атайын монтаждоо тапанчасынан 1 секундда тешпестен атылат жана суук көпүрөсүн жаратпайт.',
    },
    'tk-p-110': {
      name: 'Пластик мыгы бар 10×110 мм фасад зонту',
      shortTitle: 'Дюбель-зонт 10×110 мм (Пластик)',
      categoryLabel: 'Бетон жана кыш · Жылуулагыч 50–60 мм',
      pinTypeLabel: 'Айнек булалуу полиамид',
      pullOutLoadKn: '0,75 кН (бетон / кыш)',
      thermalBridgeWmk: '0,000 Вт/К',
      material: 'Соккуга чыдамдуу ПНД + нейлон мыгы',
      stockStatus: 'Кампада бар',
      description:
        'Бетон панелдерге жана кышка 50 мм пенополистирол плиталарын бекитүү үчүн биринчилик полимерден жасалган бекем бекиткич. 60 мм кең тарелка плитаны бекем кысып, шыбак желимин мыкты кармайт.',
    },
    'tk-p-140': {
      name: 'Пластик мыгы бар 10×140 мм фасад зонту',
      shortTitle: 'Дюбель-зонт 10×140 мм (Пластик)',
      categoryLabel: 'Бетон жана кыш · Жылуулагыч 80–90 мм',
      pinTypeLabel: 'Айнек булалуу полиамид',
      pullOutLoadKn: '0,80 кН (бетон B25)',
      thermalBridgeWmk: '0,000 Вт/К',
      material: 'Суукка чыдамдуу полипропилен (−40 °C чейин)',
      stockStatus: 'Кампада бар',
      description:
        'Жеке үйлөрдүн жана батирлердин дубалдарын 80 мм плиталар менен жылуулоо үчүн оптималдуу узундук. Полиамид мыгы суук аба ырайында да монтаждоо тапанчасынын 1 секунддук соккусуна чыдайт.',
    },
    'tk-m-160': {
      name: 'Термобаштуу болот мыгы бар 10×160 мм фасад зонту',
      shortTitle: 'Дюбель-зонт 10×160 мм (Термобаш)',
      categoryLabel: 'Бетон, кыш, минвата · Жылуулагыч 100 мм',
      pinTypeLabel: 'Цинктелген мык + полиамид термобашы',
      pullOutLoadKn: '1,35 кН (бетон) / 1,10 кН (кыш)',
      thermalBridgeWmk: '0,001 Вт/К (термобөлүү)',
      material: 'ПНД + цинктелген болот (Zn 12 мкм)',
      stockStatus: 'Кампада бар',
      highlightNote: '100 мм фасаддар үчүн хит',
      description:
        '100 мм фасад минватасын алдын ала тешпестен атайын монтаждоо тапанчасы менен 1 секундда бекитүүчү күчөтүлгөн анкер. Чыңалган цинктелген мык ийилбейт, термобашы суукту өткөрбөйт.',
    },
    'tk-m-180': {
      name: 'Термобаштуу күчөтүлгөн 10×180 мм фасад зонту',
      shortTitle: 'Дюбель-зонт 10×180 мм (Термобаш)',
      categoryLabel: 'Газобетон жана кыш · Жылуулагыч 100–120 мм',
      pinTypeLabel: 'Цинктелген мык + узартылган ачылуу зонасы',
      pullOutLoadKn: '1,25 кН (кыш) / 0,85 кН (газобетон D500)',
      thermalBridgeWmk: '0,001 Вт/К (термобөлүү)',
      material: 'Бекем полиамид + болот мык',
      stockStatus: 'Кампада бар',
      description:
        '75 мм ачылуу зонасы бар универсалдуу зонт: 100 мм жылуулоодо көңдөй кыш менен газоблокто бекем турат, ал эми бетондо 120 мм плиталарды орнотууга мүмкүндүк берет.',
    },
    'tk-a-200': {
      name: 'Газобетон үчүн термобаштуу 10×200 мм фасад зонту',
      shortTitle: 'Дюбель-зонт 10×200 мм (Газобетон)',
      categoryLabel: 'Газобетон жана пеноблок · Жылуулагыч 100–140 мм',
      pinTypeLabel: 'Болот мык + 3 канаттуу ачылуу',
      pullOutLoadKn: '0,95 кН (газобетон D400–D500)',
      thermalBridgeWmk: '0,001 Вт/К (термобөлүү)',
      material: 'Полиамид PA6 + цинктелген мык',
      stockStatus: 'Кампада бар',
      highlightNote: 'Газоблок үчүн атайын профиль',
      description:
        'D400–D500 көбүк блоктор үчүн 90 мм терең 3 канаттуу анкери бар атайын зонт. Айланып кетпейт, газоблокту үбөлөбөйт жана бир кадамда тез орнотулат.',
    },
    'tk-m-220': {
      name: 'Термобаштуу 10×220 мм фасад зонту',
      shortTitle: 'Дюбель-зонт 10×220 мм (Термобаш)',
      categoryLabel: '150 мм жылуулоо · Бетон, кыш, газоблок',
      pinTypeLabel: 'Цинктелген мык + термокалпак',
      pullOutLoadKn: '1,30 кН (бетон) / 0,90 кН (газобетон)',
      thermalBridgeWmk: '0,001 Вт/К (термобөлүү)',
      material: 'Соккуга чыдамдуу полиамид + болот мык',
      stockStatus: 'Кампада бар',
      description:
        'Үйлөрдү 150 мм минвата менен энергияны үнөмдүү жылуулоо үчүн узартылган фасад бекиткичи. Күчөтүлгөн Ø 60 мм тарелка тыгыз таш пахтаны тартканда ийилбейт.',
    },
    'tk-a-260': {
      name: '200 мм калың жылуулоо үчүн 10×260 мм фасад зонту',
      shortTitle: 'Дюбель-зонт 10×260 мм (200 мм катмар)',
      categoryLabel: '180–200 мм жылуулоо · Тоолуу аймактар',
      pinTypeLabel: 'Болот мык Ø 5 мм + термобаш',
      pullOutLoadKn: '1,20 кН (бетон) / 0,92 кН (газобетон)',
      thermalBridgeWmk: '0,001 Вт/К (термобөлүү)',
      material: 'Айнек булалуу полиамид + Zn болот',
      stockStatus: 'Кампада бар',
      description:
        'Тоолуу аймактар жана 180–200 мм жылуулук изоляциясы же тегиз эмес дубалдары бар үйлөр үчүн кубаттуу узартылган анкер.',
    },
  },
  en: {
    'tk-p-90': {
      name: 'Facade Umbrella Dowel 10×90 mm with Plastic Pin',
      shortTitle: 'Umbrella Dowel 10×90 mm (Plastic)',
      categoryLabel: 'Balconies · XPS & EPS 30–50 mm',
      pinTypeLabel: 'Impact-resistant polyamide pin',
      pullOutLoadKn: '0.65 kN (B25 concrete)',
      thermalBridgeWmk: '0.000 W/K (zero thermal bridge)',
      material: 'Virgin polypropylene block copolymer',
      stockStatus: 'In Stock',
      highlightNote: 'Best for Balconies',
      description:
        'Compact disc insulation dowel for fast insulation of apartment loggias, balconies, and window reveals with 30–50 mm XPS or EPS boards. Fires from a dedicated mounting gun in 1 second with no drilling and zero thermal bridging.',
    },
    'tk-p-110': {
      name: 'Facade Umbrella Dowel 10×110 mm with Plastic Pin',
      shortTitle: 'Umbrella Dowel 10×110 mm (Plastic)',
      categoryLabel: 'Concrete & Brick · 50–60 mm Insulation',
      pinTypeLabel: 'Glass-filled polyamide',
      pullOutLoadKn: '0.75 kN (concrete / brick)',
      thermalBridgeWmk: '0.000 W/K',
      material: 'High-impact HDPE + nylon pin',
      stockStatus: 'In Stock',
      description:
        'Reliable virgin-polymer fastener for 50 mm EPS boards on concrete panels and solid brick. The wide 60 mm perforated disc holds boards flush and keys strongly into render adhesive.',
    },
    'tk-p-140': {
      name: 'Facade Umbrella Dowel 10×140 mm with Plastic Pin',
      shortTitle: 'Umbrella Dowel 10×140 mm (Plastic)',
      categoryLabel: 'Concrete & Brick · 80–90 mm Insulation',
      pinTypeLabel: 'Glass-filled polyamide',
      pullOutLoadKn: '0.80 kN (B25 concrete)',
      thermalBridgeWmk: '0.000 W/K',
      material: 'Frost-resistant polypropylene (down to −40 °C)',
      stockStatus: 'In Stock',
      description:
        'Optimal length for insulating house and apartment walls with 80 mm foam boards. The impact-resistant polyamide pin withstands 1-second nail gun shots even in sub-zero weather.',
    },
    'tk-m-160': {
      name: 'Facade Umbrella Dowel 10×160 mm with Steel Pin & Thermal Cap',
      shortTitle: 'Umbrella Dowel 10×160 mm (Thermal Cap)',
      categoryLabel: 'Concrete, Brick, Wool · 100 mm Insulation',
      pinTypeLabel: 'Galvanized steel nail + polyamide thermal cap',
      pullOutLoadKn: '1.35 kN (concrete) / 1.10 kN (brick)',
      thermalBridgeWmk: '0.001 W/K (thermal break)',
      material: 'HDPE + galvanized steel (Zn 12 µm)',
      stockStatus: 'In Stock',
      highlightNote: 'Top Pick for 100 mm Facades',
      description:
        'Heavy-duty anchor built for direct 1-second nail gun installation through 100 mm facade mineral wool without pre-drilling. Hardened galvanized steel prevents bending while the thermal cap eliminates cold spots.',
    },
    'tk-m-180': {
      name: 'Reinforced Facade Umbrella Dowel 10×180 mm with Thermal Cap',
      shortTitle: 'Umbrella Dowel 10×180 mm (Thermal Cap)',
      categoryLabel: 'Aerated & Brick · 100–120 mm Insulation',
      pinTypeLabel: 'Galvanized pin + extended expansion zone',
      pullOutLoadKn: '1.25 kN (brick) / 0.85 kN (D500 aerated)',
      thermalBridgeWmk: '0.001 W/K (thermal break)',
      material: 'High-strength polyamide + steel pin',
      stockStatus: 'In Stock',
      description:
        'Versatile dowel with a 75 mm expansion zone: anchors securely in hollow brick and aerated blocks under 100 mm insulation, or handles 120 mm panels on solid concrete.',
    },
    'tk-a-200': {
      name: 'Facade Umbrella Dowel 10×200 mm for Aerated Concrete (Thermal Cap)',
      shortTitle: 'Umbrella Dowel 10×200 mm (Aerated)',
      categoryLabel: 'Aerated & Foam Block · 100–140 mm Insulation',
      pinTypeLabel: 'Steel pin + 3-wing expansion anchor',
      pullOutLoadKn: '0.95 kN (D400–D500 aerated block)',
      thermalBridgeWmk: '0.001 W/K (thermal break)',
      material: 'Polyamide PA6 + galvanized steel pin',
      stockStatus: 'In Stock',
      highlightNote: 'Aerated Block Profile',
      description:
        'Specialized dowel featuring a deep 90 mm 3-wing expansion anchor for D400–D500 cellular blocks. Resists spin-out, prevents block crumbling, and installs cleanly in a single pass.',
    },
    'tk-m-220': {
      name: 'Facade Umbrella Dowel 10×220 mm with Thermal Cap',
      shortTitle: 'Umbrella Dowel 10×220 mm (Thermal Cap)',
      categoryLabel: '150 mm Insulation · Concrete, Brick, Aerated',
      pinTypeLabel: 'Galvanized steel pin + thermal cap',
      pullOutLoadKn: '1.30 kN (concrete) / 0.90 kN (aerated)',
      thermalBridgeWmk: '0.001 W/K (thermal break)',
      material: 'Impact-resistant polyamide + steel pin',
      stockStatus: 'In Stock',
      description:
        'Extended facade fastener for energy-efficient 150 mm mineral wool systems. The reinforced Ø 60 mm disc resists flexing when pulling dense stone wool tight against the wall.',
    },
    'tk-a-260': {
      name: 'Facade Umbrella Dowel 10×260 mm for Deep 200 mm Insulation',
      shortTitle: 'Umbrella Dowel 10×260 mm (200 mm Layer)',
      categoryLabel: '180–200 mm Insulation · Passive Houses',
      pinTypeLabel: 'Steel pin Ø 5 mm + thermal cap',
      pullOutLoadKn: '1.20 kN (concrete) / 0.92 kN (aerated)',
      thermalBridgeWmk: '0.001 W/K (thermal break)',
      material: 'Glass-filled polyamide + galvanized steel',
      stockStatus: 'In Stock',
      description:
        'Extra-long heavy-duty anchor designed for mountain climates, passive houses with 180–200 mm insulation layers, or leveling uneven masonry substrates.',
    },
  },
};

export function getLocalizedProduct(product: Product, locale: Locale): Product {
  if (locale === 'ru') return product;
  const translated = PRODUCT_TRANSLATIONS[locale]?.[product.id];
  if (!translated) return product;
  return {
    ...product,
    ...translated,
  };
}
