// Sends form submissions straight to the Aspire Minds inbox using
// FormSubmit (https://formsubmit.co), so no server is needed.
//
// IMPORTANT: the very first submission triggers a one-time activation email
// to the inbox below. Open it and click "Activate Form"; after that every
// submission is delivered as a normal email.
import { SITE } from '../data/site.js';

const ENDPOINT = `https://formsubmit.co/ajax/${SITE.email}`;

export async function sendForm(fields, { subject, replyTo } = {}) {
  const payload = {
    ...fields,
    _subject: subject || 'New message from the Aspire Minds website',
    _template: 'table',
    _captcha: 'false',
  };
  if (replyTo) payload._replyto = replyTo;

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || String(data.success) === 'false') {
    throw new Error(data.message || 'Sorry, we could not send your form. Please try again.');
  }
  return data;
}
