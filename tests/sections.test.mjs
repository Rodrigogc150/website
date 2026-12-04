import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = (p) => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8');
const section = (html, id) => html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))?.[0] ?? '';
const services = (html) => (html.match(/<article[^>]*class="[^"]*\bservice\b[^"]*"[\s\S]*?<\/article>/g) ?? [])
  .map((a) => a.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)[1]);

test('PT services section lists the four services in order, numbered 02', () => {
  const s = section(page('index.html'), 'servicos');
  assert.match(s, /02/);
  assert.deepEqual(services(s), ['Websites', 'Apps', 'Automação de processos', 'Soluções de IA']);
});

test('EN services section lists the four services in order, numbered 02', () => {
  const s = section(page('en/index.html'), 'services');
  assert.match(s, /02/);
  assert.deepEqual(services(s), ['Websites', 'Apps', 'Process automation', 'AI solutions']);
});

test('services show proof points and never prices', () => {
  for (const [p, id] of [['index.html', 'servicos'], ['en/index.html', 'services']]) {
    const s = section(page(p), id);
    assert.match(s, /−81%/);
    assert.match(s, /WCAG/);
    assert.doesNotMatch(s, /€|\bpre[çc]o|\bprice/i);
  }
});

test('services CTA points to the contact section', () => {
  assert.match(section(page('index.html'), 'servicos'), /href="#contacto"/);
  assert.match(section(page('en/index.html'), 'services'), /href="#contact"/);
});

test('journey section has three milestones, numbered 03', () => {
  const pt = section(page('index.html'), 'percurso');
  const en = section(page('en/index.html'), 'journey');
  for (const s of [pt, en]) {
    assert.match(s, /03/);
    assert.equal(s.match(/<li[^>]*class="[^"]*journey-item/g)?.length, 3);
  }
  assert.match(pt, /Engenharia Informática/);
  assert.match(en, /Computer Engineering/);
});

test('BSc milestone details the course areas and highlights, in both languages', () => {
  const pt = section(page('index.html'), 'percurso');
  const en = section(page('en/index.html'), 'journey');
  for (const s of [pt, en]) {
    assert.ok((s.match(/<li[^>]*class="[^"]*journey-area/g) ?? []).length >= 4, 'expected at least 4 course areas');
    assert.match(s, /2022 – 2026/);
    assert.doesNotMatch(s, /journey-highlight|class="highlights"/);
  }
  assert.match(pt, /Compiladores/);
  assert.match(pt, /Redes de Dados/);
  assert.match(en, /Compilers/);
});

test('hero headline and eyebrow follow the agreed wording', () => {
  const pt = page('index.html');
  assert.match(pt.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, ''), /fáceis de perceber/);
  assert.match(pt, /Engenharia Informática · Inteligência Artificial/);
  assert.doesNotMatch(pt, /focado em IA explicável/);
});
