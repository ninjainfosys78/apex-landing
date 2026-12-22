// Cloudflare Worker: the contact API. Everything else is the built site.
import { handleContact } from '../src/server/contact';
import type { DcmEnv } from '../src/lib/dcm';

interface Env extends DcmEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  fetch(request: Request, env: Env) {
    return new URL(request.url).pathname === '/api/contact' ? handleContact(request, env) : env.ASSETS.fetch(request);
  },
};
