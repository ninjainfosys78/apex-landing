import { useState, type FormEvent } from 'react';

// Where enquiries are sent. Set PUBLIC_CONTACT_ENDPOINT to a URL that accepts a JSON POST.
const endpoint = import.meta.env.PUBLIC_CONTACT_ENDPOINT as string | undefined;

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'off'>('idle');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint) return setStatus('off');
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }
  const message = {
    idle: '', sending: 'Sending…', sent: 'Thank you. Your message was sent.',
    failed: 'Your message could not be sent. Please try again.',
    off: 'This form is not connected yet, so your message was not sent.',
  }[status];
  return (
    <form className="form" onSubmit={submit}>
      <div className="form-row">
        <label>Name<input name="name" required autoComplete="name" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
      <label>Message<textarea name="message" rows={4} required /></label>
      <button className="btn btn-primary" disabled={status === 'sending'}>Send message</button>
      <p role="status" hidden={!message}>{message}</p>
    </form>
  );
}
