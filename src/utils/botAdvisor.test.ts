import test from 'node:test';
import assert from 'node:assert/strict';
import { generateBotReply } from './botAdvisor';

test('bot recommends aerated concrete 200mm dowel for 100mm mineral wool', () => {
  const { reply } = generateBotReply('газобетон 100 мм минвата 80 м2');
  assert.ok(reply.recommendedProduct);
  assert.equal(reply.recommendedProduct?.id, 'tk-a-200');
  assert.ok(reply.text.includes('сом'));
  assert.ok((reply.suggestedPacks ?? 0) > 1);
});

test('bot answers address and phone query with Bishkek street and +996553084883', () => {
  const { reply } = generateBotReply('Где ваш склад в Бишкеке и какой телефон?');
  assert.ok(reply.text.includes('Кунгой'));
  assert.ok(reply.text.includes('Бишкек'));
  assert.ok(reply.text.includes('+996 553 084 883'));
});

test('bot handles multi-turn wall then thickness flow', () => {
  const step1 = generateBotReply('бетон');
  assert.equal(step1.reply.recommendedProduct, undefined);
  assert.ok(step1.reply.quickReplies.includes('100 мм'));

  const step2 = generateBotReply('100 мм', step1.nextContext);
  assert.ok(step2.reply.recommendedProduct);
  assert.equal(step2.reply.recommendedProduct?.id, 'tk-m-160');
});

test('bot explains 1-second installation with specialized mounting gun', () => {
  const { reply } = generateBotReply('Как быстро монтируются зонты пистолетом?');
  assert.ok(reply.text.includes('монтажного пистолета'));
  assert.ok(reply.text.includes('1 секунда'));
});
