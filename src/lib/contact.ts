export const limits = { name: 100, email: 254, message: 5000 };
export type ContactFields = Record<keyof typeof limits, string>;
type Errors = Partial<ContactFields>;
type Validation = { ok: true; data: ContactFields } | { ok: false; errors: Errors } | { ok: 'spam' };

export function validateContact(input: Record<string, unknown>): Validation {
  const trim = (value: unknown) => typeof value === 'string' ? value.trim() : '';
  if (trim(input.website)) return { ok: 'spam' };
  const data = { name: trim(input.name), email: trim(input.email), message: trim(input.message) };
  const errors: Errors = {};

  if (!data.name || data.name.length > limits.name || /[\r\n]/.test(data.name)) {
    errors.name = 'Enter a name up to 100 characters.';
  }
  if (data.email.length > limits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!data.message || data.message.length > limits.message) {
    errors.message = 'Enter a message up to 5,000 characters.';
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

export function buildEmail({ name, email, message }: ContactFields) {
  return {
    from: 'A Creative Leap website <website@acreativeleap.com>',
    to: 'jessica@acreativeleap.com',
    replyTo: email,
    subject: `New message from the website: ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  };
}
