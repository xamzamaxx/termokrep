import { PRODUCTS, type PinType, type Product } from '../data/products';
import { TRANSLATIONS } from '../i18n/translations';
import type { Locale } from '../i18n/types';

export type WallMaterial = 'concrete_solid' | 'hollow_brick' | 'aerated_concrete';
export type InsulationType = 'eps_foam' | 'mineral_wool';
export type BuildingZone = 'private_house' | 'apartment_balcony';

export interface CalculatorInput {
  areaSqm: number;
  thicknessMm: number;
  wallMaterial: WallMaterial;
  insulationType: InsulationType;
  zone: BuildingZone;
}

export interface CalculatorResult {
  recommendedLengthMm: number;
  requiredAnchorDepthMm: number;
  glueGapMm: number;
  recommendedPinType: PinType;
  piecesPerSqm: number;
  rawPieces: number;
  totalPiecesWithReserve: number;
  recommendedProduct: Product;
  recommendedPackSize: number;
  packsNeeded: number;
  estimatedCostSom: number;
  engineeringNote: string;
}

export interface CartItem {
  productId: string;
  packSize: number;
  quantity: number; // number of packs
}

export interface CartTotals {
  packsCount: number;
  totalPieces: number;
  subtotalSom: number;
  discountSom: number;
  shippingSom: number;
  finalTotalSom: number;
  freeShippingRemainingSom: number;
  freeShippingThresholdSom: number;
  hasBulkDiscount: boolean;
}

export interface CheckoutFormInput {
  name: string;
  phone: string;
  address: string;
  paymentMethod: 'cod' | 'card' | 'invoice' | 'pickup';
  comment: string;
}

export interface CheckoutValidationErrors {
  name?: string;
  phone?: string;
  address?: string;
}

export const FREE_SHIPPING_THRESHOLD_SOM = 15000;
export const STANDARD_SHIPPING_SOM = 350;
export const BULK_DISCOUNT_MIN_PACKS = 10;
export const BULK_DISCOUNT_RATE = 0.05;

export function calculateFastenerRecommendation(
  input: CalculatorInput,
  catalog: Product[] = PRODUCTS,
  locale: Locale = 'ru'
): CalculatorResult {
  const safeArea = Math.max(1, Math.min(10000, Number.isFinite(input.areaSqm) ? input.areaSqm : 1));
  const safeThickness = Math.max(30, Math.min(250, input.thicknessMm));

  // Standard facade adhesive gap is 10mm (15mm on uneven masonry)
  const glueGapMm = input.wallMaterial === 'concrete_solid' ? 10 : 15;

  // Minimum embedment depth depends on base wall density
  const requiredAnchorDepthMm =
    input.wallMaterial === 'aerated_concrete'
      ? 85
      : input.wallMaterial === 'hollow_brick'
      ? 65
      : 50;

  const minimumRequiredLengthMm = safeThickness + glueGapMm + requiredAnchorDepthMm;

  // Mineral wool is heavier, and thick layers (>=100mm) or aerated concrete require steel thermal pins
  const recommendedPinType: PinType =
    input.insulationType === 'mineral_wool' ||
    input.wallMaterial === 'aerated_concrete' ||
    safeThickness >= 100
      ? 'metal_thermal'
      : 'plastic';

  // Pieces per m²: 5 standard, 6 for mineral wool or apartment/wind zones, 7 for aerated + mineral wool in high zones
  let piecesPerSqm = 5;
  if (input.insulationType === 'mineral_wool' && input.zone === 'apartment_balcony') {
    piecesPerSqm = 7;
  } else if (
    input.insulationType === 'mineral_wool' ||
    input.zone === 'apartment_balcony' ||
    input.wallMaterial === 'aerated_concrete'
  ) {
    piecesPerSqm = 6;
  }

  const rawPieces = Math.ceil(safeArea * piecesPerSqm);
  // +5% reserve for edge zones, window reveals, and breakage
  const totalPiecesWithReserve = Math.ceil(rawPieces * 1.05);

  const compatibleByBase = catalog.filter((p) => {
    if (input.wallMaterial === 'aerated_concrete') {
      return p.wallBases.includes('aerated');
    }
    if (input.zone === 'apartment_balcony') {
      return p.wallBases.includes('balcony') || p.wallBases.includes('concrete_brick');
    }
    return p.wallBases.includes('concrete_brick');
  });

  const pool = compatibleByBase.length > 0 ? compatibleByBase : catalog;
  const sortedByLength = [...pool].sort((a, b) => a.lengthMm - b.lengthMm);

  const lengthCandidates = sortedByLength.filter((p) => p.lengthMm >= minimumRequiredLengthMm);
  const matchingPinCandidate = lengthCandidates.find(
    (p) => p.pinType === recommendedPinType && p.lengthMm <= minimumRequiredLengthMm + 30
  );
  const chosenFromCandidates =
    matchingPinCandidate ?? lengthCandidates[0] ?? sortedByLength[sortedByLength.length - 1];

  const sortedPacks = [...chosenFromCandidates.packs].sort((a, b) => a.size - b.size);
  let bestPack = sortedPacks[0];
  let minCost = Infinity;

  for (const pack of sortedPacks) {
    const count = Math.max(1, Math.ceil(totalPiecesWithReserve / pack.size));
    const cost = count * pack.priceSom;
    if (cost < minCost) {
      minCost = cost;
      bestPack = pack;
    }
  }

  const packsNeeded = Math.max(1, Math.ceil(totalPiecesWithReserve / bestPack.size));
  const estimatedCostSom = packsNeeded * bestPack.priceSom;

  const calcText = TRANSLATIONS[locale].calculator;
  const wallLabel = calcText.wallNotes[input.wallMaterial];
  const pinLabel = calcText.pinNotes[recommendedPinType];

  return {
    recommendedLengthMm: chosenFromCandidates.lengthMm,
    requiredAnchorDepthMm,
    glueGapMm,
    recommendedPinType,
    piecesPerSqm,
    rawPieces,
    totalPiecesWithReserve,
    recommendedProduct: chosenFromCandidates,
    recommendedPackSize: bestPack.size,
    packsNeeded,
    estimatedCostSom,
    engineeringNote: calcText.engineeringNoteTemplate(
      safeThickness,
      glueGapMm,
      requiredAnchorDepthMm,
      wallLabel,
      pinLabel
    ),
  };
}

export function calculateCartTotals(
  items: CartItem[],
  catalog: Product[] = PRODUCTS,
  isPickup: boolean = false
): CartTotals {
  let packsCount = 0;
  let totalPieces = 0;
  let subtotalSom = 0;

  for (const item of items) {
    if (item.quantity <= 0) continue;
    const product = catalog.find((p) => p.id === item.productId);
    if (!product) continue;
    const pack = product.packs.find((pk) => pk.size === item.packSize) ?? product.packs[0];
    if (!pack) continue;

    packsCount += item.quantity;
    totalPieces += pack.size * item.quantity;
    subtotalSom += pack.priceSom * item.quantity;
  }

  const hasBulkDiscount = packsCount >= BULK_DISCOUNT_MIN_PACKS;
  const discountSom = hasBulkDiscount ? Math.round(subtotalSom * BULK_DISCOUNT_RATE) : 0;
  const afterDiscount = Math.max(0, subtotalSom - discountSom);

  const shippingSom =
    isPickup || afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD_SOM
      ? 0
      : STANDARD_SHIPPING_SOM;
  const finalTotalSom = afterDiscount + shippingSom;
  const freeShippingRemainingSom =
    afterDiscount >= FREE_SHIPPING_THRESHOLD_SOM
      ? 0
      : Math.max(0, FREE_SHIPPING_THRESHOLD_SOM - afterDiscount);

  return {
    packsCount,
    totalPieces,
    subtotalSom,
    discountSom,
    shippingSom,
    finalTotalSom,
    freeShippingRemainingSom,
    freeShippingThresholdSom: FREE_SHIPPING_THRESHOLD_SOM,
    hasBulkDiscount,
  };
}

export function validateCheckoutForm(
  form: CheckoutFormInput,
  locale: Locale = 'ru'
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};
  const messages = TRANSLATIONS[locale].cart.validation;

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = messages.name;
  }

  const digitsOnly = form.phone.replace(/\D/g, '');
  if (digitsOnly.length < 9) {
    errors.phone = messages.phone;
  }

  if (form.paymentMethod !== 'pickup' && (!form.address.trim() || form.address.trim().length < 5)) {
    errors.address = messages.address;
  }

  return errors;
}

export function formatSom(amount: number, locale: Locale = 'ru'): string {
  const numberLocale = locale === 'en' ? 'en-US' : 'ru-RU';
  const currency = TRANSLATIONS[locale].currencyUnit;
  return `${new Intl.NumberFormat(numberLocale).format(Math.round(amount))} ${currency}`;
}
