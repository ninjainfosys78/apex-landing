// POST /api/contact: checks the form and passes it to DCM. Used by the
// Cloudflare Worker and by the dev server.
import { submitDcmContact, type DcmEnv } from '../lib/dcm';

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

export async function handleContact(request: Request, env: DcmEnv): Promise<Response> {
  if (request.method !== 'POST') return reply(405, 'Method not allowed.');
  let body: Record<string, unknown>;
  try {
    body = Object(await request.json());
  } catch {
    return reply(400, 'The form data could not be read.');
  }
  const { name, phone, email, message, ...extra } = body;
  const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  if (!text(name) || !text(message)) return reply(400, 'Please enter your name and a message.');
  // Any field added to the form later is kept, at the end of the message.
  const more = Object.entries(extra).filter(([, v]) => text(v)).map(([k, v]) => `${k}: ${text(v)}`);
  const full = [text(message), ...more].join('\n');
  if (text(name).length > 200 || full.length > 5000) return reply(400, 'That message is too long.');
  try {
    await submitDcmContact({ full_name: text(name), email: text(email) || null, phone_number: text(phone) || null, message: full }, env);
  } catch (error) {
    console.error('Contact form:', error);
    return reply(502, 'Your message could not be sent. Please try again later.');
  }
  return reply(201);
}
