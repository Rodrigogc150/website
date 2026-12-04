import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = (p) => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8');
const cards = (html) => html.match(/<article[^>]*class="[^"]*project-card[^"]*"[\s\S]*?<\/article>/g) ?? [];

const expectedOrder = [
  'xai-network-intrusion-detection',
  'insar-self-supervised-learning',
  'ml-cybersecurity',
  'multi-agent-passenger-system',
  'nyc-taxi-budget-routing',
  'pharmaglobal-bi-analytics',
  'rpa-business-process-automation',
  'ocean-buoy-distributed-monitoring',
  'smart-room-library-booking',
];

for (const p of ['index.html', 'en/index.html']) {
  test(`${p}: shows exactly 9 project cards`, () => {
    assert.equal(cards(page(p)).length, 9);
  });

  test(`${p}: projects appear in the agreed order`, () => {
    const repos = cards(page(p)).map((c) => c.match(/github\.com\/Rodrigogc150\/([a-z0-9-]+)/)?.[1]);
    assert.deepEqual(repos, expectedOrder);
  });

  test(`${p}: every card links to its GitHub repository safely`, () => {
    for (const c of cards(page(p))) {
      const a = c.match(/<a[^>]*href="https:\/\/github\.com\/Rodrigogc150\/[a-z0-9-]+"[^>]*>/);
      assert.ok(a, 'missing GitHub link');
      assert.match(a[0], /rel="[^"]*noopener/);
    }
  });

  test(`${p}: cover images are optimised webp with size and alt text`, () => {
    for (const c of cards(page(p))) {
      const img = c.match(/<img[^>]*>/)[0];
      assert.match(img, /src="[^"]+\.webp"/);
      assert.match(img, /width="\d+"/);
      assert.match(img, /height="\d+"/);
      assert.match(img, /alt="[^"]+"/);
    }
  });
}

test('section headers are numbered 01 and anchored per language', () => {
  assert.match(page('index.html'), /<section[^>]*id="projetos"[\s\S]*?01/);
  assert.match(page('en/index.html'), /<section[^>]*id="projects"[\s\S]*?01/);
});
