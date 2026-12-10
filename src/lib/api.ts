/* Form submission API.
   Endpoints are read from environment variables at build time (see .env.example and docs/API.md):
     VITE_API_BASE_URL      e.g. https://api.example.com/v1  ->  {base}/rfq, {base}/contact, {base}/newsletter
     VITE_RFQ_ENDPOINT      full URL, overrides {base}/rfq
     VITE_CONTACT_ENDPOINT  full URL, overrides {base}/contact
     VITE_NEWSLETTER_ENDPOINT full URL, overrides {base}/newsletter
   While no endpoint is set, the forms fall back to opening the visitor's email app (mailto). */

const env = import.meta.env;
const BASE = (env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export const ENDPOINTS = {
  rfq: env.VITE_RFQ_ENDPOINT || (BASE ? `${BASE}/rfq` : ''),
  contact: env.VITE_CONTACT_ENDPOINT || (BASE ? `${BASE}/contact` : ''),
  newsletter: env.VITE_NEWSLETTER_ENDPOINT || (BASE ? `${BASE}/newsletter` : ''),
} as const;

export type EndpointKey = keyof typeof ENDPOINTS;
export const apiEnabled = (key: EndpointKey) => Boolean(ENDPOINTS[key]);

/* ---------- Payloads ---------- */
export interface SubmissionMeta {
  form: 'rfq' | 'contact' | 'newsletter';
  submittedAt: string; // ISO 8601
  page: string; // URL the form was sent from
  language: string; // language chosen in the site translator (en, fr, ...)
}

export interface RfqPayload {
  meta: SubmissionMeta;
  routing: { mailbox: string };
  contact: { companyName: string; contactName: string; businessEmail: string; phone?: string };
  request: {
    group: string; // Products & Supply | Mining Solutions | Capabilities | General
    category: string; // e.g. "Pumps & Water"
    industry: string;
    deliveryLocation: string;
    description: string;
    quantity: string;
    requiredDate: string;
    technicalStandard: string;
    comments: string;
    details: Record<string, { label: string; value: string }>; // item-specific answers
  };
  attachments: string[]; // file names; the files themselves are sent in the multipart body
}

export interface ContactPayload {
  meta: SubmissionMeta;
  routing: { topic: string; mailbox: string };
  contact: { name: string; company?: string; email: string; phone?: string };
  message: string;
  details: Record<string, { label: string; value: string }>;
  attachments: string[];
}

export interface NewsletterPayload {
  meta: SubmissionMeta;
  email: string;
  consent: boolean;
}

export interface ApiResult {
  ok: boolean;
  status: number;
  reference?: string; // returned by the server, shown to the visitor
  error?: string;
  notConfigured?: boolean;
}

const lang = () => {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : 'en';
};

export const meta = (form: SubmissionMeta['form']): SubmissionMeta => ({
  form,
  submittedAt: new Date().toISOString(),
  page: window.location.href,
  language: lang(),
});

async function send(key: EndpointKey, payload: object, files: File[] = [], timeoutMs = 30000): Promise<ApiResult> {
  const url = ENDPOINTS[key];
  if (!url) return { ok: false, status: 0, notConfigured: true };

  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    let body: BodyInit;
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (files.length) {
      const fd = new FormData();
      fd.append('payload', JSON.stringify(payload));
      files.forEach((f) => fd.append('files', f, f.name));
      body = fd; // the browser sets the multipart boundary
    } else {
      body = JSON.stringify(payload);
      headers['Content-Type'] = 'application/json';
    }
    const res = await fetch(url, { method: 'POST', body, headers, signal: ctrl.signal });
    let data: { reference?: string; id?: string; message?: string; error?: string } = {};
    try {
      data = await res.json();
    } catch {
      /* empty or non-JSON body */
    }
    if (!res.ok) return { ok: false, status: res.status, error: data.error || data.message || `HTTP ${res.status}` };
    return { ok: true, status: res.status, reference: data.reference || data.id };
  } catch (e) {
    const aborted = e instanceof DOMException && e.name === 'AbortError';
    return { ok: false, status: 0, error: aborted ? 'timeout' : 'network' };
  } finally {
    window.clearTimeout(timer);
  }
}

export const submitRfq = (payload: RfqPayload, files: File[] = []) => send('rfq', payload, files);
export const submitContact = (payload: ContactPayload, files: File[] = []) => send('contact', payload, files);
export const subscribeNewsletter = (payload: NewsletterPayload) => send('newsletter', payload);

/* Plain-text version of a submission, used for the email fallback */
export const mailtoLink = (to: string, subject: string, lines: [string, string][]) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')
  )}`;
