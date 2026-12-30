/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_RFQ_ENDPOINT?: string;
  readonly VITE_CONTACT_ENDPOINT?: string;
  readonly VITE_NEWSLETTER_ENDPOINT?: string;
  readonly VITE_SITE_URL?: string;
  readonly VITE_LINKEDIN_NEWSLETTER_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
