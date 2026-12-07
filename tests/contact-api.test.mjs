import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/contact.js';

function responseRecorder() {
  return {
    statusCode: 200, headers: {}, body: '',
    status(code) { this.statusCode = code; return this; },
    setHeader(name, value) { this.headers[name] = value; },
    end(body = '') { this.body = body; },
  };
}

test('contact API validates input and privately forwards a valid enquiry', async () => {
  const invalidResponse = responseRecorder();
  await handler({ method: 'POST', body: { name: 'A' } }, invalidResponse);
  assert.equal(invalidResponse.statusCode, 400);

  const originalFetch = globalThis.fetch;
  const originalUrl = process.env.SUPABASE_URL;
  const originalKey = process.env.SUPABASE_ANON_KEY;
  let forwarded;
  try {
    process.env.SUPABASE_URL = 'https://project.supabase.co';
    process.env.SUPABASE_ANON_KEY = 'test-anon-key';
    globalThis.fetch = async (url, options) => {
      forwarded = { url, options };
      return new Response(null, { status: 201 });
    };
    const validResponse = responseRecorder();
    await handler({ method: 'POST', body: {
      name: 'Test Person', email: 'person@example.com', company: 'Example',
      service: 'Web development', message: 'We need a clearer customer portal for our team.',
      consent: true, sourcePath: '/contact/', website: '',
    } }, validResponse);
    assert.equal(validResponse.statusCode, 200);
    assert.equal(forwarded.url, 'https://project.supabase.co/rest/v1/contact_submissions');
    assert.equal(JSON.parse(forwarded.options.body).email, 'person@example.com');
    assert.equal(forwarded.options.headers.Prefer, 'return=minimal');
  } finally {
    globalThis.fetch = originalFetch;
    if (originalUrl === undefined) delete process.env.SUPABASE_URL; else process.env.SUPABASE_URL = originalUrl;
    if (originalKey === undefined) delete process.env.SUPABASE_ANON_KEY; else process.env.SUPABASE_ANON_KEY = originalKey;
  }
});

test('contact API accepts homepage proposal requests and rejects invalid ones', async () => {
  const originalFetch = globalThis.fetch;
  const originalUrl = process.env.SUPABASE_URL;
  const originalKey = process.env.SUPABASE_ANON_KEY;
  const rows = [];
  try {
    process.env.SUPABASE_URL = 'https://project.supabase.co';
    process.env.SUPABASE_ANON_KEY = 'test-anon-key';
    globalThis.fetch = async (_url, options) => { rows.push(JSON.parse(options.body)); return new Response(null, { status: 201 }); };
    const send = async (body) => { const response = responseRecorder(); await handler({ method: 'POST', body: { formType: 'proposal', ...body } }, response); return response.statusCode; };

    assert.equal(await send({ variant: 'hero', contact: 'not a contact' }), 400);
    assert.equal(await send({ variant: 'full', name: 'Test Person', email: 'person@example.com', service: 'Unknown' }), 400);
    assert.equal(rows.length, 0);

    assert.equal(await send({ variant: 'hero', contact: 'Person@Example.com' }), 200);
    assert.equal(rows[0].email, 'person@example.com');
    assert.equal('website' in rows[0], false);

    assert.equal(await send({ variant: 'hero', contact: 'example.com' }), 200);
    assert.equal(rows[1].email, null);
    assert.equal(rows[1].website, 'example.com');
    assert.ok(rows[1].message.length >= 20);

    assert.equal(await send({ variant: 'full', name: 'Test Person', email: 'person@example.com', service: 'Graphic Design', budget: '[ranges]' }), 200);
    assert.equal(rows[2].service_interest, 'Graphic design');
    assert.match(rows[2].message, /Budget range: \[ranges\]/);

    // Honeypot: accepted silently, never stored.
    assert.equal(await send({ variant: 'hero', contact: 'bot@example.com', website: 'https://spam.example' }), 200);
    assert.equal(rows.length, 3);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalUrl === undefined) delete process.env.SUPABASE_URL; else process.env.SUPABASE_URL = originalUrl;
    if (originalKey === undefined) delete process.env.SUPABASE_ANON_KEY; else process.env.SUPABASE_ANON_KEY = originalKey;
  }
});
