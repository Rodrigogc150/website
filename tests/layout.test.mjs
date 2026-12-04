import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const page = (p) => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8');
const allCss = () => {
  const dir = new URL('../dist/_astro/', import.meta.url);
  const inline = ['index.html', 'en/index.html'].map(page).join('\n');
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.css')) : [];
  return inline + files.map((f) => readFileSync(new URL(f, dir), 'utf8')).join('\n');
};

test('each page has exactly one h1 with the localized headline', () => {
  const pt = page('index.html');
  const en = page('en/index.html');
  assert.equal(pt.match(/<h1[\s>]/g)?.length, 1);
  assert.equal(en.match(/<h1[\s>]/g)?.length, 1);
  assert.match(pt.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1], /Construo/);
  assert.match(en.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1], /I build/);
});

test('language switch links to the other language', () => {
  assert.match(page('index.html'), /<a[^>]*href="\/en\/"[^>]*hreflang="en"/);
  assert.match(page('en/index.html'), /<a[^>]*href="\/"[^>]*hreflang="pt-PT"/);
});

test('menu has a collapsible toggle button', () => {
  for (const p of ['index.html', 'en/index.html']) {
    assert.match(page(p), /<button[^>]*aria-controls="[^"]+"[^>]*aria-expanded="false"|<button[^>]*aria-expanded="false"[^>]*aria-controls="[^"]+"/);
  }
});

test('CSS collapses the menu on narrow screens', () => {
  assert.match(allCss(), /@media\s*\((max-width:\s*720px|width\s*<=\s*720px)\)/);
});

test('menu anchors point to the localized section ids', () => {
  for (const id of ['projetos', 'servicos', 'percurso', 'contacto']) assert.match(page('index.html'), new RegExp(`href="#${id}"`));
  for (const id of ['projects', 'services', 'journey', 'contact']) assert.match(page('en/index.html'), new RegExp(`href="#${id}"`));
});

test('CV download is hidden while no CV file exists', () => {
  if (!existsSync(new URL('../public/cv/cv-pt.pdf', import.meta.url))) {
    assert.doesNotMatch(page('index.html'), /cv-pt\.pdf/);
  }
  if (!existsSync(new URL('../public/cv/cv-en.pdf', import.meta.url))) {
    assert.doesNotMatch(page('en/index.html'), /cv-en\.pdf/);
  }
});

test('hero photo is optimised and described', () => {
  const img = page('index.html').match(/<img[^>]*class="[^"]*hero-photo[^"]*"[^>]*>/)?.[0] ?? '';
  assert.match(img, /\.webp"/);
  assert.match(img, /alt="[^"]+"/);
});

test('footer shows LinkedIn and GitHub as labelled monochrome icons', () => {
  for (const p of ['index.html', 'en/index.html']) {
    const footer = page(p).match(/<footer[\s\S]*?<\/footer>/)[0];
    for (const name of ['LinkedIn', 'GitHub']) {
      const link = footer.match(new RegExp(`<a[^>]*aria-label="${name}"[^>]*>([\\s\\S]*?)</a>`));
      assert.ok(link, `missing ${name} icon link`);
      assert.match(link[1], /<svg[^>]*fill="currentColor"/);
      assert.doesNotMatch(link[1].replace(/<[^>]+>/g, ''), new RegExp(name));
    }
  }
});

test('language switch shows a flag with an accessible name', () => {
  const pt = page('index.html').match(/<a[^>]*class="lang"[^>]*>([\s\S]*?)<\/a>/);
  const en = page('en/index.html').match(/<a[^>]*class="lang"[^>]*>([\s\S]*?)<\/a>/);
  assert.match(pt[0], /aria-label="English"/);
  assert.match(en[0], /aria-label="Português"/);
  assert.match(pt[1], /<svg/);
  assert.match(en[1], /<svg/);
  assert.equal(pt[1].replace(/<[^>]+>/g, '').trim(), '');
});
