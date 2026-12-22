import { useState, type FormEvent } from 'react';

// Posts to our own /api/contact, which passes the message to DCM.
export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [error, setError] = useState('');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;
    // `required` lets a field of only spaces through.
    if (!fields.name.trim() || !fields.message.trim()) {
      setError('Please enter your name and a message.');
      return setStatus('failed');
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fields) });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? 'Your message could not be sent. Please try again later.');
        return setStatus('failed');
      }
      form.reset();
      setStatus('sent');
    } catch {
      setError('Your message could not be sent. Check your connection and try again.');
      setStatus('failed');
    }
  }
  const message = { idle: '', sending: '', sent: 'Thank you. Your message was sent.', failed: error }[status];
  return (
    <form className="form" onSubmit={submit}>
      <div className="form-row">
        <label>Name<input name="name" required maxLength={200} autoComplete="name" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
      <label>Message<textarea name="message" rows={4} required maxLength={5000} /></label>
      <button className="btn btn-primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p role="status" className={status === 'failed' ? 'form-error' : undefined} hidden={!message}>{message}</p>
    </form>
  );
}
