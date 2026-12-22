// Client for DCM's public contact API. Server side only.

export interface DcmEnv {
  DCM_API_URL?: string;
  DCM_TENANT_SLUG?: string;
  DCM_CATEGORY_SLUG?: string;
}

export interface DcmContact {
  full_name: string;
  email: string | null;
  phone_number: string | null;
  message: string;
}

/** Saves one contact message. Throws when DCM is not configured, unreachable or refuses it. */
export async function submitDcmContact(contact: DcmContact, env: DcmEnv): Promise<void> {
  const { DCM_API_URL: url, DCM_TENANT_SLUG: tenant, DCM_CATEGORY_SLUG: category } = env;
  if (!url || !tenant || !category) throw new Error('DCM_API_URL, DCM_TENANT_SLUG and DCM_CATEGORY_SLUG must be set');
  const res = await fetch(`${url.replace(/\/+$/, '')}/api/public/dcm/${encodeURIComponent(category)}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Tenant-Slug': tenant },
    body: JSON.stringify(contact),
    signal: AbortSignal.timeout(10_000),
  });
  if (res.status !== 201) throw new Error(`DCM answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
