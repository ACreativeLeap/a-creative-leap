import { limits, type ContactFields } from './contact.js';
import { site } from '../data/site.js';

function escape(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function retryContact(input: Record<string, unknown>, errors: Partial<ContactFields> = {}) {
  const value = (field: keyof ContactFields) => escape(typeof input[field] === 'string' ? input[field].slice(0, limits[field]) : '');
  const hint = (field: keyof ContactFields) => {
    const error = errors[field];
    return error ? `<p class="error" id="${field}-error">${escape(error)}</p>` : '';
  };
  const invalid = (field: keyof ContactFields) => errors[field] ? ` aria-invalid="true" aria-describedby="${field}-error"` : '';
  const summary = Object.keys(errors).length
    ? 'Check the highlighted fields and try sending your message again.'
    : 'Something went wrong sending your message.';

  return new Response(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Let's Talk | A Creative Leap</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; color: #2e2e2e; background: #f3e6ef; font: 1rem/1.6 system-ui, sans-serif; }
  main { width: min(100% - 2rem, 36rem); margin: 2rem auto; background: #fff; padding: clamp(1rem, 5vw, 2rem); border-radius: 1rem; }
  h1 { color: #821b60; margin-top: .5rem; }
  a { color: #3c557c; overflow-wrap: anywhere; }
  label { display: block; margin-top: 1rem; font-weight: 700; }
  input, textarea { display: block; width: 100%; font: inherit; padding: .5rem .7rem; border: 1px solid #674572; border-radius: .4rem; }
  :focus-visible { outline: 3px solid #3c557c; outline-offset: 3px; }
  .error { color: #8d224b; margin: .25rem 0 0; }
  button { margin-top: 1rem; padding: .7rem 1.25rem; border: 0; border-radius: 2rem; background: #6cb83a; color: #2e2e2e; font: inherit; font-weight: 700; cursor: pointer; }
</style>
</head>
<body>
<main>
  <a href="/">A Creative Leap</a>
  <h1>Let's Talk</h1>
  <p role="alert">${summary} You can email Jessica directly at <a href="mailto:${site.email}">${site.email}</a>.</p>
  <form method="post" action="/api/contact">
    <label for="name">Name</label>
    <input id="name" name="name" required maxlength="${limits.name}" autocomplete="name" value="${value('name')}"${invalid('name')}>
    ${hint('name')}
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required maxlength="${limits.email}" autocomplete="email" value="${value('email')}"${invalid('email')}>
    ${hint('email')}
    <label for="message">Message</label>
    <textarea id="message" name="message" required maxlength="${limits.message}" rows="6"${invalid('message')}>
${value('message')}</textarea>
    ${hint('message')}
    <div hidden aria-hidden="true"><label for="website">Website</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div>
    <button type="submit">Send message</button>
  </form>
</main>
</body>
</html>`, {
    status: Object.keys(errors).length ? 400 : 502,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
    },
  });
}
