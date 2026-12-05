import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotals,
  calculateFastenerRecommendation,
  formatSom,
  validateCheckoutForm,
} from './fastenerCalculator';

test('calculates deeper anchor and metal thermal dowel for aerated concrete with 100mm mineral wool', () => {
  const result = calculateFastenerRecommendation({
    areaSqm: 100,
    thicknessMm: 100,
    wallMaterial: 'aerated_concrete',
    insulationType: 'mineral_wool',
    zone: 'private_house',
  });

  assert.equal(result.recommendedLengthMm, 200);
  assert.equal(result.recommendedPinType, 'metal_thermal');
  assert.equal(result.piecesPerSqm, 6);
  assert.equal(result.totalPiecesWithReserve, 630);
  assert.equal(result.recommendedProduct.id, 'tk-a-200');
  assert.ok(result.estimatedCostSom > 0);
});

test('selects compact plastic dowel for 50mm EPS on apartment balcony concrete wall', () => {
  const result = calculateFastenerRecommendation({
    areaSqm: 12,
    thicknessMm: 50,
    wallMaterial: 'concrete_solid',
    insulationType: 'eps_foam',
    zone: 'apartment_balcony',
  });

  assert.equal(result.recommendedLengthMm, 110);
  assert.equal(result.piecesPerSqm, 6);
  assert.equal(result.totalPiecesWithReserve, Math.ceil(12 * 6 * 1.05));
  assert.ok(result.packsNeeded >= 1);
});

test('calculates bulk discount at 10+ packs and free shipping above 15000 som', () => {
  const totals = calculateCartTotals([
    { productId: 'tk-m-160', packSize: 100, quantity: 11 }, // 11 * 1520 = 16720 som
  ]);

  assert.equal(totals.packsCount, 11);
  assert.equal(totals.totalPieces, 1100);
  assert.equal(totals.subtotalSom, 16720);
  assert.equal(totals.hasBulkDiscount, true);
  assert.equal(totals.discountSom, Math.round(16720 * 0.05)); // 836
  // 16720 - 836 = 15884 >= 15000 -> free shipping!
  assert.equal(totals.shippingSom, 0);
  assert.equal(totals.finalTotalSom, 15884);
});

test('charges Bishkek standard shipping below 15000 som and waives shipping for pickup', () => {
  const deliveryTotals = calculateCartTotals([
    { productId: 'tk-p-90', packSize: 100, quantity: 2 }, // 2 * 820 = 1640 som
  ]);

  assert.equal(deliveryTotals.hasBulkDiscount, false);
  assert.equal(deliveryTotals.discountSom, 0);
  assert.equal(deliveryTotals.shippingSom, 350);
  assert.equal(deliveryTotals.finalTotalSom, 1990);
  assert.equal(deliveryTotals.freeShippingRemainingSom, 15000 - 1640);

  const pickupTotals = calculateCartTotals(
    [{ productId: 'tk-p-90', packSize: 100, quantity: 2 }],
    undefined,
    true
  );
  assert.equal(pickupTotals.shippingSom, 0);
  assert.equal(pickupTotals.finalTotalSom, 1640);
});

test('formats currency in som and validates Kyrgyz phone numbers and pickup option', () => {
  assert.equal(formatSom(1520).replace(/\u00a0/g, ' '), '1 520 сом');

  const emptyErrors = validateCheckoutForm({
    name: '',
    phone: '123',
    address: 'Дом',
    paymentMethod: 'cod',
    comment: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.address);

  const validKyrgyzErrors = validateCheckoutForm({
    name: 'Тимур Асанов',
    phone: '+996553084883',
    address: 'г. Бишкек, ул. Кунгой, д. 7',
    paymentMethod: 'cod',
    comment: '',
  });
  assert.deepEqual(validKyrgyzErrors, {});

  const pickupErrors = validateCheckoutForm({
    name: 'Тимур Асанов',
    phone: '0553084883',
    address: '',
    paymentMethod: 'pickup',
    comment: '',
  });
  assert.deepEqual(pickupErrors, {});
});
