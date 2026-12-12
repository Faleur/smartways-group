/* Form submission API.
   Endpoints are read from environment variables at build time (see .env.example and docs/API.md):
     VITE_API_BASE_URL      e.g. https://api.example.com/v1  ->  {base}/rfq, {base}/contact, {base}/newsletter
     VITE_RFQ_ENDPOINT      full URL, overrides {base}/rfq
     VITE_CONTACT_ENDPOINT  full URL, overrides {base}/contact
     VITE_NEWSLETTER_ENDPOINT full URL, overrides {base}/newsletter
   While no endpoint is set, the forms go to the SmartWays Group HubSpot account (see HUBSPOT_FORMS). */

const env = import.meta.env;
const BASE = (env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export const ENDPOINTS = {
  rfq: env.VITE_RFQ_ENDPOINT || (BASE ? `${BASE}/rfq` : ''),
  contact: env.VITE_CONTACT_ENDPOINT || (BASE ? `${BASE}/contact` : ''),
  newsletter: env.VITE_NEWSLETTER_ENDPOINT || (BASE ? `${BASE}/newsletter` : ''),
} as const;

export type EndpointKey = keyof typeof ENDPOINTS;

/* HubSpot Forms API: public endpoint, these ids are public identifiers and not secrets.
   HubSpot quarantines submissions from any domain missing in Settings > Tracking code > Advanced tracking. */
const HUBSPOT_PORTAL = '7935202';
const HUBSPOT_FORMS: Record<EndpointKey, string> = {
  rfq: '3bb45a64-fa25-44e9-83e1-8e5c0d216c67', // "SmartWays, Request a Quote"
  contact: 'ee9159be-5917-4591-b78c-4dcda19a110c', // "SmartWays, Contact"
  newsletter: '328a6acc-957a-4a22-a2be-682c6755bc95', // "SmartWays, Newsletter"
};
const NEWSLETTER_CONSENT = 'I agree to receive emails and to have this activity tracked to improve my experience.';

export const apiEnabled = (key: EndpointKey) => Boolean(ENDPOINTS[key] || HUBSPOT_FORMS[key]);
/* HubSpot receives the file names only: the visitor has to email the files. */
export const filesByEmail = (key: EndpointKey) => !ENDPOINTS[key];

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

type Details = Record<string, { label: string; value: string }>;
const detailLines = (d: Details) => Object.values(d).map((x): [string, string] => [x.label, x.value]);

/* Identity goes to HubSpot's own contact properties, everything else to "message", one labelled line per answer.
   Empty values are left out so they never erase what HubSpot already holds. */
function hubspotBody(payload: RfqPayload | ContactPayload | NewsletterPayload) {
  let fields: Record<string, string | undefined>;
  const message = (title: string, lines: [string, string | undefined][]) =>
    [title, ...lines.filter(([, v]) => v?.trim()).map(([k, v]) => `${k}: ${v}`)].join('\n');
  const person = (name: string) => {
    const [firstname, ...rest] = name.trim().split(/\s+/);
    return { firstname, lastname: rest.join(' ') };
  };

  if ('request' in payload) {
    const { contact: c, request: r } = payload;
    fields = {
      email: c.businessEmail,
      ...person(c.contactName),
      company: c.companyName,
      phone: c.phone,
      industry: r.industry,
      message: message('REQUEST A QUOTE', [
        ['Product or solution', `${r.category} (${r.group})`],
        ['Site or delivery location', r.deliveryLocation],
        ...detailLines(r.details),
        ['Description', r.description],
        ['Quantity', r.quantity],
        ['Required delivery date', r.requiredDate],
        ['Technical standard or certification requirement', r.technicalStandard],
        ['Additional comments', r.comments],
        ['Files to be sent by email', payload.attachments.join(', ')],
        ['Language', payload.meta.language],
      ]),
    };
  } else if ('contact' in payload) {
    const { contact: c } = payload;
    fields = {
      email: c.email,
      ...person(c.name),
      company: c.company,
      phone: c.phone,
      message: message('CONTACT', [
        ['Topic', payload.routing.topic],
        ['Mailbox', payload.routing.mailbox],
        ...detailLines(payload.details),
        ['Message', payload.message],
        ['Files to be sent by email', payload.attachments.join(', ')],
        ['Language', payload.meta.language],
      ]),
    };
  } else {
    fields = { email: payload.email };
  }

  return {
    fields: Object.entries(fields)
      .filter(([, v]) => v?.trim())
      .map(([name, v]) => ({ objectTypeId: '0-1', name, value: v!.trim() })),
    context: { pageUri: payload.meta.page, pageName: document.title },
    ...('consent' in payload
      ? { legalConsentOptions: { consent: { consentToProcess: payload.consent, text: NEWSLETTER_CONSENT, communications: [] } } }
      : {}),
  };
}

async function send(
  key: EndpointKey,
  original: RfqPayload | ContactPayload | NewsletterPayload,
  originalFiles: File[] = [],
  timeoutMs = 30000
): Promise<ApiResult> {
  const custom = ENDPOINTS[key];
  if (!custom && !HUBSPOT_FORMS[key]) return { ok: false, status: 0, notConfigured: true };
  const url = custom || `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL}/${HUBSPOT_FORMS[key]}`;
  const payload: object = custom ? original : hubspotBody(original);
  const files = custom ? originalFiles : [];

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
