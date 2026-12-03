import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSourceUrl, findNewDuplicates, DEDUP_SINCE } from './check-duplicates.mjs';

const old = { id: 'a', date: '2026-07-01', sourceUrl: 'https://www.smashingmagazine.com/2026/07/x/' };

test('normalizeSourceUrl ignores scheme, www, trailing slash, hash and utm params', () => {
  assert.equal(
    normalizeSourceUrl('http://smashingmagazine.com/2026/07/x?utm_source=rss#top'),
    normalizeSourceUrl(old.sourceUrl)
  );
  assert.notEqual(normalizeSourceUrl('https://a.com/p?id=1'), normalizeSourceUrl('https://a.com/p?id=2'));
});

test('a new post re-using a published source is reported', () => {
  const fresh = { id: 'b', date: DEDUP_SINCE, sourceUrl: 'https://smashingmagazine.com/2026/07/x' };
  const found = findNewDuplicates([fresh, old]);
  assert.equal(found.length, 1);
  assert.match(found[0], /b.*sourceUrl.*a/);
});

test('a new post re-using an id is reported', () => {
  const fresh = { id: 'a', date: DEDUP_SINCE, sourceUrl: 'https://b.com/' };
  assert.match(findNewDuplicates([fresh, old])[0], /id/);
});

test('duplicates published before the rule do not block today\'s publishing', () => {
  assert.deepEqual(findNewDuplicates([old, { ...old }, { id: 'c', date: DEDUP_SINCE, sourceUrl: 'https://c.com/' }]), []);
});

test('removing utm params does not change how the remaining query is encoded', () => {
  assert.equal(
    normalizeSourceUrl('https://example.com/a?q=design%20systems'),
    normalizeSourceUrl('https://example.com/a?q=design%20systems&utm_source=rss')
  );
});
