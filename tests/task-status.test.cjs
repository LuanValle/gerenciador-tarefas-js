const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

test('the three task counters share one atomic status region', () => {
  const html = readFileSync(join(__dirname, '../index.html'), 'utf8');
  const region = html.match(/<div\b([^>]*\bclass="stats"[^>]*)>([\s\S]*?)<\/div>/);
  assert.ok(region, 'the task statistics container exists');
  assert.match(region[1], /\brole="status"/);
  assert.match(region[1], /\baria-atomic="true"/);
  const counters = Array.from(region[2].matchAll(/<p\s+id="([^"]+)"><\/p>/g), match => match[1]);
  assert.deepEqual(counters, ['total', 'done', 'pending']);
  assert.doesNotMatch(region[2], /<(?:button|input)\b/);
});
