import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { submitContact } from '../src/scripts/contact.js';

const page = (p) => readFileSync(new URL(`../dist/${p}`, import.meta.url), 'utf8');
const section = (html, id) => html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))?.[0] ?? '';
const data = { name: 'Ana', email: 'ana@example.com', topic: 'Website', message: 'Olá', botcheck: '' };

for (const [p, id] of [['index.html', 'contacto'], ['en/index.html', 'contact']]) {
  test(`${p}: contact form has the required fields, numbered 04`, () => {
    const s = section(page(p), id);
    assert.match(s, /04/);
    assert.match(s, /<input[^>]*name="name"/);
    assert.match(s, /<input[^>]*type="email"[^>]*name="email"[^>]*required|<input[^>]*name="email"[^>]*type="email"[^>]*required|<input[^>]*required[^>]*name="email"/);
    assert.match(s, /<textarea[^>]*name="message"[^>]*required|<textarea[^>]*required[^>]*name="message"/);
    assert.equal(s.match(/<option/g)?.length, 6);
    assert.match(s, /name="botcheck"/);
  });

  test(`${p}: has a polite live region and a direct email link`, () => {
    const s = section(page(p), id);
    assert.match(s, /role="status"[^>]*aria-live="polite"|aria-live="polite"[^>]*role="status"/);
    assert.match(s, /href="mailto:geral@rodrigogarciacardoso\.com"/);
  });
}

test('PT topic options are in the agreed order', () => {
  const opts = [...section(page('index.html'), 'contacto').matchAll(/<option[^>]*>([^<]*)<\/option>/g)].map((m) => m[1]);
  assert.deepEqual(opts, ['Website', 'App', 'Automação', 'Inteligência Artificial', 'Oportunidade profissional', 'Outro']);
});

test('submitContact returns ok:false when the network fails', async () => {
  const res = await submitContact(data, { key: 'k', fetchImpl: () => Promise.reject(new Error('offline')) });
  assert.deepEqual(res, { ok: false });
});

test('submitContact returns ok:false without an access key and never calls fetch', async () => {
  let called = false;
  const res = await submitContact(data, { key: '', fetchImpl: () => { called = true; } });
  assert.deepEqual(res, { ok: false });
  assert.equal(called, false);
});

test('submitContact returns ok:false when the service rejects the message', async () => {
  const fetchImpl = async () => ({ ok: false, json: async () => ({ success: false }) });
  assert.deepEqual(await submitContact(data, { key: 'k', fetchImpl }), { ok: false });
});

test('submitContact posts JSON with the access key and returns ok:true on success', async () => {
  let sent;
  const fetchImpl = async (url, init) => {
    sent = { url, init };
    return { ok: true, json: async () => ({ success: true }) };
  };
  assert.deepEqual(await submitContact(data, { key: 'k', fetchImpl }), { ok: true });
  assert.equal(sent.url, 'https://api.web3forms.com/submit');
  assert.equal(sent.init.method, 'POST');
  const body = JSON.parse(sent.init.body);
  assert.equal(body.access_key, 'k');
  assert.equal(body.email, 'ana@example.com');
});

test('submitContact silently drops spam (honeypot filled) without calling fetch', async () => {
  let called = false;
  const res = await submitContact({ ...data, botcheck: 'x' }, { key: 'k', fetchImpl: () => { called = true; } });
  assert.deepEqual(res, { ok: true });
  assert.equal(called, false);
});

test('contact section shows LinkedIn and GitHub with logo and name', () => {
  for (const [p, id] of [['index.html', 'contacto'], ['en/index.html', 'contact']]) {
    const s = section(page(p), id);
    for (const name of ['LinkedIn', 'GitHub']) {
      const link = s.match(new RegExp(`<a[^>]*href="[^"]*${name === 'LinkedIn' ? 'linkedin' : 'github'}\\.com[^"]*"[^>]*>([\\s\\S]*?)</a>`));
      assert.ok(link, `missing ${name} link`);
      assert.match(link[1], /<svg[^>]*fill="currentColor"/);
      assert.match(link[1].replace(/<[^>]+>/g, ''), new RegExp(name));
    }
  }
});

test('contact form carries the Web3Forms access key', () => {
  assert.match(page('index.html'), /data-key="22060162-ebec-4c85-99b7-b01d08c4f3e8"/);
  assert.match(page('en/index.html'), /data-key="22060162-ebec-4c85-99b7-b01d08c4f3e8"/);
});
