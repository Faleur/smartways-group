/* HubSpot Forms API (public endpoint, no secret needed).
   Portal and form ids are public identifiers, the forms live in the SmartWays Group HubSpot account. */
const PORTAL_ID = '7935202';

export const HUBSPOT_FORMS = {
  rfq: '3bb45a64-fa25-44e9-83e1-8e5c0d216c67', // "SmartWays, Request a Quote"
  newsletter: '328a6acc-957a-4a22-a2be-682c6755bc95', // "SmartWays, Newsletter"
} as const;

export type SendStatus = 'idle' | 'sending' | 'sent' | 'error';

/* Contact properties (object type 0-1). Empty values are left out so they never erase what HubSpot already holds. */
export async function submitToHubSpot(
  form: keyof typeof HUBSPOT_FORMS,
  fields: Record<string, string>,
  consentText?: string
): Promise<void> {
  const hutk = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/)?.[1];
  const res = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${HUBSPOT_FORMS[form]}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: Object.entries(fields)
          .filter(([, value]) => value.trim())
          .map(([name, value]) => ({ objectTypeId: '0-1', name, value: value.trim() })),
        context: { pageUri: window.location.href, pageName: document.title, ...(hutk ? { hutk } : {}) },
        ...(consentText
          ? { legalConsentOptions: { consent: { consentToProcess: true, text: consentText, communications: [] } } }
          : {}),
      }),
    }
  );
  if (!res.ok) throw new Error(`HubSpot ${res.status}: ${await res.text()}`);
}
