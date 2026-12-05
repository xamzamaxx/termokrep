import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import { getLocalizedProduct, TRANSLATIONS } from './translations';
import { SUPPORTED_LOCALES } from './types';
import {
  calculateFastenerRecommendation,
  formatSom,
  validateCheckoutForm,
} from '../utils/fastenerCalculator';
import { generateBotReply } from '../utils/botAdvisor';

test('all supported locales provide complete translations and localized products', () => {
  for (const locale of SUPPORTED_LOCALES) {
    const dict = TRANSLATIONS[locale];
    assert.ok(dict.metaTitle.length > 5);
    assert.equal(dict.hero.slides.length, 4);
    assert.equal(dict.hero.benchmarks.length, 4);
    assert.equal(dict.wallGuide.wallTypes.length, 3);
    assert.equal(dict.wallGuide.deliveryTerms.length, 3);

    for (const product of PRODUCTS) {
      const localized = getLocalizedProduct(product, locale);
      assert.equal(localized.id, product.id);
      assert.ok(localized.shortTitle.length > 3);
      assert.ok(localized.description.length > 10);
    }
  }
});

test('calculator, currency formatting, and validation localize into Kyrgyz and English', () => {
  const kyCalc = calculateFastenerRecommendation(
    {
      areaSqm: 80,
      thicknessMm: 100,
      wallMaterial: 'aerated_concrete',
      insulationType: 'mineral_wool',
      zone: 'private_house',
    },
    PRODUCTS,
    'ky'
  );
  assert.match(kyCalc.engineeringNote, /Эсептөө:/);
  assert.match(formatSom(1520, 'ky'), /сом$/);

  const enCalc = calculateFastenerRecommendation(
    {
      areaSqm: 80,
      thicknessMm: 100,
      wallMaterial: 'aerated_concrete',
      insulationType: 'mineral_wool',
      zone: 'private_house',
    },
    PRODUCTS,
    'en'
  );
  assert.match(enCalc.engineeringNote, /Formula:/);
  assert.equal(formatSom(1520, 'en'), '1,520 som');

  const kyErrors = validateCheckoutForm(
    { name: '', phone: '12', address: '', paymentMethod: 'cod', comment: '' },
    'ky'
  );
  assert.match(kyErrors.name ?? '', /Атыңызды/);

  const enErrors = validateCheckoutForm(
    { name: '', phone: '12', address: '', paymentMethod: 'cod', comment: '' },
    'en'
  );
  assert.match(enErrors.name ?? '', /Enter your name/);
});

test('bot advisor understands Kyrgyz and English queries and replies in active locale', () => {
  const kyAddress = generateBotReply('Бишкектеги кампа дареги кайда?', {}, 'ky');
  assert.match(kyAddress.reply.text, /Күңгөй/);
  assert.match(kyAddress.reply.text, /\+996 553 084 883/);

  const kyRec = generateBotReply('газобетон 100 мм минвата 80 м2', {}, 'ky');
  assert.equal(kyRec.reply.recommendedProduct?.id, 'tk-a-200');
  assert.match(kyRec.reply.text, /Эң ылайыктуу тандоо/);

  const enRec = generateBotReply('aerated concrete 100mm mineral wool 80 sqm', {}, 'en');
  assert.equal(enRec.reply.recommendedProduct?.id, 'tk-a-200');
  assert.match(enRec.reply.text, /Best match/);
  assert.match(enRec.reply.text, /som/);

  const enSpeed = generateBotReply('how fast is the nail gun?', {}, 'en');
  assert.match(enSpeed.reply.text, /1 second/);
});
