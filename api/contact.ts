import { Resend } from 'resend';
import { buildEmail, validateContact } from '../src/lib/contact.js';
import { retryContact } from '../src/lib/contact-retry.js';

type Send = (message: ReturnType<typeof buildEmail>) => Promise<unknown>;

export function createHandler(send: Send) {
  return async (request: Request): Promise<Response> => {
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    const json = request.headers.get('content-type')?.split(';')[0] === 'application/json';
    const respond = (status: number, body: object) => json
      ? Response.json(body, { status })
      : new Response(null, { status: 303, headers: { Location: status === 200 ? '/lets-talk?sent=1' : '/lets-talk?error=1' } });

    // URL-encoded UTF-8 can use up to 12 bytes per submitted character.
    const maxBytes = 72_000;
    if (Number(request.headers.get('content-length')) > maxBytes) return respond(400, { ok: false });
    let input: Record<string, unknown>;
    try {
      const body = await request.text();
      if (body.length > maxBytes) return respond(400, { ok: false });
      const parsed: unknown = json ? JSON.parse(body) : Object.fromEntries(new URLSearchParams(body));
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return respond(400, { ok: false });
      input = parsed as Record<string, unknown>;
    } catch {
      return respond(400, { ok: false });
    }

    const result = validateContact(input);
    if (result.ok === 'spam') return respond(200, { ok: true });
    if (!result.ok) return json ? respond(400, { ok: false, errors: result.errors }) : retryContact(input, result.errors);
    try {
      await send(buildEmail(result.data));
      return respond(200, { ok: true });
    } catch {
      return json ? respond(500, { ok: false }) : retryContact(input);
    }
  };
}

export const POST = createHandler(async message => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('Missing RESEND_API_KEY');
  const { error } = await new Resend(apiKey).emails.send(message);
  if (error) throw new Error(error.message);
});

export default { fetch: POST };
