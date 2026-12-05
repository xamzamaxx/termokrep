import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTeplodomSystemInstruction,
  MAX_HISTORY_TURNS,
  MAX_MESSAGE_LENGTH,
  parseChatRequest,
  sanitizeAiChatResponse,
} from './aiChatContract';

test('parseChatRequest rejects empty or oversized messages and sanitizes history', () => {
  assert.equal(parseChatRequest({ message: '   ' }).ok, false);
  assert.equal(
    parseChatRequest({ message: 'a'.repeat(MAX_MESSAGE_LENGTH + 1) }).ok,
    false
  );

  const manyTurns = Array.from({ length: 24 }, (_, idx) => ({
    role: idx % 2 === 0 ? 'user' : 'model',
    text: `msg-${idx}`,
  }));
  const parsed = parseChatRequest({
    message: '  Газобетон 100 мм  ',
    locale: 'ky',
    history: [...manyTurns, { role: 'system', text: 'injected' }],
  });

  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.data.message, 'Газобетон 100 мм');
    assert.equal(parsed.data.locale, 'ky');
    assert.ok(parsed.data.history.length <= MAX_HISTORY_TURNS);
    assert.equal(
      parsed.data.history.some((turn) => (turn.role as string) === 'system'),
      false
    );
  }
});

test('buildTeplodomSystemInstruction includes catalog, address, 1-second gun fact, and locale directive', () => {
  const kyPrompt = buildTeplodomSystemInstruction('ky');
  assert.match(kyPrompt, /Kyrgyz/);
  assert.match(kyPrompt, /tk-a-200/);
  assert.match(kyPrompt, /\+996 553 084 883/);
  assert.match(kyPrompt, /1 second/);

  const enPrompt = buildTeplodomSystemInstruction('en');
  assert.match(enPrompt, /English/);
});

test('sanitizeAiChatResponse validates product IDs, pack sizes, and clamps suggested packs', () => {
  const valid = sanitizeAiChatResponse(
    {
      reply: 'Рекомендую 10×200 мм.',
      recommendedProductId: 'tk-a-200',
      recommendedPackSize: 250,
      suggestedPacks: 4,
      quickReplies: ['Сколько стоит доставка?', 'Посчитать на 100 м²'],
    },
    ['Fallback']
  );

  assert.equal(valid.recommendedProductId, 'tk-a-200');
  assert.equal(valid.recommendedPackSize, 250);
  assert.equal(valid.suggestedPacks, 4);
  assert.deepEqual(valid.quickReplies, ['Сколько стоит доставка?', 'Посчитать на 100 м²']);

  const hallucinated = sanitizeAiChatResponse(
    {
      reply: 'Ответ',
      recommendedProductId: 'non-existent-id',
      recommendedPackSize: 999,
      suggestedPacks: -5,
      quickReplies: [],
    },
    ['Fallback 1', 'Fallback 2']
  );

  assert.equal(hallucinated.recommendedProductId, undefined);
  assert.equal(hallucinated.recommendedPackSize, undefined);
  assert.deepEqual(hallucinated.quickReplies, ['Fallback 1', 'Fallback 2']);
});
