import { test, describe, before, after } from 'node:test';
import assert from 'node:assert';

let server;
let baseUrl;

before(async () => {
  const mod = await import('./server.js');
  server = mod.createServer(0); // random port
  await new Promise((resolve) => {
    server.listen(0, () => {
      const addr = server.address();
      baseUrl = `http://localhost:${addr.port}`;
      resolve();
    });
  });
});

after(() => {
  if (server) server.close();
});

describe('GET /locales', () => {
  test('returns status 200', async () => {
    const res = await fetch(`${baseUrl}/locales`);
    assert.strictEqual(res.status, 200);
  });

  test('returns Content-Type application/json', async () => {
    const res = await fetch(`${baseUrl}/locales`);
    assert.match(res.headers.get('content-type'), /^application\/json/);
  });

  test('returns an array with locale objects', async () => {
    const res = await fetch(`${baseUrl}/locales`);
    const data = await res.json();
    assert.ok(Array.isArray(data));
    assert.ok(data.length > 0);

    const locale = data[0];
    assert.ok(typeof locale.code === 'string');
    assert.ok(typeof locale.language === 'string');
    assert.ok(typeof locale.country === 'string');
    assert.ok(typeof locale.currency === 'string');
    assert.ok(typeof locale.tld === 'string');
    assert.ok(typeof locale.country_code === 'string');
  });
});
