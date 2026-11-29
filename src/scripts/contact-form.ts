import { validateContact } from '../lib/contact';

const form = document.querySelector<HTMLFormElement>('#contact-form');
const success = document.querySelector<HTMLElement>('#contact-success');
const failure = document.querySelector<HTMLElement>('#contact-failure');

if (form && success && failure) {
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const fields = ['name', 'email', 'message'] as const;
  const query = new URLSearchParams(location.search);
  const message = form.elements.namedItem('message') as HTMLTextAreaElement;
  if (query.get('topic') === 'license' && !message.value) {
    message.value = "I'm interested in an organization license for…";
  }
  if (query.has('sent')) {
    form.hidden = true;
    success.hidden = false;
  }
  if (query.has('error')) failure.hidden = false;

  form.noValidate = true;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    failure.hidden = true;

    function showErrors(errors: Partial<Record<typeof fields[number], string>>) {
      let firstInvalid: HTMLElement | undefined;
      for (const key of fields) {
        const field = form!.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
        const hint = document.getElementById(`${key}-error`)!;
        hint.textContent = errors[key] ?? '';
        hint.hidden = !errors[key];
        if (errors[key]) {
          field.setAttribute('aria-invalid', 'true');
          firstInvalid ??= field;
        } else {
          field.removeAttribute('aria-invalid');
        }
      }
      firstInvalid?.focus();
    }

    const data = Object.fromEntries(new FormData(form));
    const result = validateContact(data);
    if (result.ok === false) {
      showErrors(result.errors);
      return;
    }

    showErrors({});
    submit.disabled = true;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await response.json();
      if (response.ok && body.ok) {
        form.hidden = true;
        success.hidden = false;
        success.focus();
      } else if (response.status === 400 && body.errors) {
        showErrors(body.errors);
      } else {
        failure.hidden = false;
      }
    } catch {
      failure.hidden = false;
    } finally {
      submit.disabled = false;
    }
  });
}
