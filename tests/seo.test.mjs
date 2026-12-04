import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const page = (p) => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8');

for (const [p, other, otherLang] of [['index.html', '/en/', 'en'], ['en/index.html', '/', 'pt-PT']]) {
  test(`${p}: has title, description and social image`, () => {
    const html = page(p);
    assert.match(html, /<title>[^<]{10,}<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]{50,}"/);
    assert.match(html, /<meta property="og:image" content="https:\/\/rodrigogarciacardoso\.com\/og\.png"/);
    assert.match(html, /<meta property="og:title"/);
    assert.match(html, /<link rel="canonical" href="https:\/\/rodrigogarciacardoso\.com\//);
  });

  test(`${p}: declares the alternate language version`, () => {
    assert.match(page(p), new RegExp(`<link rel="alternate" hreflang="${otherLang}" href="https://rodrigogarciacardoso\\.com${other.replace(/\//g, '\\/')}"`));
  });
}

test('sitemap, robots, favicon and social image are published', () => {
  for (const f of ['sitemap-index.xml', 'robots.txt', 'favicon.svg', 'og.png']) {
    assert.ok(existsSync(new URL(`../dist/${f}`, import.meta.url)), `missing ${f}`);
  }
});
