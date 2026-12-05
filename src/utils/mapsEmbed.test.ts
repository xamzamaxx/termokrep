import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGoogleMapsEmbedUrl, buildGoogleMapsExternalUrl } from './mapsEmbed';

test('returns null when API key is missing or blank', () => {
  assert.equal(
    buildGoogleMapsEmbedUrl({
      apiKey: '',
      query: 'г. Бишкек, Первомайский район, ул. Кунгой, дом 7',
    }),
    null
  );
  assert.equal(
    buildGoogleMapsEmbedUrl({
      apiKey: '   ',
      query: 'г. Бишкек, Первомайский район, ул. Кунгой, дом 7',
    }),
    null
  );
});

test('builds Maps Embed v1 place URL with valid locale and zoom parameters', () => {
  const url = buildGoogleMapsEmbedUrl({
    apiKey: 'test-key-123',
    query: 'г. Бишкек, Первомайский район, ул. Кунгой, дом 7',
  });
  assert.ok(url);
  const parsed = new URL(url);
  assert.equal(parsed.origin, 'https://www.google.com');
  assert.equal(parsed.pathname, '/maps/embed/v1/place');
  assert.equal(parsed.searchParams.get('key'), 'test-key-123');
  assert.equal(
    parsed.searchParams.get('q'),
    'г. Бишкек, Первомайский район, ул. Кунгой, дом 7'
  );
  assert.equal(parsed.searchParams.get('language'), 'ru');
  assert.equal(parsed.searchParams.get('region'), 'KG');
  assert.equal(parsed.searchParams.get('zoom'), '16');
  assert.equal(parsed.searchParams.get('solution_id'), null);
});

test('builds external Google Maps search URL', () => {
  const externalUrl = buildGoogleMapsExternalUrl(
    'г. Бишкек, Первомайский район, ул. Кунгой, дом 7'
  );
  const parsed = new URL(externalUrl);
  assert.equal(parsed.pathname, '/maps/search/');
  assert.equal(parsed.searchParams.get('api'), '1');
  assert.equal(
    parsed.searchParams.get('query'),
    'г. Бишкек, Первомайский район, ул. Кунгой, дом 7'
  );
});
