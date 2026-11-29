import { describe, expect, it, vi } from 'vitest';
import { buildEmail, validateContact } from '../../src/lib/contact';
import { createHandler } from '../../api/contact';

const input = { name: ' Jordan ', email: ' jordan@example.com ', message: ' Hello! ' };

describe('contact validation', () => {
  it('trims submitted fields and sets the visitor as Reply-To', () => {
    const data = { name: 'Jordan', email: 'jordan@example.com', message: 'Hello!' };
    expect(validateContact(input)).toEqual({ ok: true, data });
    expect(buildEmail(data)).toMatchObject({
      from: 'A Creative Leap website <website@acreativeleap.com>',
      to: 'jessica@acreativeleap.com',
      replyTo: 'jordan@example.com',
      subject: 'New message from the website: Jordan',
    });
  });
  it('rejects invalid fields and oversize messages', () => {
    expect(validateContact({ name: '', email: 'bad@', message: 'a'.repeat(5001) })).toMatchObject({
      ok: false,
      errors: { name: expect.any(String), email: expect.any(String), message: expect.any(String) },
    });
  });
  it('drops honeypot submissions', () => {
    expect(validateContact({ ...input, website: 'spam' })).toEqual({ ok: 'spam' });
  });
});

describe('contact endpoint', () => {
  const json = (body: object) => new Request('https://example.com/api/contact', {
    method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' },
  });

  it('accepts valid JSON and delivers exactly once', async () => {
    const send = vi.fn();
    const result = await createHandler(send)(json(input));
    expect(result.status).toBe(200);
    expect(await result.json()).toEqual({ ok: true });
    expect(send).toHaveBeenCalledExactlyOnceWith(buildEmail({ name: 'Jordan', email: 'jordan@example.com', message: 'Hello!' }));
  });
  it('rejects invalid JSON fields and quietly ignores honeypot submissions', async () => {
    const send = vi.fn();
    const handler = createHandler(send);
    expect((await handler(json({}))).status).toBe(400);
    expect((await handler(json({ ...input, website: 'spam' }))).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });
  it('returns failure when sending fails', async () => {
    const send = vi.fn().mockRejectedValue(new Error('Mail provider unavailable'));
    expect((await createHandler(send)(json(input))).status).toBe(500);
  });
  it('redirects regular form posts to a standalone confirmation', async () => {
    const request = new Request('https://example.com/api/contact', { method: 'POST', body: new URLSearchParams(input) });
    const result = await createHandler(vi.fn())(request);
    expect(result.status).toBe(303);
    expect(result.headers.get('Location')).toBe('/lets-talk?sent=1');
  });
});
