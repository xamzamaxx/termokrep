import { CONTACT_INFO, PRODUCTS, type Product } from '../data/products';
import { getLocalizedProduct, TRANSLATIONS } from '../i18n/translations';
import type { Locale } from '../i18n/types';
import {
  calculateFastenerRecommendation,
  formatSom,
  type BuildingZone,
  type InsulationType,
  type WallMaterial,
} from './fastenerCalculator';

export interface BotReply {
  text: string;
  recommendedProduct?: Product;
  recommendedPackSize?: number;
  suggestedPacks?: number;
  quickReplies: string[];
}

export interface BotContext {
  wallMaterial?: WallMaterial;
  thicknessMm?: number;
  insulationType?: InsulationType;
  zone?: BuildingZone;
  areaSqm?: number;
}

const BOT_COPY: Record<
  Locale,
  {
    emptyPrompt: string;
    contactReply: (address: string, phone: string) => string;
    contactQuickReplies: string[];
    speedReply: string;
    speedQuickReplies: string[];
    priceReply: (p90: string, p160: string, p200: string) => string;
    priceQuickReplies: string[];
    askWall: string;
    askWallQuickReplies: string[];
    askThickness: string;
    askThicknessQuickReplies: string[];
    areaNoteWithArea: (area: number, pieces: number, packs: number, packSize: number, cost: string) => string;
    areaNoteDefault: (price100: string, perSqm: number) => string;
    recommendationPrefix: (title: string, engineeringNote: string, areaNote: string) => string;
    recommendationQuickReplies: string[];
  }
> = {
  ru: {
    emptyPrompt:
      'Напишите материал стены, толщину утеплителя и площадь (например: «газобетон 100 мм минвата 80 м²») — сразу подберу точный дюбель-зонт и посчитаю стоимость в сомах.',
    contactReply: (address, phone) =>
      `Наш склад и пункт самовывоза: ${address}. Позвонить или написать в WhatsApp: ${phone}. Доставка по Бишкеку — 350 сом, а от 15 000 сом привезём бесплатно в день заказа.`,
    contactQuickReplies: ['Подобрать зонт для дома', 'Утепление балкона в квартире', 'Цены и скидки'],
    speedReply:
      'Наши зонты стреляются из специального монтажного пистолета — скорость монтажа ровно 1 секунда на точку! Не нужно бурить стену перфоратором и дышать пылью. Используем первичный морозостойкий полиамид (до −40 °C) и усиленный стержень с термоголовкой — выдерживает до 1,35 кН.',
    speedQuickReplies: ['Газобетон 100 мм минвата', 'Бетон или кирпич 50 мм', 'Цены и адрес в Бишкеке'],
    priceReply: (p90, p160, p200) =>
      `Цены начинаются от ${p90} за 50 шт. (10×90 мм). Хит для фасадов 100 мм — зонт 10×160 мм с термоголовкой стоит ${p160} за 100 шт., для газобетона 10×200 мм — ${p200} за 100 шт. При заказе от 10 упаковок действует оптовая скидка 5% и бесплатная доставка по Бишкеку от 15 000 сом.`,
    priceQuickReplies: ['Газобетон 100 мм минвата', 'Утепление балкона в квартире', 'Где склад в Бишкеке?'],
    askWall: 'Из какого материала стены вашего объекта? Это нужно, чтобы точно выбрать длину распорной зоны.',
    askWallQuickReplies: ['Бетон или полнотелый кирпич', 'Газобетон / пеноблок', 'Пустотелый кирпич', 'Квартира / балкон'],
    askThickness: 'Какая толщина утеплителя планируется? Выберите вариант или напишите в миллиметрах.',
    askThicknessQuickReplies: ['50 мм', '100 мм', '150 мм', '200 мм'],
    areaNoteWithArea: (area, pieces, packs, packSize, cost) =>
      `На ${area} м² потребуется ${pieces} шт. (${packs} уп. по ${packSize} шт. на ${cost}).`,
    areaNoteDefault: (price100, perSqm) =>
      `Цена: ${price100} за 100 шт. Расход — ${perSqm} шт./м².`,
    recommendationPrefix: (title, note, areaNote) =>
      `Оптимальный выбор — ${title}. ${note} ${areaNote}`,
    recommendationQuickReplies: [
      'Посчитать на 100 м²',
      'Утепление 150 мм минватой',
      'Скорость монтажа и качество',
      'Где склад в Бишкеке?',
    ],
  },
  ky: {
    emptyPrompt:
      'Дубалдын материалын, жылуулагычтын калыңдыгын жана аянтын жазыңыз (мисалы: «газобетон 100 мм минвата 80 м²») — так дюбель-зонт тандап, сом менен баасын эсептеп берем.',
    contactReply: (address, phone) =>
      `Биздин кампа жана өзү алып кетүү пункту: ${address}. Чалуу же WhatsApp: ${phone}. Бишкек боюнча жеткирүү — 350 сом, ал эми 15 000 сомдон жогору ошол эле күнү бекер жеткиребиз.`,
    contactQuickReplies: ['Үй үчүн зонт тандоо', 'Батирде балкон жылуулоо', 'Баалар жана арзандатуулар'],
    speedReply:
      'Биздин зонттор атайын монтаждоо тапанчасынан атылат — орнотуу ылдамдыгы 1 чекитке так 1 секунд! Перфоратор менен тешүүнүн жана чаң жутуунун кереги жок. Суукка чыдамдуу полиамид (−40 °C чейин) жана термобаштуу болот мык колдонулат — 1,35 кН чейин жүк көтөрөт.',
    speedQuickReplies: ['Газобетон 100 мм минвата', 'Бетон же кыш 50 мм', 'Баалар жана Бишкектеги дарек'],
    priceReply: (p90, p160, p200) =>
      `Баалар 50 даана үчүн ${p90} башталат (10×90 мм). 100 мм фасаддар үчүн хит — термобаштуу 10×160 мм зонту 100 даанага ${p160}, газобетон үчүн 10×200 мм — 100 даанага ${p200}. 10 таңгактан 5% дүң арзандатуу жана 15 000 сомдон Бишкек ичинде жеткирүү бекер.`,
    priceQuickReplies: ['Газобетон 100 мм минвата', 'Батирде балкон жылуулоо', 'Бишкектеги кампа кайда?'],
    askWall: 'Объектиңиздин дубалы кандай материалдан? Бул бекитүү тереңдигин так тандоо үчүн керек.',
    askWallQuickReplies: ['Бетон же толук кыш', 'Газобетон / пеноблок', 'Көңдөй кыш', 'Батир / балкон'],
    askThickness: 'Жылуулагычтын калыңдыгы канча мм болот? Вариантты тандаңыз же миллиметр менен жазыңыз.',
    askThicknessQuickReplies: ['50 мм', '100 мм', '150 мм', '200 мм'],
    areaNoteWithArea: (area, pieces, packs, packSize, cost) =>
      `${area} м² үчүн ${pieces} даана керек (${packSize} даанадан ${packs} таң., баасы ${cost}).`,
    areaNoteDefault: (price100, perSqm) =>
      `Баасы: 100 даанага ${price100}. Чыгымы — ${perSqm} даана/м².`,
    recommendationPrefix: (title, note, areaNote) =>
      `Эң ылайыктуу тандоо — ${title}. ${note} ${areaNote}`,
    recommendationQuickReplies: [
      '100 м² үчүн эсептөө',
      '150 мм минвата жылуулоо',
      'Орнотуу ылдамдыгы жана сапат',
      'Бишкектеги кампа кайда?',
    ],
  },
  en: {
    emptyPrompt:
      'Enter your wall material, insulation thickness, and area (e.g., "aerated concrete 100mm mineral wool 80 m²") — I will pick the exact umbrella dowel and calculate the total in som.',
    contactReply: (address, phone) =>
      `Our warehouse & pickup point: ${address}. Call or WhatsApp: ${phone}. Same-day delivery in Bishkek is 350 som, and orders over 15,000 som ship free.`,
    contactQuickReplies: ['Pick dowels for a house', 'Apartment balcony insulation', 'Prices & discounts'],
    speedReply:
      'Our umbrella dowels are fired from a specialized mounting nail gun — installation speed is exactly 1 second per point! No hammer drilling and no dust. Made from virgin frost-resistant polyamide (down to −40 °C) with a thermal-capped steel pin rated up to 1.35 kN.',
    speedQuickReplies: ['Aerated concrete 100mm wool', 'Concrete or brick 50mm', 'Prices & Bishkek address'],
    priceReply: (p90, p160, p200) =>
      `Prices start from ${p90} per 50 pcs (10×90 mm). Our bestseller for 100 mm facades is 10×160 mm with a thermal cap at ${p160} per 100 pcs, and 10×200 mm for aerated concrete is ${p200} per 100 pcs. Orders of 10+ packs get a 5% wholesale discount, plus free Bishkek delivery from 15,000 som.`,
    priceQuickReplies: ['Aerated concrete 100mm wool', 'Apartment balcony insulation', 'Where is the Bishkek warehouse?'],
    askWall: 'What wall material are you fastening into? This determines the required anchor embedment depth.',
    askWallQuickReplies: ['Concrete or solid brick', 'Aerated concrete / block', 'Hollow brick', 'Apartment / balcony'],
    askThickness: 'What insulation thickness are you planning? Choose an option or type it in millimeters.',
    askThicknessQuickReplies: ['50 mm', '100 mm', '150 mm', '200 mm'],
    areaNoteWithArea: (area, pieces, packs, packSize, cost) =>
      `For ${area} m² you will need ${pieces} pcs (${packs} packs × ${packSize} pcs = ${cost}).`,
    areaNoteDefault: (price100, perSqm) =>
      `Price: ${price100} per 100 pcs. Coverage rate: ${perSqm} pcs/m².`,
    recommendationPrefix: (title, note, areaNote) =>
      `Best match: ${title}. ${note} ${areaNote}`,
    recommendationQuickReplies: [
      'Calculate for 100 m²',
      '150 mm mineral wool facade',
      '1-second gun speed & quality',
      'Where is the Bishkek warehouse?',
    ],
  },
};

export function generateBotReply(
  rawQuery: string,
  prevContext: BotContext = {},
  locale: Locale = 'ru'
): { reply: BotReply; nextContext: BotContext } {
  const q = rawQuery.trim().toLowerCase();
  const ctx: BotContext = { ...prevContext };
  const copy = BOT_COPY[locale];
  const t = TRANSLATIONS[locale];

  if (!q) {
    return {
      reply: {
        text: copy.emptyPrompt,
        quickReplies: t.bot.defaultQuickReplies,
      },
      nextContext: ctx,
    };
  }

  // Contact / address / delivery queries (RU + KY + EN)
  if (
    q.includes('адрес') ||
    q.includes('бишкек') ||
    q.includes('кунгой') ||
    q.includes('күңгөй') ||
    q.includes('телефон') ||
    q.includes('номер') ||
    q.includes('контакт') ||
    q.includes('самовывоз') ||
    q.includes('где вы') ||
    q.includes('дарек') ||
    q.includes('кампа') ||
    q.includes('кайда') ||
    q.includes('address') ||
    q.includes('bishkek') ||
    q.includes('kungoi') ||
    q.includes('phone') ||
    q.includes('contact') ||
    q.includes('pickup') ||
    q.includes('warehouse') ||
    q.includes('where')
  ) {
    return {
      reply: {
        text: copy.contactReply(t.address, CONTACT_INFO.phoneDisplay),
        quickReplies: copy.contactQuickReplies,
      },
      nextContext: ctx,
    };
  }

  // Speed & quality queries (RU + KY + EN)
  if (
    q.includes('скорость') ||
    q.includes('быстр') ||
    q.includes('монтаж') ||
    q.includes('пистолет') ||
    q.includes('секунд') ||
    q.includes('стрел') ||
    q.includes('крепить') ||
    q.includes('качеств') ||
    q.includes('слома') ||
    q.includes('ылдам') ||
    q.includes('тапанча') ||
    q.includes('сапат') ||
    q.includes('орнотуу') ||
    q.includes('speed') ||
    q.includes('fast') ||
    q.includes('gun') ||
    q.includes('second') ||
    q.includes('quality') ||
    q.includes('install')
  ) {
    return {
      reply: {
        text: copy.speedReply,
        quickReplies: copy.speedQuickReplies,
      },
      nextContext: ctx,
    };
  }

  // General prices & discounts query (without specific dimensions)
  const hasMaterialOrSize =
    /\d{2,3}\s*(мм|см|mm|cm)?/.test(q) ||
    q.includes('газобетон') ||
    q.includes('газоблок') ||
    q.includes('кирпич') ||
    q.includes('кыш') ||
    q.includes('бетон') ||
    q.includes('балкон') ||
    q.includes('aerated') ||
    q.includes('concrete') ||
    q.includes('brick') ||
    q.includes('balcony');

  if (
    (q.includes('цена') ||
      q.includes('цены') ||
      q.includes('стои') ||
      q.includes('скидк') ||
      q.includes('баа') ||
      q.includes('арзандат') ||
      q.includes('price') ||
      q.includes('cost') ||
      q.includes('discount')) &&
    !hasMaterialOrSize
  ) {
    const p90 = PRODUCTS[0];
    const p160 = getLocalizedProduct(PRODUCTS[3], locale);
    const p200 = PRODUCTS[5];
    return {
      reply: {
        text: copy.priceReply(
          formatSom(p90.packs[0].priceSom, locale),
          formatSom(p160.packs[1].priceSom, locale),
          formatSom(p200.packs[1].priceSom, locale)
        ),
        recommendedProduct: p160,
        recommendedPackSize: 100,
        suggestedPacks: 1,
        quickReplies: copy.priceQuickReplies,
      },
      nextContext: ctx,
    };
  }

  // Parse wall material (RU + KY + EN)
  if (
    q.includes('газо') ||
    q.includes('пеноблок') ||
    q.includes('пенобетон') ||
    q.includes('aerated') ||
    q.includes('foam block')
  ) {
    ctx.wallMaterial = 'aerated_concrete';
  } else if (
    q.includes('пустот') ||
    q.includes('керам') ||
    q.includes('көңдөй') ||
    q.includes('hollow') ||
    q.includes('ceramic')
  ) {
    ctx.wallMaterial = 'hollow_brick';
  } else if (
    q.includes('бетон') ||
    q.includes('кирпич') ||
    q.includes('кыш') ||
    q.includes('панель') ||
    q.includes('concrete') ||
    q.includes('brick')
  ) {
    ctx.wallMaterial = 'concrete_solid';
  }

  // Parse building zone (RU + KY + EN)
  if (
    q.includes('балкон') ||
    q.includes('лоджи') ||
    q.includes('квартир') ||
    q.includes('откос') ||
    q.includes('батир') ||
    q.includes('balcony') ||
    q.includes('apartment') ||
    q.includes('loggia')
  ) {
    ctx.zone = 'apartment_balcony';
    if (!ctx.wallMaterial) ctx.wallMaterial = 'concrete_solid';
  } else if (
    q.includes('дом') ||
    q.includes('фасад') ||
    q.includes('коттедж') ||
    q.includes('үй') ||
    q.includes('house') ||
    q.includes('facade')
  ) {
    ctx.zone = 'private_house';
  }

  // Parse insulation type (RU + KY + EN)
  if (
    q.includes('ват') ||
    q.includes('минват') ||
    q.includes('базальт') ||
    q.includes('камен') ||
    q.includes('пахта') ||
    q.includes('wool') ||
    q.includes('basalt')
  ) {
    ctx.insulationType = 'mineral_wool';
  } else if (
    q.includes('пенопл') ||
    q.includes('эппс') ||
    q.includes('пеноплекс') ||
    q.includes('пенополистирол') ||
    q.includes('eps') ||
    q.includes('xps') ||
    q.includes('foam')
  ) {
    ctx.insulationType = 'eps_foam';
  }

  // Parse thickness (e.g. 50, 80, 100, 120, 150, 200)
  const thicknessMatch = q.match(/\b(30|40|50|60|80|100|120|150|180|200)\s*(мм|mm)?\b/);
  if (thicknessMatch) {
    ctx.thicknessMm = Number(thicknessMatch[1]);
  }

  // Parse area (e.g. "80 м2", "120 кв", "80 m2", "80 sqm")
  const areaMatch = q.match(/(\d{1,4})\s*(м2|м²|кв|квадрат|m2|m²|sqm)/);
  if (areaMatch) {
    ctx.areaSqm = Math.max(1, Number(areaMatch[1]));
  }

  // If user selected balcony without specifying thickness, default cleanly to 50mm EPS
  if (ctx.zone === 'apartment_balcony' && !ctx.thicknessMm) {
    ctx.thicknessMm = 50;
    if (!ctx.insulationType) ctx.insulationType = 'eps_foam';
  }

  if (!ctx.wallMaterial) {
    return {
      reply: {
        text: copy.askWall,
        quickReplies: copy.askWallQuickReplies,
      },
      nextContext: ctx,
    };
  }

  if (!ctx.thicknessMm) {
    return {
      reply: {
        text: copy.askThickness,
        quickReplies: copy.askThicknessQuickReplies,
      },
      nextContext: ctx,
    };
  }

  const calculation = calculateFastenerRecommendation(
    {
      areaSqm: ctx.areaSqm ?? 50,
      thicknessMm: ctx.thicknessMm,
      wallMaterial: ctx.wallMaterial,
      insulationType: ctx.insulationType ?? (ctx.thicknessMm >= 100 ? 'mineral_wool' : 'eps_foam'),
      zone: ctx.zone ?? 'private_house',
    },
    PRODUCTS,
    locale
  );

  const localizedProduct = getLocalizedProduct(calculation.recommendedProduct, locale);
  const areaNote = ctx.areaSqm
    ? copy.areaNoteWithArea(
        ctx.areaSqm,
        calculation.totalPiecesWithReserve,
        calculation.packsNeeded,
        calculation.recommendedPackSize,
        formatSom(calculation.estimatedCostSom, locale)
      )
    : copy.areaNoteDefault(
        formatSom(localizedProduct.packs[1].priceSom, locale),
        calculation.piecesPerSqm
      );

  return {
    reply: {
      text: copy.recommendationPrefix(
        localizedProduct.shortTitle,
        calculation.engineeringNote,
        areaNote
      ),
      recommendedProduct: localizedProduct,
      recommendedPackSize: ctx.areaSqm ? calculation.recommendedPackSize : 100,
      suggestedPacks: ctx.areaSqm ? calculation.packsNeeded : 1,
      quickReplies: copy.recommendationQuickReplies,
    },
    nextContext: ctx,
  };
}
